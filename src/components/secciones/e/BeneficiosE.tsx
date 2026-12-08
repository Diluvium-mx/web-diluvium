// Sección «e-beneficios»: de 3 a 5 beneficios, cada uno con su imagen y su prueba (investigación, producto › 8; Joanna
// Wiebe: una prueba por cada beneficio; Harry Dry: que se pueda imaginar y comprobar). Piezas «benefit»: foto, título,
// texto y la prueba en un texto («proof_text»). Dueño, 4-dic-2026: sin reseñas en esta parte, y con «video» (YouTube)
// el video se ve ahí mismo en lugar de la foto (Shark Tank).

import Image from "next/image";
import type { PropsSeccion } from "../registro";
import { texto } from "@/lib/contenido";
import { estiloFoto, marcaEditar } from "@/lib/mapa";
import { formatoE as formato } from "./formatoE";
import { VideoYoutubeC } from "../c/VideosC";
import { claseFondoE, rellenarE, TARJETA_E, TituloE } from "./comun";

export function BeneficiosE({ seccion }: PropsSeccion) {
  const a = seccion.ajustes;
  const t = (clave: string) => rellenarE(texto(a, clave));
  const lista = seccion.bloques.filter((b) => b.tipo === "benefit" && texto(b.ajustes, "heading"));
  return (
    <section data-seccion={seccion.tipo} id={seccion.id} aria-labelledby={`titulo-${seccion.id}`} className={`${claseFondoE(texto(a, "fondo") || "blanco")} py-12 md:py-20`}>
      <div className="marco-version">
        <TituloE id={`titulo-${seccion.id}`}>{formato(t("heading"))}</TituloE>
        <ul className="m-0 mt-7 grid list-none gap-5 p-0 md:grid-cols-2">
          {lista.map((b) => {
            const ba = b.ajustes;
            const foto = texto(ba, "image");
            return (
              <li key={b.id} data-pieza={b.id} className={`${TARJETA_E} flex flex-col overflow-hidden`}>
                {texto(ba, "video") ? (
                  <VideoYoutubeC enlace={texto(ba, "video")} titulo={texto(ba, "heading")} />
                ) : foto && (
                  <div className="relative aspect-[16/10] bg-[#e6eaef]">
                    <Image src={foto} alt={texto(ba, "alt")} fill sizes="(min-width: 768px) 560px, calc(100vw - 32px)" className="object-cover" style={estiloFoto(ba)} {...marcaEditar(seccion.id, b.id, "image")} />
                  </div>
                )}
                <div className="flex flex-1 flex-col p-4 md:p-5">
                  <h3 className="titulo-version m-0 text-[23px] leading-[1.2] text-[#0b2545]">{formato(rellenarE(texto(ba, "heading")))}</h3>
                  {texto(ba, "text") && <p className="m-0 mt-2 text-[18px] leading-[1.55]">{formato(rellenarE(texto(ba, "text")))}</p>}
                  {texto(ba, "proof_text") && (
                      <p className="m-0 mt-4 flex items-start gap-2.5 rounded-lg bg-[#f4f6f8] p-4 text-[17px] leading-[1.5] font-semibold text-[#0b2545]">
                        <svg viewBox="0 0 24 24" className="mt-0.5 size-6 shrink-0 text-[#15803d]" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
                          <path d="M5 12.5l4.5 4.5L19 7.5" />
                        </svg>
                        {formato(rellenarE(texto(ba, "proof_text")))}
                      </p>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
