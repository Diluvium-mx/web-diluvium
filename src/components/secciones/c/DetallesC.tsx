// Sección «c-detalles»: «Medidas y materiales» de la ficha de C. El dueño eligió el 8-dic-2026 la foto de la compuerta
// con sus partes numeradas (PartesC) en lugar de los 4 apartados que se abrían. Los datos cortos, las tres promesas y la
// foto se cambian en el administrador; si no, se usan los de abajo.

import type { PropsSeccion } from "../registro";
import { texto } from "@/lib/contenido";
import { textoVersion, tx } from "../landing/datos";
import { formato } from "../landing/formato";
import { claseFondoC, Etiqueta, TITULO_C } from "./comun";
import { PartesC } from "./PartesC";

export function DetallesC({ seccion }: PropsSeccion) {
  const a = seccion.ajustes;
  const fondo = texto(a, "fondo") || "blanco";
  return (
    <section data-seccion="c-detalles" id="detalles" aria-labelledby={`titulo-${seccion.id}`} className={`${claseFondoC(fondo)} py-8 md:py-14`}>
      <div className="marco-version max-w-[880px]">
        <Etiqueta>{formato(textoVersion(a, "subheading"))}</Etiqueta>
        <h2 id={`titulo-${seccion.id}`} className={`${TITULO_C} titulo-c`}>
          {formato(textoVersion(a, "heading"))}
        </h2>
        <PartesC
          datos={[
            { label: tx(a, "data_1_label", "Detiene"), value: tx(a, "data_1", "50 cm de agua") },
            { label: tx(a, "data_2_label", "Peso"), value: tx(a, "data_2", "13 kg") },
            { label: tx(a, "data_3_label", "Grosor"), value: tx(a, "data_3", "4 cm") },
            { label: tx(a, "data_4_label", "Se coloca en"), value: tx(a, "data_4", "10 minutos") },
          ]}
          promesas={[
            tx(a, "promise_1", "Envío gratis, llega en 3 a 5 días hábiles"),
            tx(a, "promise_2", "1 año para devolverla"),
            tx(a, "promise_3", "1 año de garantía"),
          ]}
          foto={tx(a, "parts_image", "/media/files/1.Compuertarecta.jpg")}
        />
      </div>
    </section>
  );
}
