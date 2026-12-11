"use client";

import { useState, type SyntheticEvent } from "react";

// Cada opción de fondo de C con la portada y la ficha de verdad en un celular (375 de ancho) y en una computadora
// (1280 × 800, a la mitad de su tamaño). La hoja de la opción se agrega dentro de cada página al abrirla.

export type OpcionFondoC = { codigo: string; fondo: string; nombre: string; idea: string };

const NAVY = "#0b2545";
const PORTADA = "/v/c1";
const FICHA = "/v/c1/products/compuerta-anti-inundaciones";

function conHoja(fondo: string) {
  return (e: SyntheticEvent<HTMLIFrameElement>) => {
    const doc = e.currentTarget.contentDocument;
    if (!doc || fondo === "hoy" || doc.getElementById("fondo-propuesta")) return;
    const l = doc.createElement("link");
    l.id = "fondo-propuesta";
    l.rel = "stylesheet";
    l.href = `/editor/propuestas-c-fondos/css/${fondo}`;
    doc.head.appendChild(l);
  };
}

function Celular({ titulo, src, fondo }: { titulo: string; src: string; fondo: string }) {
  return (
    <figure className="m-0 flex flex-col gap-2">
      <figcaption className="text-[15px] font-semibold text-[#4a5568]">{titulo} en celular</figcaption>
      <div className="overflow-hidden rounded-[28px] border-[6px] border-[#1f2937] bg-white shadow-xl">
        <iframe src={src} onLoad={conHoja(fondo)} title={`${titulo} en celular`} width={375} height={740} className="block border-0" />
      </div>
    </figure>
  );
}

function Compu({ titulo, src, fondo }: { titulo: string; src: string; fondo: string }) {
  return (
    <figure className="m-0 flex flex-col gap-2">
      <figcaption className="text-[15px] font-semibold text-[#4a5568]">{titulo} en computadora</figcaption>
      <div className="h-[400px] w-[640px] max-w-full overflow-hidden rounded-xl border-4 border-[#1f2937] bg-white shadow-xl">
        <iframe src={src} onLoad={conHoja(fondo)} title={`${titulo} en computadora`} width={1280} height={800} className="block origin-top-left scale-50 border-0" />
      </div>
    </figure>
  );
}

export function PropuestasFondosC({ opciones }: { opciones: OpcionFondoC[] }) {
  const [elegida, setElegida] = useState(opciones[0].fondo);
  const opcion = opciones.find((o) => o.fondo === elegida) ?? opciones[0];
  return (
    <main className="version min-h-dvh bg-[#f4f6f8] px-4 py-10 text-[#1f2a37] md:px-10">
      <h1 className="m-0 font-titulo text-[34px] font-bold" style={{ color: NAVY }}>
        C, dibujos de fondo
      </h1>
      <p className="m-0 mt-2 max-w-[62rem] text-[17px] text-[#4a5568]">
        Tres dibujos propios para el fondo de C, distintos de las gotas de B y de las líneas de A. Cada uno va detrás del texto en todas las
        partes de la portada y de la ficha, y se desvanece en las orillas para que nunca se vea un corte entre una parte y la siguiente. La
        página de C no cambia hasta que usted elija.
      </p>

      <div role="group" aria-label="Opciones de fondo" className="mt-6 flex flex-wrap gap-3">
        {opciones.map((o) => (
          <button
            key={o.fondo}
            type="button"
            onClick={() => setElegida(o.fondo)}
            aria-pressed={o.fondo === elegida}
            className="min-h-12 cursor-pointer rounded-full border-2 border-[#0b2545]/20 bg-white px-5 font-titulo text-[17px] font-bold text-[#0b2545] aria-pressed:border-[#0b2545] aria-pressed:bg-[#0b2545] aria-pressed:text-white"
          >
            {o.codigo}. {o.nombre}
          </button>
        ))}
      </div>

      <section className="mt-6" aria-live="polite">
        <h2 className="m-0 font-titulo text-[24px] font-bold" style={{ color: NAVY }}>
          {opcion.codigo}. {opcion.nombre}
        </h2>
        <p className="m-0 mt-1 max-w-[62rem] text-[16px] leading-snug text-[#4a5568]">{opcion.idea}</p>
        <div key={opcion.fondo} className="mt-5 flex flex-wrap items-start gap-8">
          <Celular titulo="Portada" src={PORTADA} fondo={opcion.fondo} />
          <Celular titulo="Ficha" src={FICHA} fondo={opcion.fondo} />
          <div className="flex flex-col gap-6">
            <Compu titulo="Portada" src={PORTADA} fondo={opcion.fondo} />
            <Compu titulo="Ficha" src={FICHA} fondo={opcion.fondo} />
          </div>
        </div>
      </section>
    </main>
  );
}
