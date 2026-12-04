"use client";

// La pregunta de cada parte de la portada de E con su flecha naranja (Puente, e/comun.tsx). Dueño, 4-dic-2026
// («Portada 48, 60, 75…»): al tocarla lleva a la parte que la contesta, la que sigue, en lugar de no hacer nada. Baja
// suave (o de golpe si la persona pidió menos movimiento) y deja la parte justo debajo del encabezado fijo.

import type { ReactNode } from "react";

export function PuenteBoton({ children, className }: { children: ReactNode; className: string }) {
  function irALaSiguiente(e: React.MouseEvent<HTMLButtonElement>) {
    const actual = e.currentTarget.closest("[data-seccion]");
    const partes = Array.from(document.querySelectorAll<HTMLElement>("[data-seccion]"));
    const i = actual ? partes.indexOf(actual as HTMLElement) : -1;
    const siguiente = i >= 0 ? partes[i + 1] : undefined;
    if (!siguiente) return;
    const cabecera = document.querySelector("header");
    const alto = cabecera ? Math.max(0, cabecera.getBoundingClientRect().bottom) : 0;
    const quieto = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: siguiente.getBoundingClientRect().top + window.scrollY - alto, behavior: quieto ? "auto" : "smooth" });
  }
  return (
    <button type="button" onClick={irALaSiguiente} data-evento="puente_portada" className={className}>
      {children}
    </button>
  );
}
