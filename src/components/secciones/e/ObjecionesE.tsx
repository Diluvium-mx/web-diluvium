// Sección «e-objeciones»: las dudas de siempre contestadas con «aunque» (investigación, portada › 6; Joanna Wiebe,
// «beneficio aunque objeción»). Piezas «objection»: ícono (los de D) y título. Dueño, 4-dic-2026: el ícono y el título
// bastan, el texto de abajo sobraba. Por eso cada duda es un renglón corto dentro de un solo recuadro, con su ícono
// grande a la izquierda, en lugar de tarjetas sueltas. Termina con la pregunta para la parte siguiente («bridge»).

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
      <div className="marco-version max-w-[880px]">
        <TituloE id={`titulo-${seccion.id}`}>{formato(t("heading"))}</TituloE>
        <ul className="m-0 mt-7 grid list-none divide-y divide-[#e6eaef] rounded-xl border-2 border-[#dde2e8] bg-white p-0 px-4 md:grid-cols-2 md:divide-y-0 md:gap-x-8 md:px-7 md:py-3">
          {lista.map((b) => (
            <li key={b.id} data-pieza={b.id} className="flex items-center gap-4 py-4 md:py-5">
              <span className="flex size-14 shrink-0 items-center justify-center rounded-full bg-[#0b2545] text-[#ffc83d]">
                <IconoE nombre={texto(b.ajustes, "icon") || "palomita"} className="size-7" />
              </span>
              <h3 className="titulo-version m-0 text-[20px] leading-[1.3] text-[#0b2545] md:text-[22px]">{formato(rellenarE(texto(b.ajustes, "heading")))}</h3>
            </li>
          ))}
        </ul>
        <Puente>{formato(t("bridge"))}</Puente>
      </div>
    </section>
  );
}
