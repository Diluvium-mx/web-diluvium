"use client";

import { useState } from "react";

// Las opciones para la Portada de F1, cada una con la portada de verdad en un celular (375 de ancho) y en una
// computadora (1280 × 800, a la mitad de su tamaño). Se puede bajar y tocar todo dentro de cada una. Arriba, el centro
// de la primera pantalla; abajo, la división entre partes (la vista baja sola hasta «Tranquilidad cada temporada de
// lluvias»).

export type Opcion = { codigo: string; valor: string; nombre: string; idea: string };

const NAVY = "#0b3a6e";
const VISTA = "/editor/propuestas-b-portada/vista";

function Celular({ titulo, src }: { titulo: string; src: string }) {
  return (
    <figure className="m-0 flex flex-col gap-2">
      <figcaption className="text-[15px] font-semibold text-[#4a5568]">{titulo} en celular</figcaption>
      <div className="overflow-hidden rounded-[28px] border-[6px] border-[#1f2937] bg-white shadow-xl">
        <iframe src={src} title={`${titulo} en celular`} width={375} height={740} className="block border-0" />
      </div>
    </figure>
  );
}

function Compu({ titulo, src }: { titulo: string; src: string }) {
  return (
    <figure className="m-0 flex flex-col gap-2">
      <figcaption className="text-[15px] font-semibold text-[#4a5568]">{titulo} en computadora</figcaption>
      <div className="h-[400px] w-[640px] max-w-full overflow-hidden rounded-xl border-4 border-[#1f2937] bg-white shadow-xl">
        <iframe src={src} title={`${titulo} en computadora`} width={1280} height={800} className="block origin-top-left scale-50 border-0" />
      </div>
    </figure>
  );
}

function Grupo({ titulo, texto, opciones, armar, etiqueta }: { titulo: string; texto: string; opciones: Opcion[]; armar: (valor: string) => string; etiqueta: string }) {
  const [elegida, setElegida] = useState(opciones[0].valor);
  const opcion = opciones.find((o) => o.valor === elegida) ?? opciones[0];
  const src = armar(opcion.valor);
  return (
    <section className="mt-10 border-t-2 border-[#0b3a6e]/10 pt-8">
      <h2 className="m-0 font-titulo text-[28px] font-bold" style={{ color: NAVY }}>
        {titulo}
      </h2>
      <p className="m-0 mt-2 max-w-[62rem] text-[17px] text-[#4a5568]">{texto}</p>
      <div role="group" aria-label={etiqueta} className="mt-5 flex flex-wrap gap-3">
        {opciones.map((o) => (
          <button
            key={o.codigo}
            type="button"
            onClick={() => setElegida(o.valor)}
            aria-pressed={o.valor === elegida}
            className="min-h-12 cursor-pointer rounded-full border-2 border-[#0b3a6e]/20 bg-white px-5 font-titulo text-[17px] font-bold text-[#0b3a6e] aria-pressed:border-[#0b3a6e] aria-pressed:bg-[#0b3a6e] aria-pressed:text-white"
          >
            {o.codigo}. {o.nombre}
          </button>
        ))}
      </div>
      <div aria-live="polite" className="mt-5">
        <h3 className="m-0 font-titulo text-[22px] font-bold" style={{ color: NAVY }}>
          {opcion.codigo}. {opcion.nombre}
        </h3>
        <p className="m-0 mt-1 max-w-[62rem] text-[16px] leading-snug text-[#4a5568]">{opcion.idea}</p>
        <div key={opcion.codigo} className="mt-5 flex flex-wrap items-start gap-8">
          <Celular titulo="Portada" src={src} />
          <Compu titulo="Portada" src={src} />
        </div>
      </div>
    </section>
  );
}

export function PropuestasPortadaB({ centros, olas }: { centros: Opcion[]; olas: Opcion[] }) {
  return (
    <main className="version min-h-dvh bg-[#f4f6f8] px-4 py-10 text-[#1f2a37] md:px-10">
      <h1 className="m-0 font-titulo text-[34px] font-bold" style={{ color: NAVY }}>
        Portada de B, propuestas
      </h1>
      <p className="m-0 mt-2 max-w-[62rem] text-[17px] text-[#4a5568]">
        Dos cosas para elegir. Qué va al centro de la primera pantalla en lugar de las fotos de antes y después, y otro diseño para la división
        entre partes. Ninguna de estas ideas está en otra versión. Cada cuadro es la portada de verdad, se puede bajar y tocar.
      </p>
      <Grupo
        titulo="1. El centro de la primera pantalla"
        texto="La portada habla de la empresa y de para qué existe. Por eso ninguna opción enseña la compuerta de cerca."
        etiqueta="Opciones del centro"
        opciones={centros}
        armar={(v) => (v ? `${VISTA}?centro=${v}` : VISTA)}
      />
      <Grupo
        titulo="2. La división entre partes"
        texto="El cuadro baja solo hasta «Tranquilidad cada temporada de lluvias». Con la que elija se cambian todas las divisiones de la portada."
        etiqueta="Opciones de la división"
        opciones={olas}
        armar={(v) => `${VISTA}?ir=landing-beneficios${v ? `&ola=${v}` : ""}`}
      />
    </main>
  );
}
