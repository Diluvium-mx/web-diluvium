"use client";

// Foto que se abre en grande al tocarla (dueño, 9-dic-2026: en la tabla de comparación, las fotos de los sacos de
// arena y de las tablas de madera). Lleva una lupa chica en la esquina para que se entienda que se puede abrir.
// Pieza compartida de A, B y C.

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { IconoTache } from "../landing/piezas";

function Lupa() {
  return (
    <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true" focusable="false">
      <circle cx="10.5" cy="10.5" r="6" />
      <path d="M15 15l5 5M10.5 8v5M8 10.5h5" />
    </svg>
  );
}

function Ventana({ src, nombre, cerrar }: { src: string; nombre: string; cerrar: () => void }) {
  const caja = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    caja.current?.showModal();
  }, []);
  return (
    <dialog ref={caja} onClose={cerrar} aria-label={nombre} className="m-auto w-[min(92vw,640px)] max-w-none overflow-visible bg-transparent p-0 backdrop:bg-black/80" onClick={(e) => e.target === caja.current && caja.current?.close()}>
      <button type="button" onClick={() => caja.current?.close()} className="mb-3 ml-auto flex h-12 cursor-pointer items-center gap-2 rounded-xl bg-white px-4 text-[17px] font-semibold text-[#0d3466]">
        <IconoTache className="size-6" />
        Cerrar
      </button>
      <div className="overflow-hidden rounded-3xl bg-white p-3">
        {/* eslint-disable-next-line @next/next/no-img-element -- foto en grande, se baja solo al abrirla */}
        <img src={src} alt={nombre} className="block h-auto max-h-[70dvh] w-full object-contain" />
        <p className="m-0 mt-2 text-center font-titulo text-[20px] font-bold text-[#0d3466]">{nombre}</p>
      </div>
    </dialog>
  );
}

/** Foto que llena su columna en la tabla (diseño T4, 9-dic-2026), con una lupa chica y discreta. */
export function FotoAmpliableCD({ src, nombre, className = "", marca }: { src: string; nombre: string; className?: string; marca?: Record<string, string> }) {
  const [abierta, setAbierta] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setAbierta(true)} aria-label={`Ver en grande la foto de ${nombre.toLowerCase()}`} className={`group relative block cursor-zoom-in overflow-hidden ${className}`} data-evento="foto_comparacion">
        <Image src={src} alt="" fill sizes="(min-width: 768px) 220px, 30vw" className="object-cover transition-transform duration-300 group-hover:scale-105" {...marca} />
        <span className="absolute right-1 bottom-1 flex size-6 items-center justify-center rounded-full bg-black/45 text-white [&_svg]:size-3.5">
          <Lupa />
        </span>
      </button>
      {abierta && <Ventana src={src} nombre={nombre} cerrar={() => setAbierta(false)} />}
    </>
  );
}
