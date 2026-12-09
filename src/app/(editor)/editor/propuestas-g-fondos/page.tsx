import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { editorDisponible, hostLocal } from "@/lib/editor/guardia";
import { PropuestasFondosG, type OpcionFondo } from "./PropuestasFondosG";

// Propuestas de fondos para la versión H (dueño, 8-dic-2026: ninguna parte de la portada ni de la ficha se queda en
// texto sobre blanco; el ejemplo es F). Cada opción es la página de G de verdad con ?fondo=… (src/components/g/
// fondosG.tsx). Solo en esta Mac: /editor/propuestas-g-fondos. Al elegir, la carpeta se mueve a _para-borrar
// (docs/editor.md › Propuestas).

export const dynamic = "force-dynamic";

const OPCIONES: OpcionFondo[] = [
  {
    codigo: "G1",
    fondo: "g1",
    nombre: "Azul y naranja",
    idea: "Bloques de color fuertes que se turnan. Azul hondo con letra blanca, crema cálida y cielo. La palabra clave va en naranja o con marcatextos naranja, y una palabra grande difuminada atrás (AGUA, SECO, 4.9, 2,000).",
  },
  {
    codigo: "F2",
    fondo: "f2",
    nombre: "Cielo suave",
    idea: "Lo más parecido a F. Azules muy claros en degradado, manchas de luz naranja y azul difuminadas y la palabra clave en azul claro. Todo claro y tranquilo.",
  },
  {
    codigo: "F3",
    fondo: "f3",
    nombre: "La línea del agua",
    idea: "Con la idea de G. En las partes claras el agua sube por abajo con su orilla en olas, como en la regla de la entrada. Las partes oscuras son agua honda con olas claras. La palabra clave lleva una ola naranja abajo.",
  },
  {
    codigo: "Hoy",
    fondo: "hoy",
    nombre: "Como está hoy",
    idea: "Para comparar. Varias partes son texto sobre blanco.",
  },
];

export default async function PaginaPropuestasFondosG() {
  if (!editorDisponible() || !hostLocal((await headers()).get("host"))) notFound();
  return <PropuestasFondosG opciones={OPCIONES} />;
}
