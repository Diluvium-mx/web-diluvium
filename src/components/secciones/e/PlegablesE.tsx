// Sección «e-plegables»: la descripción larga en secciones plegables dentro de la página, nunca en otra página ni en
// pestañas (investigación, producto › 11; Baymard). Piezas «fold»: título y texto con formato; con «content» = «ficha»
// muestra la tabla de la ficha técnica (piezas «spec»: dato y valor). Una pieza con «show» apagado no se ve: así espera
// «Qué viene en la caja» hasta que el dueño confirme la lista (decisión del 1-dic-2026). La ficha técnica es larga:
// mientras se ven los renglones con «jump» (peso, grosor, marco) aparece la flecha flotante de B que lleva a lo que
// sigue después de la tabla (SaltarFicha; dueño, 4-dic-2026, en lugar de la flecha al final de la tabla).
// Ficha técnica T1 (dueño, 10-dic-2026, en las tres versiones): el pliegue con «content» = «ficha» va
// arriba, como una tabla de dos columnas en una tarjeta blanca: ícono y dato a la izquierda, valor a la
// derecha, un renglón por dato (en el celular el valor va debajo del dato). El ícono sale del nombre del dato
// (ICONO_FICHA), sin campo nuevo en el administrador. Desde el 11-dic-2026 (dueño, las tres versiones) se contrae: va
// cerrada al abrir la página, con el mismo botón redondo que «¿Qué trae la compuerta…?» (PilaE, Mapa 336).

import type { PropsSeccion } from "../registro";
import { texto } from "@/lib/contenido";
import { TextoRico } from "@/components/comunes/Texto";
import { formatoE as formato } from "./formatoE";
import { datosVenta, tx } from "../landing/datos";
import { claseFondoE, IconoE, rellenarE, TituloE } from "./comun";
import { SaltarFicha } from "./SaltarFicha";

/** Ícono de cada dato de la ficha, por su nombre. Lo que no está aquí lleva el de información. */
const ICONO_FICHA: Record<string, string> = {
  "para entradas de": "ancho", ancho: "ancho", "más ancha": "medida", detiene: "agua", "para qué sirve": "agua",
  alto: "alto", grosor: "medida", medidas: "medida", color: "color", estructura: "herramienta", material: "herramienta",
  funda: "gota", sello: "palomita", "marco que necesita": "casa", colocación: "reloj", "tiempo para hacerla": "reloj",
  "tiempo de secado": "reloj", "vida útil": "estrella", "cada cuándo cambiarla": "estrella", garantía: "garantia",
  incluye: "caja", caja: "caja", "peso con caja": "camion", para: "casa", "dónde va": "casa", "cómo se infla": "herramienta",
  uso: "palomita", rinde: "palomita", "¿se vuelve a usar?": "devolucion",
};

/** Íconos de la ficha que no tiene IconoE: alto (flechas arriba y abajo) y color (gota con marco). */
function IconoFicha({ nombre }: { nombre: string }) {
  const clase = "size-6 shrink-0 text-[#1d6fbf]";
  const propias: Record<string, string> = {
    alto: "M12 3v18M8 7l4-4 4 4M8 17l4 4 4-4M4 3h16M4 21h16",
    color: "M4 4h16v16H4zM12 7.5s3.5 3.8 3.5 6.3a3.5 3.5 0 0 1-7 0c0-2.5 3.5-6.3 3.5-6.3z",
  };
  if (propias[nombre]) {
    return (
      <svg viewBox="0 0 24 24" className={clase} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
        <path d={propias[nombre]} />
      </svg>
    );
  }
  return <IconoE nombre={nombre} className={clase} />;
}

export function PlegablesE({ seccion, producto }: PropsSeccion) {
  const a = seccion.ajustes;
  const venta = datosVenta(texto(a, "producto") || producto?.nombre || undefined);
  const t = (clave: string) => rellenarE(texto(a, clave), venta);
  const pliegues = seccion.bloques.filter((b) => b.tipo === "fold" && texto(b.ajustes, "heading") && b.ajustes.show !== false);
  const datos = seccion.bloques.filter((b) => b.tipo === "spec" && texto(b.ajustes, "label"));
  const ficha = pliegues.find((p) => texto(p.ajustes, "content") === "ficha");
  const otros = pliegues.filter((p) => p !== ficha);
  if (!pliegues.length) return null;
  return (
    <section data-seccion={seccion.tipo} id={seccion.id} aria-labelledby={`titulo-${seccion.id}`} className={`${claseFondoE(texto(a, "fondo") || "blanco")} py-12 md:py-20`}>
      <div className="marco-version max-w-[900px]">
        <TituloE id={`titulo-${seccion.id}`}>{formato(t("heading"))}</TituloE>
        {ficha && (
          <div id={`pliegue-${ficha.id}`} data-pieza={ficha.id} className="mt-7 overflow-hidden rounded-xl border-2 border-[#0b2545] bg-white">
            <details className="group/ficha">
            <summary className="flex min-h-16 cursor-pointer list-none items-center gap-3 px-4 py-4 md:px-6 [&::-webkit-details-marker]:hidden">
              <h3 className="m-0 flex-1 font-titulo text-[22px] leading-snug font-extrabold text-[#0b2545] md:text-[24px]">
                {formato(rellenarE(texto(ficha.ajustes, "heading"), venta))}
              </h3>
              <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-[#0b2545] text-white transition-transform group-open/ficha:rotate-180" aria-hidden="true">
                <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" focusable="false">
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </span>
            </summary>
            {texto(ficha.ajustes, "description") && <TextoRico html={rellenarE(texto(ficha.ajustes, "description"), venta)} className="border-t border-[#dde2e8] px-4 pt-4 text-[18px] leading-[1.6] text-[#1f2a37] md:px-6" />}
            {datos.length > 0 && (
              <dl className="m-0 divide-y divide-[#e3e9f0] border-t border-[#dde2e8]">
                {datos.map((b) => (
                  <div key={b.id} data-pieza={b.id} data-saltar={b.ajustes.jump === true ? "" : undefined} className="grid gap-1 px-4 py-4 md:grid-cols-[36%_1fr] md:gap-6 md:px-6">
                    <dt className="flex items-center gap-2.5 font-titulo text-[18px] font-bold text-[#0b2545]">
                      <IconoFicha nombre={ICONO_FICHA[texto(b.ajustes, "label").trim().toLowerCase()] ?? "info"} />
                      {rellenarE(texto(b.ajustes, "label"), venta)}
                    </dt>
                    <dd className="m-0 pl-[34px] text-[18px] leading-[1.5] text-[#1f2a37] md:pl-0">{formato(rellenarE(texto(b.ajustes, "value"), venta))}</dd>
                  </div>
                ))}
              </dl>
            )}
            </details>
            {datos.some((b) => b.ajustes.jump === true) && (
              <SaltarFicha destino={otros[0] ? `pliegue-${otros[0].id}` : `fin-${seccion.id}`} etiqueta={tx(a, "skip_label", "Ir a lo que sigue (dejar de ver la ficha técnica)")} />
            )}
          </div>
        )}
        {otros.length > 0 && (
        <div className="mt-7 overflow-hidden rounded-xl border-2 border-[#dde2e8] bg-white">
          {otros.map((p, i) => (
            <details key={p.id} id={`pliegue-${p.id}`} data-pieza={p.id} className={`group ${i ? "border-t-2 border-[#dde2e8]" : ""}`}>
              <summary className="flex min-h-[64px] cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-titulo text-[20px] leading-snug font-semibold text-[#0b2545] group-open:bg-[#f4f6f8]">
                {formato(rellenarE(texto(p.ajustes, "heading"), venta))}
                <svg viewBox="0 0 24 24" className="size-6 shrink-0 transition-transform group-open:rotate-180" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </summary>
              <div className="px-5 pt-1 pb-5">
                {texto(p.ajustes, "description") && <TextoRico html={rellenarE(texto(p.ajustes, "description"), venta)} className="text-[18px] leading-[1.6] text-[#1f2a37] [&_ul]:list-disc [&_ul]:pl-6 [&_li+li]:mt-2" />}
              </div>
            </details>
          ))}
        </div>
        )}
        <span id={`fin-${seccion.id}`} />
      </div>
    </section>
  );
}
