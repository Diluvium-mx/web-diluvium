// Sección «e-fundador»: quién está detrás de Diluvium (investigación, portada › 10; Cialdini, unidad y autoridad). Desde
// el 8-dic-2026 (dueño: la portada de E, nueva y distinta de C y D; el sello de Shark Tank sale de la primera pantalla,
// Mapa 33). Ese mismo día el dueño quitó también la tarjeta grande de Shark Tank de aquí (Mapa 134): basta con la de
// premios (Mapa 318). Las claves «shark_…» se quedan en los datos, sin uso.
//   - La historia corta como nota del equipo («text», con su firma «signature») y el enlace a toda la historia en
//     Nosotros («link»). Con «image_cutout» el empleado recortado y sin fondo se asoma sobre el recuadro de la historia.
// En la computadora la historia va a la izquierda.

import Image from "next/image";
import type { PropsSeccion } from "../registro";
import { texto } from "@/lib/contenido";
import { estiloFoto, marcaEditar } from "@/lib/mapa";
import { medidasImagen } from "../ImagenBanner";
import { tx } from "../landing/datos";
import { formatoE as formato } from "./formatoE";
import { claseFondoE, rellenarE, TituloE } from "./comun";

export function FundadorE({ seccion }: PropsSeccion) {
  const a = seccion.ajustes;
  const t = (clave: string) => rellenarE(texto(a, clave));
  const foto = texto(a, "image");
  const recorte = foto && a.image_cutout === true;
  const parrafos = t("text").split(/\n\s*\n/).filter(Boolean);
  const m = recorte ? medidasImagen(foto) : null;
  return (
    <section data-seccion={seccion.tipo} id={seccion.id} aria-labelledby={`titulo-${seccion.id}`} className={`${claseFondoE(texto(a, "fondo") || "blanco")} py-12 md:py-20`}>
      <div className="marco-version grid gap-8 lg:grid-cols-2 lg:items-center lg:gap-14">
        <div className="lg:order-2">
          <TituloE id={`titulo-${seccion.id}`}>{formato(t("heading"))}</TituloE>
          {texto(a, "link") && (
            <a href={texto(a, "link")} className="mt-5 inline-flex min-h-12 items-center gap-2 text-[18px] font-semibold text-[#0b2545] underline decoration-[#1d6fbf] decoration-[3px] underline-offset-4">
              {tx(a, "link_text", "Conozca toda nuestra historia")}
              <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
          )}
        </div>
        <div className="lg:order-1">
          {recorte && m && (
            <div className="relative z-10 mx-auto w-[78%] max-w-[420px]">
              <Image src={foto} alt={texto(a, "alt")} width={m.ancho} height={m.alto} sizes="(min-width: 1024px) 420px, 78vw" className="block h-auto w-full [filter:drop-shadow(0_5px_4px_rgba(15,39,71,0.22))_drop-shadow(0_12px_14px_rgba(15,39,71,0.07))]" {...marcaEditar(seccion.id, "", "image")} />
            </div>
          )}
          {!recorte && foto && (
            <div className="relative mb-5 aspect-[4/3] overflow-hidden rounded-2xl bg-[#e6eaef]">
              <Image src={foto} alt={texto(a, "alt")} fill sizes="(min-width: 1024px) 560px, calc(100vw - 32px)" className="object-cover" style={estiloFoto(a)} {...marcaEditar(seccion.id, "", "image")} />
            </div>
          )}
          <blockquote className="relative m-0 rounded-3xl bg-[#0b2545] px-6 pt-10 pb-7 text-white md:px-9 md:pt-12 md:pb-9">
            <span aria-hidden="true" className="absolute top-3 left-5 font-titulo text-[72px] leading-none font-extrabold text-[#ffc83d]">
              “
            </span>
            {parrafos.map((p, i) => (
              <p key={i} className={`m-0 text-[19px] leading-[1.6] text-white/95 ${i ? "mt-3" : ""}`}>
                {formato(p)}
              </p>
            ))}
            {texto(a, "signature") && <footer className="mt-5 font-titulo text-[19px] font-bold whitespace-pre-line text-[#ffc83d]">{t("signature").replace(/^-\s*/, "")}</footer>}
          </blockquote>
        </div>
      </div>
    </section>
  );
}
