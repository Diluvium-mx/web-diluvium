"use client";

import { useState } from "react";

// Las opciones de fondo de G, cada una con la portada y la ficha de verdad en un celular (375 de ancho) y en una
// computadora (1280 × 800, a la mitad de su tamaño). Se puede bajar y tocar todo dentro de cada una.

export type OpcionFondo = { codigo: string; fondo: string; nombre: string; idea: string };

const NAVY = "#0b2545";
const PORTADA = "/v/g1";
const FICHA = "/v/g1/products/compuerta-anti-inundaciones";

function conFondo(ruta: string, fondo: string) {
  return fondo === "hoy" ? ruta : `${ruta}?fondo=${fondo}`;
}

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

export function PropuestasFondosG({ opciones }: { opciones: OpcionFondo[] }) {
  const [elegida, setElegida] = useState(opciones[0].fondo);
  const opcion = opciones.find((o) => o.fondo === elegida) ?? opciones[0];
  return (
    <main className="version min-h-dvh bg-[#f4f6f8] px-4 py-10 text-[#1f2a37] md:px-10">
      <h1 className="m-0 font-titulo text-[34px] font-bold" style={{ color: NAVY }}>
        G, fondos con diseño
      </h1>
      <p className="m-0 mt-2 max-w-[62rem] text-[17px] text-[#4a5568]">
        Tres formas de que ninguna parte de G se quede en texto sobre blanco, con las letras de G. Por ahora cambian la primera pantalla, la
        franja de calificación, «La misma entrada, el mismo aguacero», las reseñas y la historia en la portada, y arriba, «Por qué se queda seca
        su casa» y «Los detalles» en la ficha. Con la que elija se cambian todas las partes.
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
          <Celular titulo="Portada" src={conFondo(PORTADA, opcion.fondo)} />
          <Celular titulo="Ficha" src={conFondo(FICHA, opcion.fondo)} />
          <div className="flex flex-col gap-6">
            <Compu titulo="Portada" src={conFondo(PORTADA, opcion.fondo)} />
            <Compu titulo="Ficha" src={conFondo(FICHA, opcion.fondo)} />
          </div>
        </div>
      </section>
    </main>
  );
}
