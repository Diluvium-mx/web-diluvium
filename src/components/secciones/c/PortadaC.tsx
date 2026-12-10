// Sección «c-portada»: primera pantalla de C, para 40-60 años en el celular. Acomodo elegido por el dueño el
// 26-nov-2026 (P1) sin la etiqueta «Compuerta anti-inundaciones Diluvium» (se quitó el subtítulo): el título grande,
// enseguida la vitrina, la calificación y el texto (orden en .portada-c de versiones.css). El carrusel giratorio con unas
// 15 fotos reales de la compuerta (CarruselGiratorioC, dueño 26-nov-2026), envío gratis y meses sin intereses al centro (sin tarjeta ni precio: dueño, 26-nov-2026), tres
// razones en renglones grandes con palomita (piezas «point»), el botón «Ver la compuerta» que lleva al producto (dueño,
// 27-nov-2026: toda portada debe llevar al producto, como B y D) y el de WhatsApp. «Ver tamaños y precios» pasó al
// final de «Compra con confianza» (ConfianzaC).
// Revisión del 7-dic-2026 (A1-I2): «Ver la compuerta» sube arriba de envío y meses, para que en el celular no lo tape la
// barra de abajo, y junto a las estrellas va el sello de Shark Tank («shark_video»: abre su ventana).
// Dueño, 9-dic-2026 (S2 de docs/cro.md): hasta abajo de la primera pantalla, la franja de logos de las empresas con las
// que ha trabajado Diluvium (piezas «logo»; cd/FranjaLogosCD), sin título, en el azul marino de A.

import Image from "next/image";
import type { PropsSeccion } from "../registro";
import { texto } from "@/lib/contenido";
import { estiloFoto, marcaEditar } from "@/lib/mapa";
import { calificacion, conMensaje, textoVersion, tx } from "../landing/datos";
import { formato } from "../landing/formato";
import { IconoWhatsapp } from "../landing/piezas";
import { BOTON_C, BOTON_WHATSAPP_C, CalificacionC, DatosConIcono, PalomitaC } from "./comun";
import { CarruselGiratorioC } from "./CarruselGiratorioC";
import { SelloSharkC } from "./SelloSharkC";
import { FranjaLogosCD } from "../cd/FranjaLogosCD";

export function PortadaC({ seccion }: PropsSeccion) {
  const a = seccion.ajustes;
  const puntos = seccion.bloques.filter((b) => b.tipo === "point" && texto(b.ajustes, "text"));
  const foto = texto(a, "image");
  // Fotos del carrusel giratorio (piezas «image», dueño 26-nov-2026); sin ellas, la foto sola de siempre.
  const fotos = seccion.bloques
    .filter((b) => b.tipo === "image" && texto(b.ajustes, "image"))
    .map((b) => ({ src: texto(b.ajustes, "image"), alt: texto(b.ajustes, "alt"), estilo: estiloFoto(b.ajustes), marca: marcaEditar(seccion.id, b.id, "image") }));
  const whatsapp = texto(a, "whatsapp_link");
  const logos = seccion.bloques
    .filter((b) => b.tipo === "logo" && texto(b.ajustes, "image"))
    .map((b) => ({ id: b.id, src: texto(b.ajustes, "image"), alt: texto(b.ajustes, "alt") }));
  const producto = texto(a, "button_text") ? texto(a, "button_link") || "/products/compuerta-anti-inundaciones" : "";
  return (
    <section data-seccion="c-portada" aria-labelledby="titulo-portada-c" className="bg-(--c-fondo) text-(--c-texto)">
      {/* Cada pieza va suelta y .portada-c (versiones.css) les da su orden. En la computadora: el texto a la izquierda y
          la vitrina a la derecha. */}
      <div className={`portada-c marco-version flex flex-col gap-2 pt-6 lg:grid ${logos.length ? "pb-3" : "pb-8"} lg:grid-cols-2 lg:items-center lg:gap-x-14 lg:gap-y-3 lg:pt-12 lg:pb-12`}>
        {texto(a, "subheading") && (
          <p className="pc-etiqueta m-0 font-titulo text-[16px] font-semibold text-(--c-acento)">
            <span>{formato(textoVersion(a, "subheading"))}</span>
          </p>
        )}
        <h1 id="titulo-portada-c" className="pc-titulo titulo-version titulo-c m-0 text-[36px] leading-[1.1] md:text-[54px]">
          {formato(textoVersion(a, "heading"))}
        </h1>
        <div className="pc-calif flex flex-wrap items-center gap-x-4 gap-y-0">
          <CalificacionC numero={calificacion()} texto={tx(a, "rating_text", "más de 200 reseñas")} />
          {/* En el celular y la tableta el agua de abajo empieza a media altura de «Así como lo vio en Shark Tank», para que su
              orilla nunca cruce el texto de abajo (dueño, 10-dic-2026). La ola va pegada a este botón y no a la altura de la parte,
              así sigue en su lugar aunque cambien el título o las fotos. */}
          <span className="relative inline-flex">
            <span aria-hidden="true" className="ola-portada-c lg:hidden" />
            <SelloSharkC a={a} className="min-h-10!" />
          </span>
        </div>
        {texto(a, "text") && <p className="pc-texto m-0 text-[19px] leading-[1.55]">{formato(textoVersion(a, "text"))}</p>}
        {fotos.length > 0 ? (
          <div className="pc-vitrina -mx-[var(--margen-version)] lg:mx-0">
            <CarruselGiratorioC fotos={fotos} etiqueta={tx(a, "gallery_label", "Fotos de la compuerta")} />
          </div>
        ) : (
          foto && (
            <div className="pc-vitrina relative aspect-[4/3] overflow-hidden rounded-3xl bg-white shadow-[0_20px_50px_-28px_rgba(6,24,47,0.55)] lg:aspect-square">
              <Image src={foto} alt={texto(a, "alt")} fill priority sizes="(min-width: 1024px) 600px, calc(100vw - 32px)" className="object-cover" style={estiloFoto(a)} {...marcaEditar(seccion.id, "", "image")} />
            </div>
          )
        )}
        <div className="pc-datos">
          <DatosConIcono
            className="mx-auto w-fit"
            datos={[
              { icono: "envio", texto: tx(a, "shipping_text", "Envío gratis a todo México") },
              { icono: "meses", texto: tx(a, "months_text", "Hasta 6 meses sin intereses") },
            ]}
          />
        </div>
        {puntos.length > 0 && (
          <ul className="pc-puntos m-0 mt-2 grid list-none gap-3 p-0">
            {puntos.map((b) => (
              <li key={b.id} data-pieza={b.id} className="flex items-center gap-3 text-[19px] leading-snug font-semibold text-(--c-tinta)">
                <PalomitaC />
                {textoVersion(b.ajustes, "text")}
              </li>
            ))}
          </ul>
        )}
        {(producto || whatsapp) && (
          // El botón va justo después del texto, antes de envío y meses (style order 5, igual que pc-texto; manda el
          // orden del código): así en el celular no lo tapa la barra de WhatsApp y Llamar (dueño, 7-dic-2026).
          <div className="pc-boton mt-1 grid gap-3 lg:mt-3" style={{ order: 5 }}>
            {producto && (
              <a href={producto} data-evento="boton_portada" className={BOTON_C}>
                {textoVersion(a, "button_text")}
              </a>
            )}
            {whatsapp && (
            <a href={conMensaje(whatsapp, tx(a, "whatsapp_message", "Hola, vi su página, ¿me pueden dar información sobre la compuerta anti-inundaciones?"))} target="_blank" rel="noopener noreferrer" data-evento="toca_whatsapp" className={BOTON_WHATSAPP_C}>
              <IconoWhatsapp className="size-6" />
              {tx(a, "whatsapp_text", "Pregúntenos por WhatsApp")}
            </a>
            )}
          </div>
        )}
      </div>
      <FranjaLogosCD logos={logos} color={texto(a, "logos_color") || "#06182f"} className="pb-5 lg:pb-10" sinPausa intercalado />
    </section>
  );
}
