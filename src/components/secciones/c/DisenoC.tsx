// Contenedor de las letras y los fondos de la versión A (dueño, 8-dic-2026: letras de «Acero» y fondos de «Nivel del
// agua»). Envuelve cada pieza de C (las que tienen tipo «c-…») sin caja propia («contents»), como hacen D y E. Las piezas
// compartidas con D y E (cd/, ListaResenasC) toman así las letras y los fondos solo cuando salen en C; dentro de D y E
// nada cambia, porque solo los tipos «c-…» se envuelven y solo las plantillas de C los usan.

import type { ComponentType } from "react";
import type { PropsSeccion } from "../registro";
import "./fondos-c.css";
import { LETRAS_C } from "./letras";

function conDisenoCUna(Pieza: ComponentType<PropsSeccion>): ComponentType<PropsSeccion> {
  function PiezaC(props: PropsSeccion) {
    return (
      <div className={`diseno-c contents ${LETRAS_C.clase}`}>
        <Pieza {...props} />
      </div>
    );
  }
  return PiezaC;
}

/** Envuelve en el contenedor de C las piezas cuyo tipo empieza con «c-»; las demás quedan igual. */
export function conDisenoC(piezas: Record<string, ComponentType<PropsSeccion>>): Record<string, ComponentType<PropsSeccion>> {
  return Object.fromEntries(Object.entries(piezas).map(([tipo, Pieza]) => [tipo, tipo.startsWith("c-") ? conDisenoCUna(Pieza) : Pieza]));
}
