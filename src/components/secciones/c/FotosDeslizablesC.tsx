"use client";

// Fotos fijas que se deslizan (dueño, 8-dic-2026): debajo de «Lo que está en juego» (C1-I3) ya no va el carrusel que
// gira de la primera pantalla. Cada foto se ve completa, de lado a lado de la sección, y se cambia deslizando el dedo
// o con las flechas de abajo. La caja es horizontal (16 de ancho por 9 de alto), como las fotos, para que no se
// recorte nada. Se usa también en el título de Nosotros.

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";

type Foto = { src: string; alt: string; estilo?: CSSProperties; marca?: Record<string, string> };

function Flecha({ lado }: { lado: "izq" | "der" }) {
  return (
    <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={lado === "izq" ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"} />
    </svg>
  );
}

export function FotosDeslizablesC({ fotos, etiqueta }: { fotos: Foto[]; etiqueta: string }) {
  const tira = useRef<HTMLDivElement>(null);
  const [actual, setActual] = useState(0);

  useEffect(() => {
    const t = tira.current;
    if (!t) return;
    const alMover = () => setActual(Math.round(t.scrollLeft / t.clientWidth));
    t.addEventListener("scroll", alMover, { passive: true });
    return () => t.removeEventListener("scroll", alMover);
  }, []);

  const ir = (i: number) => {
    const t = tira.current;
    if (!t) return;
    const n = (i + fotos.length) % fotos.length;
    t.scrollTo({ left: n * t.clientWidth, behavior: "smooth" });
  };

  return (
    <div role="region" aria-roledescription="carrusel" aria-label={etiqueta}>
      <div
        ref={tira}
        className="flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain lg:rounded-3xl [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {fotos.map((f, i) => (
          <div key={f.src + i} className="relative aspect-video w-full shrink-0 snap-center" aria-roledescription="foto" aria-label={`${i + 1} de ${fotos.length}`}>
            <Image src={f.src} alt={f.alt} fill sizes="(min-width: 1024px) 600px, 100vw" className="object-cover" style={f.estilo} {...(f.marca ?? {})} />
          </div>
        ))}
      </div>
      <div className="mt-4 flex items-center justify-center gap-5">
        <button type="button" onClick={() => ir(actual - 1)} aria-label="Ver la foto anterior" className="grid size-14 place-items-center rounded-full bg-white text-(--c-tinta) shadow-[0_6px_18px_rgba(0,0,0,0.25)] active:scale-95">
          <Flecha lado="izq" />
        </button>
        <p className="m-0 min-w-[64px] text-center text-[17px] font-semibold" aria-live="polite">
          {actual + 1} de {fotos.length}
        </p>
        <button type="button" onClick={() => ir(actual + 1)} aria-label="Ver la foto siguiente" className="grid size-14 place-items-center rounded-full bg-white text-(--c-tinta) shadow-[0_6px_18px_rgba(0,0,0,0.25)] active:scale-95">
          <Flecha lado="der" />
        </button>
      </div>
    </div>
  );
}
