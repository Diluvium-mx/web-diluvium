// Sección «c-video»: «Mire cómo se pone en minutos» (dueño, 7-dic-2026: revisión de portada y ficha de C). El video de
// cómo se pone, del empaque a la puerta y la prueba con agua, que la persona pone cuando quiere (VideoC), y los pasos
// en letra grande. Piezas «step»: cada paso, con su foto sacada del mismo video (dueño, 7-dic-2026: «pon una imagen
// visual referente a cada paso para que se vea más dinámico»).

import Image from "next/image";
import type { Bloque } from "@/lib/contenido";
import type { PropsSeccion } from "../registro";
import { texto } from "@/lib/contenido";
import { estiloFoto, marcaEditar } from "@/lib/mapa";
import { textoVersion, tx } from "../landing/datos";
import { formato } from "../landing/formato";
import { claseFondoC, Etiqueta, TITULO_C } from "./comun";
import { VideoC } from "./VideoC";

/** Los pasos en renglones, cada uno con su foto chica. Va dos veces (celular y computadora). Los números ya no van
 *  encima de la foto (dueño, 8-dic-2026: el círculo azul no se distinguía): van a la izquierda, en naranja, unidos por
 *  una línea clara que baja del 1 al 2 y del 2 al 3. */
function Pasos({ seccionId, pasos, className, marcar }: { seccionId: string; pasos: Bloque[]; className: string; marcar?: boolean }) {
  return (
    <ol className={`m-0 mt-5 list-none gap-4 p-0 ${className}`}>
      {pasos.map((b, i) => {
        const foto = texto(b.ajustes, "image");
        const ultimo = i === pasos.length - 1;
        return (
          <li
            key={b.id}
            data-pieza={marcar ? b.id : undefined}
            className={`relative flex items-center gap-3.5 text-[19px] leading-snug font-semibold text-(--c-tinta) ${ultimo ? "" : "after:absolute after:top-1/2 after:left-[18.5px] after:h-[calc(100%+1rem)] after:w-[3px] after:rounded-full after:bg-[#f8a01d]"}`}
          >
            <span className="relative z-[1] flex size-10 shrink-0 items-center justify-center rounded-full bg-[#f8a01d] font-titulo text-[20px] font-bold text-[#06182f]" aria-hidden="true">
              {i + 1}
            </span>
            {foto && (
              <span className="relative block aspect-[4/3] w-[104px] shrink-0 overflow-hidden rounded-xl bg-(--c-linea) md:w-[128px]">
                <Image
                  src={foto}
                  alt={texto(b.ajustes, "alt")}
                  fill
                  sizes="128px"
                  className="object-cover"
                  style={estiloFoto(b.ajustes)}
                  {...(marcar ? marcaEditar(seccionId, b.id, "image") : {})}
                />
              </span>
            )}
            <span>
              <span className="sr-only">Paso {i + 1}. </span>
              {formato(textoVersion(b.ajustes, "heading"))}
            </span>
          </li>
        );
      })}
    </ol>
  );
}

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
          {pasos.length > 0 && <Pasos seccionId={seccion.id} pasos={pasos} className="hidden lg:grid" marcar />}
        </div>
        <div className="lg:order-1">
          {video && <VideoC src={video} poster={texto(a, "video_poster")} alt={texto(a, "alt")} texto={tx(a, "play_text", "Ver cómo se coloca")} />}
          {pasos.length > 0 && <Pasos seccionId={seccion.id} pasos={pasos} className="grid lg:hidden" />}
        </div>
      </div>
    </section>
  );
}
