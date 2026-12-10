// Sección «d-portada»: primera pantalla de D, como la de una tienda grande. Una etiqueta amarilla (con «badge_link»
// es un enlace, p. ej. a Shark Tank en Nosotros, y con «badge_logo» lleva ese logo a un lado), el título grande,
// la calificación (el número primero), el texto, la comparación «Sin Diluvium» y «Con Diluvium» (con «image_before»;
// si no, la foto sola), el precio enorme con el de antes
// tachado y el descuento, los datos con su ícono (piezas «chip»), dos botones grandes: «Comprar ahora» y «Ayúdame a
// elegir mi tamaño» (lleva al asistente), y la franja de 3 datos grandes (piezas «fact»).

import Image from "next/image";
import type { PropsSeccion } from "../registro";
import { texto } from "@/lib/contenido";
import { estiloFoto, marcaEditar } from "@/lib/mapa";
import { calificacion, datosVenta, textoVersion, tx } from "../landing/datos";
import { formato } from "../landing/formato";
import { BOTON_D, BOTON_D_MARINO, CalificacionD, ChipsD, DatosGrandesD } from "./comun";
import { PrecioD } from "./ElegirTamanoD";
import { VentanaSharkTank } from "../landing/VentanaSharkTank";
import { FranjaLogosCD } from "../cd/FranjaLogosCD";
import { AdornoD, fondoD } from "./fondos";
import { HeroAnimadoD } from "./HeroAnimadoD";

export function PortadaD({ seccion }: PropsSeccion) {
  const a = seccion.ajustes;
  // «diseno: animada» (dueño, 10-dic-2026): el título enorme con la compuerta en video encima (HeroAnimadoD).
  if (texto(a, "diseno") === "animada") return <HeroAnimadoD seccion={seccion} />;
  const venta = datosVenta(texto(a, "producto") || undefined);
  const foto = texto(a, "image");
  const antes = texto(a, "image_before");
  const chips = seccion.bloques.filter((b) => b.tipo === "chip").map((b) => ({ id: b.id, icono: texto(b.ajustes, "icon"), texto: textoVersion(b.ajustes, "text") }));
  // Franja de logos de las empresas con las que ha trabajado Diluvium hasta abajo de la primera pantalla (dueño,
  // 9-dic-2026, S2 de docs/cro.md; pieza compartida cd/FranjaLogosCD), en el azul marino de B.
  const logos = seccion.bloques
    .filter((b) => b.tipo === "logo" && texto(b.ajustes, "image"))
    .map((b) => ({ id: b.id, src: texto(b.ajustes, "image"), alt: texto(b.ajustes, "alt") }));
  const datos = seccion.bloques.filter((b) => b.tipo === "fact").map((b) => ({ id: b.id, valor: textoVersion(b.ajustes, "value"), texto: textoVersion(b.ajustes, "text") }));
  return (
    <section data-seccion="d-portada" aria-labelledby="titulo-portada-d" className={fondoD(texto(a, "fondo") || "blanco")}>
      <AdornoD a={a} />
      {/* Sin la franja de datos (dueño, 30-nov-2026: se quitó el recuadro 41-46), menos aire abajo. Sin el texto de abajo
          del título (27) y con menos aire entre las estrellas y las fotos (dueño, 3-dic-2026). */}
      <div className={`marco-version grid gap-4 pt-6 lg:grid-cols-2 lg:items-center lg:gap-14 lg:pt-12 ${datos.length ? "pb-10 lg:pb-14" : "pb-6 lg:pb-10"}`}>
        <div>
          <h1 id="titulo-portada-d" className="titulo-version m-0 text-[36px] leading-[1.08] text-[#0b2545] md:text-[56px]">
            {formato(textoVersion(a, "heading"))}
          </h1>
          {texto(a, "rating_text") && (
            <div className="mt-3">
              <CalificacionD numero={calificacion()} texto={textoVersion(a, "rating_text")} />
            </div>
          )}
          {texto(a, "text") && <p className="m-0 mt-3 text-[19px] leading-[1.55]">{formato(textoVersion(a, "text"))}</p>}
        </div>
        {foto && antes ? (
          // A6 (dueño, 28-nov-2026), unida el 8-dic-2026: las dos fotos pegadas, sin hueco, de orilla a orilla en el
          // celular y más altas. A la izquierda «Sin Diluvium» (rojo) y a la derecha «Con Diluvium» (verde), foto con
          // foto y franja con franja, sin raya en medio (dueño, 8-dic-2026, Mapa 290 y 292).
          <div className="mx-[calc(-1*var(--margen-version))] grid grid-cols-2 overflow-hidden shadow-[0_10px_30px_rgba(11,37,69,0.18)] lg:row-span-2 lg:mx-0 lg:rounded-2xl">
            {[
              { src: antes, alt: texto(a, "alt_before"), etiqueta: tx(a, "label_before", "Sin Diluvium"), color: "#b42318", campo: "image_before" },
              { src: foto, alt: texto(a, "alt"), etiqueta: tx(a, "label_after", "Con Diluvium"), color: "#15803d", campo: "image" },
            ].map((f) => (
              <figure key={f.campo} className="m-0">
                <figcaption className="py-2 text-center text-[15px] font-bold tracking-wide text-white uppercase md:text-[17px]" style={{ background: f.color }}>
                  {f.etiqueta}
                </figcaption>
                <div className="relative aspect-[2/3] bg-[#f4f6f8] sm:aspect-[3/4] lg:aspect-[2/3]">
                  <Image src={f.src} alt={f.alt} fill priority sizes="(min-width: 1024px) 320px, 50vw" className="object-cover" style={estiloFoto(a, f.campo)} {...marcaEditar(seccion.id, "", f.campo)} />
                </div>
              </figure>
            ))}
          </div>
        ) : (
          foto && (
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-[#dde2e8] bg-[#f4f6f8] lg:row-span-2 lg:aspect-square">
              <Image src={foto} alt={texto(a, "alt")} fill priority sizes="(min-width: 1024px) 600px, calc(100vw - 32px)" className="object-cover" style={estiloFoto(a)} {...marcaEditar(seccion.id, "", "image")} />
            </div>
          )
        )}
        <div>
          {venta && a.show_price !== false && (
            <div className="mb-5">
              {texto(a, "price_prefix") && <p className="m-0 mb-1.5 text-[17px] font-semibold text-[#4a5568]">{textoVersion(a, "price_prefix")}</p>}
              <PrecioD precio={venta.precio} antes={venta.precioAntes} grande />
            </div>
          )}
          {/* El botón va enseguida de las fotos y antes de los datos, para que se vea sin bajar en el celular (B1-I2,
              revisión del 7-dic-2026). «Ayúdame a elegir mi tamaño» solo sale si la plantilla trae «help_text»: la
              portada ya no elige tamaño, eso es trabajo de la ficha. */}
          <div className="grid gap-3 sm:flex sm:flex-wrap">
            <a href={tx(a, "button_link", "/products/compuerta-anti-inundaciones")} data-evento="boton_portada" className={BOTON_D}>
              {tx(a, "button_text", "Comprar ahora")}
            </a>
            {texto(a, "help_text") && (
              <a href={tx(a, "help_link", "#asistente")} data-evento="boton_asistente" className={BOTON_D_MARINO}>
                {textoVersion(a, "help_text")}
              </a>
            )}
          </div>
          <ChipsD className="mt-5" datos={chips} />
          {/* Shark Tank va abajo de «1 año de garantía» (dueño, 8-dic-2026): arriba le quitaba lugar a las fotos. */}
          {texto(a, "badge") && (
            <div className="mt-5">
              <Etiqueta a={a} />
            </div>
          )}
        </div>
      </div>
      {datos.length > 0 && (
        <div className="marco-version pb-10 lg:pb-14">
          <DatosGrandesD datos={datos} />
        </div>
      )}
      <FranjaLogosCD logos={logos} color={texto(a, "logos_color") || "#0b2545"} opacidad={0.55} sinPausa className="-mt-2 pb-6 lg:-mt-4 lg:pb-10" />
    </section>
  );
}

/** La etiqueta de arriba: el logo (si hay) y el texto en amarillo; con enlace, toda es un botón con su flecha. */
function Etiqueta({ a }: { a: PropsSeccion["seccion"]["ajustes"] }) {
  return (
    <EtiquetaSharkD
      texto={textoVersion(a, "badge")}
      enlace={texto(a, "badge_link")}
      video={texto(a, "badge_video")}
      logo={texto(a, "badge_logo")}
      titulo={tx(a, "badge_popup_title", "Shark Tank México")}
      foto={texto(a, "badge_popup_image")}
      alt={texto(a, "badge_popup_alt")}
    />
  );
}

/** La etiqueta amarilla con el logo de Shark Tank. Con «video» abre la ventana con la foto y el video de Shark Tank
 *  (216, dueño 1-dic-2026); con «enlace» lleva a esa dirección. También la usa la ficha junto al título (FichaD, revisión
 *  del 7-dic-2026). */
export function EtiquetaSharkD({ texto: etiqueta, enlace, video, logo, titulo, foto, alt }: { texto: string; enlace?: string; video?: string; logo?: string; titulo: string; foto?: string; alt?: string }) {
  const contenido = (
    <>
      {logo && (
        <span className="flex h-11 w-[58px] shrink-0 items-center justify-center rounded-md border border-[#dde2e8] bg-white p-1.5">
          <Image src={logo} alt="" width={160} height={128} className="h-full w-auto object-contain" />
        </span>
      )}
      <span className="inline-flex min-h-11 items-center gap-1.5 rounded-md bg-[#ffc83d] px-3 py-1 text-[15px] leading-tight font-bold text-[#0b2545]">
        {etiqueta}
        {(enlace || video) && (
          <svg viewBox="0 0 24 24" className="size-4 shrink-0 transition-transform group-hover:translate-x-0.5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
            <path d="M9 6l6 6-6 6" />
          </svg>
        )}
      </span>
    </>
  );
  if (video)
    return (
      <VentanaSharkTank
        className="group inline-flex cursor-pointer items-center gap-2 text-left"
        etiqueta={etiqueta}
        titulo={titulo}
        foto={foto || undefined}
        alt={alt || undefined}
        video={video}
      >
        {contenido}
      </VentanaSharkTank>
    );
  return enlace ? (
    <a href={enlace} data-evento="etiqueta_portada" className="group inline-flex items-center gap-2 no-underline">
      {contenido}
    </a>
  ) : (
    <p className="m-0 inline-flex items-center gap-2">{contenido}</p>
  );
}
