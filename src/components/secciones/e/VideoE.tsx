// Sección «e-video»: el video «Así se instala» (investigación, producto › 9). Título, texto, el video con controles
// (ReproductorE; «video» y su portada «video_poster») y, debajo, los pasos cortos que se ven en el video (piezas «step»).

import type { PropsSeccion } from "../registro";
import { texto } from "@/lib/contenido";
import { marcaEditar } from "@/lib/mapa";
import { tx } from "../landing/datos";
import { formatoE as formato } from "./formatoE";
import { claseFondoE, rellenarE, TituloE } from "./comun";
import { ReproductorE } from "./ReproductorE";

export function VideoE({ seccion }: PropsSeccion) {
  const a = seccion.ajustes;
  const t = (clave: string) => rellenarE(texto(a, clave));
  const video = texto(a, "video");
  const pasos = seccion.bloques.filter((b) => b.tipo === "step" && texto(b.ajustes, "heading"));
  if (!video) return null;
  return (
    <section data-seccion={seccion.tipo} id={seccion.id} aria-labelledby={`titulo-${seccion.id}`} className={`${claseFondoE(texto(a, "fondo") || "gris")} py-12 md:py-20`}>
      <div className="marco-version grid gap-7 lg:grid-cols-2 lg:items-center lg:gap-14">
        <div>
          <TituloE id={`titulo-${seccion.id}`}>{formato(t("heading"))}</TituloE>
          {texto(a, "text") && <p className="m-0 mt-5 text-[19px] leading-[1.6]">{formato(t("text"))}</p>}
          {pasos.length > 0 && (
            <ol className="m-0 mt-5 grid list-none gap-2.5 p-0">
              {pasos.map((b, i) => (
                <li key={b.id} data-pieza={b.id} className="flex items-center gap-3 text-[18px] leading-snug font-semibold text-[#0b2545]">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[#0b2545] font-titulo text-[18px] text-[#ffc83d]" aria-hidden="true">
                    {i + 1}
                  </span>
                  {formato(rellenarE(texto(b.ajustes, "heading")))}
                </li>
              ))}
            </ol>
          )}
        </div>
        <ReproductorE src={video} poster={texto(a, "video_poster")} alt={texto(a, "alt")} texto={tx(a, "play_text", "Ver cómo se coloca")} marca={marcaEditar(seccion.id, "", "video")} />
      </div>
    </section>
  );
}
