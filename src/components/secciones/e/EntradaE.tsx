// Sección «e-entrada»: la primera pantalla de la portada de E (investigación, portada › 2). El título con la promesa,
// una línea de cómo se cumple y un video real de la compuerta deteniendo agua («video», video automático; si no hay,
// la foto «image»). Debajo, «4.9 de 5 en 238 reseñas» (lleva a las reseñas de la portada). El sello de Shark Tank ya no
// va aquí (dueño, 8-dic-2026, Mapa 33): vive en grande en «e-fundador». Un solo botón, «Evite inundaciones» (dueño, 10-dic-2026), sin precio: la portada cuenta la historia y el
// precio vive en la ficha. Es corta a propósito para que la siguiente parte se asome (NN/g, «pisos falsos»).
// Dueño, 9-dic-2026 (S2 de docs/cro.md): hasta abajo, la franja de logos de las empresas con las que ha trabajado
// Diluvium (piezas «logo»; cd/FranjaLogosCD), sin título ni recuadro, en el azul marino de C.

import Image from "next/image";
import type { PropsSeccion } from "../registro";
import { texto } from "@/lib/contenido";
import { estiloFoto, marcaEditar } from "@/lib/mapa";
import { tieneSonido } from "@/lib/videos";
import { calificacion, tx } from "../landing/datos";
import { formatoE as formato } from "./formatoE";
import { VideoAutomatico } from "../landing/VideoAutomatico";
import { BOTON_E, RESENAS, rellenarE } from "./comun";
import { EstrellaD } from "../d/comun";
import { FranjaLogosCD } from "../cd/FranjaLogosCD";

/** Tres fotos de clientes con 5 estrellas (reseñas publicadas) para el renglón de la calificación. */
const FOTOS_CLIENTES = RESENAS.filter((r) => Number(r.calificacion) === 5 && r.fotos?.length).slice(0, 3).map((r) => r.fotos[0]);

export function EntradaE({ seccion }: PropsSeccion) {
  const a = seccion.ajustes;
  const t = (clave: string) => rellenarE(texto(a, clave));
  const video = texto(a, "video");
  const foto = texto(a, "image");
  const logos = seccion.bloques
    .filter((b) => b.tipo === "logo" && texto(b.ajustes, "image"))
    .map((b) => ({ id: b.id, src: texto(b.ajustes, "image"), alt: texto(b.ajustes, "alt") || "Logo de una empresa cliente" }));
  return (
    <section data-seccion={seccion.tipo} aria-labelledby={`titulo-${seccion.id}`} className="bg-white text-[#1f2a37]">
      <div className={`marco-version grid gap-3.5 pt-4 ${logos.length ? "pb-3" : "pb-5"} lg:grid-cols-2 lg:items-center lg:gap-x-14 lg:gap-y-5 lg:pt-12 ${logos.length ? "lg:pb-8" : "lg:pb-14"}`}>
        {/* En la computadora el texto y las estrellas se juntan al centro, junto al video, sin hueco entre ellos (revisión
            de ventas, 9-dic-2026: la prueba social en la primera pantalla). */}
        <div className="lg:self-end">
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
        <div className="lg:self-start">
          {/* Dueño, 8-dic-2026 (Mapa 32): «+2000 ventas» más grande y, en el hueco de la derecha, fotos de clientes
              (reseñas publicadas), en el mismo renglón para que el botón de abajo no se mueva. Desde el 11-dic-2026 dice «Más de
              2,000 ventas» (más largo): en celulares de menos de 400 px va un poco más chico y sin las fotos, para que nada se
              salga de la pantalla. */}
          {texto(a, "rating_text") && (
            <a href={tx(a, "rating_link", "#resenas")} data-evento="calificacion_portada" className="flex min-h-11 w-full items-center justify-between gap-2 no-underline lg:max-w-[560px]">
              <span className="flex min-w-0 items-center gap-1.5 text-[#0b2545] md:gap-2">
                <strong className="font-titulo text-[22px] leading-none">{calificacion()}</strong>
                <span className="flex text-estrella" role="img" aria-label={`${calificacion()} de 5 estrellas`}>
                  {[0, 1, 2, 3, 4].map((i) => (
                    <EstrellaD key={i} />
                  ))}
                </span>
                <span className="font-titulo text-[17px] leading-none font-extrabold whitespace-nowrap min-[400px]:text-[19px] md:text-[21px]">{t("rating_text")}</span>
              </span>
              <span className="flex shrink-0 -space-x-2.5 max-[399px]:hidden" aria-hidden="true">
                {FOTOS_CLIENTES.map((f, i) => (
                  <span key={f} className={`relative size-8 overflow-hidden rounded-full bg-white ring-2 ring-white md:size-10 ${i === 2 ? "max-[420px]:hidden" : ""}`}>
                    <Image src={f} alt="" fill sizes="40px" className="object-cover" />
                  </span>
                ))}
              </span>
            </a>
          )}
          <a href={tx(a, "button_link", "/products/compuerta-anti-inundaciones")} data-evento="boton_portada" className={`${BOTON_E} mt-4 sm:min-w-[320px]`}>
            {tx(a, "button_text", "Evite inundaciones")}
          </a>
        </div>
      </div>
      <FranjaLogosCD logos={logos} color="#0b2545" opacidad={0.55} sinPausa className="pb-5 lg:pb-10" />
    </section>
  );
}
