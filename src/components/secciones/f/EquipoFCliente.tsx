"use client";

// La foto con puntos de «f-equipo»: cada punto azul late; al tocarlo se abre su tarjeta con el nombre y el texto de esa
// parte de la compuerta (y se cierra al tocarlo otra vez o al tocar otro).

import Image from "next/image";
import { useState, type CSSProperties } from "react";

type Punto = { id: string; x: number; y: number; titulo: string; texto: string };

export function EquipoFCliente({ foto, alt, estilo, marca, ayuda, puntos }: { foto: string; alt: string; estilo?: CSSProperties; marca?: Record<string, string>; ayuda: string; puntos: Punto[] }) {
  const [abierto, setAbierto] = useState<string | null>(null);
  const elegido = puntos.find((p) => p.id === abierto);
  return (
    <div className="relative mx-auto w-full max-w-[560px] rounded-[28px] bg-[#eef5ff] p-3 sm:p-4">
      <div className="relative aspect-square overflow-hidden rounded-[22px] bg-white">
        {foto && <Image src={foto} alt={alt} fill sizes="(min-width: 1024px) 540px, calc(100vw - 56px)" className="object-contain p-4" style={estilo} {...marca} />}
        {puntos.map((p, i) => (
          <button
            key={p.id}
            type="button"
            data-pieza={p.id}
            data-evento="toca_punto"
            onClick={() => setAbierto(abierto === p.id ? null : p.id)}
            aria-expanded={abierto === p.id}
            aria-label={p.titulo}
            className="absolute flex size-11 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center"
            style={{ left: `${p.x}%`, top: `${p.y}%` }}
          >
            <span className={`absolute inset-1.5 rounded-full bg-[#155eeb]/35 ${abierto === p.id ? "" : "motion-safe:animate-ping"}`} style={{ animationDelay: `${i * 0.35}s`, animationDuration: "2.2s" }} />
            <span className={`relative flex size-7 items-center justify-center rounded-full border-[3px] border-white text-[13px] font-bold text-white shadow-md ${abierto === p.id ? "bg-[#0b2545]" : "bg-[#155eeb]"}`}>{i + 1}</span>
          </button>
        ))}
        {elegido && (
          <div
            role="status"
            className="absolute right-3 bottom-3 left-3 rounded-2xl bg-white p-4 shadow-[0_14px_36px_-12px_rgba(11,37,69,0.5)] sm:right-auto sm:max-w-[320px]"
          >
            <p className="m-0 font-titulo text-[18px] font-black text-[#0b2545]">{elegido.titulo}</p>
            {elegido.texto && <p className="m-0 mt-1 text-[16px] leading-[1.5] text-[#3b4a5e]">{elegido.texto}</p>}
          </div>
        )}
      </div>
      {ayuda && !elegido && (
        <p className="m-0 mt-3 inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-[15px] font-semibold text-[#3b4a5e] shadow-sm">
          <svg viewBox="0 0 24 24" className="size-4 text-[#155eeb]" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true" focusable="false">
            <circle cx="12" cy="12" r="8" />
            <circle cx="12" cy="12" r="2.5" fill="currentColor" />
          </svg>
          {ayuda}
        </p>
      )}
    </div>
  );
}
