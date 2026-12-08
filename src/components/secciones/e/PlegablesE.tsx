// Sección «e-plegables»: la descripción larga en secciones plegables dentro de la página, nunca en otra página ni en
// pestañas (investigación, producto › 11; Baymard). Piezas «fold»: título y texto con formato; con «content» = «ficha»
// muestra la tabla de la ficha técnica (piezas «spec»: dato y valor). Una pieza con «show» apagado no se ve: así espera
// «Qué viene en la caja» hasta que el dueño confirme la lista (decisión del 1-dic-2026). La ficha técnica es larga:
// mientras se ven los renglones con «jump» (peso, grosor, marco) aparece la flecha flotante de B que lleva a lo que
// sigue después de la tabla (SaltarFicha; dueño, 4-dic-2026, en lugar de la flecha al final de la tabla).

import type { PropsSeccion } from "../registro";
import { texto } from "@/lib/contenido";
import { TextoRico } from "@/components/comunes/Texto";
import { formatoE as formato } from "./formatoE";
import { datosVenta, tx } from "../landing/datos";
import { claseFondoE, rellenarE, TituloE } from "./comun";
import { SaltarFicha } from "./SaltarFicha";

export function PlegablesE({ seccion, producto }: PropsSeccion) {
  const a = seccion.ajustes;
  const venta = datosVenta(texto(a, "producto") || producto?.nombre || undefined);
  const t = (clave: string) => rellenarE(texto(a, clave), venta);
  const pliegues = seccion.bloques.filter((b) => b.tipo === "fold" && texto(b.ajustes, "heading") && b.ajustes.show !== false);
  const datos = seccion.bloques.filter((b) => b.tipo === "spec" && texto(b.ajustes, "label"));
  if (!pliegues.length) return null;
  return (
    <section data-seccion={seccion.tipo} id={seccion.id} aria-labelledby={`titulo-${seccion.id}`} className={`${claseFondoE(texto(a, "fondo") || "blanco")} py-12 md:py-20`}>
      <div className="marco-version max-w-[900px]">
        <TituloE id={`titulo-${seccion.id}`}>{formato(t("heading"))}</TituloE>
        <div className="mt-7 overflow-hidden rounded-xl border-2 border-[#dde2e8] bg-white">
          {pliegues.map((p, i) => (
            <details key={p.id} id={`pliegue-${p.id}`} data-pieza={p.id} className={`group ${i ? "border-t-2 border-[#dde2e8]" : ""}`}>
              <summary className="flex min-h-[64px] cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-titulo text-[20px] leading-snug font-semibold text-[#0b2545] group-open:bg-[#f4f6f8]">
                {formato(rellenarE(texto(p.ajustes, "heading"), venta))}
                <svg viewBox="0 0 24 24" className="size-6 shrink-0 transition-transform group-open:rotate-180" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </summary>
              <div className="px-5 pt-1 pb-5">
                {texto(p.ajustes, "description") && <TextoRico html={rellenarE(texto(p.ajustes, "description"), venta)} className="text-[18px] leading-[1.6] text-[#1f2a37] [&_ul]:list-disc [&_ul]:pl-6 [&_li+li]:mt-2" />}
                {texto(p.ajustes, "content") === "ficha" && datos.length > 0 && (
                  <table className="mt-2 w-full border-collapse overflow-hidden rounded-xl text-left text-[17px] ring-1 ring-[#dde2e8]">
                    <tbody>
                      {datos.map((b, k) => (
                        <tr key={b.id} data-pieza={b.id} data-saltar={b.ajustes.jump === true ? "" : undefined} className={k % 2 ? "bg-white" : "bg-[#f4f6f8]"}>
                          <th scope="row" className="w-[42%] px-4 py-3 align-top font-titulo font-semibold text-[#0b2545]">
                            {rellenarE(texto(b.ajustes, "label"), venta)}
                          </th>
                          <td className="px-4 py-3 align-top leading-[1.5] text-[#1f2a37]">{formato(rellenarE(texto(b.ajustes, "value"), venta))}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
                {texto(p.ajustes, "content") === "ficha" && datos.some((b) => b.ajustes.jump === true) && (
                  <SaltarFicha destino={pliegues[i + 1] ? `pliegue-${pliegues[i + 1].id}` : `fin-${seccion.id}`} etiqueta={tx(a, "skip_label", "Ir a lo que sigue (dejar de ver la ficha técnica)")} />
                )}
              </div>
            </details>
          ))}
        </div>
        <span id={`fin-${seccion.id}`} />
      </div>
    </section>
  );
}
