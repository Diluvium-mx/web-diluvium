// Sección «c-ficha»: la ficha del producto de C, para 40-60 años en el celular (25-nov-2026). Las fotos como estados de
// WhatsApp (GaleriaProductoC, F2 elegida por el dueño el 26-nov-2026), calificación, nombre grande, «Envío gratis» y «hasta 6 meses sin intereses» con su ícono, la fecha en que llegaría si
// compra hoy, las puertas dibujadas a su tamaño con su precio (ElegirTamanoC, propuesta T3), «Añadir al
// carrito», WhatsApp, las garantías en renglones grandes y los puntos fuertes.
// Fotos: piezas «image» de la plantilla (se cambian en el editor). En los demás productos (que usan esta misma ficha),
// las fotos del catálogo de ese producto. Desde el 25-nov-2026 cada producto tiene su plantilla (product.c1.mini…):
// «show_description» muestra la descripción del catálogo (repuestos y accesorios), «show_delivery» en falso quita la
// fecha de llegada (la XXL se fabrica bajo pedido) y «shipping_text» o «months_text» vacíos quitan ese renglón.
// Desde el 7-dic-2026 (revisión de portada y ficha, C1-P2) la compra va en CompraC: el precio grande arriba con los
// meses y el pago de cada mes («months_text» con {mensual}), los tamaños con «¿Cómo medir?» y el botón siempre a la
// vista. Junto a las estrellas (llevan a las reseñas) va el sello de Shark Tank («shark_video»: abre su ventana), y
// debajo del botón, WhatsApp, la garantía completa y el pago seguro (piezas «trust»). Con «sticky_bar», la barra fija
// de compra en el celular.

import type { PropsSeccion } from "../registro";
import { texto, type Ajustes } from "@/lib/contenido";
import { limpiarHtml } from "@/components/comunes/Texto";
import { resenas } from "@/components/producto/catalogo";
import { estiloFoto, marcaEditar } from "@/lib/mapa";
import { calificacionTienda } from "@/components/resenas/calificaciones";
import { calificacion, conMensaje, datosVenta, PRODUCTO_PRINCIPAL, textoVersion, tx } from "../landing/datos";
import { formato } from "../landing/formato";
import { TEXTOS_COMO_MEDIR } from "../landing/textos";
import { CalificacionC, DatosConIcono, PalomitaC, IconoC } from "./comun";
import { GaleriaProductoC } from "./GaleriasProductoC";
import { EntregaC } from "./EntregaC";
import { CompraC } from "./CompraC";
import { SelloSharkC } from "./SelloSharkC";
import { textosTamano, whatsappAncha, whatsappAngosta } from "./TamanosC";

/** Un texto de la plantilla que se puede dejar vacío para quitarlo; si la plantilla no lo trae, el de siempre. */
function opcional(a: Ajustes, clave: string, porDefecto: string) {
  return Object.hasOwn(a, clave) ? (texto(a, clave) ? textoVersion(a, clave) : "") : porDefecto;
}

export function FichaC({ seccion, producto }: PropsSeccion) {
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
  const confianza = seccion.bloques.filter((b) => b.tipo === "trust" && texto(b.ajustes, "text"));
  const puntos = seccion.bloques.filter((b) => b.tipo === "point" && texto(b.ajustes, "text"));
  const titulo = esPropio && texto(a, "heading") ? textoVersion(a, "heading", venta) : (producto?.titulo ?? venta?.nombre ?? "");
  const whatsapp = texto(a, "whatsapp_link");
  const mensajeWhatsapp = whatsapp ? conMensaje(whatsapp, tx(a, "whatsapp_message", "Hola, estoy viendo la {producto} en su página, ¿me ayudan con una duda antes de comprar?").replace("{producto}", venta?.nombre ?? "compuerta")) : "";
  // La compuerta lleva la calificación de toda la tienda («más de 200 reseñas»); los demás productos, la suya con solo
  // las estrellas, sin cuántas son (dueño, 9-dic-2026: nunca la cifra exacta de reseñas).
  const deProducto = producto && producto.nombre !== PRODUCTO_PRINCIPAL ? resenas(producto) : undefined;
  const nota =
    producto && producto.nombre !== PRODUCTO_PRINCIPAL
      ? deProducto && { numero: deProducto.promedio.toFixed(1), texto: "" }
      : { numero: calificacion(), texto: tx(a, "rating_text", "más de 200 reseñas").replace("{total}", String(calificacionTienda().total)) };
  const sharkVideo = texto(a, "shark_video");
  const meses = opcional(a, "months_text", "Hasta 6 meses sin intereses");
  const textos = textosTamano(a);

  const entrega = (
    <>
      <DatosConIcono className="mt-3" datos={[{ icono: "envio", texto: opcional(a, "shipping_text", "Envío gratis a todo México") }]} />
    </>
  );

  // La fecha de llegada va debajo del botón (revisión de ventas, dueño 9-dic-2026, C1-P2): así los tamaños suben a la
  // primera pantalla del celular y precio, tamaños y botón quedan juntos.
  const despues = (
    <>
      {a.show_delivery !== false && <EntregaC prefijo={tx(a, "delivery_text", "Si la pide hoy, llega entre el")} y={tx(a, "delivery_and", "y el")} />}
      {a.show_description === true && (producto?.descripcionHtml ?? "").trim() && (
        <div className="mt-5 rounded-3xl border-2 border-(--c-linea) p-5">
          {texto(a, "description_heading") && <p className="m-0 mb-2 font-titulo text-[20px] font-medium text-(--c-tinta)">{formato(textoVersion(a, "description_heading"))}</p>}
          <div className="descripcion-version descripcion-grande" dangerouslySetInnerHTML={{ __html: limpiarHtml(producto?.descripcionHtml ?? "") }} />
        </div>
      )}
      {/* Sin «Pregúntenos por WhatsApp» debajo del botón (C1-P2 24, dueño 8-dic-2026): ya está en la barra de abajo. */}
      {confianza.length > 0 && (
        // Garantía y pago seguro al centro, uno junto al otro, con su ícono al lado (C1-P2 28-29 y 34-35, dueño 8-dic-2026).
        <ul className="m-0 mt-5 flex list-none flex-wrap justify-center gap-x-6 gap-y-3 border-t border-(--c-linea) p-0 pt-5">
          {confianza.map((b) => (
            <li key={b.id} data-pieza={b.id} className="flex items-center gap-2 whitespace-nowrap">
              {texto(b.ajustes, "icon") ? <IconoC nombre={texto(b.ajustes, "icon")} /> : <PalomitaC />}
              <span>
                <span className="block text-[18px] font-bold text-(--c-tinta)">{textoVersion(b.ajustes, "text")}</span>
                {texto(b.ajustes, "subtext") && <span className="block text-[16.5px] leading-snug text-(--c-suave)">{textoVersion(b.ajustes, "subtext")}</span>}
              </span>
            </li>
          ))}
        </ul>
      )}
      {esPropio && puntos.length > 0 && (
        <ul className="m-0 mt-6 grid list-none gap-3 p-0">
          {puntos.map((b) => (
            <li key={b.id} data-pieza={b.id} className="flex items-start gap-3 text-[18px] leading-[1.5]">
              <PalomitaC className="mt-0.5 size-7" />
              {textoVersion(b.ajustes, "text")}
            </li>
          ))}
        </ul>
      )}
    </>
  );

  return (
    <section data-seccion="c-ficha" aria-labelledby="titulo-ficha-c" className="bg-white pb-8 text-(--c-texto) lg:pt-10 lg:pb-12">
      <div className="marco-version px-0 lg:grid lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:items-start lg:gap-14 lg:px-[var(--margen-version)]">
        <div className="lg:sticky lg:top-24">
          <div className="marco-version lg:px-0">
            <GaleriaProductoC fotos={fotos} />
          </div>
        </div>
        <div className="marco-version pt-5 lg:px-0 lg:pt-0">
          {(nota || sharkVideo) && (
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
              {nota && (
                <a href={tx(a, "rating_link", "#resenas")} data-evento="calificacion_ficha" className="inline-flex min-h-11 items-center no-underline">
                  <CalificacionC numero={nota.numero} texto={nota.texto} />
                </a>
              )}
              <SelloSharkC a={a} cerrar="Seguir viendo la compuerta" />
            </div>
          )}
          <h1 id="titulo-ficha-c" className="titulo-version titulo-c m-0 mt-1 text-[32px] leading-[1.12] md:text-[42px]">
            {formato(titulo)}
          </h1>
          {esPropio && texto(a, "text") && <p className="m-0 mt-3 text-[19px] leading-[1.55]">{formato(textoVersion(a, "text", venta))}</p>}
          {venta && (
            <CompraC
              tamanos={venta.tamanos}
              enlaceMasAncha={esPropio ? whatsappAncha(a) : undefined}
              enlaceAngosta={whatsappAngosta(a)}
              whatsapp={mensajeWhatsapp}
              barra={a.sticky_bar === true}
              entrega={entrega}
              despues={despues}
              textos={{
                desde: tx(a, "from_text", "Desde"),
                meses,
                pregunta: tx(a, "size_question", "Elija su tamaño"),
                comoMedir: tx(a, "measure_text", "¿Cómo medir?"),
                elegida: textos.teQueda,
                anadir: textos.anadir,
                agotado: textos.agotado,
                falta: textos.lista,
                masAncha: textos.masAncha,
                masAngosta: textos.masAngosta,
                masAngostaEnlace: textos.masAngostaEnlace,
                barraElegir: tx(a, "bar_button", "Elegir mi tamaño"),
                barraWhatsapp: tx(a, "bar_whatsapp", "Escríbanos por WhatsApp"),
                comoMedirVentana: { ...TEXTOS_COMO_MEDIR, tituloVideo: tx(a, "video_heading", TEXTOS_COMO_MEDIR.tituloVideo), botonPasos: tx(a, "steps_button", "Véalo en 3 pasos") },
              }}
            />
          )}
        </div>
      </div>
    </section>
  );
}
