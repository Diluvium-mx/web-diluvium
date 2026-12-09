// Sección «d-dudas»: «Las 7 dudas más comunes» y, al final, preguntar por WhatsApp. Piezas «question»: pregunta y
// respuesta. Dueño, 1-dic-2026: solo las 7 más comunes, sin numeración y exactamente como las dudas de C (PreguntasC):
// tarjetas grandes que se abren al tocarlas con un «+» que cambia a «−», con los colores de D.

import type { PropsSeccion } from "../registro";
import { texto } from "@/lib/contenido";
import { TextoRico } from "@/components/comunes/Texto";
import { conMensaje, rellenar, textoVersion, tx } from "../landing/datos";
import { formato } from "../landing/formato";
import { IconoWhatsapp } from "../landing/piezas";
import { BOTON_D_WHATSAPP, TituloD } from "./comun";
import { AdornoD, fondoD } from "./fondos";

export function DudasD({ seccion }: PropsSeccion) {
  const a = seccion.ajustes;
  const preguntas = seccion.bloques.filter((b) => b.tipo === "question" && texto(b.ajustes, "heading"));
  const whatsapp = texto(a, "whatsapp_link");
  const lista = `dudas-${seccion.id}`;
  return (
    <section data-seccion="d-dudas" id="preguntas" aria-labelledby={`titulo-${seccion.id}`} className={`${fondoD(texto(a, "fondo") || "gris")} py-8 md:py-12`}>
      <AdornoD a={a} base="gris" />
      <div className="marco-version max-w-[900px]">
        <TituloD id={`titulo-${seccion.id}`}>{formato(textoVersion(a, "heading").replace("{n}", String(preguntas.length)))}</TituloD>
        {texto(a, "text") && <p className="m-0 mt-6 text-[18px] leading-[1.5]">{formato(textoVersion(a, "text"))}</p>}
        <div className="mt-7 grid gap-3">
          {preguntas.map((p) => (
            <details key={p.id} data-pieza={p.id} name={lista} className="group rounded-2xl border-2 border-[#dde2e8] bg-white open:border-[#0b2545]">
              <summary className="flex min-h-[68px] cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-titulo text-[19px] leading-snug font-semibold text-[#0b2545]">
                {formato(textoVersion(p.ajustes, "heading"))}
                <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[#fff4d1] text-[26px] leading-none text-[#0b2545]" aria-hidden="true">
                  <span className="group-open:hidden">+</span>
                  <span className="hidden group-open:inline">−</span>
                </span>
              </summary>
              <TextoRico html={rellenar(texto(p.ajustes, "description"))} className="px-4 pb-5 text-[17px] leading-[1.6] text-[#1f2a37] sm:px-5 sm:text-[18px]" />
            </details>
          ))}
        </div>
        {whatsapp && (
          <div className="mt-8 flex flex-col gap-4 rounded-xl border-2 border-[#0b2545] bg-white p-5 md:flex-row md:items-center md:justify-between md:p-6">
            <div>
              <p className="m-0 font-titulo text-[21px] font-semibold text-[#0b2545]">{tx(a, "other_question", "¿No está su duda?")}</p>
              {/* El botón contesta la pregunta (regla del dueño 8-dic): este renglón solo sale si la plantilla lo trae. */}
              {texto(a, "other_text") && <p className="m-0 mt-1 text-[17px]">{textoVersion(a, "other_text")}</p>}
            </div>
            <a href={conMensaje(whatsapp, tx(a, "whatsapp_message", "Hola, tengo una pregunta que no encontré en su página, ¿me pueden ayudar?"))} target="_blank" rel="noopener noreferrer" data-evento="toca_whatsapp" className={BOTON_D_WHATSAPP}>
              <IconoWhatsapp className="size-6" />
              {tx(a, "whatsapp_text", "Preguntar por WhatsApp")}
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
