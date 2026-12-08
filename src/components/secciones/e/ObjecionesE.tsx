// Sección «e-objeciones»: las dudas de siempre contestadas con «aunque» (investigación, portada › 6; Joanna Wiebe,
// «beneficio aunque objeción»). Piezas «objection»: ícono (los de D) y título. Desde el 8-dic-2026 (dueño: la portada
// de E, nueva y distinta de C y D) es una franja azul marino con 4 recuadros grandes, 2 y 2: el ícono en amarillo, lo
// que gana la persona en grande y, abajo, el «aunque…» más suave.

import type { PropsSeccion } from "../registro";
import { texto } from "@/lib/contenido";
import { formatoE as formato } from "./formatoE";
import { IconoE, rellenarE, TituloE } from "./comun";

export function ObjecionesE({ seccion }: PropsSeccion) {
  const a = seccion.ajustes;
  const t = (clave: string) => rellenarE(texto(a, clave));
  const lista = seccion.bloques.filter((b) => b.tipo === "objection" && texto(b.ajustes, "heading"));
  return (
    <section data-seccion={seccion.tipo} id={seccion.id} aria-labelledby={`titulo-${seccion.id}`} className="fondo-oscuro bg-[#0b2545] py-14 text-white md:py-20">
      <div className="marco-version">
        <div className="max-w-[760px]">
          <TituloE id={`titulo-${seccion.id}`} oscuro>
            {formato(t("heading"))}
          </TituloE>
        </div>
        <ul className="m-0 mt-8 grid list-none grid-cols-2 gap-3 p-0 lg:grid-cols-4 lg:gap-5">
          {lista.map((b) => {
            const titulo = rellenarE(texto(b.ajustes, "heading"));
            const corte = titulo.search(/,?\s+aunque\s/i);
            const gana = corte > 0 ? titulo.slice(0, corte) : titulo;
            const aunque = corte > 0 ? titulo.slice(corte).replace(/^,\s*/, "").trim() : "";
            return (
              <li key={b.id} data-pieza={b.id} className="flex flex-col rounded-2xl bg-white/[0.07] p-4 ring-1 ring-white/15 md:p-6">
                <span className="flex size-12 items-center justify-center rounded-xl bg-[#ffc83d] text-[#0b2545] md:size-14">
                  <IconoE nombre={texto(b.ajustes, "icon") || "palomita"} className="size-7" />
                </span>
                <h3 className="titulo-version m-0 mt-4 text-[20px] leading-[1.2] text-white md:text-[24px]">{formato(gana)}</h3>
                {aunque && <p className="m-0 mt-1.5 text-[16px] leading-[1.4] text-white/75 md:text-[18px]">{aunque.charAt(0).toUpperCase() + aunque.slice(1)}</p>}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
