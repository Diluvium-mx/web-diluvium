import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { editorDisponible, hostLocal } from "@/lib/editor/guardia";
import { PropuestasFondosE } from "./PropuestasFondosE";

// Propuestas de estilo de la versión E (dueño, 8-dic-2026: letras nuevas y ninguna parte en texto sobre
// blanco). Tres estilos con las piezas reales de E. Solo en esta Mac: /editor/propuestas-e-fondos. Al elegir,
// la carpeta se mueve a _para-borrar (docs/editor.md › Propuestas).

export const dynamic = "force-dynamic";

export default async function PaginaPropuestasFondosE() {
  if (!editorDisponible() || !hostLocal((await headers()).get("host"))) notFound();
  return <PropuestasFondosE />;
}
