import type { Metadata } from "next";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { editorDisponible, hostLocal } from "@/lib/editor/guardia";

// Propuestas de fondos de F (8-dic-2026, encargo de Coordinación: ninguna parte es texto sobre blanco; F es el ejemplo
// de las demás). Las partes que eran blancas, en la portada (respaldo, reseñas, pasos y preguntas) y en la ficha (la
// caja y las reseñas con garantía), con hoy y 3 opciones a tamaño de celular, para probar ahí mismo. Solo en esta Mac:
// http://localhost:3100/editor/propuestas-f-fondos. Al elegir, esta carpeta se mueve a _para-borrar/<fecha>/.

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Propuestas de fondos de F" };

const OPCIONES = [
  { clave: "hoy", nombre: "Hoy", texto: "Así está ahora. Las partes son blancas, solo con el texto." },
  { clave: "a", nombre: "A. Degradado y palabra de fondo", texto: "De blanco a azul cielo, con una palabra enorme y transparente detrás, como la primera parte de F." },
  { clave: "b", nombre: "B. Azul marino", texto: "Azul marino que se aclara a azul, con letras blancas y la palabra transparente detrás." },
  { clave: "c", nombre: "C. Luces azules y ola", texto: "Blanco con luces azules suaves en las esquinas, una ola arriba y un dibujo de puntos." },
];

const PARTES = {
  portada: [
    { tipo: "f-respaldo", nombre: "Respaldo (F1-I3)" },
    { tipo: "f-resenas", nombre: "Reseñas (F1-I5)" },
    { tipo: "f-pasos", nombre: "Pasos (F1-I7)" },
    { tipo: "f-preguntas", nombre: "Preguntas (F1-I9)" },
  ],
  ficha: [
    { tipo: "f-equipo", nombre: "La caja (F1-P4)" },
    { tipo: "f-confianza", nombre: "Reseñas y garantía (F1-P6)" },
  ],
};

export default async function PropuestasFondosF({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  if (!editorDisponible() || !hostLocal((await headers()).get("host"))) notFound();
  const q = await searchParams;
  const pagina = q.p === "ficha" ? "ficha" : "portada";
  const partes = PARTES[pagina];
  const ir = typeof q.ir === "string" && partes.some((p) => p.tipo === q.ir) ? q.ir : partes[0].tipo;
  const vista = (o: string) => `/editor/propuestas-f-fondos/vista?p=${pagina}&o=${o}&ir=${ir}`;
  const pastilla = (activa: boolean) =>
    `inline-flex min-h-11 items-center rounded-full px-4 text-[15px] font-bold no-underline ${activa ? "bg-[#155eeb] text-white" : "bg-white text-[#0b2545] ring-1 ring-[#dbe6f5] hover:bg-[#eef5ff]"}`;
  return (
    <main className="mx-auto max-w-[1440px] px-5 py-8">
      <h1 className="m-0 font-titulo text-[28px] font-black text-[#0b2545]">Fondos de F, partes que eran blancas</h1>
      <p className="m-0 mt-2 max-w-[60em] text-[16px] text-[#3b4a5e]">
        Elija una opción. Se pone en todas las partes blancas de la portada y de la ficha. Cada cuadro es la página de verdad en tamaño de celular y se puede
        mover con el dedo o el ratón.
      </p>

      <nav className="mt-5 flex flex-wrap items-center gap-2" aria-label="Página">
        <a href="?p=portada" className={pastilla(pagina === "portada")}>
          Portada
        </a>
        <a href="?p=ficha" className={pastilla(pagina === "ficha")}>
          Ficha de la compuerta
        </a>
        <span className="mx-2 h-6 w-px bg-[#dbe6f5]" aria-hidden="true" />
        {partes.map((p) => (
          <a key={p.tipo} href={`?p=${pagina}&ir=${p.tipo}`} className={pastilla(ir === p.tipo)}>
            {p.nombre}
          </a>
        ))}
      </nav>

      <ul className="m-0 mt-6 grid list-none grid-cols-[repeat(auto-fill,minmax(330px,1fr))] gap-6 p-0">
        {OPCIONES.map((o) => (
          <li key={o.clave} className="flex flex-col">
            <h2 className="m-0 font-titulo text-[19px] font-black text-[#0b2545]">{o.nombre}</h2>
            <p className="m-0 mt-1 min-h-[4.2em] text-[14px] leading-snug text-[#5b6b80]">{o.texto}</p>
            <div className="mt-3 h-[690px] w-[319px] overflow-hidden rounded-[26px] border-[6px] border-[#0b2545] bg-white shadow-[0_18px_40px_-20px_rgba(11,37,69,0.5)]">
              <iframe src={vista(o.clave)} title={`${o.nombre}, ${pagina}`} className="h-[812px] w-[375px] origin-top-left scale-[0.8187] border-0" />
            </div>
            <a href={vista(o.clave)} target="_blank" rel="noopener" className="mt-2 text-[14px] font-bold text-[#155eeb]">
              Abrir en grande ↗
            </a>
          </li>
        ))}
      </ul>
    </main>
  );
}
