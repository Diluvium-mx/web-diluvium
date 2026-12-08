// Partes de la historia de la portada de D (revisión del 7-dic-2026, docs/investigacion-portada-y-producto.md): la
// portada cuenta la historia y lleva a la ficha. En orden: lo que está en juego («d-problema»), el resultado
// («d-resultado»), los 3 pasos («d-pasos»), las dudas que frenan contestadas con «aunque» («d-objeciones») y dónde se usa
// («d-usos»). Mismo aspecto de D: título con rayita amarilla, tarjetas con borde fino y letra de 18 px o más.

import Image from "next/image";
import type { PropsSeccion } from "../registro";
import { texto } from "@/lib/contenido";
import { estiloFoto, marcaEditar } from "@/lib/mapa";
import { tieneSonido } from "@/lib/videos";
import { textoVersion, tx } from "../landing/datos";
import { formato } from "../landing/formato";
import { VideoAutomatico } from "../landing/VideoAutomatico";
import { BOTON_D, ChipsD, IconoD, TARJETA_D, TituloD } from "./comun";
import { AdornoD, fondoD } from "./fondos";

/** Encabezado de cada parte: la etiqueta, el título con su rayita y el texto. */
function Encabezado({ seccion, centrado = false }: { seccion: PropsSeccion["seccion"]; centrado?: boolean }) {
  const a = seccion.ajustes;
  return (
    <div className={centrado ? "mx-auto max-w-[46rem] text-center" : ""}>
      <TituloD id={`titulo-${seccion.id}`} oscuro={a.fondo === "marino"} centrado={centrado}>
        {formato(textoVersion(a, "heading"))}
      </TituloD>
      {texto(a, "text") && <p className={`m-0 mt-3 text-[18px] leading-[1.6] ${centrado ? "mx-auto max-w-[40rem]" : "max-w-[44rem]"}`}>{formato(textoVersion(a, "text"))}</p>}
    </div>
  );
}

/** Botón de abajo de la parte, si la plantilla lo trae: siempre lleva a la ficha. */
function BotonFicha({ a, evento, centrado = false }: { a: PropsSeccion["seccion"]["ajustes"]; evento: string; centrado?: boolean }) {
  if (!texto(a, "button_text")) return null;
  return (
    <div className={`mt-6 ${centrado ? "text-center" : ""}`}>
      <a href={tx(a, "button_link", "/products/compuerta-anti-inundaciones")} data-evento={evento} className={BOTON_D}>
        {textoVersion(a, "button_text")}
      </a>
    </div>
  );
}

/** «d-problema»: lo que está en juego. La foto de la casa después de una inundación, el dato de lo que cuesta (con su
 *  fuente) y la pregunta que lleva al resultado. */
export function ProblemaD({ seccion }: PropsSeccion) {
  const a = seccion.ajustes;
  const foto = texto(a, "image");
  return (
    <section data-seccion={seccion.tipo} aria-labelledby={`titulo-${seccion.id}`} className={`${fondoD(texto(a, "fondo") || "gris")} py-8 md:py-12`}>
      <AdornoD a={a} base="gris" />
      <div className="marco-version grid gap-8 md:grid-cols-2 md:items-center md:gap-14">
        {foto && (
          <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-[#dde2e8]">
            <Image src={foto} alt={texto(a, "alt")} fill sizes="(min-width: 768px) 560px, calc(100vw - 32px)" className="object-cover" style={estiloFoto(a)} {...marcaEditar(seccion.id, "", "image")} />
          </div>
        )}
        <div>
          <Encabezado seccion={seccion} />
          {texto(a, "stat") && (
            <div className="mt-6 rounded-xl bg-[#0b2545] p-5 text-white md:p-6">
              <p className="m-0 font-titulo text-[38px] leading-none font-bold text-[#ffc83d] md:text-[46px]">{formato(textoVersion(a, "stat"))}</p>
              {texto(a, "stat_text") && <p className="m-0 mt-2 text-[18px] leading-[1.5] text-white/90">{formato(textoVersion(a, "stat_text"))}</p>}
            </div>
          )}
          {texto(a, "stat_source") && <p className="m-0 mt-2 text-[15px] leading-snug text-[#4a5568]">{formato(textoVersion(a, "stat_source"))}</p>}
          {texto(a, "bridge") && <p className="m-0 mt-6 font-titulo text-[24px] leading-tight font-semibold text-[#0b2545] md:text-[28px]">{formato(textoVersion(a, "bridge"))}</p>}
        </div>
      </div>
    </section>
  );
}

/** «d-resultado»: el resultado que se compra. El video real de la prueba con agua (corre solo, «video automático»),
 *  los datos que lo prueban (piezas «chip») y el botón a la ficha. */
export function ResultadoD({ seccion }: PropsSeccion) {
  const a = seccion.ajustes;
  const video = texto(a, "video");
  const chips = seccion.bloques.filter((b) => b.tipo === "chip" && texto(b.ajustes, "text")).map((b) => ({ id: b.id, icono: texto(b.ajustes, "icon"), texto: textoVersion(b.ajustes, "text") }));
  return (
    <section data-seccion={seccion.tipo} aria-labelledby={`titulo-${seccion.id}`} className={`${fondoD(texto(a, "fondo") || "blanco")} py-8 md:py-12`}>
      <AdornoD a={a} />
      {/* En el celular: el título, luego el video y al final los datos con el botón. En la computadora, el video a la
          izquierda y todo lo demás a la derecha. */}
      <div className="marco-version grid gap-6 md:grid-cols-2 md:gap-x-14 md:gap-y-0">
        <div className="md:col-start-2 md:row-start-1 md:self-end">
          <Encabezado seccion={seccion} />
        </div>
        <div className="md:col-start-2 md:row-start-2 md:self-start">
          {chips.length > 0 && <ChipsD className="md:mt-6" datos={chips} />}
          <BotonFicha a={a} evento="boton_resultado" />
        </div>
        {video && (
          <div className="relative row-start-2 mx-auto aspect-square w-full max-w-[520px] overflow-hidden rounded-xl bg-[#0b2545] md:col-start-1 md:row-span-2 md:row-start-1 md:self-center">
            <VideoAutomatico
              src={video}
              poster={texto(a, "video_poster")}
              alt={texto(a, "video_alt")}
              estilo={estiloFoto(a, "video")}
              tocaParaOir={tx(a, "sound_hint", "Toque para oír")}
              sinSonido={!tieneSonido(video)}
              marca={marcaEditar(seccion.id, "", "video")}
              tamanos="(min-width: 768px) 520px, calc(100vw - 32px)"
            />
          </div>
        )}
      </div>
    </section>
  );
}

/** «d-pasos»: cómo se consigue, en 3 pasos con su número y su ícono (piezas «step»). */
export function PasosD({ seccion }: PropsSeccion) {
  const a = seccion.ajustes;
  const pasos = seccion.bloques.filter((b) => b.tipo === "step" && texto(b.ajustes, "heading"));
  return (
    <section data-seccion={seccion.tipo} aria-labelledby={`titulo-${seccion.id}`} className={`${fondoD(texto(a, "fondo") || "gris")} py-8 md:py-12`}>
      <AdornoD a={a} base="gris" />
      <div className="marco-version">
        <Encabezado seccion={seccion} centrado />
        <ol className="m-0 mt-6 grid list-none gap-4 p-0 md:grid-cols-3 md:gap-6">
          {pasos.map((b, i) => (
            <li key={b.id} data-pieza={b.id} className={`${TARJETA_D} flex gap-4 p-5 md:flex-col md:p-7`}>
              <span className="relative flex size-14 shrink-0 items-center justify-center rounded-full bg-[#0b2545] text-white md:size-16">
                <IconoD nombre={texto(b.ajustes, "icon") || "palomita"} className="size-7 md:size-8" />
                <span className="absolute -top-1.5 -right-1.5 flex size-7 items-center justify-center rounded-full bg-[#ffc83d] font-titulo text-[16px] font-bold text-[#0b2545]">{i + 1}</span>
              </span>
              <span>
                <span className="block font-titulo text-[22px] leading-tight font-semibold text-[#0b2545]">{formato(textoVersion(b.ajustes, "heading"))}</span>
                {texto(b.ajustes, "text") && <span className="mt-1.5 block text-[18px] leading-[1.5]">{formato(textoVersion(b.ajustes, "text"))}</span>}
              </span>
            </li>
          ))}
        </ol>
        <BotonFicha a={a} evento="boton_pasos" centrado />
      </div>
    </section>
  );
}

/** «d-objeciones»: las dudas que frenan la compra, contestadas en una frase con «aunque» (piezas «objection»). */
export function ObjecionesD({ seccion }: PropsSeccion) {
  const a = seccion.ajustes;
  const dudas = seccion.bloques.filter((b) => b.tipo === "objection" && texto(b.ajustes, "heading"));
  return (
    <section data-seccion={seccion.tipo} aria-labelledby={`titulo-${seccion.id}`} className={`${fondoD(texto(a, "fondo") || "blanco")} py-8 md:py-12`}>
      <AdornoD a={a} />
      <div className="marco-version">
        <Encabezado seccion={seccion} />
        <ul className="m-0 mt-6 grid list-none gap-3 p-0 md:grid-cols-2 md:gap-4">
          {dudas.map((b) => (
            <li key={b.id} data-pieza={b.id} className={`${TARJETA_D} flex min-h-[88px] items-center gap-4 p-4 md:p-5`}>
              <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-[#fff4d6] text-[#0b2545]">
                <IconoD nombre={texto(b.ajustes, "icon") || "palomita"} className="size-7" />
              </span>
              <span className="font-titulo text-[20px] leading-snug font-semibold text-[#0b2545]">{formato(textoVersion(b.ajustes, "heading"))}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** «d-usos»: dónde se usa (casa, cochera, negocio), cada uno con su foto y su texto (piezas «use»). */
export function UsosD({ seccion }: PropsSeccion) {
  const a = seccion.ajustes;
  const usos = seccion.bloques.filter((b) => b.tipo === "use" && texto(b.ajustes, "heading"));
  return (
    <section data-seccion={seccion.tipo} aria-labelledby={`titulo-${seccion.id}`} className={`${fondoD(texto(a, "fondo") || "gris")} py-8 md:py-12`}>
      <AdornoD a={a} base="gris" />
      <div className="marco-version">
        <Encabezado seccion={seccion} />
        <ul className="m-0 mt-6 grid list-none gap-4 p-0 md:grid-cols-3 md:gap-6">
          {usos.map((b) => {
            const foto = texto(b.ajustes, "image");
            return (
              <li key={b.id} data-pieza={b.id} className={`${TARJETA_D} overflow-hidden`}>
                {foto && (
                  <div className="relative aspect-[4/3] bg-[#dde2e8]">
                    <Image src={foto} alt={texto(b.ajustes, "alt")} fill sizes="(min-width: 768px) 360px, calc(100vw - 32px)" className="object-cover" style={estiloFoto(b.ajustes)} {...marcaEditar(seccion.id, b.id, "image")} />
                  </div>
                )}
                <div className="p-5">
                  <p className="m-0 font-titulo text-[22px] leading-tight font-semibold text-[#0b2545]">{formato(textoVersion(b.ajustes, "heading"))}</p>
                  {texto(b.ajustes, "text") && <p className="m-0 mt-1.5 text-[18px] leading-[1.5]">{formato(textoVersion(b.ajustes, "text"))}</p>}
                </div>
              </li>
            );
          })}
        </ul>
        <BotonFicha a={a} evento="boton_usos" />
      </div>
    </section>
  );
}
