// Sección «landing-ficha»: la ficha del producto de las versiones B (/v/<versión>/products/<producto>). Nace del mapa
// de calor de Clarity (11-nov-2026, reporte en Diluvium CRM/reportes/pruebas-abc-web/clarity-2026-11-11.md):
// - casi todas las visitas caen directo en la compuerta, desde el celular dentro de Facebook o Instagram;
// - con la ficha de hoy la mitad se va sin ver título, precio ni tamaños (la galería llena la primera pantalla);
// - hay más clics a Mercado Libre y Amazon que a «Añadir al carrito».
// Por eso, en el celular: galería baja que se desliza, y luego título, precio, tamaños con su medida, el botón con el
// precio, WhatsApp y la confianza (envío, garantía, pago, meses) junto al botón.
//
// Lo propio de cada versión sale de sus piezas y ajustes:
//   «before_after»      → F1, la primera foto de la galería es el antes y después que se arrastra;
//   «image» / «video»   → fotos propias de la versión, antes de las del producto (B3: clientes reales);
//   «review»            → B3, una reseña publicada junto al botón;
//   «Ayuda para medir»  → B4 y B6, se escribe el ancho de la entrada y se elige solo el tamaño;
//   «Título de confianza» → B5, la confianza va en un recuadro propio («Compra aquí, directo con Diluvium»);
//   «Galería» = baja y «Barra de compra» = siempre → B6, la ficha más corta.

import Image from "next/image";
import resenas from "@contenido/resenas.json";
import type { PropsSeccion } from "../registro";
import type { Bloque } from "@/lib/contenido";
import { texto } from "@/lib/contenido";
import { mediosProducto } from "@/components/producto/catalogo";
import { producto as buscarProducto } from "@/components/producto/catalogo";
import { BarraCompra } from "./BarraCompra";
import { CompraFicha } from "./CompraFicha";
import { Galeria, type MedioGaleria } from "./Galeria";
import { calificacion, datosVenta, pesos, rellenar, tx, PRODUCTO_PRINCIPAL } from "./datos";
import { formato } from "./formato";
import { TEXTOS_COMO_MEDIR, TEXTOS_COMPRA } from "./textos";
import { Estrellas, Foto, IconoPalomita } from "./piezas";
import { estiloFoto, marcaEditar } from "@/lib/mapa";
import { limpiarHtml } from "@/components/comunes/Texto";
import { tieneSonido } from "@/lib/videos";
import { VentanaSharkTank } from "./VentanaSharkTank";

type Resena = { nombre: string; calificacion: number; texto: string; fotos: string[] };
const PUBLICADAS = resenas.pagina as Resena[];

/** Íconos de la confianza (el nombre se escribe en la pieza: envio, garantia, pago, meses, devolucion, factura). */
const ICONOS: Record<string, string> = {
  envio: "M3 6h11v9H3zM14 9h4l3 3v3h-7zM6.5 18.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3zM17.5 18.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z",
  garantia: "M12 3l7 3v5c0 4.5-3 8.3-7 10-4-1.7-7-5.5-7-10V6l7-3zM8.5 12l2.5 2.5 4.5-5",
  pago: "M6 11V8a6 6 0 0 1 12 0v3M5 11h14v10H5zM12 15v2",
  meses: "M3 6h18v12H3zM3 10h18M7 15h4",
  devolucion: "M4 12a8 8 0 1 0 2.3-5.7M4 4v4h4",
  factura: "M6 3h9l3 3v15H6zM9 9h6M9 13h6M9 17h4",
};

function IconoConfianza({ nombre }: { nombre: string }) {
  const d = ICONOS[nombre] ?? ICONOS.garantia;
  return (
    <svg viewBox="0 0 24 24" className="size-6 shrink-0 text-marino" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d={d} />
    </svg>
  );
}

function medios(seccionId: string, bloques: Bloque[], incluirProducto: boolean, nombreProducto: string, alt: string): MedioGaleria[] {
  const propios: MedioGaleria[] = [];
  for (const b of bloques) {
    const a = b.ajustes;
    if (b.tipo === "before_after" && texto(a, "image_before") && texto(a, "image_after")) {
      propios.push({
        tipo: "antesDespues",
        antes: { src: texto(a, "image_before"), alt: texto(a, "alt_before"), etiqueta: texto(a, "label_before"), estilo: estiloFoto(a, "image_before"), marca: marcaEditar(seccionId, b.id, "image_before") },
        despues: { src: texto(a, "image_after"), alt: texto(a, "alt_after"), etiqueta: texto(a, "label_after"), estilo: estiloFoto(a, "image_after"), marca: marcaEditar(seccionId, b.id, "image_after") },
      });
    } else if (b.tipo === "image" && texto(a, "spin") && texto(a, "image")) {
      // La funda que gira (dueño, 3-dic-2026): la foto de la pieza queda de miniatura.
      propios.push({ tipo: "giro", carpeta: texto(a, "spin"), cuadros: Number(a.spin_frames) || 36, poster: texto(a, "image"), alt: texto(a, "alt") || alt, marca: marcaEditar(seccionId, b.id, "image") });
    } else if (b.tipo === "image" && texto(a, "image")) {
      propios.push({ tipo: "imagen", src: texto(a, "image"), alt: texto(a, "alt") || alt, estilo: estiloFoto(a), marca: marcaEditar(seccionId, b.id, "image") });
    } else if (b.tipo === "video" && texto(a, "video")) {
      propios.push({ tipo: "video", src: texto(a, "video"), poster: texto(a, "poster"), alt: texto(a, "alt") || alt, estilo: estiloFoto(a, "video"), marca: marcaEditar(seccionId, b.id, "video"), sinSonido: !tieneSonido(texto(a, "video")) });
    }
  }
  if (!incluirProducto) return propios;
  const p = buscarProducto(nombreProducto);
  if (!p) return propios;
  // Las fotos del producto que la versión ya puso arriba no se repiten.
  const usadas = new Set(propios.flatMap((m) => (m.tipo === "imagen" ? [m.src] : m.tipo === "video" ? [m.src] : m.tipo === "giro" ? [m.poster] : [])));
  const delProducto: MedioGaleria[] = mediosProducto(p)
    .filter((m) => !usadas.has(m.src))
    .map((m) =>
      m.tipo === "video"
        ? { tipo: "video", src: m.src, poster: m.poster, alt: `Video de la ${p.titulo.toLowerCase()} frenando el agua`, sinSonido: !tieneSonido(m.src) }
        : { tipo: "imagen", src: m.src, alt: m.alt },
    );
  return [...propios, ...delProducto];
}

function ResenaCorta({ foto }: { foto: string }) {
  const r = PUBLICADAS.find((x) => x.fotos.includes(foto));
  if (!r) return null;
  return (
    <figure className="m-0 mt-4 grid grid-cols-[64px_minmax(0,1fr)] gap-3 rounded-xl border border-linea p-3">
      <div className="relative size-16 overflow-hidden rounded-lg bg-niebla">
        <Image src={foto} alt={`Compuerta de ${r.nombre} colocada en su entrada`} fill sizes="64px" className="object-cover" />
      </div>
      <div className="min-w-0">
        <span className="flex items-center gap-2">
          <Estrellas className="size-4" />
          <span className="sr-only">{r.calificacion} de 5 estrellas</span>
        </span>
        <blockquote className="m-0 mt-1 line-clamp-3 text-[14.5px] leading-[1.45] text-tinta">{r.texto.trim()}</blockquote>
        <figcaption className="mt-1 text-[14px] font-bold">{r.nombre}</figcaption>
      </div>
    </figure>
  );
}

/** Fotos del resultado de «¿Cuánto mide tu entrada?» (diseño M4, 30-nov-2026): la compuerta estándar va recortada
 *  (sin fondo); los demás productos, con su primera foto. */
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

/** La Mini Compuerta como opción para entradas más angostas (no en su propia página). */
function miniPara(nombre: string): { desde: number; enlace: string } | null {
  if (nombre === "mini-compuerta") return null;
  const desde = buscarProducto("mini-compuerta")
    ?.variantes.map((v) => v.titulo.match(/\((\d+)\s*cm/)?.[1])
    .find(Boolean);
  return desde ? { desde: Number(desde), enlace: "/products/mini-compuerta" } : null;
}

/** La descripción del catálogo es la de la tienda de hoy (contenido/productos.json, que la copia de la tienda usa tal
 *  cual). En B se lee de usted, sin «poner» y bien escrita (dueño, 9-dic-2026), así que se corrige solo aquí. */
const CORRECCIONES: [string, string][] = [
  ["Respuesto para tu compuerta", "Repuesto para su compuerta"],
  ["antes de expanderla", "antes de expandirla"],
  ["Recomendamos reponerla", "Recomendamos cambiarla"],
];

function corregirDescripcion(html: string): string {
  return CORRECCIONES.reduce((h, [mal, bien]) => h.split(mal).join(bien), html);
}

export function FichaVersion({ seccion, producto }: PropsSeccion) {
  const a = seccion.ajustes;
  const nombre = producto?.nombre ?? (texto(a, "producto") || PRODUCTO_PRINCIPAL);
  const venta = datosVenta(nombre);
  if (!venta) return null;
  const r = (clave: string) => rellenar(texto(a, clave), venta);

  const galeria = medios(seccion.id, seccion.bloques, a.include_product_media !== false, nombre, venta.nombre);
  const confianza = seccion.bloques.filter((b) => b.tipo === "trust");
  const puntos = seccion.bloques.filter((b) => b.tipo === "point" && texto(b.ajustes, "text"));
  const tiendas = seccion.bloques.filter((b) => b.tipo === "marketplace" && texto(b.ajustes, "link"));
  const resena = seccion.bloques.find((b) => b.tipo === "review");
  // Shark Tank (dueño, 7-dic-2026): la misma pieza «logo» con «popup_video» que la portada.
  const shark = seccion.bloques.find((b) => b.tipo === "logo" && texto(b.ajustes, "popup_video"));
  const tituloConfianza = r("trust_heading");

  const precio = pesos(venta.precio);
  const precioAntes = venta.precioAntes ? pesos(venta.precioAntes) : null;
  // «-8% en descuento» (Producto 61, dueño 24-nov-2026): el porcentaje real de descuento contra el precio de antes,
  // redondeado como la tienda. {porcentaje} se cambia por el número.
  // El WhatsApp de la ficha: «{producto}» en su mensaje se cambia por el nombre del producto (una misma ficha sirve para
  // la funda, la tira de hule y la plastilina).
  const whatsappFicha = texto(a, "whatsapp_link").replace(/%7Bproducto%7D|\{producto\}/gi, encodeURIComponent(venta.nombre));
  const porcentaje = venta.precioAntes ? Math.round(((venta.precioAntes - venta.precio) / venta.precioAntes) * 100) : 0;
  const titulo = r("heading") || venta.nombre;
  const vendidas = r("sold_text");

  const listaConfianza = confianza.length > 0 && (
    <ul className={`m-0 grid list-none grid-cols-2 gap-x-3 gap-y-3 p-0 ${tituloConfianza ? "" : "mt-5 border-t border-linea pt-4"}`}>
      {confianza.map((c) => (
        // Sin texto debajo (dueño, 4-dic-2026: Producto B 85, 88, 91, 94), el ícono va en un círculo centrado con su título.
        <li key={c.id} data-pieza={c.id} className={`flex gap-2.5 ${texto(c.ajustes, "text") ? "items-start" : "items-center"}`}>
          <span className="grid size-10 shrink-0 place-items-center rounded-full bg-niebla">
            <IconoConfianza nombre={texto(c.ajustes, "icon")} />
          </span>
          <span className="text-[15px] leading-[1.25]">
            <strong className="block font-bold text-marino">{rellenar(texto(c.ajustes, "heading"), venta)}</strong>
            {texto(c.ajustes, "text") && <span className="text-texto-suave">{rellenar(texto(c.ajustes, "text"), venta)}</span>}
          </span>
        </li>
      ))}
    </ul>
  );

  return (
    <section data-seccion="landing-ficha" aria-labelledby="titulo-ficha" className="bg-white pt-3 pb-10 text-marino md:pt-6 md:pb-14 lg:pt-10 lg:pb-16">
      <div className="marco-version grid gap-4 md:gap-6 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,1fr)] lg:gap-12">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <Galeria
            medios={galeria}
            forma={texto(a, "gallery_style") === "baja" ? "baja" : "normal"}
            pie={r("media_caption")}
            pista={tx(a, "drag_hint", "← Arrastre la línea →")}
            tocaParaOir={tx(a, "sound_hint", "Toque para oír")}
          />
        </div>

        <div className="min-w-0">
          {(r("rating_text") || vendidas) && (
            <p className="m-0 flex flex-wrap items-center gap-x-2 gap-y-1 text-[14.5px] leading-5 font-semibold">
              {/* «4.9» a la izquierda de las estrellas (Producto 54/55, dueño 21-nov-2026); sale de las reseñas. data-el
                  conserva los números del mapa de las estrellas (54) y de «vendidas» (56). */}
              {r("rating_text") && (
                <span className="font-bold text-tinta">
                  {calificacion()}
                  <span className="sr-only"> de 5 estrellas</span>
                </span>
              )}
              <Estrellas className="size-4" marca={{ "data-el": "Ícono@div1>div2>p1>span1" }} />
              {r("rating_text") && (
                <a href="#resenas" className="underline decoration-linea decoration-2 underline-offset-4 hover:decoration-marino">
                  {formato(r("rating_text"))}
                </a>
              )}
              {vendidas && (
                <span className="border-l-2 border-linea pl-2 text-texto-suave" data-el="Texto@div1>div2>p1>span2">
                  {vendidas}
                </span>
              )}
            </p>
          )}
          <h1 id="titulo-ficha" className="titulo-version m-0 mt-1.5 text-[26px] md:text-[36px] lg:text-[40px]">
            {titulo}
          </h1>
          {r("subheading") && <p className="m-0 mt-2 hidden text-[17px] leading-[1.5] text-texto-suave md:block">{formato(r("subheading"))}</p>}

          <div className="mt-2.5 flex flex-wrap items-baseline gap-x-3 gap-y-1" data-precio="">
            <span className="text-[30px] leading-[1.1] font-bold md:text-[34px]">{precio}</span>
            {precioAntes && (
              <span className="text-[17px] text-texto-suave">
                <span className="sr-only">Antes</span>
                <s>{precioAntes}</s>
              </span>
            )}
            {/* Verde de descuento, claro como el fondo que tenía (Producto 61, dueño 24-nov-2026). */}
            {porcentaje >= 1 && (
              <span className="rounded-md bg-[#e3f5e8] px-2 py-0.5 text-[14px] font-bold text-[#1a7f37]">
                {formato(tx(a, "discount_text", "-{porcentaje}% en descuento").replace("{porcentaje}", String(porcentaje)))}
              </span>
            )}
          </div>
          {/* Cada renglón de la nota en su línea: arriba «Envío gratis, llega en 3 a 5 días» junto al precio, visible en la
              primera pantalla del celular (revisión de ventas, dueño 9-dic-2026; cro.md P3), y abajo los meses. */}
          {r("price_note")
            .split("\n")
            .filter((l) => l.trim())
            .map((l, i) => (
              <p key={i} className={`m-0 text-[15px] ${i === 0 ? "mt-0.5" : ""} ${l.includes("**") ? "text-marino" : "text-texto-suave"}`}>
                {formato(l.trim())}
              </p>
            ))}

          {resena && <ResenaCorta foto={texto(resena.ajustes, "image")} />}

          <div className="mt-4">
            <CompraFicha
              titulo={r("size_heading") || "Elija su tamaño"}
              tamanos={venta.tamanos}
              textoMedir={r("measure_text")}
              textoAyuda={r("helper_text")}
              textoMedida={r("custom_text")}
              textoEnlaceMedida={r("custom_link_text")}
              enlaceMedida={texto(a, "custom_link")}
              textoBoton={r("button_text") || "Añadir al carrito"}
              textoError={r("error_text")}
              whatsapp={whatsappFicha}
              fotos={fotosMedida(nombre)}
              mini={miniPara(nombre)}
              textos={{
                placeholder: tx(a, "measure_placeholder", TEXTOS_COMPRA.placeholder),
                teQueda: tx(a, "fit_text", TEXTOS_COMPRA.teQueda),
                teQuedaDetalle: tx(a, "fit_detail", TEXTOS_COMPRA.teQuedaDetalle),
                masAncha: tx(a, "wider_text", TEXTOS_COMPRA.masAncha),
                masAnchaDetalle: tx(a, "wider_detail", TEXTOS_COMPRA.masAnchaDetalle),
                masAnchaEnlace: tx(a, "wider_link_text", TEXTOS_COMPRA.masAnchaEnlace),
                mini: tx(a, "mini_text", TEXTOS_COMPRA.mini),
                miniDetalle: tx(a, "mini_detail", TEXTOS_COMPRA.miniDetalle),
                miniEnlace: tx(a, "mini_link_text", TEXTOS_COMPRA.miniEnlace),
                masAngosta: tx(a, "narrower_text", TEXTOS_COMPRA.masAngosta),
                masAngostaDetalle: tx(a, "narrower_detail", TEXTOS_COMPRA.masAngostaDetalle),
                masAngostaEnlace: tx(a, "narrower_link_text", TEXTOS_COMPRA.masAngostaEnlace),
                agotado: tx(a, "sold_out_text", TEXTOS_COMPRA.agotado),
                whatsapp: tx(a, "whatsapp_button_text", TEXTOS_COMPRA.whatsapp),
                mensajeAngosta: tx(a, "narrow_message", TEXTOS_COMPRA.mensajeAngosta),
              }}
              textosComoMedir={{
                tituloVideo: tx(a, "video_heading", TEXTOS_COMO_MEDIR.tituloVideo),
                botonPasos: tx(a, "steps_button", TEXTOS_COMO_MEDIR.botonPasos),
                tituloPasos: tx(a, "steps_heading", TEXTOS_COMO_MEDIR.tituloPasos),
                botonVolver: tx(a, "back_button", TEXTOS_COMO_MEDIR.botonVolver),
                pasos: [tx(a, "step_1", TEXTOS_COMO_MEDIR.pasos[0]), tx(a, "step_2", TEXTOS_COMO_MEDIR.pasos[1]), tx(a, "step_3", TEXTOS_COMO_MEDIR.pasos[2])],
                columnas: [tx(a, "table_size", TEXTOS_COMO_MEDIR.columnas[0]), tx(a, "table_width", TEXTOS_COMO_MEDIR.columnas[1])],
                tocaParaOir: tx(a, "sound_hint", TEXTOS_COMO_MEDIR.tocaParaOir),
              }}
            />
          </div>

          {tituloConfianza ? (
            <div className="mt-5 rounded-2xl border-2 border-marino/15 bg-niebla p-4">
              <p className="m-0 mb-3 font-titulo text-[17px] font-medium">{tituloConfianza}</p>
              {listaConfianza}
            </div>
          ) : (
            listaConfianza
          )}

          {puntos.length > 0 && (
            <ul className="m-0 mt-5 grid list-none gap-1.5 p-0 text-[15.5px] text-tinta">
              {puntos.map((p) => (
                <li key={p.id} data-pieza={p.id} className="flex items-start gap-2">
                  <IconoPalomita className="mt-0.5 size-5 shrink-0 text-marino" />
                  {formato(rellenar(texto(p.ajustes, "text"), venta))}
                </li>
              ))}
            </ul>
          )}

          {/* Shark Tank (revisión de portada contra ficha, dueño 7-dic-2026): la ficha no lo tenía. Va debajo de la compra,
              donde la persona decide, y abre la misma ventana con la foto y el video del programa que la portada. */}
          {shark && (
            <VentanaSharkTank
              marca={{ "data-pieza": shark.id }}
              className="mt-4 flex min-h-14 w-full cursor-pointer items-center justify-center gap-2.5 rounded-xl border-2 border-linea bg-white px-3 py-1.5 text-[15px] font-semibold text-marino shadow-[0_2px_6px_-3px_rgba(12,30,51,0.35)] transition-colors hover:border-marino"
              etiqueta={`${texto(shark.ajustes, "text")} ${texto(shark.ajustes, "alt") || "Shark Tank México"}`.trim()}
              titulo={texto(shark.ajustes, "popup_title") || "Shark Tank México"}
              foto={texto(shark.ajustes, "popup_image") || undefined}
              alt={texto(shark.ajustes, "popup_alt") || undefined}
              video={texto(shark.ajustes, "popup_video")}
            >
              {texto(shark.ajustes, "text") && <span className="text-texto-suave">{texto(shark.ajustes, "text")}</span>}
              {texto(shark.ajustes, "image") && (
                // En su marco para que el acercamiento del editor no se salga.
                <picture className="block shrink-0 overflow-hidden rounded-md">
                  <Foto
                    src={texto(shark.ajustes, "image")}
                    alt={texto(shark.ajustes, "alt")}
                    sizes="120px"
                    className="h-10 w-auto"
                    style={estiloFoto(shark.ajustes)}
                    marca={marcaEditar(seccion.id, shark.id, "image")}
                  />
                </picture>
              )}
              {texto(shark.ajustes, "name") && <span>{texto(shark.ajustes, "name")}</span>}
              <svg viewBox="0 0 24 24" className="size-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
                <path d="M9 6l6 6-6 6" />
              </svg>
            </VentanaSharkTank>
          )}

          {/* «show_description» (23-nov-2026): la descripción del producto del catálogo, para los repuestos y accesorios,
              que no tienen otra parte que diga qué son. */}
          {a.show_description === true && (buscarProducto(nombre)?.descripcionHtml ?? "").trim() && (
            <div className="mt-5 border-t border-linea pt-4">
              {r("description_heading") && <p className="m-0 mb-2 font-titulo text-[17px] font-medium">{formato(r("description_heading"))}</p>}
              <div className="descripcion-version" dangerouslySetInnerHTML={{ __html: limpiarHtml(corregirDescripcion(buscarProducto(nombre)?.descripcionHtml ?? "")) }} />
            </div>
          )}

          {tiendas.length > 0 && (
            // Logos grandes, siempre (dueño, 18-nov-2026): se reconocen de un vistazo.
            // Pegado a la confianza (Producto 98, dueño 24-nov-2026: sin las viñetas, el menor espacio posible).
            <div className="mt-4 border-t border-linea pt-3">
              {r("marketplace_text") && <p className="m-0 font-titulo text-[16px] font-medium">{formato(r("marketplace_text"))}</p>}
              <ul className="m-0 mt-2.5 grid list-none grid-cols-2 gap-2.5 p-0">
                {tiendas.map((t) => (
                  <li key={t.id} data-pieza={t.id}>
                    <a
                      href={texto(t.ajustes, "link")}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-evento="toca_marketplace"
                      className="flex min-h-[68px] items-center justify-center gap-2.5 rounded-xl border-2 border-linea bg-white px-3 text-[19px] font-bold text-tinta hover:border-marino"
                    >
                      {texto(t.ajustes, "image") && (
                        <picture className="block size-12 shrink-0 overflow-hidden">
                          <Foto src={texto(t.ajustes, "image")} alt="" sizes="96px" className="size-12 object-contain" style={estiloFoto(t.ajustes)} marca={marcaEditar(seccion.id, t.id, "image")} />
                        </picture>
                      )}
                      <span className="leading-tight">{texto(t.ajustes, "name")}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>

      <BarraCompra
        precio={precio}
        precioAntes={precioAntes}
        boton={r("button_text") || "Añadir al carrito"}
        enlace="#tamanos"
        conTamanos={venta.tamanos.length > 1}
        textoElegir={r("sticky_text") || "Elegir mi tamaño"}
        siempre={texto(a, "sticky_bar") === "siempre"}
      />
    </section>
  );
}
