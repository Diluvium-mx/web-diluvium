// Sección «c-video»: «Mire cómo se pone en minutos» (dueño, 7-dic-2026: revisión de portada y ficha de C). El video de
// cómo se pone, del empaque a la puerta y la prueba con agua, que la persona pone cuando quiere (VideoC), y los pasos
// en letra grande. Piezas «step»: cada paso.

import type { PropsSeccion } from "../registro";
import { texto } from "@/lib/contenido";
import { textoVersion, tx } from "../landing/datos";
import { formato } from "../landing/formato";
import { claseFondoC, Etiqueta, TITULO_C } from "./comun";
import { VideoC } from "./VideoC";

export function VideoInstalacionC({ seccion }: PropsSeccion) {
  const a = seccion.ajustes;
  const fondo = texto(a, "fondo") || "claro";
  const video = texto(a, "video");
  const pasos = seccion.bloques.filter((b) => b.tipo === "step" && texto(b.ajustes, "heading"));
  return (
    <section data-seccion="c-video" aria-labelledby={`titulo-${seccion.id}`} className={`${claseFondoC(fondo)} py-8 md:py-14`}>
      <div className="marco-version grid gap-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:items-center lg:gap-14">
        <div className="lg:order-2">
          <Etiqueta>{formato(textoVersion(a, "subheading"))}</Etiqueta>
          <h2 id={`titulo-${seccion.id}`} className={`${TITULO_C} titulo-c`}>
            {formato(textoVersion(a, "heading"))}
          </h2>
          {texto(a, "text") && <p className="m-0 mt-3 text-[19px] leading-[1.6]">{formato(textoVersion(a, "text"))}</p>}
          {pasos.length > 0 && (
            <ol className="m-0 mt-5 hidden list-none gap-3 p-0 lg:grid">
              {pasos.map((b, i) => (
                <li key={b.id} data-pieza={b.id} className="flex items-center gap-3 text-[19px] leading-snug font-semibold text-(--c-tinta)">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-(--c-tinta) font-titulo text-[19px] text-white" aria-hidden="true">
                    {i + 1}
                  </span>
                  {formato(textoVersion(b.ajustes, "heading"))}
                </li>
              ))}
            </ol>
          )}
        </div>
        <div className="lg:order-1">
          {video && <VideoC src={video} poster={texto(a, "video_poster")} alt={texto(a, "alt")} texto={tx(a, "play_text", "Ver cómo se pone")} />}
          {pasos.length > 0 && (
            <ol className="m-0 mt-5 grid list-none gap-3 p-0 lg:hidden">
              {pasos.map((b, i) => (
                <li key={b.id} className="flex items-center gap-3 text-[19px] leading-snug font-semibold text-(--c-tinta)">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-(--c-tinta) font-titulo text-[19px] text-white" aria-hidden="true">
                    {i + 1}
                  </span>
                  {formato(textoVersion(b.ajustes, "heading"))}
                </li>
              ))}
            </ol>
          )}
        </div>
      </div>
    </section>
  );
}
