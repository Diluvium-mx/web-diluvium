// Sección «d-ficha»: la ficha del producto de D, como la de una tienda grande (Andafacil): galería con flechas, «Foto 1
// de 5» y «Ampliar»; la calificación (si trae texto), el nombre enorme, el texto, el precio enorme con el de antes
// tachado y el descuento, los datos con su ícono (piezas «chip»), los tamaños en botones grandes con su medida
// (ElegirTamanoD; sin escribir la medida), «Añadir al carrito», WhatsApp, un enlace a otro producto si hace falta
// («other_text» y «other_link»), la franja de 3 datos grandes (piezas «fact») y los puntos fuertes (piezas «point»).
// Fotos: piezas «image» de la plantilla cuando el producto de la página es el de la plantilla (se cambian en el
// editor); si no, las del catálogo de ese producto.
// Precio arriba (dueño, 27-nov-2026, como en el video de la página de producto): enseguida del nombre, junto a la foto,
// el precio enorme con el de antes tachado y el %, «Desde» si los tamaños cuestan distinto, y abajo los meses sin
// intereses con lo que se paga cada mes («months_text» con {mensual}; solo la compuerta estándar los tiene). Y la barra
// de compra fija abajo en el celular (ElegirTamanoD).
// Revisión del 7-dic-2026 (la ficha ayuda a decidir y comprar hoy): con «shark_badge» la etiqueta de Shark Tank (abre
// su ventana con el video) va arriba del título en lugar de la amarilla; con «rating_link» las estrellas llevan a las
// reseñas; y bajo el botón de añadir, dentro de la caja, el aviso de garantía completo («guarantee_text») y el pago
// seguro con los logos de las tarjetas, Mercado Pago y PayPal («secure_text»).

import type { PropsSeccion } from "../registro";
import { texto } from "@/lib/contenido";
import { estiloFoto, marcaEditar } from "@/lib/mapa";
import { calificacion, conMensaje, datosVenta, textoVersion, tx } from "../landing/datos";
import { formato } from "../landing/formato";
import { IconoWhatsapp } from "../landing/piezas";
import { LogoMastercard, LogoMercadoPago, LogoPaypal, LogoVisa } from "@/components/pago/Iconos";
import { BOTON_D_WHATSAPP, CalificacionD, ChipsD, DatosGrandesD, IconoD } from "./comun";
import { EtiquetaSharkD } from "./PortadaD";
import { GaleriaD } from "./GaleriaD";
import { ElegirTamanoD, PrecioD } from "./ElegirTamanoD";
import { ComoMedir } from "../landing/ComoMedir";
import { TEXTOS_COMO_MEDIR } from "../landing/textos";
import { AdornoD, fondoD } from "./fondos";

export function FichaD({ seccion, producto }: PropsSeccion) {
  const a = seccion.ajustes;
  const propio = texto(a, "producto") || "compuerta-anti-inundaciones";
  const nombre = producto?.nombre ?? propio;
  const esPropio = nombre === propio;
  const venta = datosVenta(nombre);
  const fotos = esPropio
    ? seccion.bloques
        .filter((b) => b.tipo === "image" && texto(b.ajustes, "image"))
        .map((b) => ({
          src: texto(b.ajustes, "image"),
          alt: texto(b.ajustes, "alt") || venta?.nombre || "",
          estilo: estiloFoto(b.ajustes),
          marca: marcaEditar(seccion.id, b.id, "image"),
          // La funda que gira (dueño, 3-dic-2026).
          giro: texto(b.ajustes, "spin") ? { carpeta: texto(b.ajustes, "spin"), cuadros: Number(b.ajustes.spin_frames) || 36 } : undefined,
        }))
    : (producto?.imagenes ?? []).map((i) => ({ src: i.src, alt: i.alt || producto?.titulo || "" }));
  const chips = seccion.bloques.filter((b) => b.tipo === "chip").map((b) => ({ id: b.id, icono: texto(b.ajustes, "icon"), texto: textoVersion(b.ajustes, "text", venta) }));
  const datos = seccion.bloques.filter((b) => b.tipo === "fact").map((b) => ({ id: b.id, valor: textoVersion(b.ajustes, "value", venta), texto: textoVersion(b.ajustes, "text", venta) }));
  const puntos = seccion.bloques.filter((b) => b.tipo === "point" && texto(b.ajustes, "text"));
  const titulo = esPropio && texto(a, "heading") ? textoVersion(a, "heading", venta) : (producto?.titulo ?? venta?.nombre ?? "");
  const whatsapp = texto(a, "whatsapp_link");
  const variosPrecios = !!venta && new Set(venta.tamanos.map((t) => t.precio)).size > 1;
  const desde = variosPrecios ? tx(a, "from_text", "Desde") : undefined;
  // Meses sin intereses con lo de cada mes (redondeado hacia arriba al peso), solo si la plantilla trae el texto.
  const cadaMes = venta ? "$" + Math.ceil(venta.precio / 6).toLocaleString("en-US") : "";
  const mensual = venta && texto(a, "months_text") ? textoVersion(a, "months_text", venta).replace("{mensual}", cadaMes) : "";
  return (
    <section data-seccion="d-ficha" id="comprar" aria-labelledby="titulo-ficha-d" className={`${fondoD(texto(a, "fondo") || "blanco")} pb-12 lg:pt-10 lg:pb-16`}>
      <AdornoD a={a} />
      <div className="marco-version px-0 lg:grid lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:items-start lg:gap-14 lg:px-[var(--margen-version)]">
        <div className="lg:sticky lg:top-28">
          <GaleriaD fotos={fotos} textos={{ contador: tx(a, "photo_text", "Foto {n} de {total}"), ampliar: tx(a, "zoom_text", "Ampliar"), cerrar: tx(a, "close_text", "Cerrar") }} />
        </div>
        <div className="marco-version pt-5 lg:px-0 lg:pt-0">
          {texto(a, "shark_badge") ? (
            <div className="mb-3">
              <EtiquetaSharkD
                texto={textoVersion(a, "shark_badge")}
                video={texto(a, "shark_video")}
                logo={texto(a, "shark_logo")}
                titulo={tx(a, "shark_popup_title", "Shark Tank México")}
                foto={texto(a, "shark_popup_image")}
                alt={texto(a, "shark_popup_alt")}
              />
            </div>
          ) : (
            texto(a, "badge") && <p className="m-0 mb-3 inline-flex rounded-md bg-[#ffc83d] px-3 py-1 text-[15px] font-bold text-[#0b2545]">{textoVersion(a, "badge", venta)}</p>
          )}
          {texto(a, "rating_text") &&
            (texto(a, "rating_link") ? (
              <a href={texto(a, "rating_link")} data-evento="ver_resenas" className="inline-block no-underline hover:opacity-80">
                <CalificacionD numero={calificacion()} texto={textoVersion(a, "rating_text", venta)} />
              </a>
            ) : (
              <CalificacionD numero={calificacion()} texto={textoVersion(a, "rating_text", venta)} />
            ))}
          <h1 id="titulo-ficha-d" className="titulo-version m-0 mt-2 text-[32px] leading-[1.1] text-[#0b2545] md:text-[44px]">
            {formato(titulo)}
          </h1>
          {venta && (
            <div className="mt-3">
              <PrecioD precio={venta.precio} antes={venta.precioAntes} grande desde={desde} />
              {mensual && <p className="m-0 mt-2 text-[18px] leading-snug font-semibold text-[#15803d]">{mensual}</p>}
            </div>
          )}
          {esPropio && texto(a, "text") && <p className="m-0 mt-3 text-[19px] leading-[1.55]">{formato(textoVersion(a, "text", venta))}</p>}
          <ChipsD className="mt-4" datos={chips} />
          <div className="mt-6 rounded-xl border-2 border-[#0b2545] p-5">
            {venta && (
              <ElegirTamanoD
                tamanos={venta.tamanos}
                enlaceMasAncha={texto(a, "wider_link") || undefined}
                medir={
                  venta.tamanos.length > 1 && texto(a, "measure_text") ? (
                    <ComoMedir
                      texto={textoVersion(a, "measure_text")}
                      tamanos={venta.tamanos.map((x) => ({ nombre: x.nombre, medidas: x.medidas }))}
                      textos={{ ...TEXTOS_COMO_MEDIR, tituloVideo: tx(a, "video_heading", TEXTOS_COMO_MEDIR.tituloVideo), botonPasos: tx(a, "steps_button", "Véalo en 3 pasos") }}
                      iconoVideo
                      className="inline-flex min-h-11 cursor-pointer items-center gap-2 text-[18px] font-semibold text-[#0b2545] underline decoration-[#ffc83d] decoration-[3px] underline-offset-4"
                    />
                  ) : undefined
                }
                barra={{ elegir: tx(a, "bar_button", "Elegir mi tamaño"), desde: tx(a, "from_text", "Desde"), antes: tx(a, "bar_before", "antes") }}
                textos={{
                  pregunta: tx(a, "size_question", "¿Qué tan ancha es su entrada?"),
                  ayuda: tx(a, "size_help", "Mídala de marco a marco y toque la que corresponda."),
                  masAncha: tx(a, "wider_text", "Más de {hasta} cm"),
                  masAnchaTexto: tx(a, "wider_subtext", "Se la hacemos a la medida"),
                  elegiste: tx(a, "chosen_text", "Eligió la"),
                  anadir: tx(a, "add_button", "Añadir al carrito"),
                  agotado: tx(a, "sold_out", "Agotado"),
                  falta: tx(a, "missing_text", "Primero elija su tamaño."),
                }}
              />
            )}
            {texto(a, "guarantee_text") && (
              <p className="m-0 mt-5 flex items-start gap-3 border-t border-[#dde2e8] pt-4 text-[17px] leading-[1.5]">
                <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-full bg-[#0b2545] text-[#ffc83d]">
                  <IconoD nombre="garantia" className="size-5" />
                </span>
                <span>{formato(textoVersion(a, "guarantee_text", venta))}</span>
              </p>
            )}
            {texto(a, "secure_text") && (
              <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2">
                <span className="flex items-center gap-2 text-[17px] font-semibold text-[#0b2545]">
                  <IconoD nombre="pago" className="size-5" />
                  {textoVersion(a, "secure_text")}
                </span>
                <span className="flex gap-1.5" role="list" aria-label={tx(a, "secure_label", "Formas de pago")}>
                  <span role="listitem">
                    <LogoVisa className="h-7 w-11" />
                  </span>
                  <span role="listitem">
                    <LogoMastercard className="h-7 w-11" />
                  </span>
                  <span role="listitem">
                    <LogoMercadoPago className="h-7 w-11" />
                  </span>
                  <span role="listitem" className="flex h-7 w-11 items-center justify-center rounded-[3px] border border-[#dde2e8] bg-white">
                    <LogoPaypal className="text-[10.5px]" />
                  </span>
                </span>
              </div>
            )}
          </div>
          {whatsapp && texto(a, "whatsapp_heading") && (
            // Arriba del botón de WhatsApp (dueño, 28-nov-2026): una raya delgada y «¿Dudas con tu medida?».
            <p className="m-0 mt-5 border-t border-[#dde2e8] pt-4 text-[18px] font-semibold text-[#0b2545]">{textoVersion(a, "whatsapp_heading")}</p>
          )}
          {whatsapp && (
            <a
              href={conMensaje(whatsapp, tx(a, "whatsapp_message", "Hola, estoy viendo la {producto} en su página, ¿me ayudan con una duda antes de comprar?").replace("{producto}", venta?.nombre ?? "compuerta"))}
              target="_blank"
              rel="noopener noreferrer"
              data-evento="toca_whatsapp"
              className={`${BOTON_D_WHATSAPP} mt-3 sm:w-full`}
            >
              <IconoWhatsapp className="size-6" />
              {tx(a, "whatsapp_text", "Pregúntenos por WhatsApp")}
            </a>
          )}
          {texto(a, "other_link") && (
            <p className="m-0 mt-4 text-[18px] leading-snug">
              {textoVersion(a, "other_text", venta)}{" "}
              <a href={texto(a, "other_link")} className="font-semibold text-[#0b2545] underline underline-offset-4">
                {tx(a, "other_link_text", "Ver la compuerta")}
              </a>
            </p>
          )}
          <DatosGrandesD className="mt-6" datos={datos} />
          {esPropio && puntos.length > 0 && (
            <ul className="m-0 mt-6 grid list-none gap-3 p-0">
              {puntos.map((b) => (
                <li key={b.id} data-pieza={b.id} className="flex items-start gap-3 text-[18px] leading-[1.5]">
                  <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-md bg-[#0b2545] text-[#ffc83d]">
                    <IconoD nombre="palomita" className="size-5" />
                  </span>
                  {textoVersion(b.ajustes, "text", venta)}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
