"use client";

// Flecha naranja al final de un plegable largo (la ficha técnica) que lleva al plegable que sigue (dueño, 4-dic-2026:
// «cuando se abre Producto 169, la flecha para pasar a 222», porque la tabla 170 es muy larga). Deja el renglón justo
// debajo del encabezado fijo y lo abre; baja de golpe si la persona pidió menos movimiento.

import type { ReactNode } from "react";

export function IrAPliegue({ destino, children }: { destino: string; children: ReactNode }) {
  function ir() {
    const el = document.getElementById(destino);
    if (!el) return;
    // Lo abre de una vez, para que se vea lo que trae.
    if (el instanceof HTMLDetailsElement) el.open = true;
    const cabecera = document.querySelector("header");
    const alto = cabecera ? Math.max(0, cabecera.getBoundingClientRect().bottom) : 0;
    const quieto = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - alto - 8, behavior: quieto ? "auto" : "smooth" });
  }
  return (
    <button
      type="button"
      onClick={ir}
      data-evento="ir_a_pliegue"
      className="mx-auto mt-4 flex min-h-12 cursor-pointer flex-col items-center gap-1 rounded-lg border-0 bg-transparent px-3 py-1 text-center font-titulo text-[18px] leading-snug font-semibold text-[#0b2545]"
    >
      {children}
      <svg viewBox="0 0 24 24" className="size-7 text-[#e08a00] motion-safe:animate-bounce" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
        <path d="M6 9l6 6 6-6" />
      </svg>
    </button>
  );
}
