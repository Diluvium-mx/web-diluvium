// Sección «c-resultado»: «Llueve afuera. Adentro todo sigue seco.» (dueño, 7-dic-2026: revisión de portada y ficha de
// C). La misma entrada sin compuerta y con Diluvium, una junto a la otra con su letrero, para que se vea el resultado
// sin tener que leer. Debajo, piezas «chip»: datos cortos con su ícono («icon»: agua, gota, reloj…).

import Image from "next/image";
import type { PropsSeccion } from "../registro";
import { texto } from "@/lib/contenido";
import { estiloFoto, marcaEditar } from "@/lib/mapa";
import { textoVersion } from "../landing/datos";
import { formato } from "../landing/formato";
import { claseFondoC, Etiqueta, IconoC, TITULO_C } from "./comun";
import { ComparadorC } from "./ComparadorC";

// Fotos más grandes (dueño, 8-dic-2026). Mientras elige, «diseno»: "1" una arriba de otra a todo lo ancho; "2" una
// sola foto con barra para comparar (ComparadorC); "3" lado a lado de orilla a orilla, más altas. Sin «diseno» (dueño,
// 8-dic-2026, segunda vuelta): en el mismo lugar, lado a lado, lo más grandes posible y sin recortar los lados. En el
// celular van de orilla a orilla de la pantalla y la caja tiene la forma de la foto (3 de ancho por 4 de alto).
const CAJA: Record<string, string> = {
  "": "aspect-[3/4] md:rounded-3xl",
  "1": "aspect-[4/5] rounded-3xl",
  "3": "aspect-[9/16] md:aspect-[3/4] md:rounded-3xl",
};
const MEDIDAS: Record<string, string> = { "": "(min-width: 768px) 560px, 50vw", "1": "(min-width: 768px) 560px, 100vw", "3": "(min-width: 768px) 560px, 50vw" };

function Foto({ src, alt, letrero, bueno, marca, estilo, diseno }: { src: string; alt: string; letrero: string; bueno: boolean; marca: Record<string, string>; estilo?: React.CSSProperties; diseno: string }) {
  const grande = diseno === "1" || diseno === "3";
  return (
    <figure className="m-0">
      <div className={`relative overflow-hidden ${CAJA[diseno] ?? CAJA[""]}`}>
        <Image src={src} alt={alt} fill sizes={MEDIDAS[diseno] ?? MEDIDAS[""]} className="object-cover" style={estilo} {...marca} />
        {letrero && (
          <figcaption
            className={`absolute rounded-full font-bold text-white ${grande ? "bottom-3 left-3 px-4 py-2 text-[18px] leading-none md:text-[20px]" : "top-2.5 left-2.5 px-3 py-1.5 text-[15px] leading-none md:top-4 md:left-4 md:text-[17px]"} ${bueno ? "bg-[#14632f]" : "bg-[#9b1c1c]"}`}
          >
            {letrero}
          </figcaption>
        )}
      </div>
    </figure>
  );
}

export function ResultadoC({ seccion }: PropsSeccion) {
  const a = seccion.ajustes;
  const fondo = texto(a, "fondo") || "claro";
  const antes = texto(a, "image_before");
  const despues = texto(a, "image");
  const datos = seccion.bloques.filter((b) => b.tipo === "chip" && texto(b.ajustes, "text"));
  const diseno = texto(a, "diseno");
  const rejilla: Record<string, string> = {
    "": "-mx-(--margen-version) mt-6 grid grid-cols-2 gap-1.5 md:mx-0 md:gap-6",
    "1": "mt-6 grid gap-4 md:grid-cols-2 md:gap-6",
    "3": "-mx-(--margen-version) mt-6 grid grid-cols-2 gap-1 md:mx-0 md:gap-6",
  };
  return (
    <section data-seccion="c-resultado" aria-labelledby={`titulo-${seccion.id}`} className={`${claseFondoC(fondo)} py-8 md:py-14`}>
      <div className="marco-version max-w-[1000px]">
        <Etiqueta>{formato(textoVersion(a, "subheading"))}</Etiqueta>
        <h2 id={`titulo-${seccion.id}`} className={`${TITULO_C} titulo-c`}>
          {formato(textoVersion(a, "heading"))}
        </h2>
        {texto(a, "text") && <p className="m-0 mt-3 text-[19px] leading-[1.6]">{formato(textoVersion(a, "text"))}</p>}
        {diseno === "2" && antes && despues ? (
          <ComparadorC antes={antes} despues={despues} altAntes={texto(a, "alt_before")} altDespues={texto(a, "alt")} letreroAntes={texto(a, "label_before")} letreroDespues={texto(a, "label_after")} />
        ) : (antes || despues) && (
          <div className={rejilla[diseno] ?? rejilla[""]}>
            {antes && <Foto src={antes} alt={texto(a, "alt_before")} letrero={texto(a, "label_before")} bueno={false} marca={marcaEditar(seccion.id, "", "image_before")} estilo={estiloFoto(a, "image_before")} diseno={diseno} />}
            {despues && <Foto src={despues} alt={texto(a, "alt")} letrero={texto(a, "label_after")} bueno marca={marcaEditar(seccion.id, "", "image")} estilo={estiloFoto(a)} diseno={diseno} />}
          </div>
        )}
        {datos.length > 0 && (
          <ul className="m-0 mt-6 grid list-none gap-3 p-0 md:grid-cols-3 md:gap-4">
            {datos.map((b) => (
              <li key={b.id} data-pieza={b.id} className={`flex items-center gap-3 rounded-2xl ${fondo === "blanco" ? "bg-(--c-fondo)" : "bg-white"} p-3 pr-4 text-[18px] leading-snug font-semibold text-(--c-tinta) ring-1 ring-(--c-linea)`}>
                <IconoC nombre={texto(b.ajustes, "icon") || "agua"} className="size-11" />
                {formato(textoVersion(b.ajustes, "text"))}
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
