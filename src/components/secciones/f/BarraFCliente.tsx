"use client";

// Sección «f-barra»: la barra flotante de abajo de Bebbia (docs/estudio-bebbia.md › 15). Una pastilla azul marino con
// el precio, el de antes, una línea de la oferta y el botón azul; con tache para cerrarla (se queda cerrada en esa
// visita). Aparece cuando la primera pantalla ya quedó arriba. En el configurador (la ficha) no sale, porque ahí el
// precio ya va arriba.

import { useEffect, useState } from "react";
import { IconoTache } from "../landing/piezas";

type TextosBarra = { tipo: string; price_text: string; before_text: string; text: string; button_link: string; button_text: string; close_text: string };

export function BarraFCliente(a: TextosBarra) {
  const [ver, setVer] = useState(false);
  const [cerrada, setCerrada] = useState(false);
  useEffect(() => {
    if (sessionStorage.getItem("f-barra-cerrada") === "1" || document.querySelector("[data-configurador]")) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- se lee una vez al abrir
      setCerrada(true);
      return;
    }
    const revisar = () => setVer(window.scrollY > window.innerHeight * 0.8);
    revisar();
    window.addEventListener("scroll", revisar, { passive: true });
    return () => window.removeEventListener("scroll", revisar);
  }, []);
  if (cerrada) return null;
  return (
    <div
      data-seccion={a.tipo}
      className={`fixed inset-x-3 bottom-3 z-30 mx-auto max-w-[640px] transition-all duration-300 ${ver ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"}`}
    >
      <div className="flex items-center gap-3 rounded-[22px] bg-[#0b2545] py-2.5 pr-2.5 pl-4 text-white shadow-[0_18px_40px_-14px_rgba(11,37,69,0.7)] sm:rounded-full sm:pl-6">
        <div className="min-w-0 flex-1 leading-tight">
          {a.price_text && (
            <p className="m-0 flex flex-wrap items-baseline gap-x-2">
              <strong className="font-titulo text-[22px] font-black text-[#ffd34d]">{a.price_text}</strong>
              {a.before_text && <s className="text-[14px] text-white/60">{a.before_text}</s>}
            </p>
          )}
          {a.text && <p className={`m-0 ${a.price_text ? "mt-0.5 truncate text-[14px] text-white/85" : "font-titulo text-[16px] leading-snug font-bold text-white"}`}>{a.text}</p>}
        </div>
        <a href={a.button_link || "/products/compuerta-anti-inundaciones"} data-evento="boton_portada" className="inline-flex min-h-12 shrink-0 items-center rounded-full bg-[#155eeb] px-5 font-titulo text-[16px] font-bold text-white no-underline hover:bg-[#0f4fd0]">
          {a.button_text || "Comprar"}
        </a>
        <button
          type="button"
          onClick={() => {
            sessionStorage.setItem("f-barra-cerrada", "1");
            setCerrada(true);
          }}
          className="flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-white/10 hover:bg-white/20"
          aria-label={a.close_text || "Cerrar"}
        >
          <IconoTache className="size-4" />
        </button>
      </div>
    </div>
  );
}
