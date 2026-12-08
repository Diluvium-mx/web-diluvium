"use client";

// «Medidas y materiales» de la ficha de C (dueño, 8-dic-2026: eligió la propuesta 2 en lugar de los 4 apartados que se
// abrían). La foto de la compuerta con puntos numerados: al tocar uno se explica esa parte. Abajo los datos en números
// grandes y el envío, la devolución y la garantía en tres renglones con su ícono. Las otras dos propuestas y los
// apartados viejos están en `_para-borrar/2026-12-08/c-detalles/`.

import Image from "next/image";
import { useState } from "react";

export type DatoDetalle = { label: string; value: string };

function Icono({ d, className = "size-7" }: { d: string; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d={d} />
    </svg>
  );
}

const TRAZOS = {
  envio: "M3 6h11v9H3zM14 9h4l3 3v3h-7zM6.5 18.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3zM17.5 18.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z",
  regreso: "M9 14L4 9l5-5M4 9h11a5 5 0 0 1 0 10h-3",
  garantia: "M12 3l7 3v5c0 4.5-3 8.3-7 10-4-1.7-7-5.5-7-10V6l7-3zM8.5 12l2.5 2.5 4.5-5",
};

/** Envío, devolución y garantía: tres renglones claros, siempre a la vista. */
function Promesas({ promesas }: { promesas: [string, string, string] }) {
  const iconos = [TRAZOS.envio, TRAZOS.regreso, TRAZOS.garantia];
  return (
    <ul className="m-0 mt-6 grid list-none gap-3 p-0 md:grid-cols-3">
      {promesas.map((p, i) => (
        <li key={p} className="flex items-center gap-3 rounded-2xl bg-white/10 px-4 py-3.5 text-[18px] leading-snug font-semibold text-white ring-1 ring-white/25">
          <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-white text-(--c-tinta)">
            <Icono d={iconos[i]} className="size-6" />
          </span>
          {p}
        </li>
      ))}
    </ul>
  );
}

const PARTES = [
  { x: 13, y: 52, nombre: "Funda de neopreno", texto: "Forra todo el marco. Es impermeable, como la tela de los trajes de buceo, y aprieta contra la pared para que no pase el agua." },
  { x: 31, y: 61, nombre: "Marco de acero", texto: "Barras de acero de alta resistencia que aguantan el empuje del agua y los golpes de lo que arrastra la corriente." },
  { x: 54, y: 57, nombre: "Gato mecánico", texto: "Al girarlo, la compuerta se abre a lo ancho y queda apretada de marco a marco. No hay que hacer hoyos." },
  { x: 59, y: 81, nombre: "Tornillos de abajo", texto: "Se ajustan contra el piso para cerrar la parte de abajo. Con la tira de hule y la plastilina queda sellada." },
];

function Partes({ foto, datos, promesas }: { foto: string; datos: DatoDetalle[]; promesas: [string, string, string] }) {
  const [i, setI] = useState(0);
  const p = PARTES[i];
  return (
    <div className="mt-6">
      <div className="overflow-hidden rounded-3xl bg-white md:grid md:grid-cols-[1.15fr_1fr] md:items-center">
        <div className="relative aspect-square">
          <Image src={foto} alt="La compuerta Diluvium por dentro, con su funda, el marco de acero, el gato mecánico y los tornillos" fill sizes="(min-width: 768px) 450px, 100vw" className="object-contain" />
          {PARTES.map((q, n) => (
            <button
              key={q.nombre}
              type="button"
              onClick={() => setI(n)}
              aria-pressed={n === i}
              aria-label={`Parte ${n + 1}, ${q.nombre}`}
              className="absolute flex size-12 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full"
              style={{ left: `${q.x}%`, top: `${q.y}%` }}
            >
              {n === i && <span className="absolute inset-0 rounded-full bg-[#f8a01d]/50 motion-safe:animate-ping" aria-hidden="true" />}
              <span className={`relative flex size-10 items-center justify-center rounded-full font-titulo text-[19px] font-bold ring-[3px] ring-white shadow-[0_4px_12px_rgba(0,0,0,0.4)] ${n === i ? "bg-[#f8a01d] text-[#06182f]" : "bg-[#0d3466] text-white"}`}>{n + 1}</span>
            </button>
          ))}
        </div>
        <div className="border-t border-(--c-linea) p-5 md:border-t-0 md:border-l md:p-8" aria-live="polite">
          <p className="m-0 font-titulo text-[22px] font-bold text-(--c-tinta)">
            <span className="mr-2 inline-flex size-8 items-center justify-center rounded-full bg-[#f8a01d] text-[17px] text-[#06182f]">{i + 1}</span>
            {p.nombre}
          </p>
          <p className="m-0 mt-2 text-[18px] leading-[1.55] text-(--c-texto)">{p.texto}</p>
          <div className="mt-4 flex gap-2" aria-hidden="true">
            {PARTES.map((q, n) => (
              <span key={q.nombre} className={`h-1.5 flex-1 rounded-full ${n === i ? "bg-[#f8a01d]" : "bg-(--c-linea)"}`} />
            ))}
          </div>
        </div>
      </div>
      {datos.length > 0 && (
        <dl className="m-0 mt-5 grid grid-cols-2 gap-x-4 gap-y-5 text-white md:grid-cols-4">
          {datos.slice(0, 4).map((d) => (
            <div key={d.label} className="border-l-4 border-[#f8a01d] pl-3">
              <dd className="m-0 font-titulo text-[26px] leading-tight font-bold">{d.value}</dd>
              <dt className="mt-1 text-[16px] text-white/80">{d.label}</dt>
            </div>
          ))}
        </dl>
      )}
      <Promesas promesas={promesas} />
    </div>
  );
}

export function PartesC({ datos, promesas, foto }: { datos: DatoDetalle[]; promesas: [string, string, string]; foto: string }) {
  return <Partes foto={foto} datos={datos} promesas={promesas} />;
}
