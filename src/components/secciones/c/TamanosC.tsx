// Sección «c-tamanos» (portada de C): «Elige tu tamaño». Las puertas dibujadas a su tamaño (ElegirTamanoC, propuesta
// T3), para comprar ahí mismo; abajo «¿No sabe cómo medir?», el video «Dónde medir» (en lugar
// de la foto fija; «video», «video_poster») y, debajo del video, WhatsApp para dudas (dueño, 26-nov-2026).

import type { PropsSeccion } from "../registro";
import { texto } from "@/lib/contenido";
import { conMensaje, datosVenta, textoVersion, tx } from "../landing/datos";
import { formato } from "../landing/formato";
import { IconoDibujado } from "../landing/iconos-dibujados";
import { IconoWhatsapp } from "../landing/piezas";
import { claseFondoC, Etiqueta, TITULO_C } from "./comun";
import { ElegirTamanoC, type TextosTamano } from "./ElegirTamanoC";
import { VideoMedirC } from "./VideosC";

export function textosTamano(a: Record<string, unknown>): TextosTamano {
  return {
    pregunta: tx(a, "size_question", "¿Cuál se parece a su entrada?"),
    // Sin texto por omisión (dueño, 26-nov-2026: quitar «Cada puerta está dibujada a su tamaño real…»).
    ayuda: texto(a, "size_help") ? textoVersion(a, "size_help") : "",
    elegida: tx(a, "chosen_text", "Elegida"),
    teQueda: tx(a, "size_result", "Eligió la"),
    lista: tx(a, "size_list", "Primero elija su tamaño"),
    anadir: tx(a, "add_button", "Añadir al carrito"),
    agotado: tx(a, "sold_out", "Agotado"),
    masAncha: texto(a, "wider_text") ? textoVersion(a, "wider_text") : "",
    // Sin texto por omisión (dueño, 30-nov-2026: en la Portada de C se quitó el 50, «¿Su entrada mide menos de 69 cm?»).
    masAngosta: texto(a, "narrower_text") ? textoVersion(a, "narrower_text") : "",
    masAngostaEnlace: tx(a, "narrower_link_text", "Pídala a su medida por WhatsApp"),
  };
}

/** WhatsApp para entradas más angostas que el tamaño más chico. */
export function whatsappAngosta(a: Record<string, unknown>) {
  const w = texto(a, "whatsapp_link");
  return w ? conMensaje(w, tx(a, "narrower_message", "Hola, mi entrada mide menos de 69 cm, ¿qué compuerta me recomiendan?")) : undefined;
}

/** WhatsApp para entradas más anchas que el tamaño más grande (el cuadro «¿Más de 120cm?…»; sin texto, no sale). */
export function whatsappAncha(a: Record<string, unknown>) {
  const w = texto(a, "whatsapp_link");
  return w && texto(a, "wider_text") ? conMensaje(w, tx(a, "wider_message", "Hola, mi entrada mide más de 120 cm, ¿qué compuerta me recomiendan?")) : undefined;
}

/** Logo blanco que va sobre la compuerta de cada puerta dibujada. */
export function logoPuerta(a: Record<string, unknown>) {
  return texto(a, "door_logo") || "/media/files/logo-compuerta-blanco.png";
}

export function TamanosC({ seccion }: PropsSeccion) {
  const a = seccion.ajustes;
  const fondo = texto(a, "fondo") || "claro";
  const venta = datosVenta(texto(a, "producto") || undefined);
  const video = texto(a, "video");
  const whatsapp = texto(a, "whatsapp_link");
  return (
    <section data-seccion="c-tamanos" id="tamanos" aria-labelledby={`titulo-${seccion.id}`} className={`${claseFondoC(fondo)} py-8 md:py-14`}>
      <div className="marco-version max-w-[760px]">
        <Etiqueta>{formato(textoVersion(a, "subheading"))}</Etiqueta>
        <h2 id={`titulo-${seccion.id}`} className={`${TITULO_C} titulo-c`}>
          {formato(textoVersion(a, "heading"))}
        </h2>
        {texto(a, "text") && <p className="m-0 mt-3 text-[18px] leading-[1.6]">{formato(textoVersion(a, "text", venta))}</p>}
        <div className="mt-4 rounded-3xl bg-white p-4 shadow-[0_14px_40px_-30px_rgba(6,24,47,0.6)] md:p-6">
          {venta && <ElegirTamanoC tamanos={venta.tamanos} textos={textosTamano(a)} enlaceMasAncha={whatsappAncha(a)} enlaceWhatsapp={whatsappAngosta(a)} logo={logoPuerta(a)} altoCompuerta={Number(a.gate_height) || 60} />}
        </div>
        {video ? (
          <>
            {/* Arriba del video, solo el aviso de que ahí está cómo medir; abajo, WhatsApp para dudas (dueño, 26-nov-2026). */}
            {/* La flecha dibujada va en el lugar de la mano 👇🏻 de la tienda de hoy y apunta al video, que queda abajo
                también en computadora (dueño, 8-dic-2026: un emoji que indicaba algo se cambia por un ícono). */}
            <p className="m-0 mt-5 flex items-center gap-2 text-[18px] font-semibold text-(--c-tinta)">
              {tx(a, "measure_intro", "¿No sabe cómo medir?")}
              <IconoDibujado nombre="abajo" className="size-9 text-(--c-acento)" />
            </p>
            <div className="mt-3">
              <VideoMedirC src={video} poster={texto(a, "video_poster")} alt={tx(a, "video_alt", "Video de dónde medir su entrada para elegir el tamaño de la compuerta")} texto={tx(a, "video_text", "Mire dónde medir")} />
            </div>
            {whatsapp && <EnlaceMedir a={a} whatsapp={whatsapp} />}
          </>
        ) : (
          whatsapp && <EnlaceMedir a={a} whatsapp={whatsapp} />
        )}
      </div>
    </section>
  );
}

/** WhatsApp para dudas al medir (con el mensaje de medir). */
function EnlaceMedir({ a, whatsapp }: { a: Record<string, unknown>; whatsapp: string }) {
  return (
    <a
      href={conMensaje(whatsapp, tx(a, "measure_message", "Hola, ¿me ayudan a medir mi entrada para elegir el tamaño de la compuerta?"))}
      target="_blank"
      rel="noopener noreferrer"
      data-evento="toca_whatsapp"
      className="mt-4 inline-flex min-h-12 items-center gap-2.5 text-[18px] font-semibold text-(--c-tinta) underline underline-offset-4"
    >
      <IconoWhatsapp className="size-6 shrink-0 text-[#1a7f37]" />
      {tx(a, "measure_text", "¿Dudas al medir? Le ayudamos por WhatsApp")}
    </a>
  );
}
