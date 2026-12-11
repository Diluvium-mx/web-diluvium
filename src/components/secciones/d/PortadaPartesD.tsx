// Partes nuevas de la portada de D (dueño, 8-dic-2026: «una versión única y completamente diferente a C»). En orden:
// lo que Diluvium le promete («d-promesas»), lo que una inundación se lleva, en forma de recibo («d-recibo»), cómo le
// acompañamos, en una línea de tiempo con una persona real («d-acompana»), por qué confiar en Diluvium, con números
// grandes, dónde más nos encuentra y los premios plegados («d-confiar»), y hable con una persona («d-asesor»), en lugar
// de la lista de dudas. Mismo aspecto de D: azul marino, amarillo, letra de 18 px o más y fondos con diseño.

import Image from "next/image";
import type { PropsSeccion } from "../registro";
import { texto } from "@/lib/contenido";
import { estiloFoto, marcaEditar } from "@/lib/mapa";
import { calificacion, conMensaje, textoVersion, tx } from "../landing/datos";
import { formato } from "../landing/formato";
import { IconoWhatsapp } from "../landing/piezas";
import { medidasImagen } from "../ImagenBanner";
import { BOTON_D, BOTON_D_CONTORNO, BOTON_D_WHATSAPP, IconoD, TARJETA_D, TituloD } from "./comun";
import { PasosLuzD } from "./PasosLuzD";
import { CicloEntradaCD, type VisualEntrada } from "../cd/CicloEntradaCD";
import { visualesMedios } from "../cd/medios-entrada";
import { AdornoD, fondoD, tipoFondoD } from "./fondos";
import { AvisoFestivo, FechaPaso, TiraSaleHoy } from "./FechasAcompanaD";

type Seccion = PropsSeccion["seccion"];

/** Título y texto de cada parte. */
function Encabezado({ seccion, centrado = false, oscuro = false }: { seccion: Seccion; centrado?: boolean; oscuro?: boolean }) {
  const a = seccion.ajustes;
  return (
    <div className={centrado ? "mx-auto max-w-[46rem] text-center" : ""}>
      <TituloD id={`titulo-${seccion.id}`} centrado={centrado} oscuro={oscuro}>
        {formato(textoVersion(a, "heading"))}
      </TituloD>
      {texto(a, "text") && (
        <p className={`m-0 mt-3 text-[18px] leading-[1.6] ${oscuro ? "text-white/90" : ""} ${centrado ? "mx-auto max-w-[40rem]" : "max-w-[44rem]"}`}>{formato(textoVersion(a, "text"))}</p>
      )}
    </div>
  );
}

/** Botón a la ficha, si la plantilla lo trae. */
function BotonFicha({ a, evento, centrado = false }: { a: Seccion["ajustes"]; evento: string; centrado?: boolean }) {
  if (!texto(a, "button_text")) return null;
  return (
    <div className={`mt-8 ${centrado ? "text-center" : ""}`}>
      <a href={tx(a, "button_link", "/products/compuerta-anti-inundaciones")} data-evento={evento} className={BOTON_D}>
        {textoVersion(a, "button_text")}
      </a>
    </div>
  );
}

/** «d-promesas»: lo que Diluvium le promete. Piezas «promise» (ícono, título y texto corto), cada una con su ícono grande. */
export function PromesasD({ seccion }: PropsSeccion) {
  const a = seccion.ajustes;
  const promesas = seccion.bloques.filter((b) => b.tipo === "promise" && texto(b.ajustes, "heading"));
  if (!promesas.length) return null;
  return (
    <section data-seccion={seccion.tipo} aria-labelledby={`titulo-${seccion.id}`} className={`${fondoD(texto(a, "fondo") || "gris")} py-10 md:py-14`}>
      <AdornoD a={a} base="gris" />
      <div className="marco-version">
        <Encabezado seccion={seccion} centrado />
        <ul className="m-0 mt-8 grid list-none grid-cols-2 gap-x-4 gap-y-8 p-0 md:mt-10 md:grid-cols-4 md:gap-6">
          {promesas.map((b) => (
            <li key={b.id} data-pieza={b.id} className="flex flex-col items-center text-center">
              <span className="flex size-[92px] items-center justify-center rounded-[28px] bg-[#0b2545] text-[#ffc83d] shadow-[0_14px_30px_-14px_rgba(11,37,69,0.7)] md:size-[112px] md:rounded-[34px]">
                <IconoD nombre={texto(b.ajustes, "icon") || "palomita"} className="size-12 md:size-14" />
              </span>
              <span className="mt-4 block font-titulo text-[21px] leading-[1.15] font-bold text-[#0b2545] md:text-[24px]">{formato(textoVersion(b.ajustes, "heading"))}</span>
              {texto(b.ajustes, "text") && <span className="mt-1.5 block text-[17px] leading-[1.45] md:text-[18px]">{formato(textoVersion(b.ajustes, "text"))}</span>}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Orilla de papel cortado del recibo (dientes de sierra). */
function OrillaRecibo({ abajo = false }: { abajo?: boolean }) {
  const dientes = 24;
  const ancho = 240 / dientes;
  let d = abajo ? "M0 0" : "M0 10";
  for (let i = 0; i < dientes; i++) d += abajo ? ` L${i * ancho + ancho / 2} 10 L${(i + 1) * ancho} 0` : ` L${i * ancho + ancho / 2} 0 L${(i + 1) * ancho} 10`;
  d += abajo ? " Z" : " Z";
  return (
    <svg viewBox="0 0 240 10" preserveAspectRatio="none" className="block h-3 w-full" aria-hidden="true" focusable="false">
      <path d={d} fill="#fffdf7" />
    </svg>
  );
}

/** «d-recibo»: lo que una inundación se lleva, como un recibo. Piezas «line» (ícono y lo que se pierde, sin montos
 *  inventados) y abajo el total con su dato real («total» y «total_text») y la fuente detrás del botón «i». */
export function ReciboD({ seccion }: PropsSeccion) {
  const a = seccion.ajustes;
  const lineas = seccion.bloques.filter((b) => b.tipo === "line" && texto(b.ajustes, "text"));
  const foto = texto(a, "image");
  return (
    <section data-seccion={seccion.tipo} aria-labelledby={`titulo-${seccion.id}`} className={`${fondoD(texto(a, "fondo") || "blanco")} py-10 md:py-14`}>
      <AdornoD a={a} />
      <div className="marco-version grid gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,440px)] md:items-center md:gap-14">
        <div>
          <Encabezado seccion={seccion} />
          {foto && (
            <div className="relative mt-6 aspect-[4/3] overflow-hidden rounded-2xl bg-[#dde2e8]">
              <Image src={foto} alt={texto(a, "alt")} fill sizes="(min-width: 768px) 600px, calc(100vw - 32px)" className="object-cover" style={estiloFoto(a)} {...marcaEditar(seccion.id, "", "image")} />
            </div>
          )}
        </div>
        <div className={`relative mx-2 drop-shadow-[0_18px_28px_rgba(11,37,69,0.25)] md:mx-0 md:rotate-[1.2deg] ${foto ? "-mt-24 md:mt-0" : ""}`}>
          <OrillaRecibo />
          <div className="bg-[#fffdf7] px-5 pt-3 pb-5 text-[#1f2a37] md:px-7">
            {texto(a, "receipt_heading") && (
              <p className="m-0 border-b-2 border-dashed border-[#c9d1db] pb-3 text-center font-titulo text-[15px] font-bold tracking-[0.14em] text-[#4a5568] uppercase">{textoVersion(a, "receipt_heading")}</p>
            )}
            <ul className="m-0 grid list-none gap-0 p-0">
              {lineas.map((b) => (
                <li key={b.id} data-pieza={b.id} className="flex items-center gap-3 border-b border-dotted border-[#c9d1db] py-3 text-[18px] leading-snug">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#eef3f8] text-[#0b2545]">
                    <IconoD nombre={texto(b.ajustes, "icon") || "palomita"} className="size-6" />
                  </span>
                  <span className="flex-1 font-semibold text-[#0b2545]">{formato(textoVersion(b.ajustes, "text"))}</span>
                  <svg viewBox="0 0 24 24" className="size-6 shrink-0 text-[#b42318]" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true" focusable="false">
                    <path d="M7 7l10 10M17 7L7 17" />
                  </svg>
                </li>
              ))}
            </ul>
            {texto(a, "total") && (
              <div className="mt-4 border-t-[3px] border-double border-[#0b2545] pt-4">
                <div className="flex items-start justify-between gap-3">
                  <p className="m-0 font-titulo text-[18px] leading-snug font-bold text-[#0b2545]">{formato(textoVersion(a, "total_label"))}</p>
                  {texto(a, "source") && (
                    <details className="group relative shrink-0">
                      {/* Botón chico, del alto del renglón de al lado (dueño, 8-dic); el área para tocarlo sigue de 44 px. */}
                      <summary
                        className="-m-2 flex size-11 cursor-pointer list-none items-center justify-center"
                        aria-label={tx(a, "source_label", "Ver de dónde sale este dato")}
                      >
                        <span className="flex size-6 items-center justify-center rounded-full border-[1.5px] border-[#0b2545] font-titulo text-[14px] leading-none font-bold text-[#0b2545] group-open:bg-[#0b2545] group-open:text-white">i</span>
                      </summary>
                      <p className="absolute top-10 right-0 z-10 m-0 w-[260px] rounded-xl bg-[#0b2545] p-4 text-[16px] leading-snug text-white shadow-xl">{formato(textoVersion(a, "source"))}</p>
                    </details>
                  )}
                </div>
                <p className="m-0 mt-1 font-titulo text-[44px] leading-none font-extrabold tracking-[-0.02em] text-[#b42318] md:text-[52px]">{formato(textoVersion(a, "total"))}</p>
                {texto(a, "total_text") && <p className="m-0 mt-2 text-[17px] leading-[1.5]">{formato(textoVersion(a, "total_text"))}</p>}
              </div>
            )}
          </div>
          <OrillaRecibo abajo />
        </div>
      </div>
      {(texto(a, "bridge") || texto(a, "button_text")) && (
        <div className="marco-version mt-8 text-center md:mt-10">
          {texto(a, "bridge") && <p className="m-0 font-titulo text-[25px] leading-tight font-bold text-[#0b2545] md:text-[30px]">{formato(textoVersion(a, "bridge"))}</p>}
          <BotonFicha a={a} evento="boton_recibo" centrado />
        </div>
      )}
    </section>
  );
}

/** «d-acompana»: cómo le acompañamos, de que nos escribe a la garantía. Una foto de una persona real del equipo
 *  («image» y su pie «caption») y la línea de tiempo (piezas «step»: ícono y título). Cada paso lleva su fecha, sacada
 *  de la hora de quien visita, y arriba la tira de cuánto falta para que salga hoy (dueño, 8-dic-2026, FechasAcompanaD).
 *  Las fechas van por orden: escribe, enviamos, llega, lista y garantía. */
export function AcompanaD({ seccion }: PropsSeccion) {
  const a = seccion.ajustes;
  const pasos = seccion.bloques.filter((b) => b.tipo === "step" && texto(b.ajustes, "heading"));
  const foto = texto(a, "image");
  if (!pasos.length) return null;
  return (
    <section data-seccion={seccion.tipo} aria-labelledby={`titulo-${seccion.id}`} className={`${fondoD(texto(a, "fondo") || "gris")} py-10 md:py-14`}>
      <AdornoD a={a} base="gris" lado="izquierda" />
      <div className="marco-version grid gap-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:items-start lg:gap-14">
        <div className="lg:sticky lg:top-24">
          <Encabezado seccion={seccion} />
          {foto && (
            <figure className="relative m-0 mt-6 overflow-hidden rounded-2xl bg-[#dde2e8]">
              <div className="relative aspect-[5/4]">
                <Image src={foto} alt={texto(a, "alt")} fill sizes="(min-width: 1024px) 480px, calc(100vw - 32px)" className="object-cover" style={estiloFoto(a)} {...marcaEditar(seccion.id, "", "image")} />
              </div>
              {texto(a, "caption") && (
                <figcaption className="absolute right-3 bottom-3 left-3 flex items-center gap-2.5 rounded-xl bg-white/95 px-4 py-3 text-[17px] leading-snug font-semibold text-[#0b2545] shadow-lg">
                  <IconoD nombre="persona" className="size-6 text-[#9a6700]" />
                  {formato(textoVersion(a, "caption"))}
                </figcaption>
              )}
            </figure>
          )}
        </div>
        <div>
        <TiraSaleHoy />
        {/* La luz recorre la línea al bajar la página y regresa al subir (dueño, 11-dic-2026; PasosLuzD). */}
        <PasosLuzD>
        <ol className="m-0 grid list-none gap-0 p-0">
          {pasos.map((b, i) => {
            const ultimo = i === pasos.length - 1;
            return (
              <li key={b.id} data-pieza={b.id} className={`relative grid grid-cols-[60px_minmax(0,1fr)] gap-4 ${ultimo ? "" : "pb-7"}`}>
                {!ultimo && (
                  <span aria-hidden="true" className="absolute top-[30px] bottom-[-30px] left-[28.5px] w-[3px] rounded-full bg-[#0b2545]/20">
                    <span data-paso-tramo="" className="group/tramo absolute inset-x-0 top-0 block h-0 rounded-full bg-[#ffc83d]">
                      <span className="absolute -bottom-[6px] left-1/2 size-[13px] -translate-x-1/2 rounded-full bg-[#ffe9a8] opacity-0 shadow-[0_0_14px_5px_rgba(255,200,61,0.85)] transition-opacity duration-200 group-data-moviendo/tramo:opacity-100" />
                    </span>
                  </span>
                )}
                <span
                  data-paso-numero=""
                  className="relative z-[1] flex size-[60px] items-center justify-center rounded-full bg-[#0b2545] text-[#ffc83d] shadow-[0_10px_20px_-12px_rgba(11,37,69,0.8)] transition-[background-color,color,scale,box-shadow] duration-300 data-encendido:scale-110 data-encendido:bg-[#ffc83d] data-encendido:text-[#0b2545] data-encendido:shadow-[0_0_0_6px_rgba(255,200,61,0.3),0_10px_20px_-10px_rgba(11,37,69,0.7)]"
                >
                  <IconoD nombre={texto(b.ajustes, "icon") || "palomita"} className="size-7" />
                </span>
                <div className={`${TARJETA_D} p-4 md:p-5`}>
                  <FechaPaso indice={i} />
                  <span className="mt-0.5 block font-titulo text-[21px] leading-tight font-bold text-[#0b2545] md:text-[23px]">{formato(textoVersion(b.ajustes, "heading"))}</span>
                  <AvisoFestivo indice={i} />
                </div>
              </li>
            );
          })}
        </ol>
        </PasosLuzD>
        </div>
      </div>
    </section>
  );
}

function medidasLogo(src: string) {
  if (/\.svg$/i.test(src)) return { width: 64, height: 64, unoptimized: true };
  const m = medidasImagen(src);
  return { width: m.ancho, height: m.alto };
}

/** «d-confiar»: por qué confiar en Diluvium. Los números grandes (piezas «number»: valor, texto y, si trae, un logo;
 *  «{estrellas}» pone la calificación real), dónde más nos encuentra (piezas «marketplace») y los reconocimientos y
 *  premios (piezas «award»), plegados para que la parte no se haga larga. */
export function ConfiarD({ seccion }: PropsSeccion) {
  const a = seccion.ajustes;
  const numeros = seccion.bloques.filter((b) => b.tipo === "number" && texto(b.ajustes, "value"));
  const tiendas = seccion.bloques.filter((b) => b.tipo === "marketplace" && texto(b.ajustes, "name"));
  const premios = seccion.bloques.filter((b) => b.tipo === "award" && texto(b.ajustes, "heading"));
  const oscuro = tipoFondoD(texto(a, "fondo") || "marino") === "profundo";
  return (
    <section data-seccion={seccion.tipo} aria-labelledby={`titulo-${seccion.id}`} className={`${fondoD(texto(a, "fondo") || "marino")} py-10 md:py-14`}>
      <AdornoD a={a} base="marino" />
      <div className="marco-version">
        <Encabezado seccion={seccion} centrado oscuro={oscuro} />
        {numeros.length > 0 && (
          <ul className="m-0 mt-8 grid list-none gap-3 p-0 md:mt-10 md:grid-cols-3 md:gap-5">
            {numeros.map((b) => {
              const logo = texto(b.ajustes, "image");
              return (
                <li key={b.id} data-pieza={b.id} className="flex items-center gap-4 rounded-2xl bg-white/[0.07] p-5 ring-1 ring-white/15 md:flex-col md:p-7 md:text-center">
                  <span className="flex min-w-[128px] shrink-0 items-center justify-center gap-1.5 font-titulo text-[40px] leading-none font-extrabold tracking-[-0.03em] text-[#ffc83d] md:min-w-0 md:text-[60px]">
                    {logo ? (
                      <Image src={logo} alt={texto(b.ajustes, "alt")} {...medidasLogo(logo)} sizes="120px" className="h-auto max-h-[64px] w-auto max-w-[118px] object-contain" {...marcaEditar(seccion.id, b.id, "image")} />
                    ) : (
                      textoVersion(b.ajustes, "value").replace("{estrellas}", calificacion())
                    )}
                    {texto(b.ajustes, "icon") === "estrella" && <IconoD nombre="estrella" className="size-9 fill-current md:size-11" />}
                  </span>
                  <span className={`text-[18px] leading-snug font-semibold ${oscuro ? "text-white" : "text-[#0b2545]"}`}>
                    {logo && <span className="block font-titulo text-[24px] font-bold text-[#ffc83d]">{textoVersion(b.ajustes, "value")}</span>}
                    {formato(textoVersion(b.ajustes, "text"))}
                  </span>
                </li>
              );
            })}
          </ul>
        )}

        {tiendas.length > 0 && (
          <div className="mt-10">
            <p className={`m-0 text-center font-titulo text-[22px] font-bold ${oscuro ? "text-white" : "text-[#0b2545]"}`}>{tx(a, "stores_heading", "También nos encuentra en")}</p>
            <ul className="m-0 mx-auto mt-4 grid max-w-[820px] list-none gap-3 p-0 sm:grid-cols-2">
              {tiendas.map((b) => {
                const logo = texto(b.ajustes, "image");
                const enlace = texto(b.ajustes, "link");
                return (
                  <li key={b.id} data-pieza={b.id}>
                    <a href={enlace || undefined} target="_blank" rel="noopener noreferrer" className="flex min-h-[84px] items-center gap-4 rounded-xl bg-white p-4 text-[#0b2545] no-underline shadow-[0_10px_24px_-16px_rgba(0,0,0,0.6)] transition-transform hover:-translate-y-0.5">
                      {logo && (
                        <span className="flex size-14 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-white p-1 ring-1 ring-[#dde2e8]">
                          <Image src={logo} alt="" {...medidasLogo(logo)} sizes="56px" className="h-auto max-h-full w-auto max-w-full object-contain" {...marcaEditar(seccion.id, b.id, "image")} />
                        </span>
                      )}
                      <span className="flex-1">
                        <span className={`block font-titulo leading-tight font-bold ${texto(b.ajustes, "text") ? "text-[20px]" : "text-[26px] md:text-[28px]"}`}>{textoVersion(b.ajustes, "name")}</span>
                        {texto(b.ajustes, "text") && <span className="mt-0.5 block text-[16px] leading-snug text-[#4a5568]">{textoVersion(b.ajustes, "text")}</span>}
                      </span>
                      <IconoD nombre="siguiente" className="size-7 text-[#9a6700]" />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        )}

        {premios.length > 0 && (
          <details className={`group relative mx-auto mt-8 max-w-[1040px] rounded-2xl ${oscuro ? "bg-[#0c3961] ring-1 ring-white/20" : "bg-white ring-1 ring-[#dde2e8]"}`}>
            <summary className={`flex min-h-[64px] cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-titulo text-[19px] leading-snug font-bold ${oscuro ? "text-white" : "text-[#0b2545]"}`}>
              <span className="flex items-center gap-3">
                <IconoD nombre="garantia" className="size-7 text-[#ffc83d]" />
                {tx(a, "awards_button", "Ver los {n} reconocimientos y premios").replace("{n}", String(premios.length))}
              </span>
              <svg viewBox="0 0 24 24" className="size-6 shrink-0 transition-transform group-open:rotate-180" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
                <path d="M6 9l6 6 6-6" />
              </svg>
            </summary>
            <ul className="m-0 grid list-none gap-3 px-4 pb-5 sm:grid-cols-2 lg:grid-cols-3">
              {premios.map((b) => {
                const foto = texto(b.ajustes, "image");
                return (
                  <li key={b.id} data-pieza={b.id} className="flex items-center gap-3 rounded-xl bg-white p-3 text-[#0b2545]">
                    {foto && (
                      <span className="relative size-16 shrink-0 overflow-hidden rounded-lg bg-[#dde2e8]">
                        <Image src={foto} alt={texto(b.ajustes, "alt")} fill sizes="64px" className="object-cover" style={estiloFoto(b.ajustes)} {...marcaEditar(seccion.id, b.id, "image")} />
                      </span>
                    )}
                    <span>
                      <span className="block font-titulo text-[17px] leading-tight font-bold">{formato(textoVersion(b.ajustes, "heading"))}</span>
                      {texto(b.ajustes, "text") && <span className="mt-0.5 block text-[15px] leading-snug text-[#4a5568]">{formato(textoVersion(b.ajustes, "text"))}</span>}
                    </span>
                  </li>
                );
              })}
            </ul>
          </details>
        )}
      </div>
    </section>
  );
}

/** «d-asesor»: hable con una persona, en lugar de la lista de dudas. La foto real del equipo, lo que le ayudamos a
 *  resolver (piezas «point»), WhatsApp, teléfono y el horario. */
export function AsesorD({ seccion }: PropsSeccion) {
  const a = seccion.ajustes;
  const foto = texto(a, "image");
  const whatsapp = texto(a, "whatsapp_link");
  const telefono = texto(a, "phone_link");
  const puntos = seccion.bloques.filter((b) => b.tipo === "point" && texto(b.ajustes, "text"));
  return (
    <section data-seccion={seccion.tipo} aria-labelledby={`titulo-${seccion.id}`} className={`${fondoD(texto(a, "fondo") || "blanco")} py-10 md:py-14`}>
      <AdornoD a={a} />
      <div className="marco-version">
        <div className={`${TARJETA_D} grid overflow-hidden md:grid-cols-2`}>
          {foto && (
            <div className="relative aspect-[16/10] bg-[#dde2e8] md:aspect-auto md:min-h-[440px]">
              <Image src={foto} alt={texto(a, "alt")} fill sizes="(min-width: 768px) 600px, calc(100vw - 32px)" className="object-cover" style={estiloFoto(a)} {...marcaEditar(seccion.id, "", "image")} />
              {texto(a, "badge") && (
                <span className="absolute top-3 left-3 inline-flex items-center gap-2 rounded-full bg-[#15803d] px-4 py-2 text-[16px] font-bold text-white shadow-lg">
                  <span className="size-2.5 rounded-full bg-[#86efac]" aria-hidden="true" />
                  {textoVersion(a, "badge")}
                </span>
              )}
            </div>
          )}
          <div className="p-5 md:p-9">
            <Encabezado seccion={seccion} />
            {puntos.length > 0 && (
              <ul className="m-0 mt-5 grid list-none gap-2.5 p-0">
                {puntos.map((b) => (
                  <li key={b.id} data-pieza={b.id} className="flex items-center gap-3 text-[18px] leading-snug font-semibold text-[#0b2545]">
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[#fff4d1] text-[#7a5200]">
                      <IconoD nombre={texto(b.ajustes, "icon") || "palomita"} className="size-5" />
                    </span>
                    {formato(textoVersion(b.ajustes, "text"))}
                  </li>
                ))}
              </ul>
            )}
            <div className="mt-7 grid gap-3">
              {whatsapp && (
                <a href={conMensaje(whatsapp, tx(a, "whatsapp_message", "Hola, quiero hablar con una persona de Diluvium, ¿me pueden atender?"))} target="_blank" rel="noopener noreferrer" data-evento="toca_whatsapp" className={`${BOTON_D_WHATSAPP} sm:w-full`}>
                  <IconoWhatsapp className="size-6" />
                  {tx(a, "whatsapp_text", "Escribir por WhatsApp")}
                </a>
              )}
              {telefono && (
                <a href={telefono} data-evento="toca_telefono" className={`${BOTON_D_CONTORNO} sm:w-full`}>
                  <IconoD nombre="telefono" className="size-6" />
                  {tx(a, "phone_text", "Llamar")}
                </a>
              )}
            </div>
            {texto(a, "hours") && (
              /* Un renglón por día, completo y sin cortes en 375 (dueño, 8-dic): el reloj va junto al título. */
              <div className="mt-5 text-[17px] leading-[1.5] text-[#4a5568]">
                <p className="m-0 flex items-center gap-2 font-bold text-[#0b2545]">
                  <IconoD nombre="reloj" className="size-6" />
                  {tx(a, "hours_heading", "Horario")}
                </p>
                {textoVersion(a, "hours")
                  .split("\n")
                  .filter(Boolean)
                  .map((renglon) => (
                    <p key={renglon} className="m-0 mt-1 whitespace-nowrap max-[359px]:whitespace-normal">
                      {formato(renglon)}
                    </p>
                  ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

/** El texto del botón con la flecha pegada a la última palabra, para que nunca baje sola a otro renglón. */
function BotonConFlecha({ texto: t }: { texto: string }) {
  const corte = t.lastIndexOf(" ");
  const inicio = corte > 0 ? t.slice(0, corte + 1) : "";
  const ultima = corte > 0 ? t.slice(corte + 1) : t;
  return (
    <>
      {inicio}
      <span className="whitespace-nowrap">
        {ultima}
        <svg viewBox="0 0 24 24" className="ml-1.5 inline size-5 align-[-4px] transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
          <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
      </span>
    </>
  );
}

/** Las tres imágenes del ciclo de una entrada (cd/CicloEntradaCD, como visualesDe de c/CategoriasC): sin compuerta
 *  («image_sin»), con su compuerta («image_con»; si falta, la foto de antes, «mobile_image» o «image») y el video
 *  («video_hosted», «poster» y su encuadre «focal_video»). Las vacías se saltan: una tarjeta con solo el video (la de
 *  «Filtraciones ligeras», dueño 11-dic-2026) muestra solo el video, sin ciclo. Con «orden»: «video-primero» el
 *  video va primero y luego la foto con compuerta y la sin compuerta. */
function visualesEntradaD(seccionId: string, b: { id: string; ajustes: Record<string, unknown> }): VisualEntrada[] {
  // La lista de piezas del editor de entradas (cd/medios-entrada.ts), si la tarjeta ya la trae.
  const medios = visualesMedios(seccionId, b);
  if (medios) return medios;
  const t = b.ajustes;
  const titulo = texto(t, "heading").replace(/==/g, "");
  const con = texto(t, "image_con") || texto(t, "mobile_image") || texto(t, "image");
  const lista: VisualEntrada[] = [
    { tipo: "foto", src: texto(t, "image_sin"), alt: texto(t, "alt_sin") || `${titulo}, sin compuerta`, estilo: estiloFoto(t, "image_sin"), marca: marcaEditar(seccionId, b.id, "image_sin") },
    { tipo: "foto", src: con, alt: texto(t, "alt_con") || texto(t, "alt") || `${titulo}, con su compuerta Diluvium`, estilo: estiloFoto(t, "image_con"), marca: marcaEditar(seccionId, b.id, "image_con") },
    { tipo: "video", src: texto(t, "video_hosted"), poster: texto(t, "poster"), alt: texto(t, "alt_video") || `Video de ${titulo.toLowerCase()}`, estilo: estiloFoto(t, "video"), marca: marcaEditar(seccionId, b.id, "video_hosted") },
  ];
  // «orden»: «video-primero» (dueño 11-dic-2026, «Filtraciones ligeras»): video, con compuerta y sin compuerta.
  return texto(t, "orden") === "video-primero" ? [lista[2], lista[1], lista[0]] : lista;
}

/**
 * «d-categorias»: compuertas para cada tipo de entrada (S4 de docs/cro.md, dueño 9-dic-2026). Desde el 11-dic-2026 son
 * tres bloques (dueño): entrada estándar, entrada amplia y «Filtraciones ligeras» (la Mini, para las mismas entradas,
 * 30 cm de alto, detiene hasta 20 cm de agua). Cada bloque es una tarjeta de B: arriba el ciclo de la misma entrada
 * (cd/CicloEntradaCD: sin compuerta, con su compuerta y video, con acercamiento; cada tarjeta empieza 1.3 s después
 * de la anterior) y abajo el título, la línea corta («text», el ancho o el agua) y el botón que contesta la pregunta.
 * Celular: una tarjeta debajo de otra, el cuadro a 4:3. Computadora: tres columnas, el cuadro cuadrado.
 */
export function CategoriasD({ seccion }: PropsSeccion) {
  const a = seccion.ajustes;
  const tarjetas = seccion.bloques.filter((b) => b.tipo === "category" && texto(b.ajustes, "heading") && texto(b.ajustes, "link"));
  return (
    <section data-seccion={seccion.tipo} aria-labelledby={`titulo-${seccion.id}`} className={`${fondoD(texto(a, "fondo") || "blanco")} py-10 md:py-14`}>
      <AdornoD a={a} lado="izquierda" />
      <div className="marco-version">
        <Encabezado seccion={seccion} centrado />
        <ul className={`m-0 mt-7 grid list-none gap-4 p-0 md:mt-9 md:gap-6 ${tarjetas.length >= 3 ? "md:grid-cols-3" : "md:grid-cols-2"}`}>
          {tarjetas.map((b, k) => {
            const t = b.ajustes;
            return (
              <li key={b.id} data-pieza={b.id} className="flex">
                <a
                  href={texto(t, "link")}
                  data-evento="toca_categoria"
                  className={`${TARJETA_D} group flex w-full flex-col overflow-hidden transition-shadow hover:shadow-[0_16px_34px_-18px_rgba(11,37,69,0.6)]`}
                >
                  <CicloEntradaCD visuales={visualesEntradaD(seccion.id, b)} className="aspect-[4/3] md:aspect-square" fondo="bg-[#dde2e8]" tamanos="(min-width: 768px) 400px, calc(100vw - 32px)" retraso={k * 1300} />
                  <span className="flex flex-1 flex-col gap-1.5 p-4 md:gap-2 md:p-6">
                    <span className="titulo-version block text-[23px] leading-[1.15] text-[#0b2545] md:text-[28px]">{formato(textoVersion(t, "heading"))}</span>
                    {texto(t, "text") && <span className="block text-[17px] leading-snug font-semibold text-[#1f5f8f] md:text-[18px]">{formato(textoVersion(t, "text"))}</span>}
                    {texto(t, "button_text") && (
                      <span className="mt-1 block py-2 text-[18px] leading-snug font-bold text-[#0b2545] underline decoration-[#ffc83d] decoration-[3px] underline-offset-4 md:mt-auto md:text-[19px]">
                        <BotonConFlecha texto={textoVersion(t, "button_text")} />
                      </span>
                    )}
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
