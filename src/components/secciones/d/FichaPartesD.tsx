// Partes nuevas de la ficha de D (dueño, 8-dic-2026: los 8 cambios de la ficha nueva). En orden, después de la caja de
// compra: lo que ve es lo que paga, con el envío incluido y los pagos de contado o a 6 meses ya calculados
// («d-total»); le ayudamos a elegir su tamaño con preguntas sencillas («d-tamano»); qué trae la caja, en una sola foto
// con las piezas numeradas («d-caja»), y lo que la hace fuerte, con números grandes y las medidas plegadas
// («d-fuerte», junta los beneficios y la ficha técnica). Los precios salen siempre del catálogo, nunca de un texto.

import Image from "next/image";
import type { PropsSeccion } from "../registro";
import { texto } from "@/lib/contenido";
import { estiloFoto, marcaEditar } from "@/lib/mapa";
import { LogoMastercard, LogoMercadoPago, LogoPaypal, LogoVisa } from "@/components/pago/Iconos";
import { conMensaje, datosVenta, pesos, rellenar, textoVersion, tx } from "../landing/datos";
import { formato } from "../landing/formato";
import { IconoD, TARJETA_D, TituloD } from "./comun";
import { TamanoDCliente } from "./TamanoDCliente";
import { AdornoD, fondoD, tipoFondoD } from "./fondos";

type Seccion = PropsSeccion["seccion"];

function Encabezado({ seccion, oscuro = false, centrado = false }: { seccion: Seccion; oscuro?: boolean; centrado?: boolean }) {
  const a = seccion.ajustes;
  return (
    <div className={centrado ? "mx-auto max-w-[46rem] text-center" : ""}>
      <TituloD id={`titulo-${seccion.id}`} oscuro={oscuro} centrado={centrado}>
        {formato(textoVersion(a, "heading"))}
      </TituloD>
      {texto(a, "text") && <p className={`m-0 mt-3 text-[18px] leading-[1.6] ${oscuro ? "text-white/90" : ""} ${centrado ? "mx-auto max-w-[40rem]" : "max-w-[44rem]"}`}>{formato(textoVersion(a, "text"))}</p>}
    </div>
  );
}

/** «d-total»: lo que ve es lo que paga. El recibo corto (piezas «line»: concepto y valor, con {precio}) y el total con
 *  el envío incluido, y dos tarjetas: de contado y a 6 meses sin intereses con lo de cada mes ya calculado. */
export function TotalD({ seccion, producto }: PropsSeccion) {
  const a = seccion.ajustes;
  const venta = datosVenta(texto(a, "producto") || producto?.nombre || undefined);
  if (!venta) return null;
  const varios = new Set(venta.tamanos.map((t) => t.precio)).size > 1;
  const precio = pesos(venta.precio);
  const mensual = pesos(Math.ceil(venta.precio / 6));
  const poner = (t: string) => t.replaceAll("{precio}", precio).replaceAll("{mensual}", mensual);
  const lineas = seccion.bloques.filter((b) => b.tipo === "line" && texto(b.ajustes, "text"));
  return (
    <section data-seccion={seccion.tipo} aria-labelledby={`titulo-${seccion.id}`} className={`${fondoD(texto(a, "fondo") || "blanco")} py-10 md:py-14`}>
      <AdornoD a={a} />
      <div className="marco-version max-w-[980px]">
        <Encabezado seccion={seccion} />
        <div className={`${TARJETA_D} mt-6 p-5 md:p-7`}>
          <ul className="m-0 grid list-none p-0">
            {lineas.map((b) => (
              <li key={b.id} data-pieza={b.id} className="flex items-center justify-between gap-4 border-b border-dashed border-[#c9d1db] py-3 text-[18px]">
                <span className="flex items-center gap-3">
                  <IconoD nombre={texto(b.ajustes, "icon") || "palomita"} className="size-6 text-[#0b2545]" />
                  {formato(poner(textoVersion(b.ajustes, "text")))}
                </span>
                <strong className={`font-titulo text-[20px] ${texto(b.ajustes, "highlight") === "verde" ? "text-[#15803d]" : "text-[#0b2545]"}`}>{poner(textoVersion(b.ajustes, "value"))}</strong>
              </li>
            ))}
          </ul>
          <div className="flex items-end justify-between gap-4 pt-4">
            <span className="font-titulo text-[20px] font-bold text-[#0b2545]">{tx(a, "total_label", "Total a pagar")}</span>
            <span className="text-right">
              {varios && <span className="block text-[16px] text-[#4a5568]">{tx(a, "from_text", "Desde")}</span>}
              <span className="font-titulo text-[38px] leading-none font-extrabold text-[#0b2545] md:text-[44px]">{precio}</span>
            </span>
          </div>
        </div>

        <div className="mt-5 grid gap-4 md:grid-cols-2">
          <div className={`${TARJETA_D} p-5 md:p-6`}>
            <p className="m-0 flex items-center gap-3 font-titulo text-[20px] font-bold text-[#0b2545]">
              <span className="flex size-11 items-center justify-center rounded-full bg-[#eef3f8]">
                <IconoD nombre="pago" className="size-6" />
              </span>
              {tx(a, "cash_heading", "De contado")}
            </p>
            <p className="m-0 mt-4 font-titulo text-[36px] leading-none font-extrabold text-[#0b2545]">
              {varios && <span className="mr-1.5 text-[17px] font-semibold text-[#4a5568]">{tx(a, "from_text", "Desde")}</span>}
              {precio}
            </p>
            {texto(a, "cash_text") && <p className="m-0 mt-3 text-[17px] leading-[1.5]">{formato(poner(textoVersion(a, "cash_text")))}</p>}
          </div>
          <div className="relative rounded-xl border-2 border-[#0b2545] bg-[#0b2545] p-5 text-white shadow-[0_16px_30px_-18px_rgba(11,37,69,0.9)] md:p-6">
            {texto(a, "months_badge") && <span className="absolute -top-3.5 right-4 rounded-full bg-[#ffc83d] px-3 py-1 font-titulo text-[15px] font-bold text-[#0b2545]">{textoVersion(a, "months_badge")}</span>}
            <p className="m-0 flex items-center gap-3 font-titulo text-[20px] font-bold">
              <span className="flex size-11 items-center justify-center rounded-full bg-white/10 text-[#ffc83d]">
                <IconoD nombre="meses" className="size-6" />
              </span>
              {tx(a, "months_heading", "A 6 meses sin intereses")}
            </p>
            <p className="m-0 mt-4 font-titulo text-[36px] leading-none font-extrabold text-[#ffc83d]">
              {mensual}
              <span className="ml-1.5 text-[18px] font-semibold text-white">{tx(a, "months_unit", "al mes")}</span>
            </p>
            {texto(a, "months_text") && <p className="m-0 mt-3 text-[17px] leading-[1.5] text-white/90">{formato(poner(textoVersion(a, "months_text")))}</p>}
          </div>
        </div>
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <span className="text-[17px] font-semibold text-[#0b2545]">{tx(a, "accept_text", "Aceptamos")}</span>
          <span className="flex flex-wrap items-center gap-2 rounded-lg bg-white px-3 py-2 ring-1 ring-[#dde2e8]" aria-label="Visa, Mastercard, Mercado Pago y PayPal">
            <LogoVisa className="h-8 w-12" />
            <LogoMastercard className="h-8 w-12" />
            <LogoMercadoPago className="h-8 w-12" />
            <LogoPaypal className="text-[18px]" />
          </span>
        </div>
        {varios && texto(a, "sizes_note") && <p className="m-0 mt-3 text-[16px] leading-snug text-[#4a5568]">{formato(textoVersion(a, "sizes_note"))}</p>}
      </div>
    </section>
  );
}

/** «d-tamano»: le ayudamos a elegir su tamaño, con preguntas sencillas (TamanoDCliente). Los tamaños y sus medidas
 *  salen del catálogo; «video» es el de dónde medir. */
export function TamanoD({ seccion, producto }: PropsSeccion) {
  const a = seccion.ajustes;
  const venta = datosVenta(texto(a, "producto") || producto?.nombre || undefined);
  const tamanos = (venta?.tamanos ?? [])
    .map((t) => {
      const m = t.medidas.match(/(\d+)\D+(\d+)/);
      return m ? { id: t.id, nombre: t.nombre, desde: Number(m[1]), hasta: Number(m[2]), agotado: t.existencias === 0 } : null;
    })
    .filter((t): t is NonNullable<typeof t> => t !== null);
  if (!venta || !tamanos.length) return null;
  const whatsapp = texto(a, "whatsapp_link");
  const video = texto(a, "video");
  return (
    <section data-seccion={seccion.tipo} id="elegir-tamano" aria-labelledby={`titulo-${seccion.id}`} className={`${fondoD(texto(a, "fondo") || "gris")} scroll-mt-20 py-10 md:py-14`}>
      <AdornoD a={a} base="gris" />
      <div className="marco-version grid gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-start lg:gap-14">
        <div>
          <Encabezado seccion={seccion} />
          {texto(a, "image") && (
            <div className="relative mt-6 hidden aspect-[4/3] overflow-hidden rounded-2xl lg:block">
              <Image src={texto(a, "image")} alt={texto(a, "alt")} fill sizes="520px" className="object-cover" style={estiloFoto(a)} {...marcaEditar(seccion.id, "", "image")} />
            </div>
          )}
        </div>
        <div className={`${TARJETA_D} p-5 md:p-7`}>
          <TamanoDCliente
            tamanos={tamanos}
            enlace={venta.enlace}
            enlaceMedida={texto(a, "wider_link") || undefined}
            whatsapp={whatsapp ? conMensaje(whatsapp, tx(a, "whatsapp_message", "Hola, ¿me ayudan a elegir el tamaño de la compuerta para mi entrada?")) : undefined}
            video={video ? { src: video, poster: texto(a, "video_poster"), alt: tx(a, "video_alt", "Video de dónde medir su entrada para elegir el tamaño de la compuerta"), texto: tx(a, "video_text", "Mire dónde medir") } : undefined}
            textos={{
              pregunta1: tx(a, "question_1", "¿Ya midió el ancho de su entrada?"),
              si: tx(a, "yes_text", "Sí, ya la medí"),
              no: tx(a, "no_text", "Todavía no"),
              comoMedir: tx(a, "how_text", "Mida de un lado del marco al otro, en centímetros. Así se hace."),
              pregunta2: tx(a, "question_2", "¿Cuántos centímetros mide de ancho?"),
              unidad: tx(a, "unit_text", "cm"),
              leQueda: tx(a, "result_text", "Le queda la"),
              paraEntradas: tx(a, "range_text", "Es para entradas de {desde} a {hasta} cm."),
              elegir: tx(a, "choose_button", "Elegir la {nombre}"),
              masAncha: tx(a, "wider_text", "Su entrada mide más de {hasta} cm. Se la hacemos a la medida."),
              masAnchaBoton: tx(a, "wider_button", "Ver la hecha a la medida"),
              masAngosta: tx(a, "narrow_text", "Su entrada mide menos de {desde} cm. Escríbanos y le ayudamos."),
              whatsapp: tx(a, "whatsapp_text", "Preguntar por WhatsApp"),
              agotado: tx(a, "sold_out", "Ese tamaño está agotado. Escríbanos y le avisamos cuándo llega."),
            }}
          />
        </div>
      </div>
    </section>
  );
}

/** Número de cada pieza sobre la foto de la caja. */
function Numero({ n }: { n: number }) {
  return (
    <span className="absolute top-2 left-2 z-10 flex size-10 items-center justify-center rounded-full bg-[#0b2545] font-titulo text-[19px] font-bold text-[#ffc83d] shadow-lg ring-2 ring-white" aria-hidden="true">
      {n}
    </span>
  );
}

/** «d-caja»: qué trae la caja, en una sola foto con las piezas numeradas. Las piezas «item» (foto sin fondo, título y
 *  texto) se acomodan juntas como en una mesa: la primera grande y las demás alrededor; abajo, la lista con su número. */
export function CajaD({ seccion }: PropsSeccion) {
  const a = seccion.ajustes;
  const cosas = seccion.bloques.filter((b) => b.tipo === "item" && texto(b.ajustes, "heading") && texto(b.ajustes, "image"));
  if (!cosas.length) return null;
  const [principal, ...demas] = cosas;
  return (
    <section data-seccion={seccion.tipo} aria-labelledby={`titulo-${seccion.id}`} className={`${fondoD(texto(a, "fondo") || "blanco")} py-10 md:py-14`}>
      <AdornoD a={a} />
      <div className="marco-version max-w-[1080px]">
        <Encabezado seccion={seccion} />
        <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] lg:items-center lg:gap-10">
          <figure className="m-0 rounded-2xl bg-white p-3 shadow-[0_20px_40px_-24px_rgba(11,37,69,0.55)] ring-1 ring-[#dde2e8] md:p-5" aria-label={tx(a, "photo_label", "Todo lo que trae la caja, con su número")}>
            <div className="grid grid-cols-2 gap-2 md:grid-cols-4 md:grid-rows-2 md:gap-3">
              <div className="relative col-span-2 aspect-[16/10] md:row-span-2 md:aspect-auto">
                <Numero n={1} />
                <Image src={texto(principal.ajustes, "image")} alt={texto(principal.ajustes, "alt")} fill sizes="(min-width: 768px) 420px, calc(100vw - 56px)" className="object-contain mix-blend-multiply" style={estiloFoto(principal.ajustes)} {...marcaEditar(seccion.id, principal.id, "image")} />
              </div>
              {demas.map((b, i) => (
                <div key={b.id} className="relative aspect-square">
                  <Numero n={i + 2} />
                  <Image src={texto(b.ajustes, "image")} alt={texto(b.ajustes, "alt")} fill sizes="(min-width: 768px) 200px, 45vw" className="object-contain p-2 mix-blend-multiply" style={estiloFoto(b.ajustes)} {...marcaEditar(seccion.id, b.id, "image")} />
                </div>
              ))}
            </div>
          </figure>
          <ol className="m-0 grid list-none gap-3 p-0 sm:grid-cols-2 lg:grid-cols-1">
            {cosas.map((b, i) => (
              <li key={b.id} data-pieza={b.id} className="flex items-start gap-3">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#0b2545] font-titulo text-[19px] font-bold text-[#ffc83d]">{i + 1}</span>
                <span>
                  <span className="block font-titulo text-[19px] leading-snug font-bold text-[#0b2545]">{formato(textoVersion(b.ajustes, "heading"))}</span>
                  {texto(b.ajustes, "text") && <span className="mt-0.5 block text-[17px] leading-[1.45]">{formato(textoVersion(b.ajustes, "text"))}</span>}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/** «d-fuerte»: lo que la hace fuerte. Números grandes (piezas «number»: ícono, valor, unidad y texto) y, plegadas, todas
 *  las medidas y materiales (piezas «spec»: nombre y valor, con {desde}, {hasta} y {tamanos} del catálogo). */
export function FuerteD({ seccion, producto }: PropsSeccion) {
  const a = seccion.ajustes;
  const numeros = seccion.bloques.filter((b) => b.tipo === "number" && texto(b.ajustes, "value"));
  const datos = seccion.bloques.filter((b) => b.tipo === "spec" && texto(b.ajustes, "label"));
  const venta = datosVenta(texto(a, "producto") || producto?.nombre || undefined);
  const oscuro = tipoFondoD(texto(a, "fondo") || "marino") === "profundo";
  return (
    <section data-seccion={seccion.tipo} aria-labelledby={`titulo-${seccion.id}`} className={`${fondoD(texto(a, "fondo") || "marino")} py-10 md:py-14`}>
      <AdornoD a={a} base="marino" />
      <div className="marco-version">
        <Encabezado seccion={seccion} oscuro={oscuro} centrado />
        <ul className="m-0 mt-8 grid list-none grid-cols-2 gap-3 p-0 md:mt-10 lg:grid-cols-4 lg:gap-5">
          {numeros.map((b) => (
            <li key={b.id} data-pieza={b.id} className="flex flex-col rounded-2xl bg-white/[0.07] p-4 ring-1 ring-white/15 md:p-6">
              <IconoD nombre={texto(b.ajustes, "icon") || "palomita"} className="size-9 text-[#ffc83d]" />
              <span className="mt-3 font-titulo text-[46px] leading-none font-extrabold tracking-[-0.03em] text-white md:text-[64px]">{textoVersion(b.ajustes, "value")}</span>
              {texto(b.ajustes, "unit") && <span className="mt-1 font-titulo text-[20px] leading-tight font-bold text-[#ffc83d] md:text-[22px]">{textoVersion(b.ajustes, "unit")}</span>}
              {texto(b.ajustes, "text") && <span className="mt-2 text-[17px] leading-snug text-white/85">{formato(textoVersion(b.ajustes, "text"))}</span>}
            </li>
          ))}
        </ul>
        {datos.length > 0 && (
          <details className="group mx-auto mt-6 max-w-[980px] rounded-2xl bg-white text-[#1f2a37]">
            <summary className="flex min-h-[64px] cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-titulo text-[19px] font-bold text-[#0b2545]">
              <span className="flex items-center gap-3">
                <IconoD nombre="medida" className="size-7" />
                {tx(a, "specs_button", "Ver todas las medidas y materiales")}
              </span>
              <svg viewBox="0 0 24 24" className="size-6 shrink-0 transition-transform group-open:rotate-180" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
                <path d="M6 9l6 6 6-6" />
              </svg>
            </summary>
            <dl className="m-0 grid px-5 pb-5 md:grid-cols-2 md:gap-x-8">
              {datos.map((b) => (
                <div key={b.id} data-pieza={b.id} className="border-t border-[#dde2e8] py-3">
                  <dt className="font-titulo text-[16px] font-bold tracking-[0.04em] text-[#4a5568] uppercase">{textoVersion(b.ajustes, "label")}</dt>
                  <dd className="m-0 mt-0.5 text-[18px] leading-[1.5] text-[#0b2545]">{formato(rellenar(textoVersion(b.ajustes, "value"), venta))}</dd>
                </div>
              ))}
            </dl>
          </details>
        )}
      </div>
    </section>
  );
}
