"use client";

// La luz de los pasos de C (dueño, 11-dic-2026, como la de A en Mapa 28-32-36-40, c/PasosAvanceC): una luz amarilla
// corre por la línea de un número al siguiente siguiendo al dedo. Avanza cuando la persona baja la página y regresa
// cuando sube; cada número se enciende (amarillo con el número azul) cuando la luz lo alcanza. Es propia de C porque
// sus pasos se acomodan en fila desde «lg» (no desde «md» como los de A) y su línea es un tramo por paso en las dos
// formas: en el celular y la tableta, de arriba abajo, con el centro de la pantalla; en la computadora, de lado, mientras
// la sección cruza la pantalla. Usa las mismas marcas que A (data-paso-numero, data-paso-tramo). Se cambian los estilos
// directo, una vez por cuadro, sin volver a dibujar React.

import { useEffect, useRef, type ReactNode } from "react";

const limitar = (v: number) => Math.min(1, Math.max(0, v));

export function PasosLuzE({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const caja = ref.current;
    if (!caja) return;
    let cuadro = 0;
    const pintar = () => {
      cuadro = 0;
      const numeros = [...caja.querySelectorAll<HTMLElement>("[data-paso-numero]")];
      const tramos = [...caja.querySelectorAll<HTMLElement>("[data-paso-tramo]")];
      if (window.matchMedia("(min-width: 1024px)").matches) {
        const r = caja.getBoundingClientRect();
        const inicio = window.innerHeight * 0.9;
        const fin = window.innerHeight * 0.2;
        const avance = limitar((inicio - r.top) / (inicio - fin));
        const n = Math.max(1, numeros.length - 1);
        numeros.forEach((el, i) => el.toggleAttribute("data-encendido", avance > 0 && avance >= i / n - 0.001));
        tramos.forEach((t, i) => {
          t.style.transform = `scaleX(${limitar(avance * n - i)})`;
        });
        return;
      }
      const centro = window.innerHeight * 0.55;
      const tops = numeros.map((el) => {
        const r = el.getBoundingClientRect();
        return r.top + r.height / 2;
      });
      numeros.forEach((el, i) => el.toggleAttribute("data-encendido", tops[i] <= centro));
      tramos.forEach((t, i) => {
        const a = tops[i];
        const b = tops[i + 1];
        t.style.transform = `scaleY(${a === undefined || b === undefined || b === a ? 0 : limitar((centro - a) / (b - a))})`;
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
    <div ref={ref} className="mt-8">
      {children}
    </div>
  );
}
