// Sección «d-cierre»: el último empujón. Una franja azul marino con la foto de la compuerta puesta a un lado, el título
// con su rayita amarilla, el texto, los datos con su ícono (piezas «chip») y dos botones: comprar y WhatsApp.
// Rediseño del 8-dic-2026: con «months» (los meses de lluvia, p. ej. «6,7,8,9,10») va un calendario del año con esos
// meses marcados en lugar de la foto, para cerrar la portada con la temporada de lluvias.

import Image from "next/image";
import type { PropsSeccion } from "../registro";
import { texto } from "@/lib/contenido";
import { estiloFoto, marcaEditar } from "@/lib/mapa";
import { conMensaje, textoVersion, tx } from "../landing/datos";
import { formato } from "../landing/formato";
import { IconoWhatsapp } from "../landing/piezas";
import { BOTON_D, BOTON_D_WHATSAPP, ChipsD, IconoD, TituloD } from "./comun";
import { AdornoD, fondoD } from "./fondos";

export function CierreD({ seccion }: PropsSeccion) {
  const a = seccion.ajustes;
  const foto = texto(a, "image");
  const whatsapp = texto(a, "whatsapp_link");
  const chips = seccion.bloques.filter((b) => b.tipo === "chip").map((b) => ({ id: b.id, icono: texto(b.ajustes, "icon"), texto: textoVersion(b.ajustes, "text") }));
  const lluvia = texto(a, "months")
    .split(",")
    .map((m) => Number(m.trim()))
    .filter((m) => m >= 1 && m <= 12);
  const nombres = tx(a, "month_names", "Ene,Feb,Mar,Abr,May,Jun,Jul,Ago,Sep,Oct,Nov,Dic").split(",");
  const calendario = lluvia.length > 0 && (
    <div className="rounded-2xl bg-white/[0.08] p-4 ring-1 ring-white/15 order-2 md:p-6">
      {texto(a, "calendar_heading") && (
        <p className="m-0 flex items-center gap-2.5 font-titulo text-[20px] font-bold text-white">
          <IconoD nombre="lluvia" className="size-7 text-[#ffc83d]" />
          {textoVersion(a, "calendar_heading")}
        </p>
      )}
      <ol className="m-0 mt-4 grid list-none grid-cols-4 gap-2 p-0 sm:grid-cols-6">
        {nombres.slice(0, 12).map((nombre, i) => {
          const llueve = lluvia.includes(i + 1);
          return (
            <li key={nombre} className={`flex min-h-[64px] flex-col items-center justify-center gap-1 rounded-xl font-titulo text-[18px] font-bold ${llueve ? "bg-[#ffc83d] text-[#0b2545] shadow-[0_8px_18px_-10px_rgba(255,200,61,0.9)]" : "bg-white/[0.06] text-white/60"}`}>
              {llueve && <IconoD nombre="lluvia" className="size-5" />}
              {nombre.trim()}
              {llueve && <span className="sr-only">{tx(a, "rain_label", "temporada de lluvias")}</span>}
            </li>
          );
        })}
      </ol>
      {texto(a, "calendar_text") && <p className="m-0 mt-4 text-[17px] leading-snug text-white/85">{formato(textoVersion(a, "calendar_text"))}</p>}
    </div>
  );
  return (
    <section data-seccion="d-cierre" aria-labelledby={`titulo-${seccion.id}`} className={fondoD(texto(a, "fondo") || "marino")}>
      <AdornoD a={a} lado="izquierda" base="marino" />
      <div className={`marco-version grid gap-8 py-8 md:py-12 ${foto || calendario ? "lg:grid-cols-2 lg:items-center lg:gap-14" : ""}`}>
        {calendario}
        {foto && !calendario && (
          <div className="relative aspect-[4/3] overflow-hidden rounded-xl lg:order-2">
            <Image src={foto} alt={texto(a, "alt")} fill sizes="(min-width: 1024px) 560px, calc(100vw - 32px)" className="object-cover" style={estiloFoto(a)} {...marcaEditar(seccion.id, "", "image")} />
          </div>
        )}
        <div>
          <TituloD id={`titulo-${seccion.id}`} oscuro>
            {formato(textoVersion(a, "heading"))}
          </TituloD>
          {texto(a, "text") && <p className="m-0 mt-4 text-[19px] leading-[1.6] text-white/90">{formato(textoVersion(a, "text"))}</p>}
          <ChipsD className="mt-5" datos={chips} oscuro />
          <div className="mt-7 grid gap-3 sm:flex sm:flex-wrap">
            <a href={tx(a, "button_link", "/products/compuerta-anti-inundaciones")} data-evento="boton_cierre" className={BOTON_D}>
              {tx(a, "button_text", "Comprar ahora")}
            </a>
            {whatsapp && (
              <a href={conMensaje(whatsapp, tx(a, "whatsapp_message", "Hola, tengo una duda antes de comprar, ¿me pueden ayudar?"))} target="_blank" rel="noopener noreferrer" data-evento="toca_whatsapp" className={BOTON_D_WHATSAPP}>
                <IconoWhatsapp className="size-6" />
                {tx(a, "whatsapp_text", "Pregúntenos por WhatsApp")}
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
