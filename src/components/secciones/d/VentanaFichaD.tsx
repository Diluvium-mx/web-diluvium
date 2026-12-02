"use client";

// La ficha técnica de D en ventana emergente (dueño, 1-dic-2026): en la página queda solo un botón en su lugar y la tabla
// se abre encima, como la ventana de «¿Cómo medir?». Se cierra con la ✕, con «Cerrar» o tocando fuera.

import { useEffect, useRef, useState, type ReactNode } from "react";
import { IconoTache } from "../landing/piezas";

export function VentanaFichaD({ etiqueta, titulo, boton, cerrar, children }: { etiqueta: string; titulo: string; boton: string; cerrar: string; children: ReactNode }) {
  const ventana = useRef<HTMLDialogElement>(null);
  const [abierta, setAbierta] = useState(false);
  useEffect(() => {
    const d = ventana.current;
    if (abierta && d && !d.open) d.showModal();
  }, [abierta]);
  const salir = () => ventana.current?.close();
  return (
    <>
      <button
        type="button"
        onClick={() => setAbierta(true)}
        aria-haspopup="dialog"
        data-evento="abre_ficha_tecnica"
        className="group flex w-full cursor-pointer items-center gap-4 rounded-2xl border-2 border-[#dde2e8] bg-white p-4 text-left transition-colors hover:border-[#0b2545] md:p-5"
      >
        <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-[#f4f6f8] text-[#0b2545]" aria-hidden="true">
          <svg viewBox="0 0 24 24" className="size-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
            <path d="M14 3v5h5M9 13h6M9 17h6" />
          </svg>
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-[14px] font-bold tracking-[0.06em] text-[#9a6700] uppercase">{etiqueta}</span>
          <span className="block font-titulo text-[20px] leading-tight font-semibold text-[#0b2545]">{titulo}</span>
          <span className="mt-0.5 block text-[16px] font-semibold text-[#0b2545] underline decoration-2 underline-offset-4">{boton}</span>
        </span>
        <svg viewBox="0 0 24 24" className="size-6 shrink-0 text-[#0b2545] transition-transform group-hover:translate-x-0.5" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M9 6l6 6-6 6" />
        </svg>
      </button>
      <dialog
        ref={ventana}
        aria-label={titulo}
        onClose={() => setAbierta(false)}
        onClick={(e) => e.target === e.currentTarget && salir()}
        className="version m-auto max-h-[94dvh] w-[min(94vw,640px)] max-w-none overflow-y-auto rounded-2xl bg-white p-0 text-[#1f2a37] backdrop:bg-black/70"
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#dde2e8] bg-white py-2.5 pr-2 pl-5">
          <h2 className="titulo-version m-0 text-[20px] text-[#0b2545]">{titulo}</h2>
          <button type="button" onClick={salir} aria-label="Cerrar" className="flex size-11 cursor-pointer items-center justify-center rounded-full hover:bg-[#f4f6f8]">
            <IconoTache className="size-6" />
          </button>
        </div>
        <div className="p-4">
          {children}
          <button type="button" onClick={salir} className="mt-4 flex min-h-12 w-full cursor-pointer items-center justify-center rounded-xl border-2 border-[#0b2545] font-titulo text-[16px] font-medium text-[#0b2545] hover:bg-[#f4f6f8]">
            {cerrar}
          </button>
        </div>
      </dialog>
    </>
  );
}
