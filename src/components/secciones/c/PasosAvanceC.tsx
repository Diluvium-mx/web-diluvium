"use client";

// La luz de los pasos 1 a 4 de A (Mapa 28, 32, 36 y 40) sigue al dedo (dueño, 11-dic-2026: «parece una animación
// predeterminada»). Ya no da vueltas sola cada 6 s: avanza cuando la persona baja la página y regresa cuando sube.
// En el celular cada tramo de línea se llena mientras el centro de la pantalla va de un número al siguiente, y cada
// número se enciende en naranja cuando el centro de la pantalla lo pasa. En la computadora la línea de ola se llena
// de izquierda a derecha mientras la sección cruza la pantalla, y cada número se enciende cuando la línea lo alcanza.
// Se cambian los estilos directo (sin volver a dibujar React) una vez por cuadro.

import { useEffect, useRef, type ReactNode } from "react";

const limitar = (v: number) => Math.min(1, Math.max(0, v));

export function PasosAvanceC({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const caja = ref.current;
    if (!caja) return;
    let cuadro = 0;
    const pintar = () => {
      cuadro = 0;
      const numeros = [...caja.querySelectorAll<HTMLElement>("[data-paso-numero]")];
      const tramos = [...caja.querySelectorAll<HTMLElement>("[data-paso-tramo]")];
      const linea = caja.querySelector<SVGPathElement>("[data-paso-linea]");
      const centro = window.innerHeight * 0.55;
      const enFila = window.matchMedia("(min-width: 768px)").matches;
      if (enFila) {
        // La línea empieza cuando los pasos asoman por abajo y termina cuando su parte de arriba llega al encabezado.
        const r = caja.getBoundingClientRect();
        const inicio = window.innerHeight * 0.92;
        const fin = window.innerHeight * 0.12;
        const avance = limitar((inicio - r.top) / (inicio - fin));
        linea?.style.setProperty("stroke-dashoffset", String(1 - avance));
        numeros.forEach((n, i) => n.toggleAttribute("data-encendido", avance > 0 && avance >= (numeros.length > 1 ? i / (numeros.length - 1) : 0) - 0.001));
        return;
      }
      const tops = numeros.map((n) => {
        const r = n.getBoundingClientRect();
        return r.top + r.height / 2;
      });
      numeros.forEach((n, i) => n.toggleAttribute("data-encendido", tops[i] <= centro));
      tramos.forEach((t, i) => {
        const a = tops[i];
        const b = tops[i + 1];
        const p = a === undefined || b === undefined || b === a ? 0 : limitar((centro - a) / (b - a));
        t.style.transform = `scaleY(${p})`;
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
  return (
    <div ref={ref} className="relative mt-8 md:mt-10">
      {children}
    </div>
  );
}
