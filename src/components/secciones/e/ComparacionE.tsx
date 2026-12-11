// Sección «e-comparacion»: la tabla «¿Por qué una compuerta?» de la portada de C, Diluvium contra sacos de arena y tablas
// de madera (dueño, 9-dic-2026, «Lo que siempre lleva la portada» S7 en docs/cro.md). Es la pieza compartida
// cd/TablaComparacionCD con el diseño T4 «Noche» que eligió el dueño, con los mismos datos que A (piezas «option» y
// «row», «logo» de Diluvium). Aquí solo va lo de C: su fondo con corte en diagonal (DisenoE), sus letras y su título con
// la palabra resaltada. Va justo después de «el problema», donde ya se ven los costales que dejan pasar el agua.

import type { PropsSeccion } from "../registro";
import { texto } from "@/lib/contenido";
import { textoVersion } from "../landing/datos";
import { formatoE as formato } from "./formatoE";
import { claseFondoE } from "./comun";
import { TablaComparacionCD } from "../cd/TablaComparacionCD";

export function ComparacionE({ seccion }: PropsSeccion) {
  const a = seccion.ajustes;
  return (
    <section data-seccion={seccion.tipo} id={seccion.id} aria-labelledby={`titulo-${seccion.id}`} className={`${claseFondoE(texto(a, "fondo") || "blanco")} pt-12 pb-24 md:pt-20 md:pb-28`}>
      <div className="marco-version">
        <TablaComparacionCD seccion={seccion} titulo={formato(textoVersion(a, "heading"))} claseTitulo="titulo-version m-0 text-[30px] leading-[1.15] md:text-[40px]" />
      </div>
    </section>
  );
}
