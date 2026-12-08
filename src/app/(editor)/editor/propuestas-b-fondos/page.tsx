import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { editorDisponible, hostLocal } from "@/lib/editor/guardia";
import { PROPUESTAS, type ClavePropuesta, type PaginaPropuesta } from "./propuestas";

// Propuestas de fondos para B (dueño, 8-dic-2026). Cada propuesta en celular (375) y en computadora (1280, a la mitad
// de su tamaño), sobre las partes reales de la portada y de la ficha. Se puede bajar dentro de cada cuadro.
// Solo en esta Mac: /editor/propuestas-b-fondos. Al elegir, la carpeta se mueve a _para-borrar (docs/editor.md › Propuestas).

export const dynamic = "force-dynamic";

const NOMBRE_PAGINA: Record<PaginaPropuesta, string> = { portada: "Portada", ficha: "Ficha de la compuerta" };

function direccion(clave: ClavePropuesta, pagina: PaginaPropuesta) {
  return `/editor/propuestas-b-fondos/ver?op=${clave}&pag=${pagina}`;
}

function Celular({ clave, pagina }: { clave: ClavePropuesta; pagina: PaginaPropuesta }) {
  return (
    <figure className="m-0 grid gap-2">
      <figcaption className="text-[15px] font-semibold text-marino">{NOMBRE_PAGINA[pagina]} en celular</figcaption>
      <iframe
        src={direccion(clave, pagina)}
        title={`Propuesta ${clave}, ${NOMBRE_PAGINA[pagina]} en celular`}
        loading="lazy"
        className="h-[780px] w-[375px] rounded-[28px] border-8 border-tinta bg-white shadow-xl"
      />
    </figure>
  );
}

function Computadora({ clave, pagina }: { clave: ClavePropuesta; pagina: PaginaPropuesta }) {
  return (
    <figure className="m-0 grid gap-2">
      <figcaption className="flex items-baseline gap-3 text-[15px] font-semibold text-marino">
        {NOMBRE_PAGINA[pagina]} en computadora
        <a href={direccion(clave, pagina)} target="_blank" rel="noopener noreferrer" className="text-[14px] font-normal underline">
          Abrir en grande
        </a>
      </figcaption>
      {/* 1280 × 800 a la mitad: el cuadro mide 640 × 400. */}
      <div className="h-[400px] w-[640px] overflow-hidden rounded-xl border-4 border-tinta bg-white shadow-xl">
        <iframe
          src={direccion(clave, pagina)}
          title={`Propuesta ${clave}, ${NOMBRE_PAGINA[pagina]} en computadora`}
          loading="lazy"
          className="h-[800px] w-[1280px] origin-top-left scale-50 border-0"
        />
      </div>
    </figure>
  );
}

export default async function PaginaPropuestasFondosB() {
  if (!editorDisponible() || !hostLocal((await headers()).get("host"))) notFound();
  return (
    <main className="mx-auto grid max-w-[1500px] gap-14 px-6 py-10 font-sans text-tinta">
      <header className="grid max-w-[60rem] gap-3">
        <h1 className="m-0 font-titulo text-[34px] font-bold text-marino">Fondos para la versión B</h1>
        <p className="m-0 text-[17px] leading-relaxed">
          Tres propuestas para que ninguna parte se quede en texto sobre blanco, con las mismas letras de B. Cada una va
          sobre la primera pantalla y 3 partes de la portada y de la ficha. Puede bajar dentro de cada cuadro. Elija la que
          más le guste y la pongo en toda la portada y la ficha.
        </p>
      </header>
      {PROPUESTAS.map((p) => (
        <section key={p.clave} aria-labelledby={`propuesta-${p.clave}`} className="grid gap-6 rounded-3xl bg-white p-6 shadow-sm">
          <div className="grid max-w-[60rem] gap-2">
            <h2 id={`propuesta-${p.clave}`} className="m-0 font-titulo text-[28px] font-bold text-marino">
              Propuesta {p.clave}, {p.nombre}
            </h2>
            <p className="m-0 text-[17px] leading-relaxed">{p.descripcion}</p>
          </div>
          <div className="flex flex-wrap items-start gap-8">
            <Celular clave={p.clave} pagina="portada" />
            <Celular clave={p.clave} pagina="ficha" />
            <div className="grid gap-6">
              <Computadora clave={p.clave} pagina="portada" />
              <Computadora clave={p.clave} pagina="ficha" />
            </div>
          </div>
        </section>
      ))}
    </main>
  );
}
