// Sección «e-objeciones»: las dudas de siempre contestadas con «aunque» (investigación, portada › 6; Joanna Wiebe,
// «beneficio aunque objeción»). Piezas «objection»: ícono (los de D), título y texto. Termina con la pregunta para la
// parte siguiente («bridge»).

import type { PropsSeccion } from "../registro";
import { texto } from "@/lib/contenido";
import { formato } from "../landing/formato";
import { claseFondoE, IconoE, Puente, rellenarE, TituloE } from "./comun";

export function ObjecionesE({ seccion }: PropsSeccion) {
  const a = seccion.ajustes;
  const t = (clave: string) => rellenarE(texto(a, clave));
  const lista = seccion.bloques.filter((b) => b.tipo === "objection" && texto(b.ajustes, "heading"));
  return (
    <section data-seccion={seccion.tipo} id={seccion.id} aria-labelledby={`titulo-${seccion.id}`} className={`${claseFondoE(texto(a, "fondo") || "blanco")} py-12 md:py-20`}>
      <div className="marco-version">
        <TituloE id={`titulo-${seccion.id}`}>{formato(t("heading"))}</TituloE>
        <ul className="m-0 mt-7 grid list-none gap-3 p-0 md:grid-cols-2 md:gap-4">
          {lista.map((b) => (
            <li key={b.id} data-pieza={b.id} className="flex items-start gap-4 rounded-xl border border-[#dde2e8] bg-white p-4 md:p-5">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-[#fff4d1] text-[#7a5200]">
                <IconoE nombre={texto(b.ajustes, "icon") || "palomita"} className="size-6" />
              </span>
              <div>
                <h3 className="titulo-version m-0 text-[21px] leading-[1.25] text-[#0b2545] md:text-[23px]">{formato(rellenarE(texto(b.ajustes, "heading")))}</h3>
                {texto(b.ajustes, "text") && <p className="m-0 mt-1.5 text-[18px] leading-[1.55]">{formato(rellenarE(texto(b.ajustes, "text")))}</p>}
              </div>
            </li>
          ))}
        </ul>
        <Puente>{formato(t("bridge"))}</Puente>
      </div>
    </section>
  );
}
