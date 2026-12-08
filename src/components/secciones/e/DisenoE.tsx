// Contenedor de las letras y los fondos de la versión E (dueño, 8-dic-2026: letras de «Agua clara», colores de «Acero»,
// estilo «Corte diagonal», sin palabras grandes atrás). Envuelve cada pieza de E (e/registro.tsx) sin caja propia
// («contents»), como hace D. Todas toman las letras; menos el encabezado y el pie, también el degradado y el corte en
// diagonal (fondos-e.css), también las que E comparte con C y D (cd/). Dentro de C y D nada cambia,
// porque solo E las envuelve.

import type { ComponentType } from "react";
import type { PropsSeccion } from "../registro";
import "./fondos-e.css";
import { LETRAS_E } from "./letras";

export function conDisenoE(Pieza: ComponentType<PropsSeccion>, conFondo = false): ComponentType<PropsSeccion> {
  function PiezaE(props: PropsSeccion) {
    return (
      <div className={`diseno-e contents ${LETRAS_E.clase} ${conFondo ? "diseno-e-fondo" : ""}`}>
        <Pieza {...props} />
      </div>
    );
  }
  return PiezaE;
}
