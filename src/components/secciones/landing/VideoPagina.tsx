// Sección «landing-video»: un video con controles en la página (Producto de F1, revisión de portada contra ficha, dueño
// 7-dic-2026: el video de cómo se pone solo estaba dentro de la galería). Título, una línea, el video con su portada y
// el texto del botón de play. Se toca para verlo, con sonido (ReproductorVersion).

import type { PropsSeccion } from "../registro";
import { texto } from "@/lib/contenido";
import { marcaEditar } from "@/lib/mapa";
import { textoVersion, tx } from "./datos";
import { formato } from "./formato";
import { claseFondo, fondoPropio } from "./Olas";
import { ReproductorVersion } from "./ReproductorVersion";

export function VideoPaginaVersion({ seccion }: PropsSeccion) {
  const a = seccion.ajustes;
  const video = texto(a, "video");
  if (!video) return null;
  return (
    <section data-seccion="landing-video" id="video" aria-labelledby={`titulo-${seccion.id}`} className={`${claseFondo(fondoPropio(a, "blanco"))} py-14 text-marino md:py-20`}>
      <div className="marco-version max-w-[60rem]">
        <h2 id={`titulo-${seccion.id}`} className="titulo-version m-0 text-[28px] md:text-[38px]">
          {formato(textoVersion(a, "heading"))}
        </h2>
        {texto(a, "text") && <p className="m-0 mt-3 max-w-[40rem] text-[17px] leading-[1.55] text-tinta">{formato(textoVersion(a, "text"))}</p>}
        <div className="mt-7 md:mt-9">
          <ReproductorVersion
            src={video}
            poster={texto(a, "poster")}
            alt={texto(a, "alt")}
            texto={tx(a, "play_text", "Ver el video")}
            marca={marcaEditar(seccion.id, "", "poster")}
          />
        </div>
      </div>
    </section>
  );
}
