// Sección «e-pasos»: el plan en 3 pasos (investigación, portada › 5; Hormozi, bajar el tiempo y el esfuerzo). Desde el
// 8-dic-2026 (dueño: la portada de E, nueva y distinta de C y D) es una línea de tiempo. Cada paso lleva su número en
// un círculo unido al siguiente por una línea (de arriba abajo en el celular, de lado en la computadora), su título y
// su dibujo (piezas «step», «image» con su encuadre). El paso 2 muestra los tamaños del catálogo como botones con su
// medida (TamanosE: al tocar uno se marca y en el hueco de abajo sale cuál eligió, con el botón a la ficha con ese
// tamaño, si «table_links»). Debajo, el video corto de cómo se pone
// («video», video automático) con su pie («caption»).

import Image from "next/image";
import type { PropsSeccion } from "../registro";
import { texto } from "@/lib/contenido";
import { estiloFoto, marcaEditar } from "@/lib/mapa";
import { tieneSonido } from "@/lib/videos";
import { datosVenta, tx } from "../landing/datos";
import { formatoE as formato } from "./formatoE";
import { VideoAutomatico } from "../landing/VideoAutomatico";
import { claseFondoE, rellenarE, TituloE } from "./comun";
import { TamanosE } from "./TamanosE";

export function PasosE({ seccion }: PropsSeccion) {
  const a = seccion.ajustes;
  const t = (clave: string) => rellenarE(texto(a, clave));
  const pasos = seccion.bloques.filter((b) => b.tipo === "step" && texto(b.ajustes, "heading"));
  const video = texto(a, "video");
  const venta = datosVenta(texto(a, "producto") || undefined);
  const tamanos = (venta?.tamanos ?? [])
    .filter((m) => m.medidas)
    .map((m) => ({ id: m.id, nombre: m.nombre, medidas: m.medidas, enlace: a.table_links === true && venta ? `${venta.enlace}?variant=${m.id}` : "" }));
  return (
    <section data-seccion={seccion.tipo} id={seccion.id} aria-labelledby={`titulo-${seccion.id}`} className={`${claseFondoE(texto(a, "fondo") || "gris")} py-12 md:py-20`}>
      <div className="marco-version">
        <TituloE id={`titulo-${seccion.id}`}>{formato(t("heading"))}</TituloE>
        <ol className="m-0 mt-8 grid list-none gap-0 p-0 lg:grid-cols-3 lg:gap-8">
          {pasos.map((p, i) => {
            const foto = texto(p.ajustes, "image");
            const ultimo = i === pasos.length - 1;
            return (
              <li key={p.id} data-pieza={p.id} className="relative grid grid-cols-[56px_minmax(0,1fr)] gap-x-4 pb-8 lg:block lg:pb-0">
                {/* La línea que une un paso con el siguiente. */}
                {!ultimo && <span aria-hidden="true" className="absolute top-14 bottom-0 left-[27px] w-[3px] rounded bg-[#0b2545]/20 lg:top-[27px] lg:right-[-2rem] lg:bottom-auto lg:left-14 lg:h-[3px] lg:w-auto" />}
                <span className="relative z-10 flex size-14 items-center justify-center rounded-full bg-[#0b2545] font-titulo text-[24px] font-extrabold text-[#ffc83d] ring-[6px] ring-[#ffc83d]/35">{i + 1}</span>
                <div className="lg:mt-5">
                  <h3 className="titulo-version m-0 pt-3 text-[22px] leading-[1.25] text-[#0b2545] lg:pt-0 lg:text-[24px]">{formato(rellenarE(texto(p.ajustes, "heading")))}</h3>
                  {i === 1 && tamanos.length > 0 ? (
                    <TamanosE
                      tamanos={tamanos}
                      textos={{
                        pista: tx(a, "size_hint", "Toque el tamaño que le salió al medir"),
                        eligio: tx(a, "size_selected", "Eligió la compuerta"),
                        boton: tx(a, "size_button", "Ver mi compuerta"),
                      }}
                    />
                  ) : (
                    foto && (
                      <div className="relative mt-4 aspect-[4/3] overflow-hidden rounded-2xl bg-white ring-1 ring-[#dde2e8]">
                        <Image src={foto} alt={texto(p.ajustes, "alt")} fill sizes="(min-width: 1024px) 380px, calc(100vw - 104px)" className="object-contain" style={estiloFoto(p.ajustes)} {...marcaEditar(seccion.id, p.id, "image")} />
                      </div>
                    )
                  )}
                </div>
              </li>
            );
          })}
        </ol>
        {video && (
          <figure className="mx-auto mt-6 mb-0 max-w-[760px] rounded-3xl bg-[#0b2545] p-2.5 shadow-[0_24px_50px_-30px_rgba(11,37,69,0.7)] md:mt-12 md:p-3.5">
            <div className="relative aspect-video overflow-hidden rounded-2xl bg-black">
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
            {texto(a, "caption") && <figcaption className="px-2 pt-3 pb-1 text-[16px] leading-snug text-white/85">{formato(t("caption").trim())}</figcaption>}
          </figure>
        )}
      </div>
    </section>
  );
}
