// Sección «c-objeciones»: «Funciona aunque nunca haya puesto algo así» (dueño, 7-dic-2026: revisión de portada y ficha
// de C, con los renglones «aunque» de E). Las dudas que frenan la compra contestadas en una sola línea grande cada una.
// Piezas «objection»: el renglón y, si se quiere, su ícono («icon»: reloj, garantia, agua, medida…); sin ícono, la
// palomita de C.

import type { PropsSeccion } from "../registro";
import { texto } from "@/lib/contenido";
import { textoVersion } from "../landing/datos";
import { formato } from "../landing/formato";
import { claseFondoC, Etiqueta, IconoC, PalomitaC, TITULO_C } from "./comun";

export function ObjecionesC({ seccion }: PropsSeccion) {
  const a = seccion.ajustes;
  const fondo = texto(a, "fondo") || "blanco";
  const lista = seccion.bloques.filter((b) => b.tipo === "objection" && texto(b.ajustes, "heading"));
  if (!lista.length) return null;
  return (
    <section data-seccion="c-objeciones" aria-labelledby={`titulo-${seccion.id}`} className={`${claseFondoC(fondo)} py-8 md:py-14`}>
      <div className="marco-version max-w-[920px]">
        <Etiqueta>{formato(textoVersion(a, "subheading"))}</Etiqueta>
        <h2 id={`titulo-${seccion.id}`} className={`${TITULO_C} titulo-c`}>
          {formato(textoVersion(a, "heading"))}
        </h2>
        <ul className="m-0 mt-6 grid list-none gap-3 p-0 md:grid-cols-2 md:gap-4">
          {lista.map((b) => {
            const icono = texto(b.ajustes, "icon");
            return (
              <li key={b.id} data-pieza={b.id} className={`flex items-center gap-4 rounded-2xl ${fondo === "blanco" ? "bg-(--c-fondo)" : "bg-white"} p-4 text-[19px] leading-snug font-semibold text-(--c-tinta) ring-1 ring-(--c-linea)`}>
                {icono ? <IconoC nombre={icono} className="size-12" /> : <PalomitaC className="size-9" />}
                {formato(textoVersion(b.ajustes, "heading"))}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
