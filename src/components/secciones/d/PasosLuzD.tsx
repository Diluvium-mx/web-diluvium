"use client";

// La luz que recorre la línea de pasos de B (dueño, 11-dic-2026, como la de los pasos 28-32-36-40 de A, c/PasosAvanceC).
// Sigue al dedo: avanza cuando la persona baja la página y regresa cuando sube. Cada tramo de línea entre dos pasos se
// llena de amarillo mientras el centro de la pantalla va de un círculo al siguiente, con un punto que brilla en la
// punta, y cada círculo se enciende cuando el centro de la pantalla lo pasa. La línea de B es vertical en celular y en
// computadora, por eso es una pieza propia y no la de A (que en computadora llena una línea de ola en fila).
// Marcas: data-paso-numero (el círculo), data-paso-tramo (el relleno del tramo), data-paso-luz (el punto de la punta).
// Se cambian los estilos directo (sin volver a dibujar React) una vez por cuadro.

import { useEffect, useRef, type ReactNode } from "react";

const limitar = (v: number) => Math.min(1, Math.max(0, v));

export function PasosLuzD({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const caja = ref.current;
    if (!caja) return;
    let cuadro = 0;
    const pintar = () => {
      cuadro = 0;
      const numeros = [...caja.querySelectorAll<HTMLElement>("[data-paso-numero]")];
      const tramos = [...caja.querySelectorAll<HTMLElement>("[data-paso-tramo]")];
      const centro = window.innerHeight * 0.55;
      const centros = numeros.map((n) => {
        const r = n.getBoundingClientRect();
        return r.top + r.height / 2;
      });
      numeros.forEach((n, i) => n.toggleAttribute("data-encendido", (centros[i] ?? Infinity) <= centro));
      tramos.forEach((t, i) => {
        const a = centros[i];
        const b = centros[i + 1];
        const p = a === undefined || b === undefined || b === a ? 0 : limitar((centro - a) / (b - a));
        t.style.height = `${p * 100}%`;
        t.toggleAttribute("data-moviendo", p > 0 && p < 1);
      });
    };
    const pedir = () => {
      if (!cuadro) cuadro = requestAnimationFrame(pintar);
    };
    pintar();
    window.addEventListener("scroll", pedir, { passive: true });
    window.addEventListener("resize", pedir);
    return () => {
      window.removeEventListener("scroll", pedir);
      window.removeEventListener("resize", pedir);
      if (cuadro) cancelAnimationFrame(cuadro);
    };
  }, []);
  return <div ref={ref}>{children}</div>;
}
