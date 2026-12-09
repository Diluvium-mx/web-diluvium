// Sección «e-dudas»: las preguntas. En la portada van de 3 a 5 y en la ficha la lista completa (investigación: portada ›
// 11 y producto › 12). Piezas «question»: pregunta y respuesta. Desde el 8-dic-2026 (dueño: la portada de E, nueva y
// distinta de C y D) no son tarjetas sueltas: es una sola lista de renglones (sin números desde el 8-dic, Mapa 140-148) que se abren al
// tocarlos, con una flecha que gira. En la computadora el título y el recuadro de WhatsApp van a la izquierda y la
// lista a la derecha.
// Desde el 9-dic-2026 (dueño, revisión de ventas) en la portada esta parte se junta con «Funciona aunque nunca haya puesto
// algo así» (la sección «e-objeciones» salió de la plantilla): franja azul marino con el título, «Gírela usted» en 3D
// (`GirelaE`), y debajo «Lo que más nos preguntan» con la lista. Junto al WhatsApp van el teléfono y el horario en dos
// renglones (cro.md I6). Esos textos van fijos aquí (E no tiene esas claves en el administrador).

import type { PropsSeccion } from "../registro";
import { texto } from "@/lib/contenido";
import { TextoRico } from "@/components/comunes/Texto";
import { conMensaje, tx } from "../landing/datos";
import { formatoE as formato } from "./formatoE";
import { IconoWhatsapp } from "../landing/piezas";
import { BOTON_E_WHATSAPP, claseFondoE, IconoE, rellenarE, TituloE } from "./comun";
import { GirelaE } from "./GirelaE";

const TELEFONO = { enlace: "tel:+526682419579", texto: "Llamar al (668) 241 9579" };
const HORARIO = ["Lunes a viernes de 9:00 AM a 6:00 PM", "Sábado de 9:00 AM a 1:00 PM"];

export function DudasE({ seccion }: PropsSeccion) {
  const a = seccion.ajustes;
  const t = (clave: string) => rellenarE(texto(a, clave));
  const preguntas = seccion.bloques.filter((b) => b.tipo === "question" && texto(b.ajustes, "heading"));
  const whatsapp = texto(a, "whatsapp_link");
  const portada = seccion.id === "e_dudas_portada";
  const ayuda = whatsapp && (
    <div className={`rounded-2xl p-5 text-white md:p-6 ${portada ? "bg-white/[0.07] ring-1 ring-white/15" : "bg-[#0b2545]"}`}>
      {/* Dueño, 8-dic-2026 (Mapa 296-298): solo la pregunta, al centro, y el botón le contesta («other_text» sin uso). */}
      <p className="m-0 text-center font-titulo text-[22px] font-bold">{tx(a, "other_question", "¿No está su duda?")}</p>
      <a href={conMensaje(whatsapp, tx(a, "whatsapp_message", "Hola, tengo una pregunta que no encontré en su página, ¿me pueden ayudar?"))} target="_blank" rel="noopener noreferrer" data-evento="toca_whatsapp" className={`${BOTON_E_WHATSAPP} mt-4 w-full sm:w-full`}>
        <IconoWhatsapp className="size-6" />
        {tx(a, "whatsapp_text", "Escríbala por WhatsApp")}
      </a>
      {portada && (
        <>
          <a href={TELEFONO.enlace} data-evento="toca_telefono" className="mt-3 inline-flex min-h-[58px] w-full items-center justify-center gap-2 rounded-xl border-2 border-white/80 px-5 text-center font-titulo text-[18px] font-semibold text-white transition-colors hover:bg-white/10">
            <IconoE nombre="telefono" className="size-6" />
            {TELEFONO.texto}
          </a>
          {/* Un renglón por día, completo y sin cortes en 375 (regla del dueño, 8-dic-2026). */}
          <div className="mt-5 text-[17px] leading-[1.5] text-white/85">
            <p className="m-0 flex items-center gap-2 font-bold text-white">
              <IconoE nombre="reloj" className="size-6 text-[#ffc83d]" />
              Horario
            </p>
            {HORARIO.map((r) => (
              <p key={r} className="m-0 mt-1 whitespace-nowrap max-[359px]:whitespace-normal">
                {r}
              </p>
            ))}
          </div>
        </>
      )}
    </div>
  );
  const listaPreguntas = (
    <div className="divide-y divide-[#dde2e8] overflow-hidden rounded-2xl bg-white text-[#1f2a37] shadow-[0_12px_30px_-22px_rgba(11,37,69,0.55)] ring-1 ring-[#dde2e8]">
      {preguntas.map((p) => (
        <details key={p.id} data-pieza={p.id} name={`dudas-${seccion.id}`} className="group">
          <summary className="flex min-h-[72px] cursor-pointer list-none items-center gap-4 px-5 py-4 [&::-webkit-details-marker]:hidden">
            <span className="flex-1 font-titulo text-[19px] leading-snug font-semibold text-[#0b2545]">{formato(rellenarE(texto(p.ajustes, "heading")))}</span>
            <svg viewBox="0 0 24 24" className="size-6 shrink-0 text-[#0b2545] transition-transform group-open:rotate-180" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M6 9l6 6 6-6" />
            </svg>
          </summary>
          <TextoRico html={rellenarE(texto(p.ajustes, "description"))} className="px-4 pb-5 text-[17px] leading-[1.6] text-[#1f2a37] min-[400px]:px-5 min-[400px]:text-[18px]" />
        </details>
      ))}
    </div>
  );
  if (portada)
    return (
      <section data-seccion={seccion.tipo} id="preguntas" aria-labelledby={`titulo-${seccion.id}`} className="fondo-oscuro bg-[#0b2545] py-14 text-white md:py-20">
        <div className="marco-version">
          <div className="max-w-[760px]">
            <TituloE id={`titulo-${seccion.id}`} oscuro>
              {formato(t("heading").replace("{n}", String(preguntas.length)))}
            </TituloE>
          </div>
          <GirelaE />
          <div className="mt-14 grid gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:items-start lg:gap-14">
            <div className="lg:sticky lg:top-28">
              <h3 className="titulo-version m-0 text-[26px] leading-[1.15] text-white md:text-[32px]">
                Lo que <span className="text-[#ffc83d]">más nos preguntan</span>
              </h3>
              {ayuda && <div className="mt-7 hidden lg:block">{ayuda}</div>}
            </div>
            <div>
              {listaPreguntas}
              {ayuda && <div className="mt-6 lg:hidden">{ayuda}</div>}
            </div>
          </div>
        </div>
      </section>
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
          {listaPreguntas}
          {ayuda && <div className="mt-6 lg:hidden">{ayuda}</div>}
        </div>
      </div>
    </section>
  );
}
