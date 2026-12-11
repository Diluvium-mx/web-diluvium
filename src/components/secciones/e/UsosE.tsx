// Sección «e-usos»: dónde se usa (investigación, portada › 7). Piezas «place»: foto, título y texto. Desde el
// 8-dic-2026 (dueño: la portada de E, nueva y distinta de C y D) cada lugar es una foto alta con el título y el texto
// encima, sobre una sombra. En el celular se pasan de lado con el dedo (se asoma la siguiente); en la computadora, las
// 3 en fila. Dueño, 8-dic-2026: sin el título de cada foto («En su casa»… ya lo dice el título de la sección); solo el
// texto que explica, más grande. «heading» de cada pieza se conserva para el administrador.
// Categorías (dueño, 9-dic-2026, docs/cro.md › S4): en la portada esta parte ya no es «En su casa, su cochera o su
// negocio» sino las dos categorías de la tienda de hoy (portada 0, «Compuertas para cada tipo de entrada»). Es la misma
// sección «e-usos» con id «e_categorias»: el video «¿Tu entrada es estándar o amplia?» (fijo aquí, sin sonido) y una
// tarjeta por pieza «place» (foto, título y ancho en «text»). A dónde lleva cada tarjeta va fijo por el nombre de la
// pieza (CATEGORIAS), porque «place» no tiene campo de dirección en el administrador.
// Dueño, 11-dic-2026: 3 lugares; el tercero es la Mini («Filtraciones ligeras», hasta 20 cm de agua, mismos anchos y 30 cm
// de alto). En la computadora las 3 tarjetas van en fila, iguales, y el video debajo; en el celular el video va primero.
// Cada lugar llevará el ciclo con zoom (entrada sin compuerta, con su compuerta y video) cuando A termine la pieza común;
// Desde la tarde del 11-dic-2026 cada tarjeta es ese ciclo (cd/CicloEntradaCD), con los mismos campos que A en cada
// pieza «place»: image_sin, image_con, video_hosted, poster y text (y, si hacen falta, alt_sin, alt_con, alt_video,
// focal_sin, focal_con). Las fotos de hoy hasta que lleguen las de «Fotos comunes».
// Dueño, 11-dic-2026 noche (igual que A): «Filtraciones ligeras» lleva solo el video del agua que entra por debajo de
// la puerta, sin fotos; con una sola imagen el ciclo no cambia y el video corre en bucle mientras se ve. Su encuadre va
// en «focal_video».

import Image from "next/image";
import type { PropsSeccion } from "../registro";
import { texto } from "@/lib/contenido";
import { estiloFoto, marcaEditar } from "@/lib/mapa";
import { formatoE as formato } from "./formatoE";
import { claseFondoE, rellenarE, TituloE } from "./comun";
import { VideoAutomatico } from "../landing/VideoAutomatico";
import { CicloEntradaCD, type VisualEntrada } from "../cd/CicloEntradaCD";
import { visualesMedios } from "../cd/medios-entrada";

/** Lo que pasa en cada tarjeta, en orden: sin compuerta, con su compuerta y el video (mismos campos que A). */
function visualesE(seccionId: string, b: { id: string; ajustes: Record<string, unknown> }): VisualEntrada[] {
  // La lista de piezas del editor de entradas (cd/medios-entrada.ts), si la tarjeta ya la trae.
  const medios = visualesMedios(seccionId, b);
  if (medios) return medios;
  const titulo = texto(b.ajustes, "heading");
  const [sin, con, video]: VisualEntrada[] = [
    { tipo: "foto", src: texto(b.ajustes, "image_sin"), alt: texto(b.ajustes, "alt_sin") || `${titulo}, sin compuerta`, estilo: estiloFoto(b.ajustes, "image_sin"), marca: marcaEditar(seccionId, b.id, "image_sin") },
    { tipo: "foto", src: texto(b.ajustes, "image_con") || texto(b.ajustes, "image"), alt: texto(b.ajustes, "alt_con") || `${titulo}, con su compuerta Diluvium`, estilo: estiloFoto(b.ajustes, "image_con"), marca: marcaEditar(seccionId, b.id, "image_con") },
    { tipo: "video", src: texto(b.ajustes, "video_hosted"), poster: texto(b.ajustes, "poster"), alt: texto(b.ajustes, "alt_video") || `Video de ${titulo.toLowerCase()}`, estilo: estiloFoto(b.ajustes, "video"), marca: marcaEditar(seccionId, b.id, "video_hosted") },
  ];
  // «orden»: «video-primero» (dueño, 11-dic-2026, «Filtraciones ligeras»): primero el video, luego la foto con la
  // compuerta y al final la de sin compuerta. Sin el campo, el orden de siempre.
  return texto(b.ajustes, "orden") === "video-primero" ? [video, con, sin] : [sin, con, video];
}

const VIDEO_CATEGORIAS = {
  src: "/media/videos/1a729650f70648fc8472e67884478410.HD-720p-1.6Mbps-47678359.mp4",
  poster: "/media/files/1a729650f70648fc8472e67884478410.thumbnail.0000000000_small.jpg",
  alt: "Video que explica cuándo una entrada es estándar, de 69 a 120 cm, y cuándo es amplia, de 121 a 250 cm",
};

const CATEGORIAS: Record<string, { url: string; boton: string }> = {
  place_estandar: { url: "/products/compuerta-anti-inundaciones", boton: "Proteger mi entrada estándar" },
  place_amplia: { url: "/products/compuerta-anti-inundaciones-hecha-a-la-medida", boton: "Proteger mi entrada amplia" },
  place_mini: { url: "/products/mini-compuerta", boton: "Proteger mi entrada de filtraciones" },
};

function CategoriasE({ seccion }: PropsSeccion) {
  const a = seccion.ajustes;
  const tarjetas = seccion.bloques.filter((b) => b.tipo === "place" && CATEGORIAS[b.id]);
  return (
    <section data-seccion={seccion.tipo} id={seccion.id} aria-labelledby={`titulo-${seccion.id}`} className={`${claseFondoE(texto(a, "fondo") || "gris")} py-12 md:py-20`}>
      <div className="marco-version">
        <TituloE id={`titulo-${seccion.id}`}>{formato(rellenarE(texto(a, "heading")))}</TituloE>
        <div className="mt-7 grid gap-5 md:mt-10 lg:gap-10">
          <figure className="m-0 w-full rounded-3xl lg:order-2 lg:mx-auto lg:max-w-[520px] bg-[#0b2545] p-2.5 shadow-[0_24px_50px_-30px_rgba(11,37,69,0.7)] md:p-3.5">
            <div className="relative aspect-square overflow-hidden rounded-2xl bg-black">
              <VideoAutomatico src={VIDEO_CATEGORIAS.src} poster={VIDEO_CATEGORIAS.poster} alt={VIDEO_CATEGORIAS.alt} tocaParaOir="" sinSonido />
            </div>
          </figure>
          <ul className="m-0 grid list-none gap-5 p-0 lg:grid-cols-3 lg:gap-6">
            {tarjetas.map((b, k) => {
              const c = CATEGORIAS[b.id];
              const titulo = texto(b.ajustes, "heading");
              return (
                <li key={b.id} data-pieza={b.id} className="flex">
                  {/* La foto arriba (4:3, como vienen las fotos, así casi no se recortan) y el texto abajo en el azul, para que
                      la compuerta, que está en la parte de abajo de cada foto, nunca quede tapada (11-dic-2026). En la tableta
                      van de lado. */}
                  <a href={c.url} data-evento="elige_categoria" className="group flex w-full flex-col overflow-hidden rounded-3xl bg-[#0b2545] text-white shadow-[0_18px_40px_-28px_rgba(11,37,69,0.8)] md:flex-row lg:flex-col">
                    {/* Dueño, 11-dic-2026: sin corte recto entre la imagen y el azul. Un fundido corto al azul en la orilla de
                        abajo (de lado en la tableta), solo sobre el piso, para que la compuerta siga a la vista; el título sube
                        un poco sobre lo fundido. */}
                    <span className="relative block w-full shrink-0 md:w-[55%] lg:w-full">
                      <CicloEntradaCD
                        visuales={visualesE(seccion.id, b)}
                        className="aspect-[4/3] w-full"
                        fondo="bg-[#0b2545]"
                        tamanos="(min-width: 1024px) 400px, (min-width: 768px) 400px, calc(100vw - 32px)"
                        retraso={k * 1300}
                      />
                      <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 z-[3] h-[18%] bg-linear-to-b from-transparent to-[#0b2545] md:inset-y-0 md:right-0 md:left-auto md:h-auto md:w-[14%] md:bg-linear-to-r lg:inset-x-0 lg:top-auto lg:bottom-0 lg:h-[18%] lg:w-auto lg:bg-linear-to-b" />
                    </span>
                    <span className="relative z-[4] -mt-7 flex flex-1 flex-col gap-1 px-5 pb-5 md:mt-0 md:justify-center md:p-7 md:pl-3 lg:-mt-8 lg:justify-start lg:px-7 lg:pt-0 lg:pb-7">
                      <span className="font-titulo text-[26px] leading-tight font-extrabold text-white md:text-[30px]">{titulo}</span>
                      {texto(b.ajustes, "text") && <span className="text-[18px] font-semibold text-[#ffc83d]">{formato(rellenarE(texto(b.ajustes, "text")))}</span>}
                      <span className="mt-3 inline-flex min-h-[54px] w-fit items-center gap-2 rounded-xl bg-white px-5 font-titulo text-[18px] font-semibold text-[#0b2545] transition-colors group-hover:bg-[#ffc83d] lg:mt-auto">
                        {c.boton}
                        <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
                          <path d="M9 5l7 7-7 7" />
                        </svg>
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

export function UsosE({ seccion, ...resto }: PropsSeccion) {
  if (seccion.id === "e_categorias") return <CategoriasE seccion={seccion} {...resto} />;
  const a = seccion.ajustes;
  const t = (clave: string) => rellenarE(texto(a, clave));
  const lugares = seccion.bloques.filter((b) => b.tipo === "place" && (texto(b.ajustes, "text") || texto(b.ajustes, "image")));
  return (
    <section data-seccion={seccion.tipo} id={seccion.id} aria-labelledby={`titulo-${seccion.id}`} className={`${claseFondoE(texto(a, "fondo") || "gris")} py-12 md:py-20`}>
      <div className="marco-version">
        <TituloE id={`titulo-${seccion.id}`}>{formato(t("heading"))}</TituloE>
      </div>
      <div className="marco-version max-md:px-0">
      <ul className="m-0 mt-7 flex list-none snap-x snap-mandatory gap-3.5 overflow-x-auto scroll-px-4 px-4 pb-2 [scrollbar-width:none] md:grid md:grid-cols-3 md:gap-5 md:overflow-visible md:px-0">
        {lugares.map((b, i) => {
          const foto = texto(b.ajustes, "image");
          return (
            <li key={b.id} data-pieza={b.id} className="relative aspect-[3/4] w-[78%] shrink-0 snap-start overflow-hidden rounded-2xl bg-[#0b2545] md:w-auto">
              {foto && <Image src={foto} alt={texto(b.ajustes, "alt")} fill sizes="(min-width: 768px) 400px, 78vw" className="object-cover" style={estiloFoto(b.ajustes)} {...marcaEditar(seccion.id, b.id, "image")} />}
              <div aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-[#0b2545] via-[#0b2545]/45 to-transparent" />
              <span className="absolute top-3 left-3 flex size-10 items-center justify-center rounded-full bg-[#ffc83d] font-titulo text-[18px] font-extrabold text-[#0b2545]">{i + 1}</span>
              <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                {texto(b.ajustes, "text") && <p className="m-0 font-titulo text-[21px] leading-[1.3] font-bold text-white md:text-[22px]">{formato(rellenarE(texto(b.ajustes, "text")))}</p>}
              </div>
            </li>
          );
        })}
      </ul>
      </div>
    </section>
  );
}
