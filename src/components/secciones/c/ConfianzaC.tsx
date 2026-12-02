// Sección «c-confianza»: «Compra con confianza». Renglones grandes con lo que el cliente reconoce: salimos en Shark Tank
// México, también vendemos en Mercado Libre y Amazon, 1 año de garantía y envío gratis. Piezas «reason»: foto o logo
// (opcional), título, texto y enlace (opcional; los de la misma página, como Shark Tank en Nosotros, se abren ahí
// mismo y los de fuera en otra pestaña). Las que llevan enlace tienen una flecha a la derecha que se asoma de vez en
// cuando y, al tocarlas, se hunden un poco y se pintan de azul claro (en el celular no hay «pasar el mouse»). Con «button_text», al final un botón grande al centro (en la portada,
// «Ver tamaños y precios», que va entre esta parte y «Así funciona»: dueño, 26-nov-2026).
// Con «popup_video» (Shark Tank, dueño 1-dic-2026), la tarjeta ya no manda a la mitad de Nosotros: abre una ventana corta
// con la foto y el video del programa, y la persona sigue donde iba.

import Image from "next/image";
import type { PropsSeccion } from "../registro";
import { texto } from "@/lib/contenido";
import { marcaEditar } from "@/lib/mapa";
import { textoVersion } from "../landing/datos";
import { formato } from "../landing/formato";
import { medidasImagen } from "../ImagenBanner";
import { VentanaSharkTank } from "../landing/VentanaSharkTank";
import { BOTON_C, claseFondoC, Etiqueta, PalomitaC, TITULO_C } from "./comun";

export function ConfianzaC({ seccion }: PropsSeccion) {
  const a = seccion.ajustes;
  const fondo = texto(a, "fondo") || "claro";
  const razones = seccion.bloques.filter((b) => b.tipo === "reason");
  return (
    <section data-seccion="c-confianza" aria-labelledby={`titulo-${seccion.id}`} className={`${claseFondoC(fondo)} py-8 md:py-14`}>
      <div className="marco-version">
        <Etiqueta>{formato(textoVersion(a, "subheading"))}</Etiqueta>
        <h2 id={`titulo-${seccion.id}`} className={`${TITULO_C} titulo-c`}>
          {formato(textoVersion(a, "heading"))}
        </h2>
        <ul className="m-0 mt-7 grid list-none gap-3 p-0 md:grid-cols-2">
          {razones.map((b, i) => {
            const logo = texto(b.ajustes, "image");
            const video = texto(b.ajustes, "popup_video");
            const enlace = texto(b.ajustes, "link") || (video ? "#" : "");
            const dentro = (
              <>
                {logo ? (
                  <span className="flex size-16 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-white p-1.5 ring-1 ring-(--c-linea)">
                    <Image src={logo} alt="" {...(() => { const m = medidasImagen(logo); return /\.svg$/i.test(logo) ? { width: 64, height: 64, unoptimized: true } : { width: m.ancho, height: m.alto }; })()} sizes="64px" className="h-auto max-h-full w-auto max-w-full object-contain" {...marcaEditar(seccion.id, b.id, "image")} />
                  </span>
                ) : (
                  <PalomitaC className="size-12" />
                )}
                <span className="min-w-0 flex-1">
                  <span className="block font-titulo text-[20px] leading-tight font-medium text-(--c-tinta)">{textoVersion(b.ajustes, "heading")}</span>
                  {texto(b.ajustes, "text") && <span className="mt-1 block text-[17px] leading-snug text-(--c-suave)">{textoVersion(b.ajustes, "text")}</span>}
                </span>
                {enlace && (
                  // En el celular no hay «pasar el mouse»: la flecha que se asoma dice que la tarjeta lleva a algún lado.
                  <span aria-hidden="true" className="empuje-c flex size-10 shrink-0 items-center justify-center rounded-full bg-(--c-acento-claro) text-(--c-acento)" style={{ animationDelay: `${i * 0.35}s` }}>
                    <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" focusable="false">
                      <path d="M9 6l6 6-6 6" />
                    </svg>
                  </span>
                )}
              </>
            );
            const claseTarjeta = "flex min-h-[92px] w-full cursor-pointer items-center gap-4 rounded-2xl border-2 border-(--c-linea) bg-white p-4 text-left transition-[transform,border-color,background-color] duration-150 hover:border-(--c-acento) active:scale-[0.98] active:border-(--c-acento) active:bg-(--c-acento-claro)";
            return (
              <li key={b.id} data-pieza={b.id}>
                {video ? (
                  <VentanaSharkTank
                    className={claseTarjeta}
                    titulo={textoVersion(b.ajustes, "popup_title") || textoVersion(b.ajustes, "heading")}
                    foto={texto(b.ajustes, "popup_image") || undefined}
                    alt={texto(b.ajustes, "popup_alt") || undefined}
                    video={video}
                    etiqueta={`${textoVersion(b.ajustes, "heading")}. Ver el video`}
                  >
                    {dentro}
                  </VentanaSharkTank>
                ) : enlace ? (
                  <a href={enlace} {...(/^[/#]/.test(enlace) ? {} : { target: "_blank", rel: "noopener noreferrer" })} className={claseTarjeta}>
                    {dentro}
                  </a>
                ) : (
                  <div className="flex min-h-[92px] items-center gap-4 rounded-2xl border-2 border-(--c-linea) bg-white p-4">{dentro}</div>
                )}
              </li>
            );
          })}
        </ul>
        {texto(a, "button_text") && (
          <div className="mt-8 flex justify-center">
            <a href={texto(a, "button_link") || "/products/compuerta-anti-inundaciones"} data-evento="boton_confianza" className={`${BOTON_C} sm:w-auto sm:px-10`}>
              {textoVersion(a, "button_text")}
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
