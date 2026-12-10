// Sección «c-categorias»: «Compuertas para cada tipo de entrada» (dueño, 9-dic-2026, «Lo que siempre lleva la portada»
// S4 en docs/cro.md). La misma idea de la portada de hoy (index.json, content-collage): el video «¿Tu entrada es estándar
// o amplia?» y dos fotos grandes que llevan cada una a su compuerta, al estilo de A y con textos de «usted».
//   - Pieza «video»: video_hosted, poster y alt. Corre solo y sin sonido cuando se ve (video automático).
//   - Piezas «category»: foto de computadora (desktop_image), foto del celular (mobile_image, cuadrada), título,
//     texto del botón (button_label) y a dónde lleva (button_link).
// En la computadora, el video a la izquierda y las dos fotos apiladas a la derecha (como la portada 0; el dueño, 9-dic-2026,
// «están como deberían de estar»). En el celular (dueño, 9-dic-2026: que se vean todas), el video a lo ancho y debajo
// las dos fotos lado a lado, más bajas, con el título y un botón chico.
// El video empieza como el de la primera pantalla de C (e-entrada): con la música, su botón de sonido y el primer cuadro
// al instante. Reemplaza a «En su casa, su cochera o su negocio» (c-usos, A1-I7).

import Image from "next/image";
import type { PropsSeccion } from "../registro";
import { texto } from "@/lib/contenido";
import { marcaEditar } from "@/lib/mapa";
import { tieneSonido } from "@/lib/videos";
import { textoVersion } from "../landing/datos";
import { formato } from "../landing/formato";
import { VideoAutomatico } from "../landing/VideoAutomatico";
import { claseFondoC, Etiqueta, TITULO_C } from "./comun";

function Flecha() {
  return (
    <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export function CategoriasC({ seccion }: PropsSeccion) {
  const a = seccion.ajustes;
  const video = seccion.bloques.find((b) => b.tipo === "video" && texto(b.ajustes, "video_hosted"));
  const categorias = seccion.bloques.filter((b) => b.tipo === "category" && texto(b.ajustes, "heading"));
  if (!categorias.length) return null;
  return (
    <section data-seccion="c-categorias" aria-labelledby={`titulo-${seccion.id}`} className={`${claseFondoC(texto(a, "fondo") || "blanco")} py-8 md:py-14`}>
      <div className="marco-version">
        <div className="max-w-[760px] lg:mx-auto lg:text-center">
          <Etiqueta>{formato(textoVersion(a, "subheading"))}</Etiqueta>
          <h2 id={`titulo-${seccion.id}`} className={`${TITULO_C} titulo-c`}>
            {formato(textoVersion(a, "heading"))}
          </h2>
          {texto(a, "text") && <p className="m-0 mt-3 text-[18px] leading-relaxed md:text-[20px]">{formato(textoVersion(a, "text"))}</p>}
        </div>
        <div className="mt-7 grid gap-4 md:gap-5 lg:grid-cols-2">
          {video && (
            <div data-pieza={video.id} className="relative aspect-square overflow-hidden rounded-3xl bg-(--c-tinta) shadow-[0_22px_44px_-26px_rgba(15,39,71,0.55)]">
              <VideoAutomatico
                src={texto(video.ajustes, "video_hosted")}
                poster={texto(video.ajustes, "poster")}
                alt={texto(video.ajustes, "alt")}
                tamanos="(min-width: 1024px) 560px, calc(100vw - 32px)"
                tocaParaOir={texto(video.ajustes, "sound_hint") || "Toque para oír"}
                sinSonido={!tieneSonido(texto(video.ajustes, "video_hosted"))}
                fotoInmediata
                conSonido
                marca={marcaEditar(seccion.id, video.id, "video_hosted")}
              />
            </div>
          )}
          <ul className="m-0 grid list-none grid-cols-2 gap-3 p-0 md:gap-5 lg:grid-cols-1">
            {categorias.map((b) => {
              const compu = texto(b.ajustes, "desktop_image");
              const cel = texto(b.ajustes, "mobile_image") || compu;
              const enlace = texto(b.ajustes, "button_link");
              const titulo = textoVersion(b.ajustes, "heading");
              return (
                <li key={b.id} data-pieza={b.id} className="relative overflow-hidden rounded-3xl bg-(--c-tinta) shadow-[0_22px_44px_-26px_rgba(15,39,71,0.55)]">
                  <a href={enlace} className="group relative block aspect-[4/5] text-white sm:aspect-[16/10] lg:h-full lg:min-h-[260px]" data-evento="categoria_c">
                    {cel && <Image src={cel} alt="" fill sizes="50vw" className="object-cover sm:hidden" {...marcaEditar(seccion.id, b.id, "mobile_image")} />}
                    {compu && <Image src={compu} alt="" fill sizes="(min-width: 1024px) 560px, 50vw" className="hidden object-cover transition-transform duration-300 group-hover:scale-[1.03] sm:block" {...marcaEditar(seccion.id, b.id, "desktop_image")} />}
                    <span className="absolute inset-x-0 bottom-0 flex flex-col items-start gap-2 bg-linear-to-t from-[rgba(6,24,47,0.92)] via-[rgba(6,24,47,0.55)] to-transparent px-3 pt-16 pb-3 sm:flex-row sm:flex-wrap sm:items-end sm:justify-between sm:gap-3 sm:px-5 sm:pt-20 sm:pb-5">
                      <span className="font-titulo text-[20px] leading-tight font-bold sm:text-[28px] md:text-[32px]">{formato(titulo)}</span>
                      <span className="inline-flex min-h-11 items-center gap-1.5 rounded-xl bg-boton px-3 font-titulo text-[16px] font-medium sm:min-h-[48px] sm:gap-2 sm:rounded-2xl sm:px-5 sm:text-[18px] text-white shadow-[0_10px_24px_-12px_rgba(248,160,29,0.9)] group-hover:bg-boton-encima">
                        {formato(textoVersion(b.ajustes, "button_label"))}
                        <Flecha />
                      </span>
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
