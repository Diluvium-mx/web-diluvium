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
          // Los datos cortos solo si la plantilla los trae. Desde el 10-dic-2026 la ficha técnica (c-ficha-tecnica) tiene
          // todos los datos, así que la compuerta ya no los repite aquí. Nunca un peso por defecto: el de la compuerta
          // sola no está confirmado (dueño, 10-dic-2026).
          datos={[1, 2, 3, 4]
            .filter((n) => texto(a, `data_${n}`))
            .map((n) => ({ label: textoVersion(a, `data_${n}_label`), value: textoVersion(a, `data_${n}`) }))}
          promesas={[
            tx(a, "promise_1", "Envío gratis, llega en 3 a 5 días hábiles"),
            tx(a, "promise_2", "1 año para devolverla"),
            tx(a, "promise_3", "Garantía en todos los productos"),
          ]}
          foto={tx(a, "parts_image", "/media/files/1.Compuertarecta.jpg")}
        />
      </div>
    </section>
  );
}
