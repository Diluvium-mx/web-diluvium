// Sección «c-cierre»: el último empujón. Una tarjeta azul marino (letra blanca: contraste alto) con un escudo grande de
// garantía («seal_title», 8-dic-2026), el título, el botón de comprar y, si trae enlace, el WhatsApp.
// Si la sección trae foto («image», dueño 27-nov-2026: en el Producto de C, A1-P-134, una foto nueva de la compuerta ante
// una lluvia fuerte), la foto va en lugar del sello: arriba de la tarjeta en el celular y a la derecha en la computadora,
// fundida con el azul de la tarjeta.

import Image from "next/image";

import type { PropsSeccion } from "../registro";
import { texto } from "@/lib/contenido";
import { estiloFoto, marcaEditar } from "@/lib/mapa";
import { textoVersion, tx } from "../landing/datos";
import { formato } from "../landing/formato";
import { IconoWhatsapp } from "../landing/piezas";
import { BOTON_C } from "./comun";

export function CierreC({ seccion }: PropsSeccion) {
  const a = seccion.ajustes;
  const sello = tx(a, "seal_title", "Garantía en todos los productos");
  const whatsapp = texto(a, "whatsapp_link");
  const foto = texto(a, "image");
  return (
    <section data-seccion="c-cierre" aria-labelledby={`titulo-${seccion.id}`} className="bg-(--c-fondo) px-4 py-8 md:py-14">
      <div className={`relative mx-auto max-w-[1100px] overflow-hidden rounded-[32px] bg-[radial-gradient(circle_at_80%_0%,var(--c-acento-hondo),var(--c-tinta)_60%)] px-6 pb-10 text-center text-white md:px-16 md:pt-16 md:pb-14 md:text-left ${foto ? "pt-0" : "pt-56"}`}>
        {foto ? (
          // La foto se desvanece hacia el azul de la tarjeta (dueño, 8-dic-2026: sin que se vea el corte entre la foto y el
          // recuadro): abajo en el celular y a la izquierda en la computadora.
          <div className="relative -mx-6 -mb-6 aspect-[4/3] [mask-image:linear-gradient(to_bottom,#000_50%,transparent_100%)] md:absolute md:inset-y-0 md:right-0 md:mx-0 md:mb-0 md:aspect-auto md:w-[46%] md:[mask-image:linear-gradient(to_left,#000_45%,transparent_100%)]">
            <Image src={foto} alt={texto(a, "alt")} fill sizes="(min-width: 768px) 500px, 100vw" className="object-cover" style={estiloFoto(a)} {...marcaEditar(seccion.id, "", "image")} />
          </div>
        ) : (
        // Ícono grande de escudo con palomita y «1 año de garantía» abajo, derecho (dueño, 8-dic-2026: nada de emoji ni
        // de texto dando vuelta en círculo, que no se entiende).
        <div className="absolute top-6 left-1/2 flex -translate-x-1/2 flex-col items-center md:top-1/2 md:right-14 md:left-auto md:-translate-y-1/2 md:translate-x-0">
          <svg viewBox="0 0 64 72" className="h-24 w-auto md:h-36" aria-hidden="true">
            <path d="M32 3 L59 13 V35 C59 52 47 63 32 69 C17 63 5 52 5 35 V13 Z" fill="#f8a01d" />
            <path d="M32 9 L53 17 V35 C53 48.5 44 57.5 32 62.5 C20 57.5 11 48.5 11 35 V17 Z" fill="none" stroke="#fff" strokeOpacity="0.55" strokeWidth="2" />
            <path d="M21 36 L29 44 L44 27" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          {/* Dueño, 11-dic-2026 (538): «1 año de garantía en todos los productos» en dos renglones parejos y centrados bajo el escudo. */}
          <span className="mt-2 max-w-[13rem] text-center font-titulo text-[20px] leading-[1.15] font-bold text-balance text-white md:max-w-[15rem] md:text-[23px]">{sello}</span>
        </div>
        )}
        <div className="relative md:max-w-[34rem]">
          <h2 id={`titulo-${seccion.id}`} className="titulo-version m-0 text-[32px] md:text-[46px]">
            {formato(textoVersion(a, "heading"))}
          </h2>
          {texto(a, "text") && <p className="m-0 mt-3 text-[19px] leading-[1.6] text-white">{formato(textoVersion(a, "text"))}</p>}
          <div className="mt-7 grid gap-3 md:flex md:items-center md:gap-6">
            <a href={tx(a, "button_link", "/products/compuerta-anti-inundaciones")} data-evento="boton_cierre" className={BOTON_C}>
              {tx(a, "button_text", "Proteger mi casa")}
            </a>
            {whatsapp && (
              <a href={whatsapp} target="_blank" rel="noopener noreferrer" data-evento="toca_whatsapp" className="inline-flex min-h-11 items-center justify-center gap-2 min-h-12 text-[18px] font-semibold text-white underline underline-offset-4">
                <IconoWhatsapp className="size-5 text-[#4ade80]" />
                {tx(a, "whatsapp_text", "Pregúntenos por WhatsApp")}
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
