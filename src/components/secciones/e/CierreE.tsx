// Sección «e-cierre»: el último empujón, con la urgencia que sí es real (la temporada de lluvias; decisión del dueño,
// 1-dic-2026: nada de urgencia de precio). Desde el 8-dic-2026 (dueño: E nueva y distinta de C y D) la foto de la
// compuerta puesta («image») ocupa todo el ancho con un velo azul marino, y encima, al centro, el título, el texto, los
// datos con su ícono (piezas «chip», en fila) y dos botones: ver la compuerta (o elegir el tamaño, en la ficha) y
// WhatsApp. Sin foto, la franja azul marino sola.

import Image from "next/image";
import type { PropsSeccion } from "../registro";
import { texto } from "@/lib/contenido";
import { estiloFoto, marcaEditar } from "@/lib/mapa";
import { conMensaje, tx } from "../landing/datos";
import { formatoE as formato } from "./formatoE";
import { IconoWhatsapp } from "../landing/piezas";
import { BOTON_E, BOTON_E_WHATSAPP, IconoE, rellenarE, TituloE } from "./comun";

export function CierreE({ seccion }: PropsSeccion) {
  const a = seccion.ajustes;
  const t = (clave: string) => rellenarE(texto(a, clave));
  const foto = texto(a, "image");
  const whatsapp = texto(a, "whatsapp_link");
  const chips = seccion.bloques.filter((b) => b.tipo === "chip" && texto(b.ajustes, "text"));
  return (
    <section data-seccion={seccion.tipo} aria-labelledby={`titulo-${seccion.id}`} className="fondo-oscuro relative bg-[#0b2545] text-white">
      {foto && (
        <>
          <Image src={foto} alt={texto(a, "alt")} fill sizes="100vw" className="-z-10 object-cover [mask-image:linear-gradient(180deg,transparent,#000_22%,#000_78%,transparent)]" style={estiloFoto(a)} {...marcaEditar(seccion.id, "", "image")} />
          {/* La foto se desvanece arriba y abajo en el azul del fondo: sin corte con lo de arriba y lo de abajo (dueño, 10-dic-2026). */}
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[#0b2545]/70 [mask-image:linear-gradient(180deg,transparent,#000_22%,#000_78%,transparent)]" />
        </>
      )}
      <div className="marco-version relative flex flex-col items-center pt-24 pb-16 text-center md:pt-32 md:pb-24">
        <div className="max-w-[760px]">
          <TituloE id={`titulo-${seccion.id}`} oscuro centrado>
            {formato(t("heading"))}
          </TituloE>
          {texto(a, "text") && <p className="m-0 mx-auto mt-4 max-w-[620px] text-[19px] leading-[1.6] text-white/90">{formato(t("text"))}</p>}
        </div>
        {chips.length > 0 && (
          <ul className="m-0 mt-7 grid w-full max-w-[760px] list-none grid-cols-3 gap-2 p-0 md:gap-4">
            {chips.map((b) => (
              <li key={b.id} data-pieza={b.id} className="flex flex-col items-center gap-2 rounded-2xl bg-white/[0.08] px-2 py-3.5 ring-1 ring-white/15 md:flex-row md:justify-center md:gap-3 md:px-4">
                <IconoE nombre={texto(b.ajustes, "icon") || "palomita"} className="size-7 shrink-0 text-[#ffc83d]" />
                <span className="text-[14px] leading-tight font-semibold md:text-[16px]">{rellenarE(texto(b.ajustes, "text"))}</span>
              </li>
            ))}
          </ul>
        )}
        <div className="mt-8 grid w-full max-w-[420px] gap-3 sm:flex sm:max-w-none sm:flex-wrap sm:justify-center">
          <a href={tx(a, "button_link", "/products/compuerta-anti-inundaciones")} data-evento="boton_cierre" className={BOTON_E}>
            {tx(a, "button_text", "Evite inundaciones")}
          </a>
          {whatsapp && (
            <a href={conMensaje(whatsapp, tx(a, "whatsapp_message", "Hola, tengo una duda antes de comprar la compuerta, ¿me pueden ayudar?"))} target="_blank" rel="noopener noreferrer" data-evento="toca_whatsapp" className={BOTON_E_WHATSAPP}>
              <IconoWhatsapp className="size-6" />
              {tx(a, "whatsapp_text", "Pregúntenos por WhatsApp")}
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
