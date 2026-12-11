// Sección «e-ficha»: la parte de arriba de la página de producto de E, la que decide (investigación, producto › 1 a 6;
// Baymard, NN/g y el video de referencia: «nunca pongas el precio abajo»).
// 1. La galería de B (Galeria: se desliza con el dedo, flechas grandes y videos que corren solos). La primera foto es la
//    compuerta puesta en una puerta; lleva una con referencia de tamaño y un video. Piezas «image» y «video» de la
//    plantilla cuando el producto de la página es el de la plantilla (se cambian en el editor); si no, las del catálogo.
// 2. El nombre, la calificación con el número de reseñas (lleva a las reseñas) y el sello de Shark Tank (abre su ventana).
// 3. El precio grande junto a la foto, con el de antes tachado y el porcentaje (PrecioD), los meses sin intereses con el
//    pago de cada mes («months_text» con {mensual}; solo los productos que los tienen) y el envío gratis con lo que tarda.
// 4 a 6. La compra (CompraE): tamaños, «¿Cómo medir?», el recuadro de la medida, el botón a todo lo ancho, la garantía
//    junto al botón (piezas «guarantee») y WhatsApp; y la barra fija de compra.

import Image from "next/image";
import type { PropsSeccion } from "../registro";
import { texto } from "@/lib/contenido";
import { estiloFoto, marcaEditar } from "@/lib/mapa";
import { tieneSonido } from "@/lib/videos";
import { mediosProducto, producto as buscarProducto } from "@/components/producto/catalogo";
import { calificacion, conMensaje, datosVenta, PRODUCTO_PRINCIPAL, tx } from "../landing/datos";
import { formatoE as formato } from "./formatoE";
import { Galeria, type MedioGaleria } from "../landing/Galeria";
import { TEXTOS_COMO_MEDIR, TEXTOS_COMPRA } from "../landing/textos";
import { VentanaSharkTank } from "../landing/VentanaSharkTank";
import { PrecioD } from "../d/ElegirTamanoD";
import { CalificacionE, IconoE, rellenarE } from "./comun";
import { CompraE } from "./CompraE";

/** Fotos del resultado de «¿Cuánto mide su entrada?» (las mismas de B): la estándar recortada; los demás, su primera foto. */
function fotosMedida(nombre: string) {
  const primera = (n: string) => buscarProducto(n)?.imagenes[0]?.src ?? "";
  const estandar = nombre === PRODUCTO_PRINCIPAL;
  return {
    tamano: estandar ? "/media/arcads/aprobadas/recorte-compuerta.png" : primera(nombre),
    tamanoRecorte: estandar,
    medida: "/media/files/2_4f413d03-91a1-40c5-b618-e2b3a9a01200.jpg",
    mini: primera("mini-compuerta"),
  };
}

/** La Mini como opción para entradas más angostas (no en su propia página). */
function miniPara(nombre: string): { desde: number; enlace: string } | null {
  if (nombre === "mini-compuerta") return null;
  const desde = buscarProducto("mini-compuerta")
    ?.variantes.map((v) => v.titulo.match(/\((\d+)\s*cm/)?.[1])
    .find(Boolean);
  return desde ? { desde: Number(desde), enlace: "/products/mini-compuerta" } : null;
}

export function FichaE({ seccion, producto }: PropsSeccion) {
  const a = seccion.ajustes;
  const propio = texto(a, "producto") || PRODUCTO_PRINCIPAL;
  const nombre = producto?.nombre ?? propio;
  const esPropio = nombre === propio;
  const venta = datosVenta(nombre);
  const t = (clave: string) => rellenarE(texto(a, clave), venta);
  const p = buscarProducto(nombre);
  const titulo = esPropio && texto(a, "heading") ? t("heading") : (p?.titulo ?? venta?.nombre ?? "");

  const medios: MedioGaleria[] = esPropio
    ? seccion.bloques.flatMap((b): MedioGaleria[] => {
        const ba = b.ajustes;
        // La funda que gira (dueño, 3-dic-2026): la foto de la pieza queda de miniatura.
        if (b.tipo === "image" && texto(ba, "spin") && texto(ba, "image"))
          return [{ tipo: "giro", carpeta: texto(ba, "spin"), cuadros: Number(ba.spin_frames) || 36, poster: texto(ba, "image"), alt: texto(ba, "alt") || titulo, marca: marcaEditar(seccion.id, b.id, "image") }];
        if (b.tipo === "image" && texto(ba, "image")) return [{ tipo: "imagen", src: texto(ba, "image"), alt: texto(ba, "alt") || titulo, estilo: estiloFoto(ba), marca: marcaEditar(seccion.id, b.id, "image") }];
        if (b.tipo === "video" && texto(ba, "video"))
          return [{ tipo: "video", src: texto(ba, "video"), poster: texto(ba, "poster"), alt: texto(ba, "alt") || titulo, estilo: estiloFoto(ba, "video"), marca: marcaEditar(seccion.id, b.id, "video"), sinSonido: !tieneSonido(texto(ba, "video")) }];
        return [];
      })
    : p
      ? mediosProducto(p).map((m): MedioGaleria => (m.tipo === "video" ? { tipo: "video", src: m.src, poster: m.poster, alt: `Video de la ${p.titulo.toLowerCase()}`, sinSonido: !tieneSonido(m.src) } : { tipo: "imagen", src: m.src, alt: m.alt || p.titulo }))
      : [];

  const variosPrecios = !!venta && new Set(venta.tamanos.map((x) => x.precio)).size > 1;
  const whatsapp = texto(a, "whatsapp_link");
  const sharkVideo = texto(a, "shark_video");
  const sharkLogo = texto(a, "shark_logo");
  const garantias = seccion.bloques.filter((b) => b.tipo === "guarantee" && texto(b.ajustes, "text")).map((b) => ({ id: b.id, icono: texto(b.ajustes, "icon"), texto: rellenarE(texto(b.ajustes, "text"), venta) }));
  const tc = (clave: keyof typeof TEXTOS_COMPRA, ajuste: string) => tx(a, ajuste, TEXTOS_COMPRA[clave]);

  return (
    <section data-seccion={seccion.tipo} id="comprar" aria-labelledby={`titulo-${seccion.id}`} className="bg-white pb-12 text-[#1f2a37] lg:pt-10 lg:pb-16">
      <div className="marco-version px-0 lg:grid lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:items-start lg:gap-14 lg:px-[var(--margen-version)]">
        <div className="lg:sticky lg:top-28">
          {medios.length > 0 && <Galeria medios={medios} forma="cuadrada" tocaParaOir={tx(a, "sound_hint", "Toque para oír")} />}
        </div>
        <div className="marco-version pt-4 lg:px-0 lg:pt-0">
          <h1 id={`titulo-${seccion.id}`} className="titulo-version m-0 text-[30px] leading-[1.1] text-[#0b2545] md:text-[42px]">
            {formato(titulo)}
          </h1>
          <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1.5">
            {texto(a, "rating_text") && (
              <a href={tx(a, "rating_link", "#resenas")} data-evento="calificacion_ficha" className="inline-flex min-h-11 items-center no-underline">
                <CalificacionE numero={calificacion()} texto={t("rating_text")} />
              </a>
            )}
          </div>
          {/* Dueño, 8-dic-2026: más orden debajo de la foto. El precio, los meses y el envío van juntos en un recuadro
              azul claro, cada dato con su ícono en su renglón. */}
          {venta && (
            <div className="mt-4 rounded-2xl bg-[#f2f6fb] p-4 ring-1 ring-[#dde6f0] md:p-5">
              <PrecioD precio={venta.precio} antes={venta.precioAntes} grande desde={variosPrecios ? tx(a, "from_text", "Desde") : undefined} />
              {(texto(a, "months_text") || texto(a, "shipping_text")) && (
                <ul className="m-0 mt-4 grid list-none gap-2.5 border-t border-[#d3deea] p-0 pt-4">
                  {texto(a, "months_text") && (
                    <li className="flex items-center gap-3 text-[17px] leading-snug font-semibold text-[#15803d] md:text-[18px]">
                      <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-white text-[#15803d] ring-1 ring-[#d3deea]">
                        <IconoE nombre="meses" className="size-5" />
                      </span>
                      <span>{formato(t("months_text"))}</span>
                    </li>
                  )}
                  {texto(a, "shipping_text") && (
                    <li className="flex items-center gap-3 text-[17px] leading-snug font-semibold text-[#0b2545] md:text-[18px]">
                      <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-white text-[#0b2545] ring-1 ring-[#d3deea]">
                        <IconoE nombre="envio" className="size-5" />
                      </span>
                      <span>{formato(t("shipping_text"))}</span>
                    </li>
                  )}
                </ul>
              )}
            </div>
          )}
          {esPropio && texto(a, "text") && <p className="m-0 mt-3 text-[18px] leading-[1.55]">{formato(t("text"))}</p>}
          {venta && (
            <div className="mt-5 rounded-2xl bg-white p-4 shadow-[0_18px_40px_-28px_rgba(11,37,69,0.55)] ring-1 ring-[#c9d1db] md:p-5">
              <CompraE
                tamanoDesdeEnlace
                tamanos={venta.tamanos}
                enlaceMasAncha={texto(a, "wider_link") || undefined}
                whatsapp={whatsapp ? conMensaje(whatsapp, tx(a, "whatsapp_message", "Hola, estoy viendo la {producto} en su página, ¿me ayudan con una duda antes de comprar?").replace("{producto}", venta.nombre)) : ""}
                garantias={garantias}
                enlacePolitica={texto(a, "policy_link") || undefined}
                fotos={fotosMedida(nombre)}
                mini={miniPara(nombre)}
                textos={{
                  tamano: tx(a, "size_heading", "Elija su tamaño"),
                  comoMedir: tx(a, "measure_text", "¿Cómo medir?"),
                  medida: texto(a, "helper_text") ? t("helper_text") : "",
                  masAncha: tx(a, "wider_text", "Más de {hasta} cm"),
                  masAnchaTexto: tx(a, "wider_subtext", "Se la hacemos a la medida"),
                  elegiste: tx(a, "chosen_text", "Eligió la"),
                  anadir: tx(a, "add_button", "Añadir al carrito"),
                  agotado: tx(a, "sold_out", "Agotado"),
                  falta: tx(a, "missing_text", "Primero elija su tamaño."),
                  whatsapp: tx(a, "whatsapp_text", "¿Dudas? Escríbanos por WhatsApp"),
                  politica: tx(a, "policy_text", "Ver la política de devoluciones"),
                  barraElegir: tx(a, "bar_button", "Elegir mi tamaño"),
                  barraDesde: tx(a, "from_text", "Desde"),
                  barraAntes: tx(a, "bar_before", "antes"),
                  medidaResultado: {
                    placeholder: tc("placeholder", "measure_placeholder"),
                    teQueda: tc("teQueda", "fit_text"),
                    teQuedaDetalle: tc("teQuedaDetalle", "fit_detail"),
                    masAncha: tc("masAncha", "wider_result"),
                    masAnchaDetalle: tc("masAnchaDetalle", "wider_detail"),
                    masAnchaEnlace: tx(a, "wider_link_text", "Pedirla a la medida"),
                    mini: tc("mini", "mini_text"),
                    miniDetalle: tc("miniDetalle", "mini_detail"),
                    miniEnlace: tx(a, "mini_link_text", "Elegir la Mini Compuerta"),
                    masAngosta: tc("masAngosta", "narrower_text"),
                    masAngostaDetalle: tc("masAngostaDetalle", "narrower_detail"),
                    masAngostaEnlace: tc("masAngostaEnlace", "narrower_link_text"),
                    agotado: tc("agotado", "sold_out"),
                    whatsapp: tc("whatsapp", "whatsapp_text"),
                    mensajeAngosta: tc("mensajeAngosta", "narrow_message"),
                  },
                  comoMedirVentana: {
                    ...TEXTOS_COMO_MEDIR,
                    tituloVideo: tx(a, "video_heading", TEXTOS_COMO_MEDIR.tituloVideo),
                    botonPasos: tx(a, "steps_button", TEXTOS_COMO_MEDIR.botonPasos),
                    tituloPasos: tx(a, "steps_heading", TEXTOS_COMO_MEDIR.tituloPasos),
                    botonVolver: tx(a, "back_button", TEXTOS_COMO_MEDIR.botonVolver),
                  },
                }}
              />
            </div>
          )}
          {/* Shark Tank debajo del recuadro de compra, por fuera (dueño, 4-dic-2026: «Producto 23 abajo de 49»). */}
          {sharkVideo && (
            <div className="mt-4">
              <VentanaSharkTank
                className="group inline-flex min-h-11 cursor-pointer items-center gap-1.5 text-left text-[16px] leading-tight font-bold text-[#0b2545]"
                etiqueta={t("shark_text")}
                titulo={tx(a, "shark_popup_title", "Shark Tank México")}
                // Dueño, 8-dic-2026: sin foto, solo el video de YouTube, que empieza al tocar.
                video={sharkVideo}
                reproducir
                cerrar={tx(a, "shark_close", "Seguir viendo la compuerta")}
              >
                {sharkLogo && (
                  <span className="flex h-8 w-11 shrink-0 items-center justify-center">
                    <Image src={sharkLogo} alt="" width={160} height={128} className="h-full w-auto object-contain" />
                  </span>
                )}
                <span className="underline decoration-[#ffc83d] decoration-[3px] underline-offset-4">{t("shark_text")}</span>
              </VentanaSharkTank>
            </div>
          )}
          {texto(a, "other_link") && (
            <p className="m-0 mt-4 text-[18px] leading-snug">
              {t("other_text")}{" "}
              <a href={texto(a, "other_link")} className="font-semibold text-[#0b2545] underline decoration-[#ffc83d] decoration-[3px] underline-offset-4">
                {tx(a, "other_link_text", "Pídala aquí")}
              </a>
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
