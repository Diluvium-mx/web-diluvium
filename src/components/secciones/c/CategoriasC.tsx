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
// Desde el 11-dic-2026 (dueño) son tres modelos: estándar, amplia y reducida (la Mini Compuerta). Sin el video («¿Tu
// entrada es estándar o amplia?» ya no alcanza), las tres tarjetas van en fila en la computadora y una debajo de otra en
// el celular, todas con su foto cuadrada. Si la plantilla vuelve a traer un video, se usa el acomodo de antes.
// Dueño, 11-dic-2026 (tarde, por Coordinación): la tercera es «Filtraciones ligeras» (la Mini cubre los mismos anchos;
// es más baja y detiene hasta 20 cm de agua). Cada tarjeta es un ciclo de la misma entrada (cd/CicloEntradaCD): sin
// compuerta (image_sin), con su compuerta (image_con) y un video (video_hosted y poster), con un renglón corto opcional
// («text»). Si la pieza no trae esas fotos, usa la de antes (mobile_image).

import Image from "next/image";
import type { PropsSeccion } from "../registro";
import { texto } from "@/lib/contenido";
import { estiloFoto, marcaEditar } from "@/lib/mapa";
import { tieneSonido } from "@/lib/videos";
import { textoVersion } from "../landing/datos";
import { formato } from "../landing/formato";
import { VideoAutomatico } from "../landing/VideoAutomatico";
import { CicloEntradaCD, type VisualEntrada } from "../cd/CicloEntradaCD";
import { visualesMedios } from "../cd/medios-entrada";
import { claseFondoC, Etiqueta, TITULO_C } from "./comun";

function Flecha({ className = "size-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

/** Las imágenes del ciclo de una tarjeta: sin compuerta, con compuerta y el video. Si no las trae, la foto de antes. */
function visualesDe(seccionId: string, b: { id: string; ajustes: Record<string, unknown> }): VisualEntrada[] {
  // La lista de piezas del editor de entradas (cd/medios-entrada.ts), si la tarjeta ya la trae.
  const medios = visualesMedios(seccionId, b);
  if (medios) return medios;
  const sin = texto(b.ajustes, "image_sin");
  const con = texto(b.ajustes, "image_con") || texto(b.ajustes, "mobile_image") || texto(b.ajustes, "desktop_image");
  const video = texto(b.ajustes, "video_hosted");
  const titulo = texto(b.ajustes, "heading").replace(/==/g, "");
  const [fotoSin, fotoCon, videoE]: VisualEntrada[] = [
    { tipo: "foto" as const, src: sin, alt: texto(b.ajustes, "alt_sin") || `${titulo}, sin compuerta`, estilo: estiloFoto(b.ajustes, "image_sin"), marca: marcaEditar(seccionId, b.id, "image_sin") },
    { tipo: "foto" as const, src: con, alt: texto(b.ajustes, "alt_con") || `${titulo}, con su compuerta Diluvium`, estilo: estiloFoto(b.ajustes, "image_con"), marca: marcaEditar(seccionId, b.id, "image_con") },
    { tipo: "video" as const, src: video, poster: texto(b.ajustes, "poster"), alt: texto(b.ajustes, "alt_video") || `Video de ${titulo.toLowerCase()}`, estilo: estiloFoto(b.ajustes, "video"), marca: marcaEditar(seccionId, b.id, "video_hosted") },
  ];
  // «orden» del bloque (Coordinación, 11-dic-2026): «video-primero» da video, con compuerta y sin compuerta (Filtraciones ligeras, igual que C); sin él,
  // sin compuerta, con compuerta y el video.
  return texto(b.ajustes, "orden") === "video-primero" ? [videoE, fotoCon, fotoSin] : [fotoSin, fotoCon, videoE];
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
        <div className={`mt-7 grid gap-4 md:gap-5 ${video ? "lg:grid-cols-2" : ""}`}>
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
          {/* En el celular una tarjeta debajo de otra, a todo lo ancho, así «Proteja su entrada estándar» y «Proteja su entrada
              amplia» caben en un renglón y las dos tarjetas quedan parejas (Coordinación, 10-dic-2026). */}
          <ul className={`m-0 grid list-none grid-cols-1 gap-4 p-0 ${video ? "sm:grid-cols-2 sm:gap-3 md:gap-5 lg:grid-cols-1" : "md:grid-cols-3 md:gap-5"}`}>
            {categorias.map((b, k) => {
              const compu = texto(b.ajustes, "desktop_image");
              const cel = texto(b.ajustes, "mobile_image") || compu;
              const enlace = texto(b.ajustes, "button_link");
              const titulo = textoVersion(b.ajustes, "heading");
              return video ? (
                  <li key={b.id} data-pieza={b.id} className="relative overflow-hidden rounded-3xl bg-(--c-tinta) shadow-[0_22px_44px_-26px_rgba(15,39,71,0.55)]">
                    <a href={enlace} className={`group relative block text-white ${video ? "aspect-[4/3] sm:aspect-[16/10] lg:h-full lg:min-h-[260px]" : "aspect-[4/3] md:aspect-square"}`} data-evento="categoria_c">
                      {video ? (
                        <>
                          {cel && <Image src={cel} alt="" fill sizes="100vw" className="object-cover sm:hidden" {...marcaEditar(seccion.id, b.id, "mobile_image")} />}
                          {compu && <Image src={compu} alt="" fill sizes="(min-width: 1024px) 560px, 50vw" className="hidden object-cover transition-transform duration-300 group-hover:scale-[1.03] sm:block" {...marcaEditar(seccion.id, b.id, "desktop_image")} />}
                        </>
                      ) : (
                        cel && <Image src={cel} alt="" fill sizes="(min-width: 768px) 400px, 100vw" className="object-cover transition-transform duration-300 group-hover:scale-[1.03]" style={estiloFoto(b.ajustes, "mobile_image")} {...marcaEditar(seccion.id, b.id, "mobile_image")} />
                      )}
                      <span className={`absolute inset-x-0 bottom-0 flex flex-col items-start gap-2 bg-linear-to-t from-[rgba(6,24,47,0.92)] via-[rgba(6,24,47,0.55)] to-transparent px-3 pt-16 pb-3 ${video ? "sm:flex-row sm:flex-wrap sm:items-end sm:justify-between sm:gap-3 sm:px-5 sm:pt-20 sm:pb-5" : "sm:gap-3 sm:px-5 sm:pt-20 sm:pb-5"}`}>
                        <span className={`font-titulo text-[20px] leading-tight font-bold sm:text-[28px] ${video ? "md:text-[32px]" : ""}`}>{formato(titulo)}</span>
                        <span className="inline-flex min-h-11 items-center gap-1.5 rounded-xl bg-boton px-3 font-titulo text-[16px] font-medium sm:min-h-[48px] sm:gap-2 sm:rounded-2xl sm:px-5 sm:text-[18px] text-white shadow-[0_10px_24px_-12px_rgba(248,160,29,0.9)] group-hover:bg-boton-encima">
                          {formato(textoVersion(b.ajustes, "button_label"))}
                          <Flecha />
                        </span>
                      </span>
                    </a>
                  </li>
                ) : (
                  <li key={b.id} data-pieza={b.id} className="overflow-hidden rounded-3xl bg-(--c-tinta) shadow-[0_22px_44px_-26px_rgba(15,39,71,0.55)]">
                    {/* Dueño, 11-dic-2026 (A-T1): franja corta con el título y la medida a la izquierda y un botón redondo
                        con flecha a la derecha, así no sobra espacio en la franja y la imagen se ve más grande. Toda la
                        tarjeta es el enlace; su nombre accesible es el texto del botón. */}
                    <a
                      href={enlace}
                      aria-label={textoVersion(b.ajustes, "button_label").replace(/==/g, "") || undefined}
                      className="group flex aspect-[4/5] flex-col text-white md:aspect-[3/4]"
                      data-evento="categoria_c"
                    >
                      <CicloEntradaCD
                        visuales={visualesDe(seccion.id, b)}
                        className="min-h-0 flex-1"
                        fondo="bg-(--c-tinta)"
                        tamanos="(min-width: 768px) 400px, 100vw"
                        retraso={k * 1300}
                      />
                      {/* La franja sube sobre la orilla de abajo de la imagen con un degradado al color de la tarjeta
                          (Coordinación, 11-dic-2026: sin corte recto). */}
                      <span className="relative z-[3] -mt-10 flex items-center gap-4 bg-[linear-gradient(to_bottom,transparent,var(--c-tinta)_40px)] px-5 pt-9 pb-5">
                        <span className="flex min-w-0 flex-1 flex-col gap-1">
                          <span className="font-titulo text-[24px] leading-tight font-bold [text-shadow:0_1px_8px_rgba(6,24,47,0.6)] sm:text-[28px]">{formato(titulo)}</span>
                          {texto(b.ajustes, "text") && <span className="text-[16px] leading-snug font-semibold text-white/85 sm:text-[17px]">{formato(textoVersion(b.ajustes, "text"))}</span>}
                        </span>
                        <span className="boton-brillo-c flex size-14 shrink-0 items-center justify-center rounded-full bg-boton text-white shadow-[0_10px_24px_-10px_rgba(248,160,29,0.95)] group-hover:bg-boton-encima" {...marcaEditar(seccion.id, b.id, "button_label")}>
                          <Flecha className="size-7" />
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
