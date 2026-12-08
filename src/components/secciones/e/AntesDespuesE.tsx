"use client";

// Antes y después que se cambia con dos botones (dueño, 8-dic-2026: la portada de E, nueva y distinta de C y D). Una
// sola foto grande; arriba, «Sin compuerta» y «Con Diluvium». Al tocar uno, la foto cambia con un desvanecido. Empieza
// en «Con Diluvium» y, mientras la persona no toque nada, se alterna sola cada 3.5 segundos (menos si pidió menos
// movimiento). No se desliza una sobre otra porque las dos fotos no tienen el mismo encuadre.

import Image from "next/image";
import { useEffect, useState, type CSSProperties } from "react";

type Foto = { src: string; alt: string; etiqueta: string; estilo?: CSSProperties; marca?: Record<string, string> };

export function AntesDespuesE({ antes, despues }: { antes: Foto; despues: Foto }) {
  const [conCompuerta, setConCompuerta] = useState(true);
  const [tocado, setTocado] = useState(false);
  useEffect(() => {
    if (tocado || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setConCompuerta((v) => !v), 3500);
    return () => window.clearInterval(id);
  }, [tocado]);
  const elegir = (v: boolean) => {
    setTocado(true);
    setConCompuerta(v);
  };
  const boton = (activo: boolean, color: string) =>
    `flex min-h-12 flex-1 cursor-pointer items-center justify-center rounded-full border-0 px-3 font-titulo text-[16px] font-bold transition-colors md:text-[17px] ${activo ? `${color} text-white shadow-[0_6px_16px_-8px_rgba(0,0,0,0.5)]` : "bg-transparent text-[#0b2545]"}`;
  return (
    <div>
      <div role="group" aria-label="Comparar" className="flex gap-1 rounded-full bg-white p-1 ring-1 ring-[#dde2e8]">
        <button type="button" aria-pressed={!conCompuerta} onClick={() => elegir(false)} className={boton(!conCompuerta, "bg-[#b42318]")}>
          {antes.etiqueta}
        </button>
        <button type="button" aria-pressed={conCompuerta} onClick={() => elegir(true)} className={boton(conCompuerta, "bg-[#15803d]")}>
          {despues.etiqueta}
        </button>
      </div>
      <div className="relative mt-3 aspect-[4/5] overflow-hidden rounded-2xl bg-[#0b2545] md:aspect-[4/3]">
        {[
          { f: antes, ver: !conCompuerta },
          { f: despues, ver: conCompuerta },
        ].map(({ f, ver }) => (
          <Image
            key={f.src}
            src={f.src}
            alt={f.alt}
            fill
            sizes="(min-width: 1024px) 620px, calc(100vw - 32px)"
            aria-hidden={!ver}
            className={`object-cover transition-opacity duration-700 ${ver ? "opacity-100" : "opacity-0"}`}
            style={f.estilo}
            {...f.marca}
          />
        ))}
        <span className={`absolute bottom-3 left-3 rounded-full px-3 py-1 text-[14px] font-bold tracking-wide text-white uppercase ${conCompuerta ? "bg-[#15803d]" : "bg-[#b42318]"}`}>
          {conCompuerta ? despues.etiqueta : antes.etiqueta}
        </span>
      </div>
    </div>
  );
}
