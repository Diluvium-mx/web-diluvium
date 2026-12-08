import { plantilla, type Seccion } from "@/lib/contenido";
import { producto as buscarProducto } from "@/components/producto/catalogo";
import { Secciones } from "@/components/secciones/registro";
import { DisenoE, type EstiloE } from "@/components/secciones/e/DisenoE";
import { LETRAS_E } from "@/components/secciones/e/letras";

// Tres estilos de E con las letras y los colores que eligió el dueño (8-dic-2026: letras de «Agua clara», colores de
// «Acero», sin palabras grandes atrás). Cada uno suma un adorno distinto. Van con las piezas reales: la primera pantalla
// de la portada, tres partes de la portada, la primera pantalla de la ficha y dos partes de la ficha.

const OPCIONES: { clave: EstiloE; nombre: string; idea: string }[] = [
  { clave: "1", nombre: "Nivel del agua", idea: "Líneas de agua suaves al pie de cada parte y una raya azul arriba de cada título." },
  { clave: "2", nombre: "Placa de acero", idea: "Una retícula de puntos que se desvanece, tarjetas con sombra y borde de acero y la palabra azul del título subrayada como con marcador." },
  { clave: "3", nombre: "Corte diagonal", idea: "Cada parte entra con un corte en diagonal, como la orilla de una placa, con una franja azul en las partes oscuras y una raya gruesa bajo la palabra azul." },
];

const PORTADA = ["e-encabezado", "e-entrada", "e-problema", "e-resultado", "e-cierre"];
const FICHA = ["e-ficha", "e-pila", "e-beneficios"];

/** La palabra del título que va en el color de la opción (==así==). */
const RESALTAR: Record<string, string> = {
  "e-entrada": "afuera",
  "e-problema": "años de esfuerzo",
  "e-resultado": "todo sigue seco",
  "e-cierre": "cada año",
  "e-pila": "la caja",
  "e-beneficios": "no pase",
};

function preparar(secciones: Seccion[], tipos: string[], op: EstiloE): Seccion[] {
  return tipos.flatMap((tipo) => {
    const s = secciones.find((x) => x.tipo === tipo);
    if (!s) return [];
    const heading = typeof s.ajustes.heading === "string" ? s.ajustes.heading : "";
    const palabra = RESALTAR[tipo];
    const ajustes = palabra && heading.includes(palabra) ? { ...s.ajustes, heading: heading.replace(palabra, `==${palabra}==`) } : s.ajustes;
    return [{ ...s, id: `${s.id}-${op}`, ajustes }];
  });
}

function Banda({ children }: { children: React.ReactNode }) {
  return <p className="m-0 bg-[#1f2937] px-4 py-2 text-center text-[15px] font-semibold tracking-wide text-white uppercase">{children}</p>;
}

export function PropuestasFondosE() {
  const portada = plantilla("portada.e1").secciones;
  const ficha = plantilla("producto.e1").secciones;
  const p = buscarProducto("compuerta-anti-inundaciones");
  return (
    <main className="propuestas-e-fondos bg-white">
      {/* La barra fija de compra de cada ficha taparía las otras opciones. */}
      <style>{`.propuestas-e-fondos .fixed.bottom-0{display:none!important}`}</style>
      <div className="bg-niebla px-4 py-6 md:px-10">
        <h1 className="m-0 font-titulo text-[26px] font-bold text-[#0b2545]">Versión E, tres estilos</h1>
        <p className="m-0 mt-1 max-w-[760px] text-[16px] leading-snug text-[#4a5568]">
          Las letras y los colores que eligió, con las partes reales de E. Cada estilo suma un adorno distinto.
        </p>
        <nav className="mt-3 flex flex-wrap gap-2">
          {OPCIONES.map((o) => (
            <a key={o.clave} href={`#opcion-${o.clave}`} className="rounded-full border-2 border-[#0b2545] px-4 py-1.5 font-titulo text-[16px] font-semibold text-[#0b2545]">
              {o.clave}. {o.nombre}
            </a>
          ))}
        </nav>
      </div>
      {OPCIONES.map((o) => (
        <section key={o.clave} id={`opcion-${o.clave}`} className="border-t-8 border-[#1f2937]">
          <div className="bg-niebla px-4 py-5 md:px-10" data-captura={`${o.clave}-nombre`}>
            <p className="m-0 font-titulo text-[24px] font-bold text-[#0b2545]">
              Estilo {o.clave}. {o.nombre}
            </p>
            <p className="m-0 mt-1 text-[16px] leading-snug text-[#4a5568]">{o.idea}</p>
            <p className="m-0 mt-1 text-[16px] leading-snug text-[#4a5568]">
              Títulos en {LETRAS_E.titulo}. Texto en {LETRAS_E.texto}.
            </p>
          </div>
          <DisenoE estilo={o.clave}>
            <div className="version bg-white text-tinta">
              <Banda>Portada</Banda>
              <div data-captura={`${o.clave}-portada`}>
                <Secciones secciones={preparar(portada, PORTADA, o.clave)} />
              </div>
              <Banda>Ficha de la compuerta</Banda>
              <div data-captura={`${o.clave}-ficha`}>
                <Secciones secciones={preparar(ficha, FICHA, o.clave)} producto={p} />
              </div>
            </div>
          </DisenoE>
        </section>
      ))}
    </main>
  );
}
