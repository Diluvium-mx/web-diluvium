"use client";

// Tamaños del paso 2 de la portada de E (dueño, 8-dic-2026, Mapa 286–290). Tocar un tamaño ya no lleva directo a la
// ficha: lo marca y, en el hueco de abajo a la derecha (junto al último tamaño), sale un recuadro que dice cuál eligió,
// con el botón para ir a verla con ese tamaño ya elegido. Antes de elegir, ese hueco invita a tocar uno.

import { useState } from "react";

type Tamano = { id: string | number; nombre: string; medidas: string; enlace: string };

export function TamanosE({ tamanos, textos }: { tamanos: Tamano[]; textos: { pista: string; eligio: string; boton: string } }) {
  const [elegido, setElegido] = useState<Tamano | null>(null);
  return (
    <ul className="m-0 mt-4 grid list-none grid-cols-2 gap-2 p-0">
      {tamanos.map((m) => {
        const activo = elegido?.id === m.id;
        return (
          <li key={m.id}>
            <button
              type="button"
              onClick={() => setElegido(m)}
              aria-pressed={activo}
              className={`block min-h-14 w-full cursor-pointer rounded-xl border-2 px-3 py-2.5 text-left transition-colors ${activo ? "border-[#0b2545] bg-[#eef4fb] shadow-[inset_0_0_0_1px_#0b2545]" : "border-[#dde2e8] bg-white hover:border-[#0b2545]"}`}
            >
              <span className="flex items-center justify-between gap-1">
                <span className="block text-[16px] leading-tight font-bold text-[#0b2545]">{m.nombre}</span>
                {activo && (
                  <svg viewBox="0 0 24 24" className="size-5 shrink-0 text-[#15803d]" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
                    <path d="M5 12.5l4.5 4.5L19 7.5" />
                  </svg>
                )}
              </span>
              <span className="mt-0.5 block text-[15px] leading-tight text-[#4a5568]">{m.medidas}</span>
            </button>
          </li>
        );
      })}
      {/* El hueco junto al último tamaño (con un número par de tamaños ocupa todo el renglón). */}
      <li className={tamanos.length % 2 === 0 ? "col-span-2" : ""} aria-live="polite">
        {elegido ? (
          <div className="flex h-full min-h-14 flex-col justify-between gap-2 rounded-xl bg-[#0b2545] p-3 text-white">
            <p className="m-0 text-[15px] leading-tight">
              {textos.eligio}
              <span className="block text-[16px] font-bold text-[#ffc83d]">{elegido.nombre}</span>
            </p>
            {elegido.enlace && (
              <a href={elegido.enlace} data-evento="tamano_portada" className="flex min-h-11 items-center justify-center gap-1 rounded-lg bg-[#ffc83d] px-2 text-center font-titulo text-[15px] leading-tight font-bold text-[#0b2545] no-underline hover:bg-[#ffd666]">
                {textos.boton}
                <span aria-hidden="true">›</span>
              </a>
            )}
          </div>
        ) : (
          <p className="m-0 flex h-full min-h-14 items-center justify-center rounded-xl border-2 border-dashed border-[#9fb3c8] px-3 py-2.5 text-center text-[15px] leading-tight font-semibold text-[#4a5568]">{textos.pista}</p>
        )}
      </li>
    </ul>
  );
}
