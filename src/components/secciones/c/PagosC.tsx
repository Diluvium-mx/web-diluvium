// Sección «c-pagos»: «Formas de pago» de C (dueño, 28-nov-2026: propuesta P2, en todas las páginas de C). Un solo
// recuadro con las tres formas una junto a otra (Tarjeta con Visa y Mastercard, PayPal con su logo y Transferencia con
// el celular que manda dinero), todas con la misma letra chica para que quepan. Abajo, en verde, los meses sin
// intereses (solo si la sección trae «months_text»: la Mini, la XXL y los accesorios no tienen), el botón de WhatsApp
// para pagar por transferencia y la factura.

import type { PropsSeccion } from "../registro";
import { texto } from "@/lib/contenido";
import { LogoMastercard, LogoPaypal, LogoVisa } from "@/components/pago/Iconos";
import { TRANSFERENCIA_ELEGIDA } from "@/components/pago/iconos-transferencia";
import { conMensaje, textoVersion, tx } from "../landing/datos";
import { formato } from "../landing/formato";
import { IconoWhatsapp } from "../landing/piezas";
import { BOTON_WHATSAPP_C, claseFondoC, Etiqueta, TITULO_C } from "./comun";

function IconoForma({ id }: { id: string }) {
  if (id.includes("paypal")) return <LogoPaypal className="text-[17px]" />;
  if (id.includes("transfer")) return <TRANSFERENCIA_ELEGIDA.Icono className="h-8 w-8 text-(--c-tinta)" />;
  return (
    <span className="flex gap-1">
      <LogoVisa className="h-7 w-10" />
      <LogoMastercard className="h-7 w-10" />
    </span>
  );
}

export function PagosC({ seccion }: PropsSeccion) {
  const a = seccion.ajustes;
  const fondo = texto(a, "fondo") || "blanco";
  const formas = seccion.bloques.filter((b) => b.tipo === "method" && texto(b.ajustes, "heading"));
  const whatsapp = texto(a, "whatsapp_link");
  return (
    <section data-seccion="c-pagos" aria-labelledby={`titulo-${seccion.id}`} className={`${claseFondoC(fondo)} py-8 md:py-14`}>
      <div className="marco-version max-w-[880px]">
        <Etiqueta>{formato(textoVersion(a, "subheading"))}</Etiqueta>
        <h2 id={`titulo-${seccion.id}`} className={`${TITULO_C} titulo-c`}>
          {formato(textoVersion(a, "heading"))}
        </h2>
        <div className="mt-5 rounded-3xl border-2 border-(--c-linea) bg-white p-4 md:p-6">
          <ul className="m-0 grid list-none grid-cols-3 gap-2 p-0 md:gap-4">
            {formas.map((b) => (
              <li key={b.id} data-pieza={b.id} className="flex flex-col items-center gap-2 rounded-2xl bg-(--c-fondo) px-1 py-3.5 text-center">
                <span className="flex h-8 items-center">
                  <IconoForma id={b.id} />
                </span>
                <span className="text-[13px] leading-tight font-semibold text-(--c-titulo) min-[400px]:text-[14px] md:text-[17px]">{textoVersion(b.ajustes, "heading")}</span>
              </li>
            ))}
          </ul>
          {texto(a, "months_text") && <p className="m-0 mt-4 text-center text-[17px] font-semibold text-[#14532d]">{formato(textoVersion(a, "months_text"))}</p>}
          {whatsapp && (
            <a
              href={conMensaje(whatsapp, tx(a, "whatsapp_message", "Hola, quiero pagar mi compuerta por transferencia o depósito, ¿me pasan los datos?"))}
              target="_blank"
              rel="noopener noreferrer"
              data-evento="toca_whatsapp"
              className={`${BOTON_WHATSAPP_C} mt-4 sm:w-full`}
            >
              <IconoWhatsapp className="size-6" />
              {tx(a, "whatsapp_text", "Pagar por transferencia o depósito")}
            </a>
          )}
        </div>
        {texto(a, "invoice_text") && <p className="m-0 mt-3 text-[17px] text-(--c-suave)">{textoVersion(a, "invoice_text")}</p>}
      </div>
    </section>
  );
}
