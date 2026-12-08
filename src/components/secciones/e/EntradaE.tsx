// Sección «e-entrada»: la primera pantalla de la portada de E (investigación, portada › 2). El título con la promesa,
// una línea de cómo se cumple y un video real de la compuerta deteniendo agua («video», video automático; si no hay,
// la foto «image»). Debajo, «4.9 de 5 en 238 reseñas» (lleva a las reseñas de la portada). El sello de Shark Tank ya no
// va aquí (dueño, 8-dic-2026, Mapa 33): vive en grande en «e-fundador». Un solo botón, «Ver la compuerta», sin precio: la portada cuenta la historia y el
// precio vive en la ficha. Es corta a propósito para que la siguiente parte se asome (NN/g, «pisos falsos»).

import Image from "next/image";
import type { PropsSeccion } from "../registro";
import { texto } from "@/lib/contenido";
import { estiloFoto, marcaEditar } from "@/lib/mapa";
import { tieneSonido } from "@/lib/videos";
import { calificacion, tx } from "../landing/datos";
import { formatoE as formato } from "./formatoE";
import { VideoAutomatico } from "../landing/VideoAutomatico";
import { BOTON_E, CalificacionE, rellenarE } from "./comun";

export function EntradaE({ seccion }: PropsSeccion) {
  const a = seccion.ajustes;
  const t = (clave: string) => rellenarE(texto(a, clave));
  const video = texto(a, "video");
  const foto = texto(a, "image");
  return (
    <section data-seccion={seccion.tipo} aria-labelledby={`titulo-${seccion.id}`} className="bg-white text-[#1f2a37]">
      <div className="marco-version grid gap-3.5 pt-4 pb-5 lg:grid-cols-2 lg:items-center lg:gap-x-14 lg:gap-y-5 lg:pt-12 lg:pb-14">
        <div>
          <h1 id={`titulo-${seccion.id}`} className="titulo-version m-0 text-[36px] leading-[1.06] text-[#0b2545] md:text-[58px]">
            {formato(t("heading"))}
          </h1>
          {texto(a, "text") && <p className="m-0 mt-2.5 text-[19px] leading-[1.5] md:text-[21px]">{formato(t("text"))}</p>}
        </div>
        {(video || foto) && (
          <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-[#f4f6f8] lg:row-span-2 lg:aspect-square">
            {video ? (
              <VideoAutomatico
                src={video}
                poster={texto(a, "video_poster")}
                alt={texto(a, "alt")}
                estilo={estiloFoto(a, "video")}
                tocaParaOir={tx(a, "sound_hint", "Toque para oír")}
                sinSonido={!tieneSonido(video)}
                marca={marcaEditar(seccion.id, "", "video")}
                fotoInmediata
                // Dueño, 8-dic-2026: empieza en cuanto abre la portada y con la música.
                conSonido
                tamanos="(min-width: 1024px) 600px, calc(100vw - 32px)"
              />
            ) : (
              <Image src={foto} alt={texto(a, "alt")} fill priority sizes="(min-width: 1024px) 600px, calc(100vw - 32px)" className="object-cover" style={estiloFoto(a)} {...marcaEditar(seccion.id, "", "image")} />
            )}
          </div>
        )}
        <div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2.5">
            {texto(a, "rating_text") && (
              <a href={tx(a, "rating_link", "#resenas")} data-evento="calificacion_portada" className="inline-flex min-h-11 items-center no-underline">
                <CalificacionE numero={calificacion()} texto={t("rating_text")} />
              </a>
            )}
          </div>
          <a href={tx(a, "button_link", "/products/compuerta-anti-inundaciones")} data-evento="boton_portada" className={`${BOTON_E} mt-4 sm:min-w-[320px]`}>
            {tx(a, "button_text", "Ver la compuerta")}
          </a>
        </div>
      </div>
    </section>
  );
}
