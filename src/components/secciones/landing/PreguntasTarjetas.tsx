// Preguntas frecuentes de B en tarjetas (propuesta 1 que eligió el dueño, 21-nov-2026): cada pregunta es una tarjeta que
// se abre y muestra su respuesta. Dueño, 1-dic-2026: se quitaron el texto que se iba escribiendo solo y la caja para
// escribir otra pregunta; quedan solo las tarjetas, con la respuesta completa al abrir. Sin JavaScript (<details>).

import type { EntradaBanco } from "./preguntas-banco";
import { IconoWhatsapp } from "./piezas";
import { formato } from "./formato";

const Chispa = () => (
  <svg viewBox="0 0 24 24" className="size-[18px] shrink-0 text-boton" fill="currentColor" aria-hidden="true" focusable="false">
    <path d="M12 2l1.8 6.2L20 10l-6.2 1.8L12 18l-1.8-6.2L4 10l6.2-1.8L12 2z" />
  </svg>
);

const SOMBRA = "shadow-[0_1px_3px_rgba(12,30,51,0.12),0_0_0_1px_rgba(12,30,51,0.07)]";

/** El texto del botón de WhatsApp según lo que la persona va a hacer ahí (dueño, 30-nov-2026; sale del mensaje). */
export function textoBotonWhatsapp(mensaje: string): string {
  const t = mensaje.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  if (/factura|constancia|fiscal/.test(t)) return "Mandar mis datos para factura";
  if (/pagar|pago|deposito|transferencia|paypal|datos/.test(t)) return "Pedir los datos de pago";
  if (/foto/.test(t)) return "Mandar foto de mi entrada";
  if (/quiero comprar|adquirir/.test(t)) return "Adquirir por WhatsApp";
  if (/recoger|pedir mi|hacer mi pedido/.test(t)) return "Hacer mi pedido por WhatsApp";
  if (/mide|mi pedido|devolucion|cambiar|cancelar|no me quedo|fuera de mexico|direccion en mexico|agotado|lo antes posible|guia/.test(t)) return "Revisar mi caso por WhatsApp";
  return "Pregúntenos por WhatsApp";
}

export function PreguntasTarjetas({ faqs, whatsapp }: { faqs: EntradaBanco[]; whatsapp: string }) {
  const telefono = whatsapp.match(/phone=(\d+)/)?.[1] ?? "526682419579";
  const wa = (mensaje: string) => `https://api.whatsapp.com/send?phone=${telefono}&text=${encodeURIComponent(mensaje)}`;
  return (
    <div className="grid gap-2.5">
      {faqs.map((e) => (
        <details key={e.pregunta} data-pieza={e.pieza} className={`group rounded-xl bg-white ${SOMBRA}`}>
          <summary className="flex min-h-14 cursor-pointer list-none items-center gap-2.5 px-4 py-3 font-titulo text-[17px] leading-snug font-medium text-marino [&::-webkit-details-marker]:hidden">
            <Chispa />
            <span className="flex-1">{formato(e.pregunta)}</span>
            <svg viewBox="0 0 24 24" className="size-5 shrink-0 transition-transform group-open:rotate-180" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true" focusable="false">
              <path d="M6 9l6 6 6-6" />
            </svg>
          </summary>
          <div className="px-4 pb-4 text-[16px] leading-[1.6] text-tinta">
            <p className="m-0 whitespace-pre-line">{e.respuesta}</p>
            {e.enlace && (
              <a href={e.enlace.href} className="mt-1.5 flex min-h-10 items-center font-semibold text-marino underline decoration-2 underline-offset-4">
                {e.enlace.texto}
              </a>
            )}
            {e.whatsapp && (
              <a
                href={wa(e.whatsapp)}
                target="_blank"
                rel="noopener noreferrer"
                data-evento="toca_whatsapp"
                className="mt-1.5 inline-flex min-h-10 items-center font-semibold text-[#14532d] underline decoration-2 underline-offset-4"
              >
                {textoBotonWhatsapp(e.whatsapp)}
                <IconoWhatsapp className="ml-1.5 inline size-5 text-[#1a7f37]" />
              </a>
            )}
          </div>
        </details>
      ))}
    </div>
  );
}
