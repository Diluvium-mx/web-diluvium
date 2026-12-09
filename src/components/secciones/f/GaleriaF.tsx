"use client";

// Galería de la ficha de F (dueño, 9-dic-2026: una sola foto arriba era lo más débil para quien llega directo). Las
// fotos del producto en una fila que se pasa con el dedo o con las flechas, con las miniaturas debajo. La primera
// carga de inmediato; las demás, cuando se acercan.

import Image from "next/image";
import { useRef, useState, type CSSProperties } from "react";

export type FotoGaleriaF = { src: string; alt: string; cubre?: boolean; estilo?: CSSProperties; marca?: Record<string, string> };

export function GaleriaF({ fotos, textos }: { fotos: FotoGaleriaF[]; textos: { anterior: string; siguiente: string; foto: string } }) {
  const fila = useRef<HTMLUListElement>(null);
  const [actual, setActual] = useState(0);
  const ir = (i: number) => {
    const el = fila.current;
    if (!el) return;
    const n = Math.max(0, Math.min(fotos.length - 1, i));
    el.scrollTo({ left: n * el.clientWidth, behavior: "smooth" });
  };
  const flecha =
    "absolute top-1/2 z-[1] hidden size-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/95 text-[#155eeb] shadow-[0_6px_16px_-6px_rgba(11,37,69,0.5)] disabled:opacity-0 md:flex";
  return (
    <div className="min-w-0">
      <div className="relative overflow-hidden rounded-[22px] bg-white shadow-[0_12px_40px_-18px_rgba(11,37,69,0.28)]">
        <ul
          ref={fila}
          onScroll={(e) => setActual(Math.round(e.currentTarget.scrollLeft / Math.max(1, e.currentTarget.clientWidth)))}
          className="m-0 flex snap-x snap-mandatory list-none overflow-x-auto p-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {fotos.map((f, i) => (
            <li key={f.src} className="relative aspect-[4/3] w-full shrink-0 snap-center">
              <Image src={f.src} alt={f.alt} fill priority={i === 0} sizes="(min-width: 768px) 460px, calc(100vw - 32px)" className={f.cubre ? "object-cover" : "object-contain"} style={f.estilo} {...(f.marca ?? {})} />
            </li>
          ))}
        </ul>
        {fotos.length > 1 && (
          <>
            <button type="button" onClick={() => ir(actual - 1)} disabled={actual === 0} aria-label={textos.anterior} className={`${flecha} left-2`}>
              <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
                <path d="M15 6l-6 6 6 6" />
              </svg>
            </button>
            <button type="button" onClick={() => ir(actual + 1)} disabled={actual === fotos.length - 1} aria-label={textos.siguiente} className={`${flecha} right-2`}>
              <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
                <path d="M9 6l6 6-6 6" />
              </svg>
            </button>
            <span className="absolute right-3 bottom-3 rounded-full bg-[#0b2545]/75 px-2.5 py-1 text-[14px] font-bold text-white" aria-hidden="true">
              {actual + 1} / {fotos.length}
            </span>
          </>
        )}
      </div>
      {fotos.length > 1 && (
        <ul className="m-0 mt-2.5 flex list-none gap-2 overflow-x-auto p-0 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {fotos.map((f, i) => (
            <li key={f.src} className="shrink-0">
              <button
                type="button"
                onClick={() => ir(i)}
                aria-label={`${textos.foto} ${i + 1}`}
                aria-current={i === actual}
                className={`relative block size-[58px] cursor-pointer overflow-hidden rounded-[12px] border-2 bg-white ${i === actual ? "border-[#155eeb]" : "border-[#dbe6f5]"}`}
              >
                <Image src={f.src} alt="" fill sizes="58px" className="object-cover" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
