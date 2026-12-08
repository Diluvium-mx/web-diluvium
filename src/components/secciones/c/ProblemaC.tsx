// Sección «c-problema»: «Lo que está en juego» (dueño, 7-dic-2026: revisión de portada y ficha de C). Después de la
// primera pantalla, lo que cuesta no tener la compuerta: la foto de una casa después de una inundación, el título y el
// dato de las aseguradoras con su fuente (AMIS), para que se lea como un hecho y no como una exageración.
// Con piezas «image» (dueño, 8-dic-2026): la foto principal y las demás se deslizan una por una, completas y de lado a
// lado, con flechas (FotosDeslizablesC), para ver más del daño y no una sola foto.

import Image from "next/image";
import type { PropsSeccion } from "../registro";
import { texto } from "@/lib/contenido";
import { estiloFoto, marcaEditar } from "@/lib/mapa";
import { textoVersion } from "../landing/datos";
import { formato } from "../landing/formato";
import { claseFondoC, Etiqueta, TITULO_C } from "./comun";
import { NotaFuenteC } from "./NotaFuenteC";
import { FotosDeslizablesC } from "./FotosDeslizablesC";

export function ProblemaC({ seccion }: PropsSeccion) {
  const a = seccion.ajustes;
  const fondo = texto(a, "fondo") || "blanco";
  const foto = texto(a, "image");
  const fotos = [
    ...(foto ? [{ src: foto, alt: texto(a, "alt"), estilo: estiloFoto(a), marca: marcaEditar(seccion.id, "", "image") }] : []),
    ...seccion.bloques
      .filter((b) => b.tipo === "image" && texto(b.ajustes, "image"))
      .map((b) => ({ src: texto(b.ajustes, "image"), alt: texto(b.ajustes, "alt"), estilo: estiloFoto(b.ajustes), marca: marcaEditar(seccion.id, b.id, "image") })),
  ];
  return (
    <section data-seccion="c-problema" aria-labelledby={`titulo-${seccion.id}`} className={`${claseFondoC(fondo)} py-8 md:py-14`}>
      {/* En el celular: el título, la foto y el dato. En la computadora: el título y el dato a la izquierda y la foto a la
          derecha. */}
      <div className="marco-version grid gap-5 lg:grid-cols-2 lg:grid-rows-[auto_1fr] lg:gap-x-14 lg:gap-y-0">
        <div className="lg:self-end">
          <Etiqueta>{formato(textoVersion(a, "subheading"))}</Etiqueta>
          <h2 id={`titulo-${seccion.id}`} className={`${TITULO_C} titulo-c`}>
            {formato(textoVersion(a, "heading"))}
          </h2>
          {texto(a, "text") && <p className="m-0 mt-3 text-[19px] leading-[1.6]">{formato(textoVersion(a, "text"))}</p>}
        </div>
        {fotos.length > 1 ? (
          <div className="-mx-(--margen-version) lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:mx-0 lg:self-center">
            <FotosDeslizablesC fotos={fotos} etiqueta={texto(a, "gallery_label") || "Fotos de casas después de una inundación"} />
          </div>
        ) : foto && (
          <div className="relative aspect-[16/10] overflow-hidden rounded-3xl lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:aspect-[4/3] lg:self-center">
            <Image src={foto} alt={texto(a, "alt")} fill sizes="(min-width: 1024px) 600px, calc(100vw - 32px)" className="object-cover" style={estiloFoto(a)} {...marcaEditar(seccion.id, "", "image")} />
          </div>
        )}
        {texto(a, "stat") && (
          <div className={`rounded-3xl ${fondo === "blanco" ? "bg-(--c-fondo)" : "bg-white"} p-5 ring-1 ring-(--c-linea) md:p-6 lg:mt-5 lg:self-start`}>
            <p className="m-0 font-titulo text-[40px] leading-none font-bold text-[#c8102e] md:text-[48px]">{formato(textoVersion(a, "stat"))}</p>
            {/* La fuente ya no se lee en la pantalla (dueño, 8-dic-2026): va detrás de la «i», a un lado del texto del
                dato (junto al número lo partía en dos renglones en el celular). */}
            <div className="mt-2 flex items-start gap-3">
              {texto(a, "stat_text") && <p className="m-0 flex-1 text-[19px] leading-[1.5] text-(--c-tinta)">{formato(textoVersion(a, "stat_text"))}</p>}
              {texto(a, "stat_source") && <NotaFuenteC>{formato(textoVersion(a, "stat_source"))}</NotaFuenteC>}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
