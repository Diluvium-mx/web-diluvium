// Contenedor de las letras y los fondos de la versión E (dueño, 8-dic-2026). Pone las letras (letras.ts) y la clase de
// los fondos (fondos-e.css). Todo lo de adentro, también las piezas que E comparte con C y D, toma estas letras y fondos;
// fuera de este contenedor nada cambia. «estilo» es una de las tres propuestas de /editor/propuestas-e-fondos.

import type { ReactNode } from "react";
import "./fondos-e.css";
import { LETRAS_E } from "./letras";

export type EstiloE = "1" | "2" | "3";

export function DisenoE({ estilo, children, className = "" }: { estilo: EstiloE; children: ReactNode; className?: string }) {
  return <div className={`diseno-e diseno-e-${estilo} ${LETRAS_E.clase} ${className}`}>{children}</div>;
}
