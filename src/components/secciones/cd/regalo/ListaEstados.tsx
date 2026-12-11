"use client";

import { useEffect, useId, useRef, useState } from "react";
import { ESTADOS, type ClaveEstado } from "./estados";

// La lista de los 32 estados de la ventana del regalo, con el diseño de cada versión (dueño, 11-dic-2026: «que no salga
// la lista del teléfono»). Solo se abre cuando no se supo dónde vive la persona («¿En qué estado vive? Elíjalo»):
// cubre la tarjeta, arriba lleva un buscador («Escriba su estado») y abajo los estados en botones grandes (44 px o más)
// que se tocan con el dedo o el ratón. Se cierra con la X, con Esc o al elegir uno.

/** Quita acentos y mayúsculas para buscar: «mexico» encuentra «México» y «Estado de México». */
const sencillo = (t: string) =>
  t
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .trim();

export function ListaEstados({ elegido, alElegir, alCerrar }: { elegido: ClaveEstado | null; alElegir: (clave: ClaveEstado) => void; alCerrar: () => void }) {
  const id = useId();
  const [busca, setBusca] = useState("");
  const buscador = useRef<HTMLInputElement>(null);
  const caja = useRef<HTMLDivElement>(null);
  const lista = ESTADOS.filter((e) => sencillo(e.nombre).includes(sencillo(busca)));

  useEffect(() => {
    // Con ratón se puede escribir de una vez; en el celular no se abre el teclado solo (taparía la lista).
    if (window.matchMedia("(pointer: fine)").matches) buscador.current?.focus({ preventScroll: true });
    else caja.current?.focus({ preventScroll: true });
  }, []);

  return (
    <div
      ref={caja}
      role="dialog"
      aria-labelledby={`${id}-titulo`}
      tabIndex={-1}
      onKeyDown={(e) => {
        if (e.key !== "Escape") return;
        // Esc cierra solo la lista, no la ventana.
        e.preventDefault();
        e.stopPropagation();
        alCerrar();
      }}
      className="r-lista r-claro absolute inset-0 z-[5] flex flex-col p-3.5 outline-none md:p-5"
    >
      <div className="flex items-center gap-2 pr-12">
        <h3 id={`${id}-titulo`} className="r-titulo m-0 text-[21px] leading-tight md:text-[23px]">
          ¿En qué estado vive?
        </h3>
      </div>
      <button type="button" onClick={alCerrar} aria-label="Cerrar la lista" className="r-cerrar absolute top-2 right-2 z-[3]">
        <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true" focusable="false">
          <path d="M6 6l12 12M18 6L6 18" />
        </svg>
      </button>
      <label className="relative mt-3 block">
        <span className="sr-only">Escriba su estado</span>
        <svg viewBox="0 0 24 24" className="pointer-events-none absolute top-1/2 left-3.5 size-5 -translate-y-1/2 text-(--r-suave)" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true" focusable="false">
          <circle cx="11" cy="11" r="6.5" />
          <path d="M16 16l4.5 4.5" />
        </svg>
        <input
          ref={buscador}
          type="search"
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
          placeholder="Escriba su estado"
          autoComplete="off"
          enterKeyHint="search"
          aria-controls={`${id}-lista`}
          onKeyDown={(e) => {
            if (e.key === "Enter" && lista.length === 1) alElegir(lista[0].clave);
          }}
          className="r-campo pl-11!"
        />
      </label>
      <ul id={`${id}-lista`} className="r-lista-estados m-0 mt-2.5 grid min-h-0 flex-1 list-none content-start gap-1.5 overflow-y-auto overscroll-contain p-0.5 sm:grid-cols-2">
        {lista.map((e) => (
          <li key={e.clave}>
            <button type="button" onClick={() => alElegir(e.clave)} aria-current={e.clave === elegido} className="r-estado">
              {e.nombre}
            </button>
          </li>
        ))}
        {!lista.length && <li className="px-1 py-2 text-[16px] text-(--r-suave)">No encontramos «{busca}». Revise cómo lo escribió.</li>}
      </ul>
    </div>
  );
}
