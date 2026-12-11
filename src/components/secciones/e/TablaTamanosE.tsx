"use client";

// Tabla de tamaños del paso 2 de la portada de C (dueño, 10-dic-2026). En lugar de la foto de la cuadrícula de
// compuertas, la tabla con cada tamaño y el ancho de entrada que le toca. Al tocar un renglón, abajo se despliega la
// compuerta chica a la escala de ese tamaño, con una flecha del ancho como el dibujo del paso 1, para confirmar cuál
// eligió, y el botón que lleva a la ficha de la versión con ese tamaño ya elegido (?variant=). «Más de 120 cm» lleva a
// la hecha a la medida. Los enlaces se quedan dentro de la versión (EnlacesVersion).

import Image from "next/image";
import { useState } from "react";
import { BOTON_E } from "./comun";

export type FilaTamano = { id: string; nombre: string; desde: number | null; hasta: number | null; enlace: string };

const RECORTE = "/media/arcads/aprobadas/recorte-compuerta.png";

function ancho(f: FilaTamano) {
  if (f.desde == null) return "Más de 120 cm";
  return `De ${f.desde} a ${f.hasta} cm`;
}

export function TablaTamanosE({ filas }: { filas: FilaTamano[] }) {
  const [elegida, setElegida] = useState<number | null>(null);
  const fila = elegida == null ? null : filas[elegida];
  const estandar = filas.filter((f) => f.desde != null).length;
  // La compuerta chica crece con el tamaño (de 52 % a 92 % del ancho), así se nota cuál es cuál. La hecha a la medida va
  // al ancho completo.
  const escala = fila == null ? 0 : fila.desde == null ? 100 : 52 + (40 * (elegida ?? 0)) / Math.max(1, estandar - 1);
  return (
    <div className="mt-4 overflow-hidden rounded-2xl bg-white ring-1 ring-[#dde2e8]">
      <div className="grid grid-cols-[minmax(0,1fr)_auto] bg-[#0b2545] px-3 py-2.5 font-titulo text-[15px] sm:px-4 font-bold text-white">
        <span>Tamaño</span>
        <span>Ancho de su entrada</span>
      </div>
      <ul className="m-0 list-none p-0">
        {filas.map((f, i) => {
          const activa = elegida === i;
          return (
            <li key={f.id} className="border-t border-[#dde2e8] first:border-t-0">
              <button
                type="button"
                onClick={() => setElegida(i)}
                aria-pressed={activa}
                className={`grid min-h-12 w-full cursor-pointer grid-cols-[minmax(0,1fr)_auto] items-center gap-2 px-3 py-2 text-left text-[15px] sm:gap-3 sm:px-4 sm:text-[16px] transition-colors ${activa ? "bg-[#eef4fb] text-[#0b2545]" : "bg-white text-[#1f2a37] hover:bg-[#f5f8fc]"}`}
              >
                <span className="flex items-center gap-2 font-bold text-[#0b2545]">
                  <span aria-hidden="true" className={`flex size-5 shrink-0 items-center justify-center rounded-full border-2 ${activa ? "border-[#0b2545] bg-[#0b2545]" : "border-[#b8c2cf] bg-white"}`}>
                    {activa && <span className="size-2 rounded-full bg-[#ffc83d]" />}
                  </span>
                  {f.nombre}
                </span>
                <span className="whitespace-nowrap tabular-nums">{ancho(f)}</span>
              </button>
            </li>
          );
        })}
      </ul>
      {/* Lo que se despliega al elegir un tamaño. */}
      <div aria-live="polite" className={`grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none ${fila ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
        <div className="overflow-hidden">
          {fila && (
            <div className="flex flex-col items-center gap-3 border-t border-[#dde2e8] bg-[#f5f8fc] px-4 pt-4 pb-5 text-center">
              <div className="w-full max-w-[230px]">
                <div className="mx-auto transition-[width] duration-300 ease-out motion-reduce:transition-none" style={{ width: `${escala}%` }}>
                  <Image src={RECORTE} alt={`La compuerta ${fila.nombre}`} width={600} height={600} sizes="230px" className="-mt-[14%] h-auto w-full drop-shadow-[0_12px_14px_rgba(11,37,69,.3)]" />
                  {/* La flecha del ancho, como en el dibujo del paso 1. */}
                  <svg viewBox="0 0 100 10" preserveAspectRatio="none" className="mt-1 block h-2.5 w-full text-[#1d6fbf]" aria-hidden="true" focusable="false">
                    <path d="M1 5h98M1 1v8M99 1v8M1 5l5-3.5M1 5l5 3.5M99 5l-5-3.5M99 5l-5 3.5" fill="none" stroke="currentColor" strokeWidth="1.6" vectorEffect="non-scaling-stroke" />
                  </svg>
                </div>
                <p className="m-0 mt-1 text-[15px] font-semibold text-[#1d6fbf]">{ancho(fila)}</p>
              </div>
              <p className="m-0 font-titulo text-[18px] leading-tight font-bold text-[#0b2545]">
                {fila.desde == null ? "Su compuerta se hace a la medida de su entrada" : `Su compuerta es la ${fila.nombre}`}
              </p>
              <a href={fila.enlace} data-evento="tamano_portada" className={`${BOTON_E} w-full sm:w-auto sm:min-w-[260px]`}>
                {fila.desde == null ? "Pedirla a la medida" : `Elegir la ${fila.nombre}`}
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
