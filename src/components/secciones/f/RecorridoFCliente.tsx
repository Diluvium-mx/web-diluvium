"use client";

// El recorrido de «f-recorrido»: la línea de etapas se toca (o se avanza con los botones). La primera etapa lleva una
// gota y la última una palomita, como en Bebbia; las de en medio, su número.

import Image from "next/image";
import { useState, type CSSProperties } from "react";

type Etapa = { id: string; nombre: string; etiqueta: string; titulo: string; texto: string; foto: string; alt: string; estilo?: CSSProperties; marca?: Record<string, string> };

export function RecorridoFCliente({ etapas, textos }: { etapas: Etapa[]; textos: { anterior: string; empezar: string; siguiente: string; otraVez: string } }) {
  const [i, setI] = useState(0);
  const e = etapas[i];
  if (!e) return null;
  const ultima = etapas.length - 1;
  const marca = (n: number) => {
    if (n === 0)
      return (
        <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden="true" focusable="false">
          <path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z" />
        </svg>
      );
    if (n === ultima)
      return (
        <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
          <path d="M5 12.5l4.5 4.5L19 7.5" />
        </svg>
      );
    return n;
  };
  return (
    <div className="mt-8 rounded-[28px] bg-[#eef5ff] p-4 sm:p-7 lg:p-9">
      <ol className="relative m-0 -mx-1 flex list-none justify-between overflow-x-auto p-0 px-1 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <span aria-hidden="true" className="absolute top-[22px] right-6 left-6 h-[3px] rounded-full bg-[#d3e2f6]" />
        <span aria-hidden="true" className="absolute top-[22px] left-6 h-[3px] rounded-full bg-[#155eeb] transition-[width] duration-500" style={{ width: `calc((100% - 48px) * ${ultima ? i / ultima : 0})` }} />
        {etapas.map((x, n) => (
          <li key={x.id} data-pieza={x.id} className="relative z-[1] flex min-w-[64px] flex-1 flex-col items-center">
            <button
              type="button"
              onClick={() => setI(n)}
              aria-current={n === i ? "step" : undefined}
              aria-label={x.nombre || x.titulo}
              className={`flex size-11 cursor-pointer items-center justify-center rounded-full border-2 font-titulo text-[15px] font-bold transition-colors ${
                n === i ? "border-[#155eeb] bg-[#155eeb] text-white ring-4 ring-[#155eeb]/20" : n < i ? "border-[#155eeb] bg-white text-[#155eeb]" : "border-[#d3e2f6] bg-white text-[#7a8ba1]"
              }`}
            >
              {marca(n)}
            </button>
            <span className={`mt-2 hidden text-center text-[14px] leading-tight font-semibold sm:block ${n === i ? "text-[#0b2545]" : "text-[#7a8ba1]"}`}>{x.nombre}</span>
          </li>
        ))}
      </ol>
      <div className="mt-7 grid items-center gap-6 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] md:gap-10">
        <div className="relative mx-auto aspect-square w-[min(72vw,300px)] overflow-hidden rounded-full border-[6px] border-white bg-white shadow-[0_18px_40px_-20px_rgba(11,37,69,0.5)]">
          {e.foto && <Image key={e.id} src={e.foto} alt={e.alt} fill sizes="300px" className="object-cover motion-safe:animate-[aparecer_0.4s_ease-out]" style={e.estilo} {...e.marca} />}
        </div>
        <div>
          <div className="rounded-[22px] bg-white p-5 sm:p-6" aria-live="polite">
            {e.etiqueta && <p className="m-0 text-[15px] font-bold text-[#2b8ce6]">{e.etiqueta}</p>}
            <h3 className="m-0 mt-1 font-titulo text-[22px] leading-tight font-black text-[#0b2545]">{e.titulo}</h3>
            {e.texto && <p className="m-0 mt-2 text-[17px] leading-[1.55] text-[#3b4a5e]">{e.texto}</p>}
          </div>
          <div className="mt-4 flex gap-3">
            <button
              type="button"
              onClick={() => setI(Math.max(0, i - 1))}
              disabled={i === 0}
              className="inline-flex min-h-12 cursor-pointer items-center rounded-full border-2 border-[#cfe0fa] bg-white px-5 font-titulo text-[16px] font-bold text-[#0b2545] disabled:cursor-default disabled:opacity-40"
            >
              {textos.anterior}
            </button>
            <button
              type="button"
              onClick={() => setI(i === ultima ? 0 : i + 1)}
              className="inline-flex min-h-12 flex-1 cursor-pointer items-center justify-center rounded-full border-2 border-[#155eeb] bg-white px-5 font-titulo text-[16px] font-bold text-[#155eeb] hover:bg-[#155eeb] hover:text-white sm:flex-none"
            >
              {i === 0 ? textos.empezar : i === ultima ? textos.otraVez : textos.siguiente}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
