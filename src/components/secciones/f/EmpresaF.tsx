// Sección «f-empresa»: quiénes somos y los premios, en la portada de F (dueño, 7-dic-2026: la portada muestra solo el
// negocio y la empresa; docs/investigacion-portada-y-producto.md › decisión 8, opción E). Arriba, la historia corta de
// Diluvium en Los Mochis con la foto del taller y el enlace a toda la historia en Nosotros (los mismos textos de F1-I7).
// Abajo, la tira de reconocimientos (piezas «award»: foto, título y de quién es; con «video», el botón que abre el
// programa en una ventana, como el sello de Shark Tank de la ficha). En el celular, los premios van de dos en dos.

import Image from "next/image";
import type { PropsSeccion } from "../registro";
import { texto } from "@/lib/contenido";
import { estiloFoto, marcaEditar } from "@/lib/mapa";
import { tx } from "../landing/datos";
import { formato } from "../landing/formato";
import { VentanaSharkTank } from "../landing/VentanaSharkTank";
import { BOTON_F_CONTORNO, claseFondoF, rellenarF, TARJETA_F, TituloF } from "./comun";

export function EmpresaF({ seccion }: PropsSeccion) {
  const a = seccion.ajustes;
  const t = (clave: string) => rellenarF(texto(a, clave));
  const foto = texto(a, "image");
  const parrafos = t("text").split(/\n\s*\n/).filter((p) => p.trim());
  const premios = seccion.bloques.filter((b) => b.tipo === "award" && texto(b.ajustes, "heading"));
  const enlace = texto(a, "link");
  return (
    <section data-seccion={seccion.tipo} id={seccion.id} aria-labelledby={`titulo-${seccion.id}`} className={`${claseFondoF(texto(a, "fondo"))} scroll-mt-28 py-14 md:py-20`}>
      <div className="marco-version">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-center lg:gap-14">
          {foto && (
            <div className={`relative aspect-[4/3] overflow-hidden ${TARJETA_F}`}>
              <Image src={foto} alt={texto(a, "alt")} fill sizes="(min-width: 1024px) 560px, calc(100vw - 32px)" style={estiloFoto(a)} {...marcaEditar(seccion.id, "", "image")} className="object-cover" />
            </div>
          )}
          <div>
            {texto(a, "subheading") && <p className="m-0 mb-2 font-titulo text-[17px] font-bold text-[#155eeb]">{t("subheading")}</p>}
            <TituloF id={`titulo-${seccion.id}`}>{t("heading")}</TituloF>
            {parrafos.map((p, i) => (
              <p key={i} className={`m-0 text-[18px] leading-[1.6] text-[#3b4a5e] [&_strong]:text-[#0b2545] ${i ? "mt-3" : "mt-4"}`}>
                {formato(p.trim())}
              </p>
            ))}
            {enlace && texto(a, "link_text") && (
              // Enlace normal y no <Link>: EnlacesVersion le pone la dirección de la versión cuando la tiene.
              <a href={enlace} className={`${BOTON_F_CONTORNO} mt-6`}>
                {t("link_text")}
                <span aria-hidden="true">→</span>
              </a>
            )}
          </div>
        </div>

        {premios.length > 0 && (
          <div className="mt-12 md:mt-16">
            {texto(a, "awards_heading") && <h3 className="m-0 text-center font-titulo text-[24px] leading-tight font-black text-[#0b2545] md:text-[28px]">{t("awards_heading")}</h3>}
            {texto(a, "awards_text") && <p className="m-0 mx-auto mt-2 max-w-[36em] text-center text-[17px] text-[#5b6b80]">{t("awards_text")}</p>}
            <ul className="m-0 -mx-4 mt-6 flex snap-x snap-mandatory list-none gap-3 overflow-x-auto px-4 pb-3 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-3 md:gap-4 md:overflow-visible md:px-0 md:pb-0 xl:grid-cols-6 [&::-webkit-scrollbar]:hidden">
              {premios.map((b) => {
                const ba = b.ajustes;
                const fotoPremio = texto(ba, "image");
                const video = texto(ba, "video");
                return (
                  <li key={b.id} data-pieza={b.id} className={`${TARJETA_F} flex w-[62%] shrink-0 snap-start flex-col overflow-hidden md:w-auto`}>
                    {fotoPremio && (
                      <div className="relative aspect-[4/3] shrink-0 bg-[#eef5ff]">
                        <Image src={fotoPremio} alt={texto(ba, "alt")} fill sizes="(min-width: 1280px) 190px, (min-width: 768px) 30vw, 45vw" style={estiloFoto(ba)} {...marcaEditar(seccion.id, b.id, "image")} className="object-cover" />
                      </div>
                    )}
                    <div className="flex flex-1 flex-col p-3.5 md:p-4">
                      <p className="m-0 font-titulo text-[16px] leading-snug font-bold text-[#0b2545] md:text-[17px]">{rellenarF(texto(ba, "heading"))}</p>
                      {texto(ba, "text") && <p className="m-0 mt-1 text-[15px] leading-snug text-[#5b6b80]">{rellenarF(texto(ba, "text"))}</p>}
                      {video && (
                        <VentanaSharkTank
                          className="mt-auto inline-flex min-h-11 cursor-pointer items-center gap-1.5 self-start pt-2 text-left text-[15px] font-bold text-[#155eeb] underline decoration-2 underline-offset-4"
                          etiqueta={tx(ba, "video_text", "Ver el programa")}
                          titulo={rellenarF(texto(ba, "heading"))}
                          foto={fotoPremio || undefined}
                          alt={texto(ba, "alt") || undefined}
                          video={video}
                          cerrar={tx(a, "video_close", "Seguir viendo la página")}
                        >
                          {tx(ba, "video_text", "Ver el programa")}
                        </VentanaSharkTank>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
