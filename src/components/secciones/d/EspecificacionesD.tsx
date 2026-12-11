// Sección «d-especificaciones»: la ficha técnica de B. Dueño, 10-dic-2026: eligió la propuesta T1 para las tres
// versiones: una tabla de dos columnas siempre abierta (ya no en ventana), en una tarjeta blanca, cada dato con su
// ícono. Piezas «spec»: ícono («icon», si falta se elige por el nombre), dato y valor ({desde}, {hasta} y {tamanos}
// salen del catálogo). Abajo, una nota. Solo datos de la tienda o confirmados por el dueño.
// 11-dic-2026 (dueño, las tres versiones, como la 336 de C): la tarjeta se contrae. Cerrada al abrir la página; el
// título es el botón que la abre y la cierra, con la flecha redonda de B. La nota sigue a la vista, debajo de la tarjeta.

import type { PropsSeccion } from "../registro";
import { texto } from "@/lib/contenido";
import { datosVenta, textoVersion } from "../landing/datos";
import { formato } from "../landing/formato";
import { IconoD, TARJETA_D, TituloD } from "./comun";
import { AdornoD, fondoD } from "./fondos";

/** Ícono de cada dato cuando la pieza no trae uno. */
const ICONO_POR_DATO: [RegExp, string][] = [
  [/entradas|ancho|medidas|^para$/i, "ancho"],
  [/más ancha|alto|grosor|tamaño/i, "medida"],
  [/detiene|sirve/i, "agua"],
  [/color|funda|material/i, "gota"],
  [/estructura|sello|dónde/i, "herramienta"],
  [/marco/i, "casa"],
  [/colocación|tiempo|secado|cada cuándo|infla|hacerla/i, "reloj"],
  [/vida|uso|rinde|vuelve/i, "estrella"],
  [/garantía/i, "garantia"],
  [/incluye|caja|peso/i, "caja"],
];

function iconoPara(dato: string) {
  return ICONO_POR_DATO.find(([r]) => r.test(dato))?.[1] ?? "palomita";
}

export function EspecificacionesD({ seccion, producto }: PropsSeccion) {
  const a = seccion.ajustes;
  const venta = datosVenta(texto(a, "producto") || producto?.nombre || undefined);
  const datos = seccion.bloques.filter((b) => b.tipo === "spec" && texto(b.ajustes, "label"));
  if (!datos.length) return null;
  const titulo = textoVersion(a, "heading", venta) || "Ficha técnica";
  return (
    <section data-seccion="d-especificaciones" aria-labelledby={`titulo-${seccion.id}`} className={`${fondoD(texto(a, "fondo") || "blanco")} py-10 md:py-14`}>
      <AdornoD a={a} />
      <div className="marco-version max-w-[900px]">
        <details className={`group/ficha overflow-hidden ${TARJETA_D}`}>
          <summary className="flex min-h-16 cursor-pointer list-none items-center gap-4 px-4 py-4 md:px-6 [&::-webkit-details-marker]:hidden">
            <span className="flex-1">
              <TituloD id={`titulo-${seccion.id}`}>{formato(titulo)}</TituloD>
            </span>
            <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-[#0b2545] text-white transition-transform group-open/ficha:rotate-180" aria-hidden="true">
              <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" focusable="false">
                <path d="M6 9l6 6 6-6" />
              </svg>
            </span>
          </summary>
          <dl className="m-0 divide-y divide-[#dde2e8] border-t border-[#dde2e8]">
            {datos.map((b) => {
              const dato = textoVersion(b.ajustes, "label", venta);
              return (
                <div key={b.id} data-pieza={b.id} className="grid gap-1 px-4 py-4 md:grid-cols-[34%_1fr] md:gap-6 md:px-6">
                  <dt className="flex items-center gap-2.5 font-titulo text-[18px] font-semibold text-[#0b2545]">
                    <IconoD nombre={texto(b.ajustes, "icon") || iconoPara(dato)} className="size-6 shrink-0 text-[#1f7fc4]" />
                    {dato}
                  </dt>
                  <dd className="m-0 text-[18px] leading-[1.5] text-[#1f2a37]">{formato(textoVersion(b.ajustes, "value", venta))}</dd>
                </div>
              );
            })}
          </dl>
        </details>
        {texto(a, "note") && <p className="m-0 mt-4 text-[17px] leading-[1.5] text-[#4a5568]">{formato(textoVersion(a, "note", venta))}</p>}
      </div>
    </section>
  );
}
