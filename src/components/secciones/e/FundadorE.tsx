// Sección «e-fundador»: hecha en Los Mochis (investigación, portada › 10; Cialdini, unidad y autoridad). La historia corta
// como nota del equipo, con la foto del taller u oficina («image»), su firma («signature»), el sello de Shark Tank que
// abre su ventana (VentanaSharkTank; «shark_video», «shark_image») y el enlace a toda la historia en Nosotros. Toma la
// historia y las fotos que ya están en Nosotros (decisión del dueño, 1-dic-2026).

import Image from "next/image";
import type { PropsSeccion } from "../registro";
import { texto } from "@/lib/contenido";
import { estiloFoto, marcaEditar } from "@/lib/mapa";
import { tx } from "../landing/datos";
import { formato } from "../landing/formato";
import { VentanaSharkTank } from "../landing/VentanaSharkTank";
import { BOTON_E_MARINO, claseFondoE, rellenarE, TituloE } from "./comun";

export function FundadorE({ seccion }: PropsSeccion) {
  const a = seccion.ajustes;
  const t = (clave: string) => rellenarE(texto(a, clave));
  const foto = texto(a, "image");
  const sharkVideo = texto(a, "shark_video");
  const sharkLogo = texto(a, "shark_logo");
  const parrafos = t("text").split(/\n\s*\n/).filter(Boolean);
  return (
    <section data-seccion={seccion.tipo} id={seccion.id} aria-labelledby={`titulo-${seccion.id}`} className={`${claseFondoE(texto(a, "fondo") || "blanco")} py-12 md:py-20`}>
      <div className="marco-version grid gap-7 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:items-center lg:gap-14">
        {foto && (
          <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-[#e6eaef]">
            <Image src={foto} alt={texto(a, "alt")} fill sizes="(min-width: 1024px) 560px, calc(100vw - 32px)" className="object-cover" style={estiloFoto(a)} {...marcaEditar(seccion.id, "", "image")} />
          </div>
        )}
        <div>
          <TituloE id={`titulo-${seccion.id}`}>{formato(t("heading"))}</TituloE>
          <div className="mt-5 rounded-xl border border-[#e8dcb8] bg-[#fffaeb] p-5 md:p-6">
            {parrafos.map((p, i) => (
              <p key={i} className={`m-0 text-[19px] leading-[1.6] text-[#1f2a37] ${i ? "mt-3" : ""}`}>
                {formato(p)}
              </p>
            ))}
            {texto(a, "signature") && <p className="m-0 mt-4 font-titulo text-[19px] font-semibold whitespace-pre-line text-[#0b2545]">{t("signature")}</p>}
          </div>
          <div className="mt-5 grid gap-3 sm:flex sm:flex-wrap sm:items-center">
            {sharkVideo && (
              <VentanaSharkTank
                className={`${BOTON_E_MARINO} gap-3`}
                etiqueta={t("shark_text")}
                titulo={tx(a, "shark_popup_title", "Shark Tank México")}
                foto={texto(a, "shark_image") || undefined}
                alt={texto(a, "shark_alt") || undefined}
                video={sharkVideo}
                cerrar={tx(a, "shark_close", "Seguir viendo la página")}
              >
                {sharkLogo && (
                  <span className="flex h-9 w-12 shrink-0 items-center justify-center rounded bg-white p-0.5">
                    <Image src={sharkLogo} alt="" width={160} height={128} className="h-full w-auto object-contain" />
                  </span>
                )}
                {t("shark_text")}
              </VentanaSharkTank>
            )}
            {texto(a, "link") && (
              <a href={texto(a, "link")} className="inline-flex min-h-12 items-center justify-center text-[18px] font-semibold text-[#0b2545] underline decoration-[#ffc83d] decoration-[3px] underline-offset-4">
                {tx(a, "link_text", "Conozca toda nuestra historia")}
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
