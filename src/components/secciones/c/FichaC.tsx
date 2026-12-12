// Sección «c-ficha»: la ficha del producto de C, para 40-60 años en el celular (25-nov-2026). Las fotos como estados de
// WhatsApp (GaleriaProductoC, F2 elegida por el dueño el 26-nov-2026), calificación, nombre grande, «Envío gratis» y «hasta 6 meses sin intereses» con su ícono, la fecha en que llegaría si
// compra hoy, las puertas dibujadas a su tamaño con su precio (ElegirTamanoC, propuesta T3), «Añadir al
// carrito», WhatsApp, las garantías en renglones grandes y los puntos fuertes.
// Fotos: piezas «image» de la plantilla (se cambian en el editor). En los demás productos (que usan esta misma ficha),
// las fotos del catálogo de ese producto. Desde el 25-nov-2026 cada producto tiene su plantilla (product.a1.mini…):
// «show_description» muestra la descripción del catálogo (repuestos y accesorios), «show_delivery» en falso quita la
// fecha de llegada (la XXL se fabrica bajo pedido) y «shipping_text» o «months_text» vacíos quitan ese renglón.
// Arriba, el precio grande con los meses y el pago de cada mes («months_text» con {mensual}) y el envío. Desde el
// 10-dic-2026 la caja de compra es la compartida de C (cd/CompraCD, el dueño la eligió para las tres fichas) con los
// colores de A (CLASES_A) y el brillo de A en «Añadir al carrito»: tamaños con «¿Cómo medir?», «Más de 120 cm» que se
// abre ahí mismo, la garantía real de cada producto y el pago seguro (piezas «trust»), los logos de pago y la barra fija
// de compra. Junto a las estrellas (llevan a las reseñas) va el sello de Shark Tank («shark_video»: abre su ventana).

import type { PropsSeccion } from "../registro";
import { texto, type Ajustes } from "@/lib/contenido";
import { limpiarHtml } from "@/components/comunes/Texto";
import { resenas } from "@/components/producto/catalogo";
import { estiloFoto, marcaEditar } from "@/lib/mapa";
import { tieneSonido } from "@/lib/videos";
import { calificacionTienda } from "@/components/resenas/calificaciones";
import { calificacion, datosVenta, PRODUCTO_PRINCIPAL, textoVersion, tx } from "../landing/datos";
import { formato } from "../landing/formato";
import { TEXTOS_COMO_MEDIR } from "../landing/textos";
import { CalificacionC, DatosConIcono, PalomitaC } from "./comun";
import { GaleriaProductoC } from "./GaleriasProductoC";
import { EntregaC } from "./EntregaC";
import { CompraCD } from "../cd/CompraCD";
import { producto as buscarProducto } from "@/components/producto/catalogo";
import { TEXTOS_COMPRA } from "../landing/textos";
import { BOTON_C } from "./comun";
import { SelloSharkC } from "./SelloSharkC";
import { textosTamano, whatsappAncha } from "./TamanosC";

/** La caja de compra compartida (cd/CompraCD, dueño 10-dic-2026) con los colores de A. */
const CLASES_A = {
  boton: BOTON_C,
  botonSecundario:
    "mt-2 flex min-h-12 w-full items-center justify-center rounded-2xl bg-(--c-tinta) px-4 text-center font-titulo text-[17px] font-semibold text-white hover:opacity-90",
  numero: "bg-(--c-tinta) text-white",
  elegido: "bg-(--c-tinta) text-white",
  punto: "border-boton bg-boton",
  enlace: "text-(--c-tinta) decoration-boton",
  icono: "bg-(--c-acento-claro) text-(--c-acento)",
};

/** Precio con signo y comas, «$5,500» (aquí y no el de D, que vive en un archivo del navegador). */
const pesosD = (n: number) => `$${n.toLocaleString("en-US", { maximumFractionDigits: 0 })}`;

/** El pago de cada mes:«$916.67» (con centavos solo si no es exacto). */
function mensualidad(precio: number, meses = 6) {
  const m = precio / meses;
  return Number.isInteger(m) ? pesosD(m) : `$${m.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

/** Fotos del resultado de «¿Cuánto mide su entrada?» y de «Más de 120 cm» (las mismas que en C). */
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
        .filter((b) => (b.tipo === "image" && texto(b.ajustes, "image")) || (b.tipo === "video" && texto(b.ajustes, "video")))
        .map((b) => b.tipo === "video" ? {
          // Dueño, 11-dic-2026: las mismas fotos y videos, en el mismo orden, en A, B y C.
          src: texto(b.ajustes, "poster"),
          alt: texto(b.ajustes, "alt") || venta?.nombre || "",
          estilo: estiloFoto(b.ajustes, "video"),
          marca: marcaEditar(seccion.id, b.id, "video"),
          video: { src: texto(b.ajustes, "video"), sinSonido: !tieneSonido(texto(b.ajustes, "video")) },
        } : ({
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
  const base = venta?.tamanos.length ? venta.tamanos.reduce((m, x) => (x.precio < m.precio ? x : m), venta.tamanos[0]) : undefined;
  const antes = base?.precioAntes && base.precioAntes > base.precio ? base.precioAntes : null;

  const entrega = (
    <>
      <DatosConIcono className="mt-3" datos={[{ icono: "envio", texto: opcional(a, "shipping_text", "Envío gratis a todo México") }]} />
    </>
  );

  // La fecha de llegada va debajo del botón (revisión de ventas, dueño 9-dic-2026, A1-P2): así los tamaños suben a la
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
      {/* Sin «Pregúntenos por WhatsApp» debajo del botón (A1-P2 24, dueño 8-dic-2026): ya está en la barra de abajo. */}
      {/* La garantía y el pago seguro (piezas «trust») van dentro de la caja de compra, con los logos de pago. */}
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
          {venta && base && (
            <>
              <div className="mt-4">
                {new Set(venta.tamanos.map((x) => x.precio)).size > 1 && <p className="m-0 text-[17px] font-semibold text-(--c-suave)">{tx(a, "from_text", "Desde")}</p>}
                <p className="m-0 flex flex-wrap items-center gap-x-3 gap-y-1.5">
                  <span className="font-titulo text-[42px] leading-none font-semibold text-(--c-titulo)">{pesosD(base.precio)}</span>
                  {antes && <s className="text-[21px] text-(--c-suave)">{pesosD(antes)}</s>}
                  {antes && <span className="rounded-full bg-[#e3f5e8] px-3 py-1 text-[17px] font-bold text-[#14632f]">-{Math.round(((antes - base.precio) / antes) * 100)}%</span>}
                </p>
                {meses && <p className="m-0 mt-2.5 text-[18px] leading-snug font-semibold text-[#14632f]">{meses.replace("{mensual}", mensualidad(base.precio))}</p>}
              </div>
              {entrega}
              <div id="comprar" className="mt-4 scroll-mt-28 rounded-3xl bg-(--c-fondo) p-4 md:mt-5 md:p-5">
                <CompraCD
                  tamanos={venta.tamanos}
                  clases={CLASES_A}
                  enlaceMasAncha={esPropio ? whatsappAncha(a) : undefined}
                  masAnchaWhatsapp={esPropio}
                  // Sin el botón «¿Mide más de 120 cm?…» (dueño, 11-dic-2026, Mapa 603) y con la garantía y los logos de pago
                  // centrados (604-609, 29 y 35).
                  sinBotonMasAncha
                  centrado
                  // Sin «Pregúntenos por WhatsApp» debajo del botón (A1-P2 24, dueño 8-dic-2026): ya está en la barra de abajo.
                  whatsapp=""
                  garantias={confianza.map((b) => ({ id: b.id, icono: texto(b.ajustes, "icon"), texto: textoVersion(b.ajustes, "text") }))}
                  enlacePolitica={texto(a, "policy_link") || undefined}
                  fotos={fotosMedida(nombre)}
                  mini={miniPara(nombre)}
                  textos={{
                    tamano: tx(a, "size_question", "Elija su tamaño"),
                    comoMedir: tx(a, "measure_text", "¿Cómo medir?"),
                    // «¿Cuánto mide su entrada?» (Mapa 36): parte de la caja en las tres versiones (dueño, 10-dic-2026).
                    medida: venta.tamanos.length > 1 ? tx(a, "helper_text", "¿Cuánto mide su entrada?") : "",
                    masAncha: tx(a, "wider_text", "Más de {hasta} cm"),
                    masAnchaTexto: tx(a, "wider_subtext", "Se la hacemos a la medida"),
                    elegiste: textos.teQueda,
                    anadir: textos.anadir,
                    agotado: textos.agotado,
                    falta: textos.lista,
                    whatsapp: tx(a, "whatsapp_text", "¿Dudas? Escríbanos por WhatsApp"),
                    politica: tx(a, "policy_text", "Ver la política de devoluciones"),
                    barraElegir: tx(a, "bar_button", "Elegir mi tamaño"),
                    barraDesde: tx(a, "from_text", "Desde"),
                    barraAntes: tx(a, "bar_before", "antes"),
                    // En A «Más de 120 cm» lleva a WhatsApp: el botón lo dice (sigue a «Pídala a su medida por WhatsApp»).
                    // Botones que dicen la acción (dueño, 10-dic-2026): «Pedirla a la medida» y «Elegir la Mini Compuerta», no «Ver la…».
                    medidaResultado: { ...TEXTOS_COMPRA, masAnchaEnlace: tx(a, "wider_link_text", esPropio ? "Pedirla por WhatsApp" : "Pedirla a la medida"), miniEnlace: tx(a, "mini_link_text", "Elegir la Mini Compuerta") },
                    comoMedirVentana: { ...TEXTOS_COMO_MEDIR, tituloVideo: tx(a, "video_heading", TEXTOS_COMO_MEDIR.tituloVideo), botonPasos: tx(a, "steps_button", "Véalo en 3 pasos") },
                  }}
                />
              </div>
              {despues}
            </>
          )}
        </div>
      </div>
    </section>
  );
}
