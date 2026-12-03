// Sección «e-entrada»: la primera pantalla de la portada de E (investigación, portada › 2). El título con la promesa,
// una línea de cómo se cumple y un video real de la compuerta deteniendo agua («video», video automático; si no hay,
// la foto «image»). Debajo, «4.9 de 5 en 238 reseñas» (lleva a las reseñas de la portada) y el sello de Shark Tank, que
// abre su ventana (VentanaSharkTank). Un solo botón, «Ver la compuerta», sin precio: la portada cuenta la historia y el
// precio vive en la ficha. Es corta a propósito para que la siguiente parte se asome (NN/g, «pisos falsos»).

import Image from "next/image";
import type { PropsSeccion } from "../registro";
import { texto } from "@/lib/contenido";
import { estiloFoto, marcaEditar } from "@/lib/mapa";
import { tieneSonido } from "@/lib/videos";
import { calificacion, tx } from "../landing/datos";
import { formato } from "../landing/formato";
import { VideoAutomatico } from "../landing/VideoAutomatico";
import { VentanaSharkTank } from "../landing/VentanaSharkTank";
import { BOTON_E, CalificacionE, rellenarE } from "./comun";

export function EntradaE({ seccion }: PropsSeccion) {
  const a = seccion.ajustes;
  const t = (clave: string) => rellenarE(texto(a, clave));
  const video = texto(a, "video");
  const foto = texto(a, "image");
  const sharkVideo = texto(a, "shark_video");
  const sharkLogo = texto(a, "shark_logo");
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
            {sharkVideo && (
              <VentanaSharkTank
                className="group inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-lg border border-[#dde2e8] bg-white py-1 pr-3 pl-1.5 text-left text-[16px] leading-tight font-bold text-[#0b2545] hover:border-[#0b2545]"
                etiqueta={t("shark_text")}
                titulo={tx(a, "shark_popup_title", "Shark Tank México")}
                foto={texto(a, "shark_image") || undefined}
                alt={texto(a, "shark_alt") || undefined}
                video={sharkVideo}
                cerrar={tx(a, "shark_close", "Seguir viendo la página")}
              >
                {sharkLogo && (
                  <span className="flex h-9 w-12 shrink-0 items-center justify-center">
                    <Image src={sharkLogo} alt="" width={160} height={128} className="h-full w-auto object-contain" />
                  </span>
                )}
                {t("shark_text")}
                <svg viewBox="0 0 24 24" className="size-4 shrink-0 transition-transform group-hover:translate-x-0.5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
                  <path d="M9 6l6 6-6 6" />
                </svg>
              </VentanaSharkTank>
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
