import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { editorDisponible, hostLocal } from "@/lib/editor/guardia";

// Propuestas de la portada de C (dueño, 8-dic-2026): las fotos de «Antes y después» (420 y
// 422) y los videos de clientes (debajo de 542). El encabezado y el menú ya se eligieron (EncabezadoCNuevo). Cada opción es la parte de verdad (./vista) en un celular y en una
// computadora, y se puede tocar todo. Solo en esta Mac: /editor/propuestas-c-portada. Al elegir, la carpeta se mueve
// a _para-borrar y se quitan las opciones que no ganaron (docs/editor.md › Propuestas).

export const dynamic = "force-dynamic";

type Opcion = { op: string; nombre: string; idea: string };

const PARTES: { clave: string; titulo: string; donde: string; opciones: Opcion[] }[] = [
  {
    clave: "fotos",
    titulo: "Fotos más grandes de «Antes y después»",
    donde: "C1-I4, las fotos 420 y 422",
    opciones: [
      { op: "1", nombre: "Opción 1. Una arriba de otra", idea: "Cada foto a todo lo ancho del celular, primero sin Diluvium y abajo con Diluvium. Son las más grandes, pero hay que bajar para ver la segunda. En la computadora van lado a lado." },
      { op: "2", nombre: "Opción 2. Una foto con barra", idea: "Una sola foto grande de orilla a orilla. Al mover la barra blanca de lado se ve la misma entrada sin compuerta y con Diluvium. Abajo dice cómo usarla." },
      { op: "3", nombre: "Opción 3. Lado a lado, de orilla a orilla", idea: "Las dos juntas como hoy, pero sin márgenes y más altas, con su letrero abajo más grande. Se comparan de un vistazo." },
      { op: "hoy", nombre: "Como está hoy", idea: "Para comparar." },
    ],
  },
  {
    clave: "videos",
    titulo: "Videos de clientes",
    donde: "C1-I9, debajo del título 542. Ahora son 11 videos, los 4 de hoy y 7 de clientes reales de la carpeta de Diluvium",
    opciones: [
      { op: "1", nombre: "Opción 1. Flechas y contador", idea: "Un video grande con el siguiente asomado. Abajo dos flechas grandes, «Video 1 de 11» y una barra naranja que avanza. Al llegar a la parte, la fila se asoma sola un poco y regresa, para que se note que hay más." },
      { op: "2", nombre: "Opción 2. Corren solos", idea: "Los videos pasan despacio de lado, como los logos de abajo. Se detienen al poner el dedo encima y al tocar uno se abre grande con sonido." },
      { op: "3", nombre: "Opción 3. Cuatro a la vista", idea: "Sin deslizar. Cuatro videos en dos columnas y un botón grande «Ver los otros 7 videos»." },
      { op: "hoy", nombre: "Como está hoy", idea: "Para comparar. 4 videos que se deslizan sin aviso." },
    ],
  },
];

const AZUL = "#0d3466";

function Celular({ titulo, src }: { titulo: string; src: string }) {
  return (
    <figure className="m-0 flex flex-col gap-2">
      <figcaption className="text-[15px] font-semibold text-[#45566a]">{titulo}</figcaption>
      <div className="overflow-hidden rounded-[28px] border-[6px] border-[#1f2937] bg-white shadow-xl">
        <iframe src={src} title={titulo} width={375} height={740} className="block border-0" />
      </div>
    </figure>
  );
}

function Compu({ src }: { src: string }) {
  return (
    <figure className="m-0 flex flex-col gap-2">
      <figcaption className="text-[15px] font-semibold text-[#45566a]">En computadora</figcaption>
      <div className="h-[400px] w-[640px] max-w-full overflow-hidden rounded-xl border-4 border-[#1f2937] bg-white shadow-xl">
        <iframe src={src} title="En computadora" width={1280} height={800} className="block origin-top-left scale-50 border-0" />
      </div>
    </figure>
  );
}

export default async function PropuestasPortadaC({ searchParams }: { searchParams: Promise<{ parte?: string }> }) {
  if (!editorDisponible() || !hostLocal((await headers()).get("host"))) notFound();
  const { parte: p } = await searchParams;
  const parte = PARTES.find((x) => x.clave === p) ?? PARTES[0];
  const vista = (op: string, extra = "") => `/editor/propuestas-c-portada/vista?parte=${parte.clave}&op=${op}${extra}`;
  return (
    <main className="version min-h-dvh bg-[#f1f6fc] px-4 py-10 text-[#1f2d3d] md:px-10">
      <h1 className="m-0 font-titulo text-[34px] font-bold" style={{ color: AZUL }}>
        C, propuestas de la portada
      </h1>
      <p className="m-0 mt-2 max-w-[62rem] text-[17px] text-[#45566a]">Elija una opción de cada parte. En cada marco se puede bajar y tocar todo, como en el teléfono.</p>
      <nav aria-label="Partes" className="mt-6 flex flex-wrap gap-3">
        {PARTES.map((x) => (
          <a
            key={x.clave}
            href={`/editor/propuestas-c-portada?parte=${x.clave}`}
            aria-current={x.clave === parte.clave ? "page" : undefined}
            className={`rounded-full px-5 py-2.5 text-[17px] font-semibold no-underline ${x.clave === parte.clave ? "bg-[#0d3466] text-white" : "bg-white text-[#0d3466] ring-1 ring-[#c9d9ea]"}`}
          >
            {x.titulo}
          </a>
        ))}
      </nav>
      <p className="m-0 mt-4 text-[16px] text-[#45566a]">{parte.donde}.</p>
      {parte.opciones.map((o) => (
        <section key={o.op} className="mt-10 border-t border-[#c9d9ea] pt-8">
          <h2 className="m-0 font-titulo text-[26px] font-bold" style={{ color: AZUL }}>
            {o.nombre}
          </h2>
          <p className="m-0 mt-2 max-w-[62rem] text-[17px] leading-relaxed">{o.idea}</p>
          <div className="mt-5 flex flex-wrap items-start gap-8">
            <Celular titulo="En celular" src={vista(o.op)} />
            <Compu src={vista(o.op, "")} />
          </div>
        </section>
      ))}
    </main>
  );
}
