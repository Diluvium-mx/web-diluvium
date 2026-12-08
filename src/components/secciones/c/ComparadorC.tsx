"use client";

// Propuesta 2 de «Antes y después» (c-resultado, dueño 8-dic-2026: fotos más grandes). Una sola foto grande: la misma
// entrada sin compuerta y con Diluvium, una encima de la otra, con una barra que se arrastra de lado. Se mueve con el
// dedo, con el ratón o con las flechas del teclado (es un control deslizante de verdad, con su nombre para el lector).

import Image from "next/image";
import { useState } from "react";

export function ComparadorC({
  antes,
  despues,
  altAntes,
  altDespues,
  letreroAntes,
  letreroDespues,
}: {
  antes: string;
  despues: string;
  altAntes: string;
  altDespues: string;
  letreroAntes: string;
  letreroDespues: string;
}) {
  const [corte, setCorte] = useState(50);
  return (
    <div className="-mx-(--margen-version) mt-6 md:mx-auto md:max-w-[640px]">
      <div className="relative aspect-[3/4] touch-pan-y overflow-hidden bg-[#0d3466] select-none md:rounded-3xl">
        <Image src={despues} alt={altDespues} fill sizes="(min-width: 768px) 640px, 100vw" className="object-cover" />
        <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - corte}% 0 0)` }}>
          <Image src={antes} alt={altAntes} fill sizes="(min-width: 768px) 640px, 100vw" className="object-cover" />
        </div>
        {letreroAntes && <span className="absolute top-3 left-3 rounded-full bg-[#9b1c1c] px-3.5 py-2 text-[17px] leading-none font-bold text-white">{letreroAntes}</span>}
        {letreroDespues && <span className="absolute top-3 right-3 rounded-full bg-[#14632f] px-3.5 py-2 text-[17px] leading-none font-bold text-white">{letreroDespues}</span>}
        {/* La barra y su agarradera. */}
        <div className="pointer-events-none absolute inset-y-0 w-1 -translate-x-1/2 bg-white shadow-[0_0_12px_rgba(0,0,0,0.5)]" style={{ left: `${corte}%` }}>
          <span className="absolute top-1/2 left-1/2 flex size-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[#0d3466] shadow-[0_8px_20px_-6px_rgba(0,0,0,0.6)]">
            <svg viewBox="0 0 24 24" className="size-8" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
              <path d="M9 6l-6 6 6 6M15 6l6 6-6 6" />
            </svg>
          </span>
        </div>
        <input
          type="range"
          min={0}
          max={100}
          value={corte}
          onChange={(e) => setCorte(Number(e.target.value))}
          aria-label="Mover la barra entre sin compuerta y con Diluvium"
          className="absolute inset-0 size-full cursor-ew-resize opacity-0"
        />
      </div>
      <p className="m-0 mt-3 px-(--margen-version) text-center text-[17px] font-semibold text-(--c-suave) md:px-0">Mueva la barra de lado para ver el antes y el después</p>
    </div>
  );
}
