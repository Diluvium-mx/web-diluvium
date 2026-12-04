// Sección «d-medir»: en la portada de D, en lugar del asistente de 3 pasos (D1-I 48; dueño, 3-dic-2026: propuesta H5).
// El video corto de dónde medir y abajo los tamaños como botones grandes. Cada botón abre la página del producto con
// ese tamaño ya elegido (?variant=…). El botón «Ayúdame a elegir mi tamaño» de la primera pantalla lleva aquí.

import type { PropsSeccion } from "../registro";
import { texto } from "@/lib/contenido";
import { datosVenta, textoVersion, tx } from "../landing/datos";
import { formato } from "../landing/formato";
import { VideoMedirC } from "../c/VideosC";
import { claseFondoD, EtiquetaD, TituloD } from "./comun";

export function MedirD({ seccion }: PropsSeccion) {
  const a = seccion.ajustes;
  const venta = datosVenta(texto(a, "producto") || undefined);
  const tamanos = (venta?.tamanos ?? []).filter((t) => t.medidas);
  const video = texto(a, "video");
  return (
    <section data-seccion="d-medir" id="elegir-tamano" aria-labelledby={`titulo-${seccion.id}`} className={`${claseFondoD(a.fondo)} scroll-mt-20 py-10 lg:py-14`}>
      <div className="marco-version max-w-[640px]">
        <EtiquetaD>{textoVersion(a, "subheading")}</EtiquetaD>
        <TituloD id={`titulo-${seccion.id}`} raya={a.title_line !== false}>
          {formato(textoVersion(a, "heading"))}
        </TituloD>
        {video && (
          <div className="mt-5">
            <VideoMedirC src={video} poster={texto(a, "video_poster")} alt={tx(a, "video_alt", "Video de dónde medir su entrada para elegir el tamaño de la compuerta")} texto={tx(a, "video_text", "Mire dónde medir")} />
          </div>
        )}
        {venta && tamanos.length > 0 && (
          <ul className="m-0 mt-5 grid list-none grid-cols-2 gap-2.5 p-0">
            {tamanos.map((t, i) => {
              const solo = i === tamanos.length - 1 && tamanos.length % 2 === 1;
              const agotado = t.existencias === 0;
              return (
                <li key={t.id} className={solo ? "col-span-2 mx-auto w-[calc(50%-5px)]" : ""}>
                  {/* Enlace normal: EnlacesVersion le pone la dirección de la versión. */}
                  <a
                    href={`${venta.enlace}?variant=${t.id}`}
                    data-evento="elige_tamano"
                    className={`flex min-h-[72px] flex-col items-center justify-center rounded-xl border-2 px-2 py-2 text-center no-underline transition-colors ${agotado ? "border-[#dde2e8] bg-white opacity-50" : "border-[#c9d1db] bg-white hover:border-[#0b2545]"}`}
                  >
                    <span className="font-titulo text-[20px] leading-tight font-bold text-[#0b2545]">{t.nombre}</span>
                    <span className="mt-0.5 text-[15px] text-[#4a5568] tabular-nums">{agotado ? tx(a, "sold_out", "Agotado") : t.medidas}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </section>
  );
}
