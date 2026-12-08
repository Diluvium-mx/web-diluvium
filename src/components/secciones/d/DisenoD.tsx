// Contenedor de las letras y los fondos de la versión D (dueño, 8-dic-2026: propuesta B «Agua»). Envuelve cada pieza de
// D (d/registro.tsx) con las letras de D (letras.ts), sin caja propia («contents»). Las piezas compartidas con C y E (cd/:
// título, premios, contacto, historia…) además toman aquí, desde afuera, el fondo con diseño de D; dentro de C y de E se
// ven igual que siempre, porque solo D las envuelve.

import type { ComponentType } from "react";
import type { PropsSeccion } from "../registro";
import { texto } from "@/lib/contenido";
import { LETRAS_D } from "./letras";
import { fondoDesdeAfueraD } from "./fondos";

export function conDisenoD(Pieza: ComponentType<PropsSeccion>, fondoDesdeAfuera = false): ComponentType<PropsSeccion> {
  function PiezaD(props: PropsSeccion) {
    const fondo = fondoDesdeAfuera ? fondoDesdeAfueraD(texto(props.seccion.ajustes, "fondo") || "blanco") : "";
    return (
      <div className={`contents ${LETRAS_D} ${fondo}`}>
        <Pieza {...props} />
      </div>
    );
  }
  return PiezaD;
}
