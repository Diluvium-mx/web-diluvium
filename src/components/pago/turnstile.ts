"use client";

// Turnstile, el captcha invisible de Cloudflare, en la pantalla de pago (freno contra robots, docs/seguridad.md §3).
// El widget es «administrado» y solo se deja ver si hace falta: casi nadie lo nota. Si Cloudflare duda, aparece su
// casilla de verificación arriba de «Pagar ahora». El token viaja con el pedido y el servidor lo valida con Cloudflare
// antes de guardar nada (src/lib/seguridad/freno.ts). Cada token sirve una sola vez: tras un intento fallido se pide
// otro.

import { useCallback, useEffect, useRef, useState } from "react";

const SCRIPT = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
/** Llave del sitio de PRUEBA de Cloudflare (pública, de su documentación; siempre pasa). Solo fuera de producción. */
const SITIO_PRUEBA = "1x00000000000000000000AA";
const LLAVE = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || (process.env.NODE_ENV === "production" ? "" : SITIO_PRUEBA);
/** Lo más que «Pagar ahora» espera el token (normalmente llega en 1 a 3 segundos; con la casilla, lo que tarde el cliente). */
const ESPERA_MS = 30_000;

type Opciones = {
  sitekey: string;
  action: string;
  appearance: "interaction-only";
  size: "flexible";
  theme: "light";
  language: string;
  callback: (token: string) => void;
  "error-callback": () => boolean;
  "expired-callback": () => void;
  "timeout-callback": () => void;
  "before-interactive-callback": () => void;
  "after-interactive-callback": () => void;
};
type Api = { render: (contenedor: HTMLElement, opciones: Opciones) => string; reset: (id: string) => void; remove: (id: string) => void };

declare global {
  interface Window {
    turnstile?: Api;
  }
}

let carga: Promise<Api | null> | null = null;

/** Carga el script de Cloudflare una sola vez (solo en la pantalla de pago). null si no se pudo (sin red, bloqueado). */
function cargarApi(): Promise<Api | null> {
  if (window.turnstile) return Promise.resolve(window.turnstile);
  carga ??= new Promise((resolver) => {
    const script = document.createElement("script");
    script.src = SCRIPT;
    script.async = true;
    script.onload = () => resolver(window.turnstile ?? null);
    script.onerror = () => {
      carga = null;
      resolver(null);
    };
    document.head.appendChild(script);
  });
  return carga;
}

type Estado = { api: Api | null; id: string | null; token: string; fallo: boolean; esperas: ((token: string) => void)[] };

export function useTurnstile(accion: string) {
  const contenedor = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const estado = useRef<Estado>({ api: null, id: null, token: "", fallo: !LLAVE, esperas: [] });

  useEffect(() => {
    if (!LLAVE) return;
    const e = estado.current;
    let vivo = true;
    /** Da el token a quien lo esté esperando; devuelve false si nadie esperaba. */
    const entregar = (token: string) => {
      const esperas = e.esperas.splice(0);
      esperas.forEach((f) => f(token));
      return esperas.length > 0;
    };
    cargarApi().then((api) => {
      if (!vivo) return;
      if (!api || !contenedor.current) {
        e.fallo = true;
        entregar("");
        return;
      }
      e.fallo = false;
      e.api = api;
      e.id = api.render(contenedor.current, {
        sitekey: LLAVE,
        action: accion,
        appearance: "interaction-only",
        size: "flexible",
        theme: "light",
        language: "es",
        callback: (token) => {
          if (!entregar(token)) e.token = token;
        },
        // Turnstile vuelve a intentar solo; mientras, «Pagar ahora» no se queda esperando.
        "error-callback": () => {
          e.token = "";
          entregar("");
          return true;
        },
        "expired-callback": () => {
          e.token = "";
        },
        "timeout-callback": () => {
          e.token = "";
        },
        "before-interactive-callback": () => setVisible(true),
        "after-interactive-callback": () => setVisible(false),
      });
    });
    return () => {
      vivo = false;
      if (e.api && e.id) e.api.remove(e.id);
      e.api = null;
      e.id = null;
      e.token = "";
    };
  }, [accion]);

  /** El token para mandar con el pedido (se usa una sola vez). Cadena vacía si no hay: el servidor lo rechaza. */
  const pedirToken = useCallback((): Promise<string> => {
    const e = estado.current;
    if (e.token) {
      const token = e.token;
      e.token = "";
      return Promise.resolve(token);
    }
    if (e.fallo && !e.api) return Promise.resolve("");
    return new Promise((resolver) => {
      const listo = (token: string) => {
        clearTimeout(reloj);
        resolver(token);
      };
      const reloj = setTimeout(() => {
        e.esperas = e.esperas.filter((f) => f !== listo);
        resolver("");
      }, ESPERA_MS);
      e.esperas.push(listo);
    });
  }, []);

  /** Tras un intento que no creó el pedido: Cloudflare da un token nuevo (el anterior ya se gastó). */
  const reiniciar = useCallback(() => {
    const e = estado.current;
    e.token = "";
    if (e.api && e.id) e.api.reset(e.id);
  }, []);

  return { contenedor, visible, pedirToken, reiniciar };
}
