// Sección «e-premios»: los reconocimientos de Diluvium. Desde el 8-dic-2026 (dueño: la portada de E, nueva y distinta
// de C y D; antes era PremiosCD con el estilo de D) son tarjetas cortas que se pasan de lado con el dedo en el celular
// (se asoma la siguiente; así la parte no ocupa 6 pantallas) y 3 por renglón en la computadora. Piezas «award»: foto,
// título y texto; la que trae «video» (Shark Tank) abre su ventana con el video al tocarla (VentanaSharkTank).

import Image from "next/image";
import type { PropsSeccion } from "../registro";
import { texto } from "@/lib/contenido";
import { estiloFoto, marcaEditar } from "@/lib/mapa";
import { formatoE as formato } from "./formatoE";
import { VentanaSharkTank } from "../landing/VentanaSharkTank";
import { claseFondoE, rellenarE, TituloE } from "./comun";

export function PremiosE({ seccion }: PropsSeccion) {
  const a = seccion.ajustes;
  const t = (clave: string) => rellenarE(texto(a, clave));
  const premios = seccion.bloques.filter((b) => b.tipo === "award" && texto(b.ajustes, "heading"));
  return (
    <section data-seccion={seccion.tipo} id="premios" aria-labelledby={`titulo-${seccion.id}`} className={`${claseFondoE(texto(a, "fondo") || "gris")} scroll-mt-[88px] py-12 md:py-20`}>
      <div className="marco-version">
        <div className="max-w-[720px]">
          <TituloE id={`titulo-${seccion.id}`}>{formato(t("heading"))}</TituloE>
          {texto(a, "text") && <p className="m-0 mt-4 text-[19px] leading-[1.6]">{formato(t("text"))}</p>}
        </div>
      </div>
      <div className="marco-version max-md:px-0">
        <ul className="m-0 mt-7 flex list-none snap-x snap-mandatory gap-3.5 overflow-x-auto scroll-px-4 px-4 pb-2 [scrollbar-width:none] md:grid md:grid-cols-2 md:gap-5 md:overflow-visible md:px-0 lg:grid-cols-3">
          {premios.map((b) => {
            const ba = b.ajustes;
            const foto = texto(ba, "image");
            const video = texto(ba, "video");
            const titulo = rellenarE(texto(ba, "heading"));
            const tarjeta = (
              <>
                <div className="relative aspect-[16/10] overflow-hidden bg-[#e6eaef]">
                  {foto && <Image src={foto} alt={texto(ba, "alt")} fill sizes="(min-width: 1024px) 400px, (min-width: 768px) 50vw, 72vw" className="object-cover" style={estiloFoto(ba)} {...marcaEditar(seccion.id, b.id, "image")} />}
                  {video && (
                    <span aria-hidden="true" className="absolute top-1/2 left-1/2 flex size-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-[#0b2545] shadow-[0_8px_24px_rgba(0,0,0,0.35)]">
                      <svg viewBox="0 0 24 24" className="ml-0.5 size-6" fill="currentColor">
                        <path d="M7 4.5v15l12-7.5z" />
                      </svg>
                    </span>
                  )}
                </div>
                <div className="flex flex-1 gap-3 p-4">
                  <span aria-hidden="true" className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-full bg-[#fff4d1] text-[#7a5200]">
                    <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0zM7 6H4v2a3 3 0 0 0 3 3M17 6h3v2a3 3 0 0 1-3 3" />
                    </svg>
                  </span>
                  <div className="min-w-0">
                    <h3 className="m-0 font-titulo text-[18px] leading-tight font-bold text-[#0b2545]">{formato(titulo)}</h3>
                    {texto(ba, "text") && <p className="m-0 mt-1 text-[16px] leading-[1.4] text-[#4a5568]">{formato(rellenarE(texto(ba, "text")))}</p>}
                  </div>
                </div>
              </>
            );
            const clase = "flex h-full w-full flex-col overflow-hidden rounded-2xl bg-white text-left shadow-[0_12px_30px_-22px_rgba(11,37,69,0.55)] ring-1 ring-[#dde2e8]";
            return (
              <li key={b.id} id={b.id.replace(/_/g, "-")} data-pieza={b.id} className="w-[72%] shrink-0 snap-start md:w-auto">
                {video ? (
                  <VentanaSharkTank className={`${clase} cursor-pointer border-0 p-0`} etiqueta={titulo} titulo={titulo} video={video} reproducir>
                    {tarjeta}
                  </VentanaSharkTank>
                ) : (
                  <div className={clase}>{tarjeta}</div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
