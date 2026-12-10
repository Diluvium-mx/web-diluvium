// Sección «d-especificaciones»: la ficha técnica de B. Dueño, 10-dic-2026: eligió la propuesta T1 para las tres
// versiones: una tabla de dos columnas siempre abierta (ya no en ventana), en una tarjeta blanca, cada dato con su
// ícono. Piezas «spec»: ícono («icon», si falta se elige por el nombre), dato y valor ({desde}, {hasta} y {tamanos}
// salen del catálogo). Abajo, una nota. Solo datos de la tienda o confirmados por el dueño.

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
        <TituloD id={`titulo-${seccion.id}`}>{formato(titulo)}</TituloD>
        <dl className={`m-0 mt-6 divide-y divide-[#dde2e8] overflow-hidden ${TARJETA_D}`}>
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
        {texto(a, "note") && <p className="m-0 mt-4 text-[17px] leading-[1.5] text-[#4a5568]">{formato(textoVersion(a, "note", venta))}</p>}
      </div>
    </section>
  );
}
