// Sección «e-dudas»: las preguntas. En la portada van de 3 a 5 y en la ficha la lista completa (investigación: portada ›
// 11 y producto › 12). Piezas «question»: pregunta y respuesta. Desde el 8-dic-2026 (dueño: la portada de E, nueva y
// distinta de C y D) no son tarjetas sueltas: es una sola lista con renglones numerados (01, 02…) que se abren al
// tocarlos, con una flecha que gira. En la computadora el título y el recuadro de WhatsApp van a la izquierda y la
// lista a la derecha.

import type { PropsSeccion } from "../registro";
import { texto } from "@/lib/contenido";
import { TextoRico } from "@/components/comunes/Texto";
import { conMensaje, tx } from "../landing/datos";
import { formatoE as formato } from "./formatoE";
import { IconoWhatsapp } from "../landing/piezas";
import { BOTON_E_WHATSAPP, claseFondoE, rellenarE, TituloE } from "./comun";

export function DudasE({ seccion }: PropsSeccion) {
  const a = seccion.ajustes;
  const t = (clave: string) => rellenarE(texto(a, clave));
  const preguntas = seccion.bloques.filter((b) => b.tipo === "question" && texto(b.ajustes, "heading"));
  const whatsapp = texto(a, "whatsapp_link");
  const ayuda = whatsapp && (
    <div className="rounded-2xl bg-[#0b2545] p-5 text-white md:p-6">
      <p className="m-0 font-titulo text-[21px] font-bold">{tx(a, "other_question", "¿No está su duda?")}</p>
      <p className="m-0 mt-1 text-[17px] text-white/85">{tx(a, "other_text", "Escríbanos y le contesta una persona del equipo.")}</p>
      <a href={conMensaje(whatsapp, tx(a, "whatsapp_message", "Hola, tengo una pregunta que no encontré en su página, ¿me pueden ayudar?"))} target="_blank" rel="noopener noreferrer" data-evento="toca_whatsapp" className={`${BOTON_E_WHATSAPP} mt-4 w-full`}>
        <IconoWhatsapp className="size-6" />
        {tx(a, "whatsapp_text", "Preguntar por WhatsApp")}
      </a>
    </div>
  );
  return (
    <section data-seccion={seccion.tipo} id="preguntas" aria-labelledby={`titulo-${seccion.id}`} className={`${claseFondoE(texto(a, "fondo") || "gris")} py-12 md:py-20`}>
      <div className="marco-version grid gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:items-start lg:gap-14">
        <div className="lg:sticky lg:top-28">
          <TituloE id={`titulo-${seccion.id}`}>{formato(t("heading").replace("{n}", String(preguntas.length)))}</TituloE>
          {texto(a, "text") && <p className="m-0 mt-5 text-[18px] leading-[1.5]">{formato(t("text"))}</p>}
          {ayuda && <div className="mt-7 hidden lg:block">{ayuda}</div>}
        </div>
        <div>
          <div className="divide-y divide-[#dde2e8] overflow-hidden rounded-2xl bg-white shadow-[0_12px_30px_-22px_rgba(11,37,69,0.55)] ring-1 ring-[#dde2e8]">
            {preguntas.map((p, i) => (
              <details key={p.id} data-pieza={p.id} name={`dudas-${seccion.id}`} className="group">
                <summary className="flex min-h-[72px] cursor-pointer list-none items-center gap-4 px-5 py-4 [&::-webkit-details-marker]:hidden">
                  <span className="font-titulo text-[20px] font-extrabold text-[#1d6fbf] tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                  <span className="flex-1 font-titulo text-[19px] leading-snug font-semibold text-[#0b2545]">{formato(rellenarE(texto(p.ajustes, "heading")))}</span>
                  <svg viewBox="0 0 24 24" className="size-6 shrink-0 text-[#0b2545] transition-transform group-open:rotate-180" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M6 9l6 6 6-6" />
                  </svg>
                </summary>
                <TextoRico html={rellenarE(texto(p.ajustes, "description"))} className="pr-5 pb-5 pl-[60px] text-[18px] leading-[1.6] text-[#1f2a37]" />
              </details>
            ))}
          </div>
          {ayuda && <div className="mt-6 lg:hidden">{ayuda}</div>}
        </div>
      </div>
    </section>
  );
}
