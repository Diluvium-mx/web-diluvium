// Sección «e-pasos»: el plan en 3 pasos (investigación, portada › 5; Hormozi, bajar el tiempo y el esfuerzo). Piezas
// «step»: título y texto, con su número grande. Debajo, un video corto de cómo se pone («video», video automático) con
// su pie («caption»), y la pregunta para la parte siguiente («bridge»).

import type { PropsSeccion } from "../registro";
import { texto } from "@/lib/contenido";
import { estiloFoto, marcaEditar } from "@/lib/mapa";
import { tieneSonido } from "@/lib/videos";
import { tx } from "../landing/datos";
import { formato } from "../landing/formato";
import { VideoAutomatico } from "../landing/VideoAutomatico";
import { claseFondoE, Puente, rellenarE, TituloE } from "./comun";

export function PasosE({ seccion }: PropsSeccion) {
  const a = seccion.ajustes;
  const t = (clave: string) => rellenarE(texto(a, clave));
  const pasos = seccion.bloques.filter((b) => b.tipo === "step" && texto(b.ajustes, "heading"));
  const video = texto(a, "video");
  return (
    <section data-seccion={seccion.tipo} id={seccion.id} aria-labelledby={`titulo-${seccion.id}`} className={`${claseFondoE(texto(a, "fondo") || "gris")} py-12 md:py-20`}>
      <div className="marco-version">
        <TituloE id={`titulo-${seccion.id}`}>{formato(t("heading"))}</TituloE>
        <div className="mt-7 grid gap-7 lg:grid-cols-2 lg:items-center lg:gap-14">
          <ol className="m-0 grid list-none gap-3 p-0">
            {pasos.map((b, i) => (
              <li key={b.id} data-pieza={b.id} className="grid grid-cols-[56px_minmax(0,1fr)] items-start gap-4 rounded-xl border border-[#dde2e8] bg-white p-4 shadow-[0_10px_28px_-20px_rgba(11,37,69,0.45)] md:p-5">
                <span className="flex size-14 items-center justify-center rounded-full bg-[#0b2545] font-titulo text-[28px] leading-none font-bold text-[#ffc83d]" aria-hidden="true">
                  {i + 1}
                </span>
                <div>
                  <h3 className="titulo-version m-0 text-[22px] leading-[1.2] text-[#0b2545] md:text-[24px]">{formato(rellenarE(texto(b.ajustes, "heading")))}</h3>
                  {texto(b.ajustes, "text") && <p className="m-0 mt-1.5 text-[18px] leading-[1.55]">{formato(rellenarE(texto(b.ajustes, "text")))}</p>}
                </div>
              </li>
            ))}
          </ol>
          {video && (
            <figure className="m-0">
              <div className="relative aspect-video overflow-hidden rounded-xl bg-[#0b2545]">
                <VideoAutomatico
                  src={video}
                  poster={texto(a, "video_poster")}
                  alt={texto(a, "alt")}
                  estilo={estiloFoto(a, "video")}
                  tocaParaOir={tx(a, "sound_hint", "Toque para oír")}
                  sinSonido={!tieneSonido(video)}
                  marca={marcaEditar(seccion.id, "", "video")}
                />
              </div>
              {texto(a, "caption") && <figcaption className="mt-2.5 text-[16px] leading-snug text-[#4a5568]">{formato(t("caption"))}</figcaption>}
            </figure>
          )}
        </div>
        <Puente>{formato(t("bridge"))}</Puente>
      </div>
    </section>
  );
}
