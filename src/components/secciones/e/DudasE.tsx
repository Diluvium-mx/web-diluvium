// Sección «e-dudas»: las preguntas, como las dudas de C y D (tarjetas grandes que se abren al tocarlas, con «+» que
// cambia a «−»). En la portada van de 3 a 5 y en la ficha la lista completa (investigación: portada › 11 y producto ›
// 12). Piezas «question»: pregunta y respuesta. Al final, preguntar por WhatsApp con el mensaje ya escrito.

import type { PropsSeccion } from "../registro";
import { texto } from "@/lib/contenido";
import { TextoRico } from "@/components/comunes/Texto";
import { conMensaje, tx } from "../landing/datos";
import { formato } from "../landing/formato";
import { IconoWhatsapp } from "../landing/piezas";
import { BOTON_E_WHATSAPP, claseFondoE, rellenarE, TituloE } from "./comun";

export function DudasE({ seccion }: PropsSeccion) {
  const a = seccion.ajustes;
  const t = (clave: string) => rellenarE(texto(a, clave));
  const preguntas = seccion.bloques.filter((b) => b.tipo === "question" && texto(b.ajustes, "heading"));
  const whatsapp = texto(a, "whatsapp_link");
  return (
    <section data-seccion={seccion.tipo} id="preguntas" aria-labelledby={`titulo-${seccion.id}`} className={`${claseFondoE(texto(a, "fondo") || "gris")} py-12 md:py-20`}>
      <div className="marco-version max-w-[900px]">
        <TituloE id={`titulo-${seccion.id}`}>{formato(t("heading").replace("{n}", String(preguntas.length)))}</TituloE>
        {texto(a, "text") && <p className="m-0 mt-6 text-[18px] leading-[1.5]">{formato(t("text"))}</p>}
        <div className="mt-7 grid gap-3">
          {preguntas.map((p) => (
            <details key={p.id} data-pieza={p.id} name={`dudas-${seccion.id}`} className="group rounded-2xl border-2 border-[#dde2e8] bg-white open:border-[#0b2545]">
              <summary className="flex min-h-[68px] cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-titulo text-[19px] leading-snug font-semibold text-[#0b2545]">
                {formato(rellenarE(texto(p.ajustes, "heading")))}
                <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[#fff4d1] text-[26px] leading-none text-[#0b2545]" aria-hidden="true">
                  <span className="group-open:hidden">+</span>
                  <span className="hidden group-open:inline">−</span>
                </span>
              </summary>
              <TextoRico html={rellenarE(texto(p.ajustes, "description"))} className="px-5 pb-5 text-[18px] leading-[1.6] text-[#1f2a37]" />
            </details>
          ))}
        </div>
        {whatsapp && (
          <div className="mt-8 flex flex-col gap-4 rounded-xl border-2 border-[#0b2545] bg-white p-5 md:flex-row md:items-center md:justify-between md:p-6">
            <div>
              <p className="m-0 font-titulo text-[21px] font-semibold text-[#0b2545]">{tx(a, "other_question", "¿No está su duda?")}</p>
              <p className="m-0 mt-1 text-[17px]">{tx(a, "other_text", "Escríbanos y le contesta una persona del equipo.")}</p>
            </div>
            <a href={conMensaje(whatsapp, tx(a, "whatsapp_message", "Hola, tengo una pregunta que no encontré en su página, ¿me pueden ayudar?"))} target="_blank" rel="noopener noreferrer" data-evento="toca_whatsapp" className={BOTON_E_WHATSAPP}>
              <IconoWhatsapp className="size-6" />
              {tx(a, "whatsapp_text", "Preguntar por WhatsApp")}
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
