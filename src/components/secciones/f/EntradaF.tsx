// Sección «f-entrada»: la primera pantalla de F, como la de Bebbia (docs/estudio-bebbia.md › 3). Título enorme con una
// palabra en azul claro (==así==), dos pastillas (el precio con el de antes y los meses), una línea de lo que hace,
// la pastilla azul grande, «Mire cómo se pone su compuerta» (abre el video) y el pago protegido. A la derecha, la foto
// real con la compuerta recortada encima y la marca enorme y transparente detrás. Abajo, una pastilla con 2 datos
// (piezas «stat»: número y texto).

import Image from "next/image";
import type { PropsSeccion } from "../registro";
import { texto } from "@/lib/contenido";
import { estiloFoto, marcaEditar } from "@/lib/mapa";
import { tx } from "../landing/datos";
import { formato } from "../landing/formato";
import { BOTON_F, IconoF, rellenarF } from "./comun";
import { VentanaVideoF } from "./VentanaVideoF";

export function EntradaF({ seccion }: PropsSeccion) {
  const a = seccion.ajustes;
  const t = (clave: string) => rellenarF(texto(a, clave));
  const foto = texto(a, "image");
  const recorte = texto(a, "image_cutout");
  const datos = seccion.bloques.filter((b) => b.tipo === "stat" && texto(b.ajustes, "number"));
  return (
    <section data-seccion={seccion.tipo} aria-labelledby={`titulo-${seccion.id}`} className="relative overflow-hidden bg-gradient-to-b from-[#eef5ff] to-white text-[#1f2a37]">
      {texto(a, "watermark") && (
        <span aria-hidden="true" className="pointer-events-none absolute top-4 right-[-4%] font-titulo text-[clamp(90px,17vw,260px)] leading-none font-black tracking-[-0.04em] text-[#155eeb]/[0.06] select-none">
          {t("watermark")}
        </span>
      )}
      <div className="marco-version relative grid gap-7 pt-7 pb-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:items-center lg:gap-12 lg:pt-14 lg:pb-12">
        <div>
          <h1 id={`titulo-${seccion.id}`} className="m-0 font-titulo text-[40px] leading-[1.04] font-black tracking-[-0.015em] text-[#0b2545] md:text-[60px] [&_.text-boton]:text-[#2b8ce6]">
            {formato(t("heading"))}
          </h1>
          <div className="mt-5 flex flex-wrap gap-2">
            {texto(a, "chip_price") && (
              <span className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-[#ffd2cc] bg-[#fff3f1] px-3.5 text-[15px] font-bold text-[#c8321f]">
                <IconoF nombre="estrella" className="size-4" />
                {t("chip_price")}
                {texto(a, "chip_before") && <s className="font-normal text-[#c8321f]/70">{t("chip_before")}</s>}
              </span>
            )}
            {texto(a, "chip_months") && (
              <span className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-[#cfe0fa] bg-white px-3.5 text-[15px] font-semibold text-[#0b2545]">
                <IconoF nombre="pago" className="size-4 text-[#155eeb]" />
                {t("chip_months")}
              </span>
            )}
          </div>
          {texto(a, "text") && <p className="m-0 mt-4 max-w-[34em] text-[18px] leading-[1.55] md:text-[19px] [&_strong]:text-[#0b2545]">{formato(t("text"))}</p>}
          <a href={tx(a, "button_link", "/products/compuerta-anti-inundaciones")} data-evento="boton_portada" className={`${BOTON_F} mt-6 w-full sm:w-auto sm:min-w-[340px]`}>
            {tx(a, "button_text", "Elegir mi tamaño")}
          </a>
          <div className="mt-4">
            <VentanaVideoF video={texto(a, "video")} poster={texto(a, "video_poster")} texto={t("video_text")} detalle={t("video_detail")} cerrar={tx(a, "close_text", "Cerrar")} />
          </div>
          {(texto(a, "secure_text") || texto(a, "cards_text")) && (
            <p className="m-0 mt-3 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-[15px] text-[#5b6b80]">
              {texto(a, "secure_text") && (
                <span className="inline-flex items-center gap-1.5">
                  <IconoF nombre="candado" className="size-4" />
                  {t("secure_text")}
                </span>
              )}
              {texto(a, "cards_text") && (
                <span className="inline-flex items-center gap-1.5">
                  <IconoF nombre="pago" className="size-4" />
                  {t("cards_text")}
                </span>
              )}
            </p>
          )}
        </div>
        {foto && (
          <div className="relative mx-auto w-full max-w-[560px] pb-6 lg:pb-0">
            <div className="relative aspect-[4/3.4] overflow-hidden rounded-[32px] bg-[#dfe9f6] shadow-[0_30px_60px_-30px_rgba(11,37,69,0.45)]">
              <Image src={foto} alt={texto(a, "alt")} fill priority sizes="(min-width: 1024px) 560px, calc(100vw - 32px)" className="object-cover" style={estiloFoto(a)} {...marcaEditar(seccion.id, "", "image")} />
            </div>
            {recorte && (
              <div className="absolute bottom-0 left-[-4%] w-[42%] drop-shadow-[0_18px_22px_rgba(11,37,69,0.35)] lg:bottom-[-6%] lg:left-[-8%]">
                <Image src={recorte} alt={texto(a, "alt_cutout")} width={600} height={600} sizes="240px" className="h-auto w-full" {...marcaEditar(seccion.id, "", "image_cutout")} />
              </div>
            )}
            {texto(a, "badge") && (
              <span className="absolute top-4 right-4 rounded-2xl bg-white/95 px-3.5 py-2 text-[15px] leading-tight font-bold text-[#0b2545] shadow-md">
                {formato(t("badge"))}
              </span>
            )}
          </div>
        )}
      </div>
      {datos.length > 0 && (
        <div className="marco-version relative pb-10 lg:pb-14">
          <ul className="m-0 mx-auto flex w-fit max-w-full list-none flex-wrap items-center justify-center gap-x-6 gap-y-3 rounded-[28px] bg-white px-6 py-3.5 shadow-[0_14px_40px_-20px_rgba(11,37,69,0.35)] sm:rounded-full sm:px-8">
            {datos.map((b, i) => (
              <li key={b.id} data-pieza={b.id} className={`flex items-center gap-3 ${i > 0 ? "sm:border-l sm:border-[#e3ebf6] sm:pl-6" : ""}`}>
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#eef5ff] text-[#155eeb]">
                  <IconoF nombre={texto(b.ajustes, "icon") || "estrella"} className="size-5" />
                </span>
                <span className="leading-tight">
                  <strong className="block font-titulo text-[24px] font-black text-[#0b2545]">{rellenarF(texto(b.ajustes, "number"))}</strong>
                  <span className="text-[15px] text-[#5b6b80]">{rellenarF(texto(b.ajustes, "text"))}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
