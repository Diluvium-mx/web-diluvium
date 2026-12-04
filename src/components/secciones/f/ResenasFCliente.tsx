"use client";

// La fila de reseñas de «f-resenas»: se desliza con el dedo y con las flechas (una tarjeta a la vez en el celular,
// cuatro en la computadora). Cada texto largo se corta y se abre con «Leer más».

import { useEffect, useRef, useState } from "react";
import { EstrellasF } from "./comun";

type Resena = { id: string; nombre: string; estrellas: number; texto: string };

function Tarjeta({ r, textos }: { r: Resena; textos: { leerMas: string; leerMenos: string; origen: string } }) {
  const [abierta, setAbierta] = useState(false);
  const larga = r.texto.length > 190;
  return (
    <article className="flex h-full flex-col rounded-[20px] border border-[#e3ebf6] bg-white p-5">
      <EstrellasF n={r.estrellas} />
      <p className={`m-0 mt-3 flex-1 text-[17px] leading-[1.55] text-[#1f2a37] ${larga && !abierta ? "line-clamp-6" : ""}`}>{r.texto}</p>
      {larga && (
        <button type="button" onClick={() => setAbierta(!abierta)} className="mt-1 cursor-pointer self-start py-1 text-[16px] font-bold text-[#155eeb]">
          {abierta ? textos.leerMenos : textos.leerMas}
        </button>
      )}
      <div className="mt-4 flex items-center gap-3 border-t border-[#eef2f8] pt-4">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#2b8ce6] font-titulo text-[17px] font-bold text-white" aria-hidden="true">
          {r.nombre.charAt(0).toUpperCase()}
        </span>
        <span className="leading-tight">
          <strong className="block text-[16px] text-[#0b2545]">{r.nombre}</strong>
          <span className="text-[14px] text-[#5b6b80]">{textos.origen}</span>
        </span>
      </div>
    </article>
  );
}

export function ResenasFCliente({ resenas, textos }: { resenas: Resena[]; textos: { leerMas: string; leerMenos: string; origen: string; anterior: string; siguiente: string } }) {
  const fila = useRef<HTMLUListElement>(null);
  const [orilla, setOrilla] = useState({ inicio: true, fin: false });
  useEffect(() => {
    const f = fila.current;
    if (!f) return;
    const revisar = () => setOrilla({ inicio: f.scrollLeft < 8, fin: f.scrollLeft + f.clientWidth > f.scrollWidth - 8 });
    revisar();
    f.addEventListener("scroll", revisar, { passive: true });
    window.addEventListener("resize", revisar);
    return () => {
      f.removeEventListener("scroll", revisar);
      window.removeEventListener("resize", revisar);
    };
  }, []);
  const mover = (lado: 1 | -1) => {
    const f = fila.current;
    const tarjeta = f?.querySelector("li");
    if (f && tarjeta) f.scrollBy({ left: lado * (tarjeta.clientWidth + 16), behavior: "smooth" });
  };
  const flecha = "flex size-12 cursor-pointer items-center justify-center rounded-full border border-[#cfe0fa] bg-white text-[#155eeb] hover:bg-[#eef5ff] disabled:cursor-default disabled:opacity-35";
  return (
    <div className="mt-8">
      <ul ref={fila} className="m-0 -mx-4 flex snap-x snap-mandatory list-none gap-4 overflow-x-auto scroll-smooth px-4 pb-2 [scrollbar-width:none] sm:mx-0 sm:px-0 [&::-webkit-scrollbar]:hidden">
        {resenas.map((r) => (
          <li key={r.id} className="w-[86%] shrink-0 snap-start sm:w-[calc((100%-16px)/2)] lg:w-[calc((100%-48px)/4)]">
            <Tarjeta r={r} textos={textos} />
          </li>
        ))}
      </ul>
      <div className="mt-5 flex justify-center gap-3">
        <button type="button" onClick={() => mover(-1)} disabled={orilla.inicio} className={flecha} aria-label={textos.anterior}>
          <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
            <path d="M15 6l-6 6 6 6" />
          </svg>
        </button>
        <button type="button" onClick={() => mover(1)} disabled={orilla.fin} className={flecha} aria-label={textos.siguiente}>
          <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
            <path d="M9 6l6 6-6 6" />
          </svg>
        </button>
      </div>
    </div>
  );
}
