// Sección «e-fundador»: quién está detrás de Diluvium (investigación, portada › 10; Cialdini, unidad y autoridad). Desde
// el 8-dic-2026 (dueño: la portada de E, nueva y distinta de C y D; el sello de Shark Tank sale de la primera pantalla,
// Mapa 33, y vive aquí) la parte tiene dos lados:
//   - Shark Tank en grande: la foto del programa («shark_image») como la de un video, con el botón de reproducir, el
//     logo («shark_logo») y «shark_text». Al tocarla abre su ventana con el video (VentanaSharkTank, «shark_video»).
//   - La historia corta como nota del equipo («text», con su firma «signature») y el enlace a toda la historia en
//     Nosotros («link»). Con «image_cutout» el empleado recortado y sin fondo se asoma sobre el recuadro de la historia.
// En el celular va el título, Shark Tank y luego la historia; en la computadora, la historia a la izquierda.

import Image from "next/image";
import type { PropsSeccion } from "../registro";
import { texto } from "@/lib/contenido";
import { estiloFoto, marcaEditar } from "@/lib/mapa";
import { medidasImagen } from "../ImagenBanner";
import { tx } from "../landing/datos";
import { formatoE as formato } from "./formatoE";
import { VentanaSharkTank } from "../landing/VentanaSharkTank";
import { claseFondoE, rellenarE, TituloE } from "./comun";

export function FundadorE({ seccion }: PropsSeccion) {
  const a = seccion.ajustes;
  const t = (clave: string) => rellenarE(texto(a, clave));
  const foto = texto(a, "image");
  const recorte = foto && a.image_cutout === true;
  const sharkVideo = texto(a, "shark_video");
  const sharkLogo = texto(a, "shark_logo");
  const sharkFoto = texto(a, "shark_image");
  const parrafos = t("text").split(/\n\s*\n/).filter(Boolean);
  const m = recorte ? medidasImagen(foto) : null;
  return (
    <section data-seccion={seccion.tipo} id={seccion.id} aria-labelledby={`titulo-${seccion.id}`} className={`${claseFondoE(texto(a, "fondo") || "blanco")} py-12 md:py-20`}>
      <div className="marco-version grid gap-8 lg:grid-cols-2 lg:items-center lg:gap-14">
        <div className="lg:order-2">
          <TituloE id={`titulo-${seccion.id}`}>{formato(t("heading"))}</TituloE>
          {sharkVideo && (
            <VentanaSharkTank
              className="group relative mt-6 block aspect-[16/10] w-full cursor-pointer overflow-hidden rounded-2xl border-0 bg-[#0b2545] p-0 text-left shadow-[0_24px_50px_-30px_rgba(11,37,69,0.8)]"
              etiqueta={t("shark_text")}
              titulo={tx(a, "shark_popup_title", "Shark Tank México")}
              // Dueño, 8-dic-2026: la ventana sin foto, solo el video de YouTube, que empieza al tocar.
              video={sharkVideo}
              reproducir
              cerrar={tx(a, "shark_close", "Seguir viendo la página")}
            >
              {sharkFoto && <Image src={sharkFoto} alt={texto(a, "shark_alt")} fill sizes="(min-width: 1024px) 560px, calc(100vw - 32px)" className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]" />}
              <span aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-[#0b2545] via-[#0b2545]/30 to-transparent" />
              <span aria-hidden="true" className="absolute top-1/2 left-1/2 flex size-[72px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-[#0b2545] shadow-[0_10px_30px_rgba(0,0,0,0.4)] transition-transform group-hover:scale-110">
                <svg viewBox="0 0 24 24" className="ml-1 size-8" fill="currentColor">
                  <path d="M7 4.5v15l12-7.5z" />
                </svg>
              </span>
              <span className="absolute inset-x-0 bottom-0 flex items-center gap-3 p-4 md:p-5">
                {sharkLogo && (
                  <span className="flex h-11 w-14 shrink-0 items-center justify-center rounded-lg bg-white p-1">
                    <Image src={sharkLogo} alt="" width={160} height={128} className="h-full w-auto object-contain" />
                  </span>
                )}
                <span className="font-titulo text-[19px] leading-tight font-bold text-white md:text-[22px]">{t("shark_text")}</span>
              </span>
            </VentanaSharkTank>
          )}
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
