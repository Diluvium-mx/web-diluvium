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

// Fotos más grandes (dueño, 8-dic-2026, eligió la opción 3 de tres): lado a lado, de orilla a orilla de la pantalla
// en el celular, sin márgenes y más altas (9 de ancho por 16 de alto), con su letrero abajo más grande. En la
// computadora, 3 por 4 con esquinas redondas. Las otras propuestas están en _para-borrar/2026-12-08/propuestas-c-portada-codigo.
function Foto({ src, alt, letrero, bueno, marca, estilo }: { src: string; alt: string; letrero: string; bueno: boolean; marca: Record<string, string>; estilo?: React.CSSProperties }) {
  return (
    <figure className="m-0">
      <div className="relative aspect-[9/16] overflow-hidden md:aspect-[3/4] md:rounded-3xl">
        <Image src={src} alt={alt} fill sizes="(min-width: 768px) 560px, 50vw" className="object-cover" style={estilo} {...marca} />
        {letrero && (
          <figcaption className={`absolute bottom-3 left-3 rounded-full px-4 py-2 text-[18px] leading-none font-bold text-white md:text-[20px] ${bueno ? "bg-[#14632f]" : "bg-[#9b1c1c]"}`}>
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
  return (
    <section data-seccion="c-resultado" aria-labelledby={`titulo-${seccion.id}`} className={`${claseFondoC(fondo)} py-8 md:py-14`}>
      <div className="marco-version max-w-[1000px]">
        <Etiqueta>{formato(textoVersion(a, "subheading"))}</Etiqueta>
        <h2 id={`titulo-${seccion.id}`} className={`${TITULO_C} titulo-c`}>
          {formato(textoVersion(a, "heading"))}
        </h2>
        {texto(a, "text") && <p className="m-0 mt-3 text-[19px] leading-[1.6]">{formato(textoVersion(a, "text"))}</p>}
        {(antes || despues) && (
          <div className="-mx-(--margen-version) mt-6 grid grid-cols-2 gap-1 md:mx-0 md:gap-6">
            {antes && <Foto src={antes} alt={texto(a, "alt_before")} letrero={texto(a, "label_before")} bueno={false} marca={marcaEditar(seccion.id, "", "image_before")} estilo={estiloFoto(a, "image_before")} />}
            {despues && <Foto src={despues} alt={texto(a, "alt")} letrero={texto(a, "label_after")} bueno marca={marcaEditar(seccion.id, "", "image")} estilo={estiloFoto(a)} />}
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
