// Sección «d-comparacion»: la tabla «¿Por qué una compuerta?», Diluvium contra sacos de arena y tablas de madera (dueño,
// 9-dic-2026, S7 de docs/cro.md). Es la pieza compartida cd/TablaComparacionCD (diseño T4 «Noche» que eligió el dueño)
// con los colores de B: el azul marino de B y la palabra resaltada en amarillo. Mismas piezas que en A: «option» (foto
// y nombre de cada otra opción) y «row» (lo que se compara, con «si» o «no»). Va después de «Lo que una inundación se
// lleva», como la respuesta a qué hacer.

import type { PropsSeccion } from "../registro";
import { texto } from "@/lib/contenido";
import { textoVersion } from "../landing/datos";
import { formato } from "../landing/formato";
import { TablaComparacionCD } from "../cd/TablaComparacionCD";
import { AdornoD, fondoD } from "./fondos";

export function ComparacionD({ seccion }: PropsSeccion) {
  const a = seccion.ajustes;
  return (
    <section data-seccion="d-comparacion" aria-labelledby={`titulo-${seccion.id}`} className={`${fondoD(texto(a, "fondo") || "gris")} pt-10 pb-20 md:pt-14`}>
      <AdornoD a={a} />
      <div className="marco-version">
        <TablaComparacionCD
          seccion={seccion}
          titulo={formato(textoVersion(a, "heading"))}
          claseTitulo="titulo-version m-0 text-[30px] leading-[1.15] md:text-[40px]"
          claseCaja="bg-linear-to-b from-[#0f3460] to-[#071a33] shadow-[0_30px_60px_-30px_rgba(7,26,51,0.85)] ring-1 ring-[#ffc83d]/25"
          claseResalte="[&_.text-boton]:text-[#ffc83d]!"
        />
      </div>
    </section>
  );
}
