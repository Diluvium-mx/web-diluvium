"use client";

// Fuente del video de la primera pantalla de B (dueño, 10-dic-2026): las dos fotos y la escena en 3D (d/escena-ola.ts)
// en el cuadro del lienzo, sobre fondo transparente. No corre sola: deja window.pintarHeroB(t) para que
// herramientas/render-hero-b.mjs pinte cada cuadro y lo grabe. Solo la usa /editor/render-hero-b (en esta Mac).

import { useEffect, useRef } from "react";
import { FOTO_COMPUERTA, FOTO_FUNDA, FOTOS, LIENZO, LIENZO_CEL } from "./escena-ola-medidas";

declare global {
  interface Window {
    pintarHeroB?: (t: number) => Promise<boolean>;
    heroBListo?: boolean;
  }
}

export function RenderHeroD({ ancho, cel = false }: { ancho: number; cel?: boolean }) {
  const L = cel ? LIENZO_CEL : LIENZO;
  const anchoL = 1 + L.izquierda + L.derecha;
  const altoL = 1 + L.arriba + L.abajo;
  const lugar = (f: { x: number; y: number; w: number }) => ({
    left: `${((L.izquierda + f.x) / anchoL) * 100}%`,
    top: `${((L.arriba + f.y) / altoL) * 100}%`,
    width: `${(f.w / anchoL) * 100}%`,
  });
  const lienzoRef = useRef<HTMLCanvasElement>(null);
  const fundaRef = useRef<HTMLImageElement>(null);
  const tapaRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const canvas = lienzoRef.current;
    const funda = fundaRef.current;
    const tapa = tapaRef.current;
    if (!canvas || !funda || !tapa) return;
    let vivo = true;
    let quitar = () => {};
    import("./escena-ola").then(async ({ crearEscenaOla }) => {
      if (!vivo) return;
      const escena = crearEscenaOla(canvas, { cel });
      const r = canvas.getBoundingClientRect();
      escena.resize(Math.round(r.width), Math.round(r.height));
      quitar = () => escena.dispose();
      const fotos = [funda, tapa].map((i) => (i.complete ? Promise.resolve() : new Promise((ok) => (i.onload = ok))));
      await Promise.all([escena.listo, ...fotos]);
      window.pintarHeroB = async (t) => {
        const o = escena.cuadro(t);
        canvas.style.opacity = String(o.lienzo);
        funda.style.opacity = String(o.funda);
        funda.style.transform = `translateY(${o.fundaBaja * 100}%)`;
        tapa.style.opacity = String(o.compuerta);
        await new Promise((ok) => requestAnimationFrame(() => requestAnimationFrame(ok)));
        return true;
      };
      window.heroBListo = true;
    });
    return () => {
      vivo = false;
      quitar();
    };
  }, [cel]);

  return (
    <div id="hero-b-cuadro" className="relative" style={{ width: ancho, height: Math.round((ancho * altoL) / anchoL) }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img ref={fundaRef} src={FOTO_FUNDA} alt="" className="absolute h-auto drop-shadow-[0_18px_24px_rgba(11,37,69,0.28)]" style={lugar(FOTOS.funda)} />
      <canvas ref={lienzoRef} className="absolute inset-0 h-full w-full opacity-0" />
      {/* La compuerta va encima del lienzo: al final aparece enfrente de la funda en un solo desvanecido; al inicio se
          va sobre su misma foto pegada en el 3D, así no se nota. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img ref={tapaRef} src={FOTO_COMPUERTA} alt="" className="absolute h-auto drop-shadow-[0_24px_30px_rgba(11,37,69,0.35)]" style={lugar(FOTOS.compuerta)} />
    </div>
  );
}
