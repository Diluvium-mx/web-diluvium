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

import Image from "next/image";
import type { PropsSeccion } from "../registro";
import { texto } from "@/lib/contenido";
import { estiloFoto, marcaEditar } from "@/lib/mapa";
import { formatoE as formato } from "./formatoE";
import { claseFondoE, rellenarE, TituloE } from "./comun";
import { VideoAutomatico } from "../landing/VideoAutomatico";

const VIDEO_CATEGORIAS = {
  src: "/media/videos/1a729650f70648fc8472e67884478410.HD-720p-1.6Mbps-47678359.mp4",
  poster: "/media/files/1a729650f70648fc8472e67884478410.thumbnail.0000000000_small.jpg",
  alt: "Video que explica cuándo una entrada es estándar, de 69 a 120 cm, y cuándo es amplia, de 121 a 250 cm",
};

const CATEGORIAS: Record<string, { url: string; boton: string }> = {
  place_estandar: { url: "/products/compuerta-anti-inundaciones", boton: "Ver la compuerta estándar" },
  place_amplia: { url: "/products/compuerta-anti-inundaciones-hecha-a-la-medida", boton: "Ver la compuerta a la medida" },
};

function CategoriasE({ seccion }: PropsSeccion) {
  const a = seccion.ajustes;
  const tarjetas = seccion.bloques.filter((b) => b.tipo === "place" && CATEGORIAS[b.id]);
  return (
    <section data-seccion={seccion.tipo} id={seccion.id} aria-labelledby={`titulo-${seccion.id}`} className={`${claseFondoE(texto(a, "fondo") || "gris")} py-12 md:py-20`}>
      <div className="marco-version">
        <TituloE id={`titulo-${seccion.id}`}>{formato(rellenarE(texto(a, "heading")))}</TituloE>
        <div className="mt-7 grid gap-5 md:mt-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center lg:gap-7">
          <figure className="m-0 rounded-3xl bg-[#0b2545] p-2.5 shadow-[0_24px_50px_-30px_rgba(11,37,69,0.7)] md:p-3.5">
            <div className="relative aspect-square overflow-hidden rounded-2xl bg-black">
              <VideoAutomatico src={VIDEO_CATEGORIAS.src} poster={VIDEO_CATEGORIAS.poster} alt={VIDEO_CATEGORIAS.alt} tocaParaOir="" sinSonido />
            </div>
          </figure>
          <ul className="m-0 grid list-none gap-5 p-0 lg:grid-rows-2">
            {tarjetas.map((b) => {
              const c = CATEGORIAS[b.id];
              const foto = texto(b.ajustes, "image");
              return (
                <li key={b.id} data-pieza={b.id} className="flex">
                  <a href={c.url} data-evento="elige_categoria" className="group relative flex min-h-[300px] w-full overflow-hidden rounded-3xl bg-[#0b2545] text-white shadow-[0_18px_40px_-28px_rgba(11,37,69,0.8)] md:min-h-[260px]">
                    {foto && <Image src={foto} alt={texto(b.ajustes, "alt")} fill sizes="(min-width: 1024px) 680px, calc(100vw - 32px)" className="object-cover transition-transform duration-500 group-hover:scale-[1.03]" style={estiloFoto(b.ajustes)} {...marcaEditar(seccion.id, b.id, "image")} />}
                    {/* Velo oscuro desde la orilla del texto para que las letras nunca queden sobre la herrería de la puerta (truco 2
                        del dueño, 10-dic-2026). En el celular el texto va abajo y la foto se ve arriba; en la computadora el
                        texto va a la izquierda y la foto a la derecha. */}
                    <div aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-[#0b2545] from-40% via-[#0b2545]/80 via-60% to-transparent md:bg-linear-to-r md:from-[#0b2545] md:from-30% md:via-[#0b2545]/85 md:via-50% md:to-transparent" />
                    <div className="relative flex w-full flex-col justify-end gap-1 self-end p-5 md:p-7">
                      <h3 className="m-0 font-titulo text-[26px] leading-tight font-extrabold text-white md:text-[32px]">{texto(b.ajustes, "heading")}</h3>
                      {texto(b.ajustes, "text") && <p className="m-0 text-[18px] font-semibold text-[#ffc83d]">{formato(rellenarE(texto(b.ajustes, "text")))}</p>}
                      <span className="mt-3 inline-flex min-h-[54px] w-fit items-center gap-2 rounded-xl bg-white px-5 font-titulo text-[18px] font-semibold text-[#0b2545] transition-colors group-hover:bg-[#ffc83d]">
                        {c.boton}
                        <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
                          <path d="M9 5l7 7-7 7" />
                        </svg>
                      </span>
                    </div>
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
