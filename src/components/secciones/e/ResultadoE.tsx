// Sección «e-resultado»: el resultado soñado (investigación, portada › 4; Hormozi, ecuación de valor). «Mientras llueve
// afuera. Adentro todo sigue seco.» Desde el 8-dic-2026 (dueño: la portada de E, nueva y distinta de C y D) la prueba
// es una foto grande que cambia entre «Sin compuerta» («image_before») y «Con Diluvium» («image») con dos botones
// (AntesDespuesE; se alterna sola hasta que la persona toca uno). Si solo hay una foto, va sola; si hay «video», el video
// automático. Los datos (piezas «chip») van como 3 recuadros grandes con su ícono, uno junto a otro.

import Image from "next/image";
import type { PropsSeccion } from "../registro";
import { texto } from "@/lib/contenido";
import { estiloFoto, marcaEditar } from "@/lib/mapa";
import { tieneSonido } from "@/lib/videos";
import { tx } from "../landing/datos";
import { formatoE as formato } from "./formatoE";
import { VideoAutomatico } from "../landing/VideoAutomatico";
import { claseFondoE, IconoE, rellenarE, TituloE } from "./comun";
import { AntesDespuesE } from "./AntesDespuesE";

export function ResultadoE({ seccion }: PropsSeccion) {
  const a = seccion.ajustes;
  const t = (clave: string) => rellenarE(texto(a, clave));
  const video = texto(a, "video");
  const foto = texto(a, "image");
  const antes = texto(a, "image_before");
  const oscuro = texto(a, "fondo") === "marino";
  const chips = seccion.bloques.filter((b) => b.tipo === "chip" && texto(b.ajustes, "text"));
  return (
    <section data-seccion={seccion.tipo} id={seccion.id} aria-labelledby={`titulo-${seccion.id}`} className={`${claseFondoE(texto(a, "fondo") || "blanco")} py-12 md:py-20`}>
      <div className="marco-version grid gap-7 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:items-center lg:gap-14">
        <div className="lg:order-2">
          <TituloE id={`titulo-${seccion.id}`} oscuro={oscuro}>
            {formato(t("heading"))}
          </TituloE>
          {texto(a, "text") && <p className="m-0 mt-5 text-[19px] leading-[1.6]">{formato(t("text"))}</p>}
          {chips.length > 0 && (
            <ul className="m-0 mt-6 grid list-none grid-cols-3 gap-2.5 p-0 md:gap-4">
              {chips.map((b) => (
                <li key={b.id} data-pieza={b.id} className="flex flex-col items-center rounded-2xl bg-white px-2 py-4 text-center shadow-[0_12px_30px_-22px_rgba(11,37,69,0.55)] ring-1 ring-[#dde2e8] md:px-4 md:py-6">
                  <span className="flex size-12 items-center justify-center rounded-full bg-[#0b2545] text-[#ffc83d] md:size-14">
                    <IconoE nombre={texto(b.ajustes, "icon") || "palomita"} className="size-6 md:size-7" />
                  </span>
                  <span className="mt-2.5 text-[15px] leading-[1.3] font-bold text-[#0b2545] md:text-[17px]">{rellenarE(texto(b.ajustes, "text"))}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className="lg:order-1">
          {video ? (
            <figure className="m-0">
              <div className="relative aspect-square overflow-hidden rounded-2xl bg-[#0b2545] md:aspect-[4/3]">
                <VideoAutomatico
                  src={video}
                  poster={texto(a, "video_poster")}
                  alt={texto(a, "alt")}
                  estilo={estiloFoto(a, "video")}
                  tocaParaOir={tx(a, "sound_hint", "Toque para oír")}
                  sinSonido={!tieneSonido(video)}
                  marca={marcaEditar(seccion.id, "", "video")}
                />
              </div>
              {texto(a, "caption") && <figcaption className="mt-2.5 text-[16px] leading-snug text-[#4a5568]">{formato(t("caption"))}</figcaption>}
            </figure>
          ) : antes && foto ? (
            <AntesDespuesE
              antes={{ src: antes, alt: texto(a, "alt_before"), etiqueta: tx(a, "label_before", "Sin compuerta"), estilo: estiloFoto(a, "image_before"), marca: marcaEditar(seccion.id, "", "image_before") }}
              despues={{ src: foto, alt: texto(a, "alt"), etiqueta: tx(a, "label_after", "Con Diluvium"), estilo: estiloFoto(a, "image"), marca: marcaEditar(seccion.id, "", "image") }}
            />
          ) : (
            foto && (
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-[#f4f6f8]">
                <Image src={foto} alt={texto(a, "alt")} fill sizes="(min-width: 1024px) 620px, calc(100vw - 32px)" className="object-cover" style={estiloFoto(a)} {...marcaEditar(seccion.id, "", "image")} />
              </div>
            )
          )}
        </div>
      </div>
    </section>
  );
}
