// Freno contra robots antes de crear un pedido (hallazgo S1 de la revisión del 8-dic-2026, docs/seguridad.md §3):
//   1. Turnstile, el captcha invisible de Cloudflare: la pantalla de pago manda un token y aquí se valida con
//      Cloudflare antes de guardar nada. Sin token válido no se crea el pedido.
//   2. Límite de intentos por IP y por correo, contado en la base del administrador (colección «intentos»). En
//      Cloudflare Workers la memoria no dura entre peticiones; la base sí, en la Mac y publicada.
// Si algo falla (Cloudflare no contesta, falta la llave, se pasó del límite), el pedido NO se crea y el cliente ve un
// aviso amable. Solo se importa desde acciones del servidor (src/lib/pago/acciones.ts); nunca llega al navegador.
//
// Llaves (docs/despliegue.md › Turnstile): TURNSTILE_SECRET_KEY (secreta, solo en el servidor) y
// NEXT_PUBLIC_TURNSTILE_SITE_KEY (pública, va en la página). En esta Mac, sin llaves, se usan las de prueba que
// Cloudflare publica en su documentación (siempre pasan). Publicada sin la llave secreta, la página no crea pedidos.

import { createHmac } from "node:crypto";
import { headers } from "next/headers";
import { getPayload } from "payload";
import config from "@payload-config";

const SITEVERIFY = "https://challenges.cloudflare.com/turnstile/v0/siteverify";

const HORA = 60 * 60 * 1000;
/** Intentos de pedido permitidos. Un cliente de verdad hace uno o dos; un robot que prueba tarjetas, cientos. */
const LIMITES = {
  ip: [
    { max: 5, ventana: HORA },
    { max: 20, ventana: 24 * HORA },
  ],
  correo: [{ max: 5, ventana: HORA }],
};

export const AVISO_VERIFICACION =
  "No pudimos confirmar su pedido. Espere unos segundos y vuelva a intentarlo. Si sigue igual, escríbanos por WhatsApp y con gusto le ayudamos.";
export const AVISO_LIMITE =
  "Recibimos varios intentos de pedido seguidos y por seguridad los pausamos un rato. Vuelva a intentarlo en una hora o escríbanos por WhatsApp y con gusto le ayudamos.";

function llaveSecreta(): string | null {
  // En esta Mac va la llave de PRUEBA de Cloudflare en .env.local y .dev.vars (nunca en el repositorio).
  // Sin llave no se crea ningún pedido, así nunca queda abierto por error.
  return process.env.TURNSTILE_SECRET_KEY?.trim() || null;
}

/** IP del visitante. En Cloudflare llega en «cf-connecting-ip», que el visitante no puede falsificar. */
async function ipDelCliente(): Promise<{ ip: string | null; deCloudflare: boolean }> {
  const h = await headers();
  const cf = h.get("cf-connecting-ip")?.trim();
  if (cf) return { ip: cf, deCloudflare: true };
  // Fuera de Cloudflare (esta Mac con npm run dev): la que pone Next. Publicada, sin ese encabezado no se adivina.
  if (process.env.NODE_ENV !== "production") return { ip: h.get("x-forwarded-for")?.split(",")[0]?.trim() || "local", deCloudflare: false };
  return { ip: null, deCloudflare: false };
}

/** Una conexión de casa con IPv6 tiene millones de direcciones: se cuenta por su bloque (/64), no por dirección. */
function bloqueIp(ip: string): string {
  const v4 = ip.match(/(\d{1,3}\.){3}\d{1,3}$/);
  if (v4) return v4[0];
  if (!ip.includes(":")) return ip;
  const [izq, der = ""] = ip.toLowerCase().split("::");
  const a = izq ? izq.split(":") : [];
  const b = der ? der.split(":") : [];
  const grupos = ip.includes("::") ? [...a, ...Array<string>(Math.max(0, 8 - a.length - b.length)).fill("0"), ...b] : a;
  return `${grupos.slice(0, 4).map((g) => g.replace(/^0+(?=.)/, "")).join(":")}::/64`;
}

/** Correo sin mayúsculas ni «+etiqueta» (juan+1@… y juan+2@… cuentan como el mismo). */
function correoBase(correo: string): string {
  const [usuario = "", dominio = ""] = correo.trim().toLowerCase().split("@");
  return `${usuario.split("+")[0]}@${dominio}`;
}

/**
 * Llave de las huellas (revisión de seguridad del 10-dic-2026, P10): FRENO_SECRET, propia del freno. Mientras no se
 * ponga, una llave derivada de PAYLOAD_SECRET que solo sirve para esto (la del administrador nunca se usa tal cual).
 */
function llaveHuellas(): string {
  const propia = process.env.FRENO_SECRET?.trim();
  if (propia) return propia;
  return createHmac("sha256", String(process.env.PAYLOAD_SECRET)).update("diluvium:freno:huellas").digest("hex");
}

/** En la base no se guarda la IP ni el correo: solo una huella que no se puede revertir sin la llave del servidor. */
function huella(texto: string): string {
  return createHmac("sha256", llaveHuellas()).update(texto).digest("hex").slice(0, 40);
}

/** Valida el token de Turnstile con Cloudflare. Cualquier duda (sin token, sin respuesta, sin llave) es «no». */
async function verificarTurnstile(token: unknown, ip: string | null, accion: string): Promise<boolean> {
  const secreta = llaveSecreta();
  if (!secreta) {
    console.error("[freno] Falta TURNSTILE_SECRET_KEY: la página no crea pedidos hasta que se ponga (docs/despliegue.md)");
    return false;
  }
  const respuesta = typeof token === "string" ? token.trim() : "";
  if (!respuesta || respuesta.length > 2048) return false;
  try {
    const cuerpo = new URLSearchParams({ secret: secreta, response: respuesta });
    if (ip) cuerpo.set("remoteip", ip);
    const r = await fetch(SITEVERIFY, { method: "POST", body: cuerpo, signal: AbortSignal.timeout(8000) });
    if (!r.ok) return false;
    const d = (await r.json()) as { success?: boolean; action?: string; "error-codes"?: string[] };
    if (!d.success) return false;
    // Con la llave real Cloudflare devuelve la acción del widget («pedido»); con la de prueba no viene.
    return !d.action || d.action === accion;
  } catch {
    return false;
  }
}

/**
 * Freno de «crear pedido». Devuelve null si el pedido puede seguir, o el aviso para el cliente si no.
 * El intento se anota solo cuando pasa Turnstile: los robots sin token no escriben nada en la base.
 */
export async function frenarPedido(token: unknown, correo: string): Promise<string | null> {
  const { ip, deCloudflare } = await ipDelCliente();
  if (!(await verificarTurnstile(token, deCloudflare ? ip : null, "pedido"))) return AVISO_VERIFICACION;

  const contadores: { clave: string; limites: { max: number; ventana: number }[] }[] = [
    { clave: huella(`correo:${correoBase(correo)}`), limites: LIMITES.correo },
  ];
  // Publicada siempre llega la IP; si un día faltara, no se junta a todos los clientes en el mismo contador.
  if (ip) contadores.push({ clave: huella(`ip:${bloqueIp(ip)}`), limites: LIMITES.ip });
  else console.warn("[freno] Pedido sin cf-connecting-ip: solo se cuenta por correo");

  const payload = await getPayload({ config });
  const ahora = Date.now();
  for (const { clave, limites } of contadores) {
    for (const { max, ventana } of limites) {
      const { totalDocs } = await payload.count({
        collection: "intentos",
        where: { and: [{ clave: { equals: clave } }, { createdAt: { greater_than: new Date(ahora - ventana).toISOString() } }] },
      });
      if (totalDocs >= max) return AVISO_LIMITE;
    }
  }
  for (const { clave } of contadores) await payload.create({ collection: "intentos", data: { clave, accion: "pedido" } });
  return null;
}
