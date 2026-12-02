// Sección «e-resultado»: el resultado soñado (investigación, portada › 4; Hormozi, ecuación de valor). «Llueve afuera.
// Adentro todo sigue seco.» con la prueba: un video real de la compuerta frenando el agua («video», video automático) o,
// si no hay, la comparación «Sin compuerta» y «Con Diluvium» («image_before» e «image»). Datos cortos con su ícono
// (piezas «chip») y la pregunta para la parte siguiente («bridge»).

import Image from "next/image";
import type { PropsSeccion } from "../registro";
import { texto } from "@/lib/contenido";
import { estiloFoto, marcaEditar } from "@/lib/mapa";
import { tieneSonido } from "@/lib/videos";
import { tx } from "../landing/datos";
import { formato } from "../landing/formato";
import { VideoAutomatico } from "../landing/VideoAutomatico";
import { ChipsD } from "../d/comun";
import { claseFondoE, Puente, rellenarE, TituloE } from "./comun";

export function ResultadoE({ seccion }: PropsSeccion) {
  const a = seccion.ajustes;
  const t = (clave: string) => rellenarE(texto(a, clave));
  const video = texto(a, "video");
  const foto = texto(a, "image");
  const antes = texto(a, "image_before");
  const oscuro = texto(a, "fondo") === "marino";
  const chips = seccion.bloques.filter((b) => b.tipo === "chip").map((b) => ({ id: b.id, icono: texto(b.ajustes, "icon"), texto: rellenarE(texto(b.ajustes, "text")) }));
  return (
    <section data-seccion={seccion.tipo} id={seccion.id} aria-labelledby={`titulo-${seccion.id}`} className={`${claseFondoE(texto(a, "fondo") || "blanco")} py-12 md:py-20`}>
      <div className="marco-version grid gap-7 lg:grid-cols-2 lg:items-center lg:gap-14">
        <div>
          <TituloE id={`titulo-${seccion.id}`} oscuro={oscuro}>
            {formato(t("heading"))}
          </TituloE>
          {texto(a, "text") && <p className="m-0 mt-5 text-[19px] leading-[1.6]">{formato(t("text"))}</p>}
          <ChipsD className="mt-5" datos={chips} oscuro={oscuro} />
        </div>
        {video ? (
          <figure className="m-0">
            <div className="relative aspect-square overflow-hidden rounded-xl bg-[#0b2545] md:aspect-[4/3]">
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
        ) : (
          foto && (
            <div className={antes ? "grid grid-cols-2 gap-2" : ""}>
              {[
                ...(antes ? [{ src: antes, alt: texto(a, "alt_before"), etiqueta: tx(a, "label_before", "Sin compuerta"), color: "#b42318", campo: "image_before" }] : []),
                { src: foto, alt: texto(a, "alt"), etiqueta: antes ? tx(a, "label_after", "Con Diluvium") : "", color: "#15803d", campo: "image" },
              ].map((f) => (
                <figure key={f.campo} className="m-0 overflow-hidden rounded-xl">
                  {f.etiqueta && (
                    <figcaption className="py-1.5 text-center text-[14px] font-bold tracking-wide text-white uppercase" style={{ background: f.color }}>
                      {f.etiqueta}
                    </figcaption>
                  )}
                  <div className={`relative bg-[#f4f6f8] ${antes ? "aspect-[3/4]" : "aspect-[4/3]"}`}>
                    <Image src={f.src} alt={f.alt} fill sizes="(min-width: 1024px) 560px, 50vw" className="object-cover" style={estiloFoto(a, f.campo)} {...marcaEditar(seccion.id, "", f.campo)} />
                  </div>
                </figure>
              ))}
            </div>
          )
        )}
      </div>
      <div className="marco-version">
        <Puente oscuro={oscuro}>{formato(t("bridge"))}</Puente>
      </div>
    </section>
  );
}
