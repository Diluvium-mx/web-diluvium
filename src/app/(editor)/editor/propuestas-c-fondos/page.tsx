import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { editorDisponible, hostLocal } from "@/lib/editor/guardia";
import { LETRAS_PROPUESTA, type OpcionFondo } from "./letras";

// Propuestas de letras y fondos para C (dueño, 8-dic-2026: C cambia sus letras y ninguna parte se queda en texto sobre
// blanco, con F de ejemplo). Tres opciones, cada una con su pareja de letras y su fondo, puestas en la primera pantalla
// y en 3 partes más de la portada y de la ficha, en celular (375) y en computadora (1280). Solo en esta Mac:
// /editor/propuestas-c-fondos. Al elegir, la carpeta se mueve a _para-borrar (docs/editor.md › Propuestas).

export const dynamic = "force-dynamic";

const OPCIONES: { op: OpcionFondo; nombre: string; idea: string }[] = [
  {
    op: "1",
    nombre: "Opción 1 · Acero",
    idea: "Azul marino con rayas finas como una placa de acero, en la primera pantalla y en los beneficios. Las demás partes en acero claro y las medidas sobre cuadrícula de plano. Letra angosta y muy gruesa, como de letrero.",
  },
  {
    op: "2",
    nombre: "Opción 2 · Cielo",
    idea: "Todo claro, en azul cielo con manchas de luz azul y naranja, y la palabra grande de fondo solo en contorno. Tarjetas con sombra suave. Letras hechas para leer fácil.",
  },
  {
    op: "3",
    nombre: "Opción 3 · Nivel del agua",
    idea: "El agua sube por abajo de cada parte, con olas, y se queda afuera del texto. Dos partes en azul hondo. Letra con remates, sólida y de confianza.",
  },
];

export default async function PaginaPropuestasFondosC({ searchParams }: { searchParams: Promise<{ pagina?: string }> }) {
  if (!editorDisponible() || !hostLocal((await headers()).get("host"))) notFound();
  const { pagina: p } = await searchParams;
  const pagina = p === "ficha" ? "ficha" : "portada";
  const vista = (op: string) => `/editor/propuestas-c-fondos/vista?op=${op}&pagina=${pagina}`;
  const pestana = (valor: string, texto: string) => (
    <a
      href={`/editor/propuestas-c-fondos?pagina=${valor}`}
      aria-current={pagina === valor ? "page" : undefined}
      className={`rounded-full px-5 py-2.5 text-[17px] font-semibold no-underline ${pagina === valor ? "bg-[#06182f] text-white" : "bg-white text-[#06182f] ring-1 ring-[#c9d9ea]"}`}
    >
      {texto}
    </a>
  );
  return (
    <main className="min-h-screen bg-[#eef2f7] px-6 py-8 text-[#06182f]">
      <h1 className="m-0 font-titulo text-[30px] font-semibold">Versión C · letras y fondos</h1>
      <p className="m-0 mt-2 max-w-[860px] text-[17px] leading-[1.55] text-[#45566a]">
        Tres opciones. Cada una trae su pareja de letras y su fondo, puestos en la primera pantalla y en 3 partes más. Se
        puede bajar dentro de cada marco. Los textos y fotos son los de hoy; en cada título una palabra va en otro color
        para enseñar ese juego.
      </p>
      <nav className="mt-5 flex gap-3" aria-label="Página">
        {pestana("portada", "Portada")}
        {pestana("ficha", "Ficha de la compuerta")}
      </nav>

      <h2 className="m-0 mt-8 font-titulo text-[22px] font-semibold">En el celular</h2>
      <div className="mt-4 flex flex-wrap gap-8">
        {OPCIONES.map((o) => (
          <section key={o.op} className="w-[375px]">
            <h3 className="m-0 font-titulo text-[20px] font-semibold">{o.nombre}</h3>
            <p className="m-0 mt-1 text-[15px] text-[#45566a]">
              Títulos en {LETRAS_PROPUESTA[o.op].titulo}. Textos en {LETRAS_PROPUESTA[o.op].texto}.
            </p>
            <p className="m-0 mt-2 min-h-[96px] text-[15px] leading-[1.5]">{o.idea}</p>
            <iframe src={vista(o.op)} title={`${o.nombre}, celular`} className="mt-3 block h-[812px] w-[375px] rounded-[28px] border-[6px] border-[#06182f] bg-white" />
            <a href={vista(o.op)} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block text-[16px] font-semibold text-[#1663a8]">
              Abrir a pantalla completa
            </a>
          </section>
        ))}
      </div>

      <h2 className="m-0 mt-12 font-titulo text-[22px] font-semibold">En la computadora</h2>
      <div className="mt-4 grid gap-10">
        {OPCIONES.map((o) => (
          <section key={o.op}>
            <h3 className="m-0 font-titulo text-[20px] font-semibold">{o.nombre}</h3>
            {/* Marco de 1280 × 800 a 60 %. */}
            <div className="mt-3 h-[480px] w-[768px] overflow-hidden rounded-xl border-4 border-[#06182f] bg-white">
              <iframe src={vista(o.op)} title={`${o.nombre}, computadora`} className="block h-[800px] w-[1280px] origin-top-left scale-[0.6]" />
            </div>
          </section>
        ))}
      </div>
    </main>
  );
}
