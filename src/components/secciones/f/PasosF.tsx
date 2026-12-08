// Sección «f-pasos»: «Así de fácil es tener bebbia» (docs/estudio-bebbia.md › 8). Tres pasos numerados sobre una línea
// en forma de ola (en el celular, uno debajo del otro con la línea de lado), el enlace al video de cómo se pone y la
// pastilla azul. Piezas «step»: título, texto y, si «video_link» está encendido, el enlace al video debajo.

import type { PropsSeccion } from "../registro";
import { texto } from "@/lib/contenido";
import { tx } from "../landing/datos";
import { formato } from "../landing/formato";
import { AdornoF, BOTON_F, claseFondoF, oscuroF, rellenarF, TituloF } from "./comun";
import { VentanaVideoF } from "./VentanaVideoF";

export function PasosF({ seccion }: PropsSeccion) {
  const a = seccion.ajustes;
  const t = (clave: string) => rellenarF(texto(a, clave));
  const pasos = seccion.bloques.filter((b) => b.tipo === "step" && texto(b.ajustes, "heading"));
  const fondo = texto(a, "fondo");
  const oscuro = oscuroF(fondo);
  return (
    <section data-seccion={seccion.tipo} id={seccion.id} aria-labelledby={`titulo-${seccion.id}`} className={`${claseFondoF(fondo)} scroll-mt-28 py-14 md:py-20`}>
      <AdornoF fondo={fondo} palabra={tx(a, "watermark", "fácil")} />
      <div className="marco-version">
        <TituloF id={`titulo-${seccion.id}`} centrado oscuro={oscuro}>
          {t("heading")}
        </TituloF>
        <div className="relative mt-10">
          <svg viewBox="0 0 1200 80" preserveAspectRatio="none" className="absolute top-[6px] left-0 hidden h-[60px] w-full md:block" aria-hidden="true" focusable="false">
            <defs>
              <linearGradient id={`ola-${seccion.id}`} x1="0" x2="1">
                <stop offset="0" stopColor="#9fd0ff" />
                <stop offset="1" stopColor="#155eeb" />
              </linearGradient>
            </defs>
            <path d="M0 50 C 150 50, 250 20, 400 22 S 650 60, 800 52 S 1050 10, 1200 18" fill="none" stroke={`url(#ola-${seccion.id})`} strokeWidth="5" strokeLinecap="round" />
          </svg>
          <ol className="relative m-0 grid list-none gap-8 p-0 md:grid-cols-3 md:gap-6">
            {pasos.map((b, i) => (
              <li key={b.id} data-pieza={b.id} className="relative grid grid-cols-[52px_minmax(0,1fr)] gap-4 md:block md:text-center">
                {i < pasos.length - 1 && <span aria-hidden="true" className={`absolute top-14 bottom-[-28px] left-[25px] w-[3px] rounded-full md:hidden ${oscuro ? "bg-white/25" : "bg-[#cfe0fa]"}`} />}
                <span className={`relative z-[1] flex size-[52px] items-center justify-center rounded-full border-[5px] border-white bg-[#155eeb] font-titulo text-[20px] font-black text-white shadow-[0_6px_16px_-6px_rgba(21,94,235,0.8)] md:mx-auto ${i === 1 ? "md:mt-[22px]" : i === 2 ? "md:-mt-1" : "md:mt-[18px]"}`}>
                  {i + 1}
                </span>
                <div className="md:mt-4">
                  <h3 className={`m-0 font-titulo text-[21px] leading-tight font-black ${oscuro ? "text-white" : "text-[#0b2545]"}`}>{rellenarF(texto(b.ajustes, "heading"))}</h3>
                  {texto(b.ajustes, "text") && <p className={`m-0 mt-1.5 text-[17px] leading-[1.5] md:mx-auto md:max-w-[300px] ${oscuro ? "text-[#d3e2f7]" : "text-[#3b4a5e]"}`}>{formato(rellenarF(texto(b.ajustes, "text")))}</p>}
                  {b.ajustes.video_link === true || b.ajustes.video_link === "true" ? (
                    <div className="mt-2 md:flex md:justify-center">
                      <VentanaVideoF video={texto(a, "video")} poster={texto(a, "video_poster")} texto={t("video_text")} cerrar={tx(a, "close_text", "Cerrar")} className={oscuro ? "text-white! [&_.underline]:decoration-[#9fd0ff]" : ""} />
                    </div>
                  ) : null}
                </div>
              </li>
            ))}
          </ol>
        </div>
        {texto(a, "button_text") && (
          <div className="mt-10 flex justify-center">
            <a href={tx(a, "button_link", "/products/compuerta-anti-inundaciones")} data-evento="boton_portada" className={`${BOTON_F} w-full sm:w-auto ${oscuro ? "bg-white! text-[#0b2545]! hover:bg-[#eef5ff]!" : ""}`}>
              {t("button_text")}
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
