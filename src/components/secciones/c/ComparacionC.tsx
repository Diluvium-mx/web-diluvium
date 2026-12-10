// Sección «c-comparacion»: Diluvium contra sacos de arena y tablas de madera (dueño, 8-dic-2026: viene de la tabla
// «¿Por qué somos tu mejor opción?» de la tienda de hoy, rehecha como tabla de verdad). Va en la portada en lugar de los
// premios. Piezas «option» (foto y nombre de cada otra opción) y «row» (lo que se compara: «diluvium», «op_1», «op_2»
// con «si» o «no»). Desde el 9-dic-2026 es el diseño T4 que eligió el dueño (cd/TablaComparacionCD); la tabla de antes,
// en naranja, está en _para-borrar/2026-12-09/tabla-a-opciones.

import type { PropsSeccion } from "../registro";
import { texto } from "@/lib/contenido";
import { textoVersion } from "../landing/datos";
import { formato } from "../landing/formato";
import { claseFondoC, TITULO_C } from "./comun";
import { TablaComparacionCD } from "../cd/TablaComparacionCD";

export function ComparacionC({ seccion }: PropsSeccion) {
  const a = seccion.ajustes;
  const fondo = texto(a, "fondo") || "claro";
  return (
    <section data-seccion="c-comparacion" aria-labelledby={`titulo-${seccion.id}`} className={`${claseFondoC(fondo)} py-10 md:py-16`}>
      <div className="marco-version">
        <TablaComparacionCD seccion={seccion} titulo={formato(textoVersion(a, "heading"))} claseTitulo={`${TITULO_C} titulo-c`} />
      </div>
    </section>
  );
}
