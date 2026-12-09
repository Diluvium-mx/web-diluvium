// Sección «c-testimonios»: «No necesita confiar en nosotros, confíe en ellos» (dueño, 8-dic-2026: viene de la tienda de
// hoy). Videos de clientes de pie (piezas «video»: «video» y «poster») y abajo los logos de empresas que ya la usan
// (piezas «logo»), corriendo despacio de lado. Los videos corren solos de lado (TestimoniosVideosC; «duration» de cada
// video, p. ej. «0:18»). Va en la portada en lugar de los premios, después de la comparación.

import Image from "next/image";
import type { PropsSeccion } from "../registro";
import { texto } from "@/lib/contenido";
import { textoVersion } from "../landing/datos";
import { formato } from "../landing/formato";
import { claseFondoC, TITULO_C } from "./comun";
import { TestimoniosVideosC } from "./TestimoniosVideosC";

export function TestimoniosC({ seccion }: PropsSeccion) {
  const a = seccion.ajustes;
  const fondo = texto(a, "fondo") || "claro";
  const videos = seccion.bloques.filter((b) => b.tipo === "video" && texto(b.ajustes, "video"));
  if (!videos.length) return null;
  return (
    <section data-seccion="c-testimonios" aria-labelledby={`titulo-${seccion.id}`} className={`${claseFondoC(fondo)} py-10 md:py-16`}>
      <div className="marco-version">
        <p className="m-0 text-[22px] tracking-[2px] text-[#f8a01d]" aria-label="5 estrellas">★★★★★</p>
        <h2 id={`titulo-${seccion.id}`} className={`${TITULO_C} titulo-c`}>
          {formato(textoVersion(a, "heading"))}
        </h2>
        <TestimoniosVideosC
          videos={videos.map((b) => ({ id: b.id, video: texto(b.ajustes, "video"), poster: texto(b.ajustes, "poster"), duracion: texto(b.ajustes, "duration") }))}
        />
      </div>
      <LogosC seccion={seccion} />
    </section>
  );
}

/** Los logos de empresas que ya la usan (piezas «logo»), corriendo despacio de lado. También van al final de las
 *  reseñas de la portada, que desde el 9-dic-2026 juntan los videos y las reseñas escritas (ResenasC). */
export function LogosC({ seccion }: PropsSeccion) {
  const a = seccion.ajustes;
  const logos = seccion.bloques.filter((b) => b.tipo === "logo" && texto(b.ajustes, "image"));
  if (!logos.length) return null;
  return (
    <div className="mt-10 overflow-hidden" aria-label={textoVersion(a, "logos_text") || "Empresas que ya la usan"} role="region">
      {texto(a, "logos_text") && <p className="marco-version m-0 mb-4 text-[17px] font-semibold">{textoVersion(a, "logos_text")}</p>}
      <div className="c-logos flex w-max items-center">
        {[0, 1].map((vuelta) => (
          <ul key={vuelta} className="m-0 flex list-none items-center gap-6 p-0 pr-6 md:gap-10 md:pr-10" aria-hidden={vuelta === 1 || undefined}>
            {logos.map((b) => (
              <li key={b.id} className="flex h-20 w-28 shrink-0 items-center justify-center rounded-2xl bg-white px-2 md:h-24 md:w-36">
                <Image src={texto(b.ajustes, "image")} alt={vuelta === 1 ? "" : texto(b.ajustes, "alt")} width={140} height={115} className="h-auto max-h-[80px] w-auto max-w-full" />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
