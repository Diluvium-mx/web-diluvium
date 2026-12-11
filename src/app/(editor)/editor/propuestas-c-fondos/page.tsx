import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { editorDisponible, hostLocal } from "@/lib/editor/guardia";
import { PropuestasFondosC, type OpcionFondoC } from "./PropuestasFondosC";

// Propuestas de dibujos de fondo para C (dueño, 10-dic-2026 en la noche: las gotas eran solo de B; C lleva sus propios
// elementos, distintos de las gotas de B y de los planos, curvas de nivel y olas de raya de A). Cada opción es la página
// de C de verdad con una hoja de estilos encima (fondos.ts), así la página no cambia hasta que el dueño elija. Solo en
// esta Mac: /editor/propuestas-c-fondos. Al elegir, la carpeta se mueve a _para-borrar.

export const dynamic = "force-dynamic";

const OPCIONES: OpcionFondoC[] = [
  {
    codigo: "C-F1",
    fondo: "ondas",
    nombre: "Ondas en el agua",
    idea: "Círculos que se abren como cuando cae algo en agua quieta. Cada anillo es más delgado y más tenue hacia afuera, con un filo claro que les da brillo. Uno grande en una esquina y uno chico en la contraria, y cambian de lado en cada parte.",
  },
  {
    codigo: "C-F2",
    fondo: "olas",
    nombre: "Olas en capas con brillo",
    idea: "Tres olas rellenas, una detrás de otra, en azules cada vez más hondos, con un filo blanco en la cresta como la luz sobre el agua. Van en la parte de abajo de cada parte y se desvanecen antes de la orilla.",
  },
  {
    codigo: "C-F3",
    fondo: "cantera",
    nombre: "Cantera de la entrada",
    idea: "Piedras de cantera como las de una fachada o el piso de una entrada, en hileras de distinto largo con su junta clara. Muy tenues, se ven en una esquina y se pierden hacia el centro, donde va el texto.",
  },
  {
    codigo: "Hoy",
    fondo: "hoy",
    nombre: "Como está hoy",
    idea: "Para comparar. Los degradados azules de C sin dibujos, ya sin las gotas.",
  },
];

export default async function PaginaPropuestasFondosC() {
  if (!editorDisponible() || !hostLocal((await headers()).get("host"))) notFound();
  return <PropuestasFondosC opciones={OPCIONES} />;
}
