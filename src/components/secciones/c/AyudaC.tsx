// Sección «c-ayuda»: «Te atiende una persona». La foto del equipo, quiénes somos y dos botones grandes: WhatsApp y
// llamar. Para el cliente de 40-60 años, saber que hay alguien del otro lado quita el miedo a comprar en línea.
// Con «image_cutout» (dueño, 1-dic-2026): la foto es un empleado recortado y sin fondo que se asoma sobre el borde del
// recuadro claro con los antebrazos apoyados, como en la página de contacto de la tienda de hoy. La orilla de abajo de
// la foto es la línea de los antebrazos y cae justo en el borde de arriba del recuadro, como un mostrador: el cuerpo
// queda detrás y no se ve el corte recto (dueño, 1-dic-2026). La sombra de los brazos sobre el recuadro y la orilla con
// algo de fondo hacen que la persona y el recuadro se sientan una sola pieza.
// Desde el 7-dic-2026 (revisión de portada y ficha, A1-I6) en la portada es la historia de Los Mochis: el texto en
// párrafos (un renglón en blanco los separa), el sello de Shark Tank («shark_video») y un renglón con las tiendas donde
// también estamos («stores_text» con «meli_link» y «amazon_link»).

import Image from "next/image";
import type { PropsSeccion } from "../registro";
import { texto } from "@/lib/contenido";
import { estiloFoto, marcaEditar } from "@/lib/mapa";
import { conMensaje, textoVersion, tx } from "../landing/datos";
import { formato } from "../landing/formato";
import { IconoWhatsapp } from "../landing/piezas";
import { medidasImagen } from "../ImagenBanner";
import { BOTON_C_SEC, BOTON_WHATSAPP_C, claseFondoC, Etiqueta, IconoTelefono, TITULO_C } from "./comun";
import { SelloSharkC } from "./SelloSharkC";

export function AyudaC({ seccion }: PropsSeccion) {
  const a = seccion.ajustes;
  const fondo = texto(a, "fondo") || "blanco";
  const foto = texto(a, "image");
  const whatsapp = texto(a, "whatsapp_link");
  const telefono = texto(a, "phone_link");
  const textos = (
    <>
      <Etiqueta>{formato(textoVersion(a, "subheading"))}</Etiqueta>
      <h2 id={`titulo-${seccion.id}`} className={`${TITULO_C} titulo-c`}>
        {formato(textoVersion(a, "heading"))}
      </h2>
      {/* Un renglón en blanco en el texto separa los párrafos (la historia de Los Mochis). */}
      {textoVersion(a, "text")
        .split(/\n\s*\n/)
        .filter((p) => p.trim())
        .map((p, i) => (
          <p key={i} className="m-0 mt-3 text-[19px] leading-[1.6]">
            {formato(p.trim())}
          </p>
        ))}
      <SelloSharkC a={a} className="mt-3" />
      {texto(a, "stores_text") && (
        <p className="m-0 mt-3 text-[18px] leading-[1.6]">
          {textoVersion(a, "stores_text")}{" "}
          {texto(a, "meli_link") && (
            <a href={texto(a, "meli_link")} target="_blank" rel="noopener noreferrer" className="font-semibold text-(--c-tinta) underline decoration-boton decoration-2 underline-offset-4">
              {tx(a, "meli_text", "Mercado Libre")}
            </a>
          )}
          {texto(a, "meli_link") && texto(a, "amazon_link") && " y "}
          {texto(a, "amazon_link") && (
            <a href={texto(a, "amazon_link")} target="_blank" rel="noopener noreferrer" className="font-semibold text-(--c-tinta) underline decoration-boton decoration-2 underline-offset-4">
              {tx(a, "amazon_text", "Amazon")}
            </a>
          )}
          {tx(a, "stores_end", ".")}
        </p>
      )}
      <div className="mt-6 grid gap-3">
        {whatsapp && (
          <a href={conMensaje(whatsapp, tx(a, "whatsapp_message", "Hola, quiero hablar con alguien de Diluvium, ¿me pueden atender?"))} target="_blank" rel="noopener noreferrer" data-evento="toca_whatsapp" className={BOTON_WHATSAPP_C}>
            <IconoWhatsapp className="size-6" />
            {tx(a, "whatsapp_text", "Escríbanos por WhatsApp")}
          </a>
        )}
        {telefono && (
          <a href={telefono} data-evento="toca_telefono" className={BOTON_C_SEC}>
            <IconoTelefono />
            {tx(a, "phone_text", "Llámenos al (668) 241 9579")}
          </a>
        )}
      </div>
    </>
  );
  if (foto && a.image_cutout === true) {
    const m = medidasImagen(foto);
    return (
      <section data-seccion="c-ayuda" id="ayuda" aria-labelledby={`titulo-${seccion.id}`} className={`${claseFondoC(fondo)} pt-6 pb-8 md:pt-10 md:pb-14`}>
        <div className="marco-version">
          <div className="mx-auto max-w-[680px]">
            {/* Más grande desde el 8-dic-2026 (dueño): casi todo el ancho del recuadro en el celular y 580 px en la
                computadora (antes 88 % y 440 px); los brazos quedan dentro de las esquinas redondas. */}
            <div className="mx-auto w-[96%] max-w-[580px]">
              <div className="relative z-10">
                {/* La sombra sigue la forma de los brazos y cae sobre el recuadro, como si se recargara en él. */}
                <Image src={foto} alt={texto(a, "alt")} width={m.ancho} height={m.alto} sizes="(min-width: 640px) 580px, 92vw" className="block h-auto w-full [filter:drop-shadow(0_5px_4px_rgba(15,39,71,0.22))_drop-shadow(0_12px_14px_rgba(15,39,71,0.07))]" {...marcaEditar(seccion.id, "", "image")} />
              </div>
            </div>
            <div className={`relative overflow-hidden rounded-3xl ${fondo === "blanco" ? "bg-(--c-fondo)" : "bg-white"} px-5 pt-9 pb-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_22px_44px_-26px_rgba(15,39,71,0.38)] ring-1 ring-(--c-linea) md:px-10 md:pt-11 md:pb-10`}>
              {/* Orilla del «mostrador»: un poco más oscura arriba, donde se apoya, y se aclara hacia abajo. */}
              <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-linear-to-b from-[rgba(15,39,71,0.07)] to-transparent" />
              <div className="relative">{textos}</div>
            </div>
          </div>
        </div>
      </section>
    );
  }
  return (
    <section data-seccion="c-ayuda" id="ayuda" aria-labelledby={`titulo-${seccion.id}`} className={`${claseFondoC(fondo)} py-8 md:py-14`}>
      <div className="marco-version grid gap-7 lg:grid-cols-2 lg:items-center lg:gap-16">
        {foto && (
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl">
            <Image src={foto} alt={texto(a, "alt")} fill sizes="(min-width: 1024px) 600px, calc(100vw - 32px)" className="object-cover" style={estiloFoto(a)} {...marcaEditar(seccion.id, "", "image")} />
          </div>
        )}
        <div>{textos}</div>
      </div>
    </section>
  );
}
