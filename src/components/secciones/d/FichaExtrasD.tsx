// Partes nuevas de la ficha de D (revisión del 7-dic-2026, docs/investigacion-portada-y-producto.md): la ficha ayuda a
// decidir y a comprar hoy. En orden: lo que trae la caja («d-pila»), los beneficios con su prueba, cada uno con una cita
// real de una reseña publicada («d-beneficios»), el video «Así se instala» («d-video») y lo que va a necesitar después,
// el tapón para la coladera («d-despues»). Mismo aspecto de D: título con rayita amarilla, tarjetas con borde fino y
// letra de 18 px o más.

import Image from "next/image";
import type { PropsSeccion } from "../registro";
import { texto } from "@/lib/contenido";
import { estiloFoto, marcaEditar } from "@/lib/mapa";
import { tieneSonido } from "@/lib/videos";
import { datosVenta, pesos, rellenar, textoVersion, tx } from "../landing/datos";
import { formato } from "../landing/formato";
import { VideoAutomatico } from "../landing/VideoAutomatico";
import { VentanaSharkTank } from "../landing/VentanaSharkTank";
import { BOTON_D, BOTON_D_CONTORNO, BOTON_D_MARINO, EstrellaD, IconoD, TARJETA_D, TituloD } from "./comun";
import { ReproductorD } from "./ReproductorD";
import { AdornoD, fondoD } from "./fondos";

type Ajustes = PropsSeccion["seccion"]["ajustes"];

/** Encabezado de cada parte: la etiqueta, el título con su rayita y el texto. */
function Encabezado({ seccion }: { seccion: PropsSeccion["seccion"] }) {
  const a = seccion.ajustes;
  return (
    <>
      <TituloD id={`titulo-${seccion.id}`}>{formato(textoVersion(a, "heading"))}</TituloD>
      {texto(a, "text") && <p className="m-0 mt-3 max-w-[44rem] text-[18px] leading-[1.6]">{formato(textoVersion(a, "text"))}</p>}
    </>
  );
}

/** Palomita verde de «sí viene». */
function Palomita({ className = "size-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={`${className} shrink-0 text-[#15803d]`} fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  );
}

/** Botón para ir a elegir el tamaño (arriba, en la caja de compra), si la plantilla lo trae. */
function BotonComprar({ a, evento }: { a: Ajustes; evento: string }) {
  if (!texto(a, "button_text")) return null;
  return (
    <div className="mt-7">
      <a href={tx(a, "button_link", "#comprar")} data-evento={evento} className={BOTON_D}>
        {textoVersion(a, "button_text")}
      </a>
    </div>
  );
}

/** «d-pila»: esto trae la caja. Piezas «item» (foto chica o ícono, título y texto, cada una con su palomita) y, en la
 *  franja azul de abajo, lo que viene con la compra (piezas «extra»: ícono y texto, p. ej. envío gratis). */
export function PilaD({ seccion }: PropsSeccion) {
  const a = seccion.ajustes;
  const cosas = seccion.bloques.filter((b) => b.tipo === "item" && texto(b.ajustes, "heading"));
  const extras = seccion.bloques.filter((b) => b.tipo === "extra" && texto(b.ajustes, "text"));
  if (!cosas.length) return null;
  return (
    <section data-seccion={seccion.tipo} aria-labelledby={`titulo-${seccion.id}`} className={`${fondoD(texto(a, "fondo") || "gris")} py-8 md:py-12`}>
      <AdornoD a={a} base="gris" />
      <div className="marco-version max-w-[900px]">
        <Encabezado seccion={seccion} />
        <div className={`${TARJETA_D} mt-6 overflow-hidden`}>
          <ul className="m-0 grid list-none p-0">
            {cosas.map((b, i) => (
              <li key={b.id} data-pieza={b.id} className={`flex items-center gap-4 px-4 py-4 md:px-6 ${i ? "border-t border-[#dde2e8]" : ""}`}>
                {texto(b.ajustes, "image") ? (
                  <span className="relative size-[72px] shrink-0 overflow-hidden rounded-lg border border-[#dde2e8] bg-white">
                    <Image src={texto(b.ajustes, "image")} alt={texto(b.ajustes, "alt")} fill sizes="72px" className="object-contain p-1" style={estiloFoto(b.ajustes)} {...marcaEditar(seccion.id, b.id, "image")} />
                  </span>
                ) : (
                  <span className="flex size-[72px] shrink-0 items-center justify-center rounded-lg bg-[#fff4d6] text-[#0b2545]">
                    <IconoD nombre={texto(b.ajustes, "icon") || "palomita"} className="size-9" />
                  </span>
                )}
                <div className="min-w-0 flex-1">
                  <p className="m-0 font-titulo text-[20px] leading-snug font-semibold text-[#0b2545]">{formato(textoVersion(b.ajustes, "heading"))}</p>
                  {texto(b.ajustes, "text") && <p className="m-0 mt-1 text-[17px] leading-[1.5]">{formato(textoVersion(b.ajustes, "text"))}</p>}
                </div>
                <Palomita />
              </li>
            ))}
          </ul>
          {extras.length > 0 && (
            <ul className="m-0 grid list-none gap-3 bg-[#0b2545] p-5 text-white md:grid-cols-3 md:gap-4 md:px-6">
              {extras.map((b) => (
                <li key={b.id} data-pieza={b.id} className="flex items-center gap-3 text-[18px] leading-snug font-semibold">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#ffc83d] text-[#0b2545]">
                    <IconoD nombre={texto(b.ajustes, "icon") || "palomita"} className="size-6" />
                  </span>
                  {formato(textoVersion(b.ajustes, "text"))}
                </li>
              ))}
            </ul>
          )}
        </div>
        <BotonComprar a={a} evento="boton_pila" />
      </div>
    </section>
  );
}

/** «d-beneficios»: cada beneficio con su foto, su texto y la prueba. La prueba es una cita real de una reseña publicada
 *  («quote» y «quote_name») o un dato («proof_text»). Con «video» (Shark Tank) sale el botón que abre la ventana con el
 *  video. En la computadora la foto va a un lado y al otro, por turnos. */
export function BeneficiosD({ seccion }: PropsSeccion) {
  const a = seccion.ajustes;
  const beneficios = seccion.bloques.filter((b) => b.tipo === "benefit" && texto(b.ajustes, "heading"));
  if (!beneficios.length) return null;
  return (
    <section data-seccion={seccion.tipo} aria-labelledby={`titulo-${seccion.id}`} className={`${fondoD(texto(a, "fondo") || "blanco")} py-8 md:py-12`}>
      <AdornoD a={a} />
      <div className="marco-version">
        <Encabezado seccion={seccion} />
        <ul className="m-0 mt-6 grid list-none gap-10 p-0 md:mt-8 md:gap-12">
          {beneficios.map((b, i) => {
            const x = b.ajustes;
            const foto = texto(x, "image");
            const video = texto(x, "video");
            return (
              <li key={b.id} data-pieza={b.id} className="grid gap-5 md:grid-cols-2 md:items-center md:gap-14">
                {foto && (
                  <div className={`relative aspect-square overflow-hidden rounded-xl bg-[#dde2e8] md:aspect-[4/3] ${i % 2 ? "md:order-2" : ""}`}>
                    <Image src={foto} alt={texto(x, "alt")} fill sizes="(min-width: 768px) 560px, calc(100vw - 32px)" className="object-cover" style={estiloFoto(x)} {...marcaEditar(seccion.id, b.id, "image")} />
                  </div>
                )}
                <div>
                  <h3 className="titulo-version m-0 text-[26px] leading-[1.2] text-[#0b2545] md:text-[32px]">{formato(textoVersion(x, "heading"))}</h3>
                  {texto(x, "text") && <p className="m-0 mt-3 text-[18px] leading-[1.6]">{formato(textoVersion(x, "text"))}</p>}
                  {texto(x, "quote") && (
                    <figure className="m-0 mt-5 rounded-xl border-l-[6px] border-[#ffc83d] bg-[#f4f6f8] p-5">
                      <span className="flex text-estrella" role="img" aria-label={tx(x, "stars_label", "5 de 5 estrellas")}>
                        {[0, 1, 2, 3, 4].map((n) => (
                          <EstrellaD key={n} />
                        ))}
                      </span>
                      <blockquote className="m-0 mt-2 text-[19px] leading-[1.5] font-semibold text-[#0b2545]">«{formato(textoVersion(x, "quote"))}»</blockquote>
                      {texto(x, "quote_name") && <figcaption className="mt-2 text-[16px] text-[#4a5568]">{textoVersion(x, "quote_name")}</figcaption>}
                    </figure>
                  )}
                  {texto(x, "proof_text") && (
                    <p className="m-0 mt-5 flex items-center gap-3 font-titulo text-[20px] leading-snug font-semibold text-[#0b2545]">
                      <Palomita />
                      {formato(textoVersion(x, "proof_text"))}
                    </p>
                  )}
                  {video && (
                    <VentanaSharkTank
                      className={`${BOTON_D_CONTORNO} mt-5`}
                      etiqueta={tx(x, "video_text", "Ver el video de Shark Tank")}
                      titulo={tx(x, "popup_title", "Shark Tank México")}
                      foto={foto || undefined}
                      alt={texto(x, "alt") || undefined}
                      video={video}
                    >
                      {tx(x, "video_text", "Ver el video de Shark Tank")}
                    </VentanaSharkTank>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/** «d-video»: el video «Así se instala» con controles (ReproductorD; «video» y su portada «video_poster») y, a un lado,
 *  los pasos cortos que se ven en el video (piezas «step»). */
export function VideoD({ seccion }: PropsSeccion) {
  const a = seccion.ajustes;
  const video = texto(a, "video");
  const pasos = seccion.bloques.filter((b) => b.tipo === "step" && texto(b.ajustes, "heading"));
  if (!video) return null;
  return (
    <section data-seccion={seccion.tipo} aria-labelledby={`titulo-${seccion.id}`} className={`${fondoD(texto(a, "fondo") || "gris")} py-8 md:py-12`}>
      <AdornoD a={a} base="gris" />
      <div className="marco-version grid gap-7 lg:grid-cols-2 lg:items-center lg:gap-14">
        <div>
          <Encabezado seccion={seccion} />
          {pasos.length > 0 && (
            <ol className="m-0 mt-6 grid list-none gap-3 p-0">
              {pasos.map((b, i) => (
                <li key={b.id} data-pieza={b.id} className="flex items-center gap-3 text-[19px] leading-snug font-semibold text-[#0b2545]">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#0b2545] font-titulo text-[19px] text-[#ffc83d]" aria-hidden="true">
                    {i + 1}
                  </span>
                  {formato(textoVersion(b.ajustes, "heading"))}
                </li>
              ))}
            </ol>
          )}
        </div>
        <ReproductorD src={video} poster={texto(a, "video_poster")} alt={texto(a, "alt")} texto={tx(a, "play_text", "Ver cómo se coloca")} marca={marcaEditar(seccion.id, "", "video")} />
      </div>
    </section>
  );
}

/** «d-despues»: lo que va a necesitar después, el tapón para la coladera. El video que corre solo y, a un lado, la
 *  tarjeta con su foto, su texto, su precio del catálogo («Desde» si hay varios) y su botón. */
export function DespuesD({ seccion, producto }: PropsSeccion) {
  const a = seccion.ajustes;
  const otro = texto(a, "producto");
  const venta = otro && otro !== producto?.nombre ? datosVenta(otro) : null;
  if (!venta) return null;
  const foto = texto(a, "image");
  const video = texto(a, "video");
  const varios = new Set(venta.tamanos.map((x) => x.precio)).size > 1;
  return (
    <section data-seccion={seccion.tipo} aria-labelledby={`titulo-${seccion.id}`} className={`${fondoD(texto(a, "fondo") || "gris")} py-8 md:py-12`}>
      <AdornoD a={a} base="gris" />
      <div className="marco-version">
        <Encabezado seccion={seccion} />
        <div className="mt-6 grid gap-6 md:grid-cols-2 md:items-center md:gap-14">
          {video && (
            <div className="relative mx-auto aspect-square w-full max-w-[480px] overflow-hidden rounded-xl bg-[#0b2545]">
              <VideoAutomatico
                src={video}
                poster={texto(a, "video_poster")}
                alt={texto(a, "video_alt")}
                estilo={estiloFoto(a, "video")}
                tocaParaOir={tx(a, "sound_hint", "Toque para oír")}
                sinSonido={!tieneSonido(video)}
                marca={marcaEditar(seccion.id, "", "video")}
                tamanos="(min-width: 768px) 480px, calc(100vw - 32px)"
              />
            </div>
          )}
          <div className={`${TARJETA_D} overflow-hidden`}>
            {foto && (
              <div className="relative aspect-[16/9] border-b border-[#dde2e8] bg-white">
                <Image src={foto} alt={texto(a, "alt")} fill sizes="(min-width: 768px) 560px, calc(100vw - 32px)" className="object-contain p-4" style={estiloFoto(a)} {...marcaEditar(seccion.id, "", "image")} />
              </div>
            )}
            <div className="p-5 md:p-6">
              <h3 className="titulo-version m-0 text-[24px] leading-[1.2] text-[#0b2545]">{formato(textoVersion(a, "card_heading")) || venta.nombre}</h3>
              {texto(a, "card_text") && <p className="m-0 mt-2 text-[18px] leading-[1.55]">{formato(rellenar(texto(a, "card_text"), venta))}</p>}
              <p className="m-0 mt-3">
                {varios && <span className="text-[17px] text-[#4a5568]">{tx(a, "from_text", "Desde")} </span>}
                <span className="font-titulo text-[30px] font-bold text-[#0b2545]">{pesos(venta.precio)}</span>
              </p>
              <a href={venta.enlace} data-evento="ver_complemento" className={`${BOTON_D_MARINO} mt-4`}>
                {tx(a, "button_text", "Proteger también la coladera")}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
