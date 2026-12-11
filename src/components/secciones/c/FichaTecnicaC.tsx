// Sección «c-ficha-tecnica»: la ficha técnica de cada producto de A. El dueño eligió el 10-dic-2026 la propuesta T1 de B
// para las tres versiones: una sola tabla de dos columnas en una tarjeta blanca (desde el 11-dic-2026 se contrae). A la izquierda el
// ícono y el nombre del dato, a la derecha su valor, un renglón por dato. Cada renglón es una pieza «spec» de la
// plantilla (ícono, título y valor), así que se cambia en el administrador. Solo datos reales: los de la tienda de hoy
// y los que dio el dueño (docs/cro.md › Decisiones del dueño › 10-dic › Ficha técnica).

import type { PropsSeccion } from "../registro";
import { texto } from "@/lib/contenido";
import { textoVersion } from "../landing/datos";
import { formato } from "../landing/formato";
import { IconoD } from "../d/comun";
import { claseFondoC, Etiqueta } from "./comun";

export function FichaTecnicaC({ seccion }: PropsSeccion) {
  const a = seccion.ajustes;
  const datos = seccion.bloques.filter((b) => b.tipo === "spec" && texto(b.ajustes, "title") && texto(b.ajustes, "value"));
  if (!datos.length) return null;
  return (
    <section data-seccion="c-ficha-tecnica" id="ficha-tecnica" aria-labelledby={`titulo-${seccion.id}`} className={`${claseFondoC(texto(a, "fondo") || "blanco")} py-8 md:py-14`}>
      <div className="marco-version max-w-[880px]">
        {texto(a, "subheading") && <Etiqueta>{formato(textoVersion(a, "subheading"))}</Etiqueta>}
        {/* Se contrae (dueño, 11-dic-2026, Mapa 620): cerrada al abrir la página, como «¿Qué trae la compuerta…?» de la
            versión C; el título es el botón que la abre y la cierra. */}
        <details className="group/ficha overflow-hidden rounded-3xl bg-white shadow-[0_18px_40px_-28px_rgba(11,37,69,0.45)] ring-1 ring-(--c-linea)">
          <summary className="flex min-h-16 cursor-pointer list-none items-center gap-3 px-4 py-4 md:px-6 [&::-webkit-details-marker]:hidden">
            <h2 id={`titulo-${seccion.id}`} className="titulo-version titulo-c m-0 flex-1 text-[28px] leading-[1.1] md:text-[38px]">
              {formato(texto(a, "heading") ? textoVersion(a, "heading") : "Ficha ==técnica==")}
            </h2>
            <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-(--c-tinta) text-white transition-transform group-open/ficha:rotate-180" aria-hidden="true">
              <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" focusable="false">
                <path d="M6 9l6 6 6-6" />
              </svg>
            </span>
          </summary>
          <dl className="m-0 divide-y divide-(--c-linea) border-t border-(--c-linea)">
            {datos.map((b) => (
              <div key={b.id} data-pieza={b.id} className="grid gap-1 px-4 py-4 md:grid-cols-[36%_1fr] md:gap-6 md:px-6">
                <dt className="flex items-center gap-3 font-titulo text-[18px] leading-snug font-semibold text-(--c-tinta)">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-(--c-acento-claro) text-(--c-acento)">
                    <IconoD nombre={texto(b.ajustes, "icon") || "palomita"} className="size-5" />
                  </span>
                  {textoVersion(b.ajustes, "title")}
                </dt>
                <dd className="m-0 text-[18px] leading-[1.5] text-(--c-texto) md:self-center">{formato(textoVersion(b.ajustes, "value"))}</dd>
              </div>
            ))}
          </dl>
        </details>
      </div>
    </section>
  );
}
