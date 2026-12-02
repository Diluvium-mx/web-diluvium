// Sección «landing-preguntas»: los miedos reales en acordeón (<details>, se abren con teclado y lectores de
// pantalla sin código extra; abrir una cierra la otra). En computadora el título y el WhatsApp van a la izquierda.
// Con «cards» (Producto y Portada de B): las preguntas en tarjetas (PreguntasTarjetas.tsx, propuesta 1 que eligió el
// dueño). La caja para escribir otra pregunta se quitó el 1-dic-2026 (dueño).

import { Fragment } from "react";
import type { PropsSeccion } from "../registro";
import { texto, type Bloque } from "@/lib/contenido";
import { TextoRico } from "@/components/comunes/Texto";
import { textoVersion } from "./datos";
import { formato } from "./formato";
import { CLASE_ENLACE, IconoWhatsapp } from "./piezas";
import { PreguntasTarjetas } from "./PreguntasTarjetas";
import { rellenarBanco, type EntradaBanco } from "./preguntas-banco";
import { claseFondo, fondoPropio } from "./Olas";


/** Texto plano de una respuesta con formato («<p>Sí. …</p>» → «Sí. …»). */
const plano = (html: string) =>
  html
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, " ")
    .trim();

/** Título con la mano 👇 (las preguntas van abajo): en computadora las preguntas van a la derecha y la mano apunta
 *  hacia ellas 👉 (24-nov-2026). Es adorno: los lectores de pantalla no la leen. */
function conMano(titulo: string) {
  // Con o sin tono de piel («👇🏻»): el tono se queda pegado a su mano (suelto se vería como un cuadrito de color).
  const partes = titulo.split(/(👇[\u{1F3FB}-\u{1F3FF}]?)/u);
  if (partes.length === 1) return formato(titulo);
  return partes.map((p, i) =>
    i % 2 === 1 ? (
      <span key={i} aria-hidden="true">
        <span className="lg:hidden">{p}</span>
        <span className="hidden lg:inline">{p.replace("👇", "👉")}</span>
      </span>
    ) : (
      <Fragment key={i}>{formato(p)}</Fragment>
    ),
  );
}

/** Las preguntas de la sección, con su respuesta en texto plano y los precios del catálogo. */
function tarjetas(preguntas: Bloque[]): EntradaBanco[] {
  return preguntas.map((p) => ({
    pregunta: textoVersion(p.ajustes, "heading"),
    respuesta: plano(rellenarBanco(texto(p.ajustes, "description"))),
    pieza: p.id,
    // «whatsapp_message»: el mensaje ya escrito del enlace de WhatsApp debajo de la respuesta (solo si la respuesta pide escribir).
    whatsapp: texto(p.ajustes, "whatsapp_message") || undefined,
  }));
}

export function PreguntasVersion({ seccion }: PropsSeccion) {
  const a = seccion.ajustes;
  const preguntas = seccion.bloques.filter((b) => b.tipo === "question");
  const whatsapp = texto(a, "whatsapp_link");
  // «cards»: las preguntas en tarjetas (Producto y Portada de B); sin él, la lista de siempre.
  const conTarjetas = a.cards === true;
  return (
    <section data-seccion="landing-preguntas" id="preguntas" aria-labelledby="titulo-preguntas" className={`${claseFondo(fondoPropio(seccion.ajustes, "blanco"))} py-14 text-marino md:py-20`}>
      <div className="marco-version grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 id="titulo-preguntas" className="titulo-version m-0 text-[28px] md:text-[38px]">
            {conMano(textoVersion(a, "heading"))}
          </h2>
          {texto(a, "text") && <p className="m-0 mt-3 text-[17px] text-texto-suave">{formato(textoVersion(a, "text"))}</p>}
          {/* El enlace acompaña al texto: sin texto, no se pone (Producto: el WhatsApp va al final, en 193). */}
          {whatsapp && texto(a, "text") && (
            <a href={whatsapp} target="_blank" rel="noopener noreferrer" data-evento="toca_whatsapp" className={`${CLASE_ENLACE} mt-2 text-marino`}>
              <IconoWhatsapp className="size-5 text-[#1a7f37]" />
              Escríbanos por WhatsApp
            </a>
          )}
        </div>
        {conTarjetas ? (
          <PreguntasTarjetas faqs={tarjetas(preguntas)} whatsapp={whatsapp} />
        ) : (
        <div>
          <div className="border-t border-linea">
          {preguntas.map((p) => (
            <details key={p.id} data-pieza={p.id} name="preguntas-version" className="group border-b border-linea">
              <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 py-4 font-titulo text-[18px] leading-snug font-medium md:text-[19px]">
                {formato(textoVersion(p.ajustes, "heading"))}
                <svg viewBox="0 0 24 24" className="giro size-6 shrink-0 transition-transform duration-200" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true" focusable="false">
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </summary>
              <TextoRico html={rellenarBanco(texto(p.ajustes, "description"))} className="pb-5 text-[16.5px] leading-[1.6] text-tinta" />
            </details>
          ))}
          </div>
        </div>
        )}
      </div>
    </section>
  );
}
