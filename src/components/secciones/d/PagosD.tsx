// Sección «d-pagos»: «Formas de pago». Las mismas de B (dueño, 25-nov-2026; no hay pago contra entrega). Desde el
// 28-nov-2026 (propuesta P3) todo en un recuadro azul marino: «Aceptamos», los logos y cada forma (piezas «method», su
// título) con palomita amarilla. Abajo, pagar por transferencia por WhatsApp y la factura.

import type { PropsSeccion } from "../registro";
import { texto } from "@/lib/contenido";
import { LogoMastercard, LogoMercadoPago, LogoOxxo, LogoPaypal, LogoVisa } from "@/components/pago/Iconos";
import { conMensaje, textoVersion, tx } from "../landing/datos";
import { formato } from "../landing/formato";
import { IconoWhatsapp } from "../landing/piezas";
import { IconoD, TituloD } from "./comun";
import { AdornoD, fondoD } from "./fondos";

export function PagosD({ seccion }: PropsSeccion) {
  const a = seccion.ajustes;
  const formas = seccion.bloques.filter((b) => b.tipo === "method" && texto(b.ajustes, "heading"));
  const whatsapp = texto(a, "whatsapp_link");
  return (
    <section data-seccion="d-pagos" aria-labelledby={`titulo-${seccion.id}`} className={`${fondoD(texto(a, "fondo") || "blanco")} py-8 md:py-12`}>
      <AdornoD a={a} />
      <div className="marco-version">
        <TituloD id={`titulo-${seccion.id}`}>{formato(textoVersion(a, "heading"))}</TituloD>
        {/* P3 (dueño, 28-nov-2026): un solo recuadro azul marino con «Aceptamos», los logos sobre blanco y cada forma con
            su palomita amarilla. */}
        <div className="mt-6 max-w-[640px] rounded-xl bg-[#0b2545] p-5 text-white md:p-7">
          <p className="m-0 font-titulo text-[22px] font-semibold">{tx(a, "accept_text", "Aceptamos")}</p>
          <div className="mt-3 flex flex-wrap items-center gap-3 rounded-lg bg-white px-3 py-2.5" aria-label="Visa, Mastercard, Mercado Pago, OXXO y PayPal">
            <LogoVisa className="h-9 w-14" />
            <LogoMastercard className="h-9 w-14" />
            <LogoMercadoPago className="h-9 w-14" />
            <LogoOxxo className="h-9 w-14" />
            <LogoPaypal className="text-[20px]" />
          </div>
          <ul className="m-0 mt-4 grid list-none gap-3 p-0 text-[19px]">
            {formas.map((b) => (
              <li key={b.id} data-pieza={b.id} className="flex items-center gap-3">
                <svg viewBox="0 0 24 24" className="size-7 shrink-0" fill="none" stroke="#ffc83d" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
                  <path d="M5 12.5l4.5 4.5L19 7.5" />
                </svg>
                {textoVersion(b.ajustes, "heading")}
              </li>
            ))}
          </ul>
        </div>
        {whatsapp && (
          <a
            href={conMensaje(whatsapp, tx(a, "whatsapp_message", "Hola, quiero pagar mi compuerta por transferencia o depósito, ¿me pasan los datos?"))}
            target="_blank"
            rel="noopener noreferrer"
            data-evento="toca_whatsapp"
            className="mt-5 inline-flex min-h-12 items-center gap-2.5 text-[18px] font-semibold text-[#0b2545] underline underline-offset-4"
          >
            <IconoWhatsapp className="size-6 text-[#15803d]" />
            {tx(a, "whatsapp_text", "Pagar por transferencia o depósito")}
          </a>
        )}
        {texto(a, "invoice_text") && (
          <p className="m-0 mt-3 flex items-center gap-2.5 text-[17px] text-[#4a5568]">
            <IconoD nombre="factura" className="size-6 text-[#0b2545]" />
            {textoVersion(a, "invoice_text")}
          </p>
        )}
      </div>
    </section>
  );
}
