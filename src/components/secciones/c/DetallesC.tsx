// Sección «c-detalles»: «Medidas y materiales» (dueño, 7-dic-2026: revisión de portada y ficha de C). Lo que se lee
// antes de comprar, en apartados que se abren al tocarlos (cerrados no estorban): las medidas de cada tamaño (salen del
// catálogo, con su precio), los materiales (piezas «spec»), el envío y las devoluciones, y la garantía. Piezas «fold»:
// título y texto; con «content» = «medidas» o «materiales», la tabla de tamaños o la lista de materiales.

import type { PropsSeccion } from "../registro";
import { texto } from "@/lib/contenido";
import { TextoRico } from "@/components/comunes/Texto";
import { datosVenta, pesos, PRODUCTO_PRINCIPAL, rellenar, textoVersion, tx } from "../landing/datos";
import { formato } from "../landing/formato";
import { claseFondoC, Etiqueta, TITULO_C } from "./comun";

export function DetallesC({ seccion, producto }: PropsSeccion) {
  const a = seccion.ajustes;
  const fondo = texto(a, "fondo") || "blanco";
  const venta = datosVenta(producto?.nombre ?? (texto(a, "producto") || PRODUCTO_PRINCIPAL));
  const apartados = seccion.bloques.filter((b) => b.tipo === "fold" && texto(b.ajustes, "heading"));
  const materiales = seccion.bloques.filter((b) => b.tipo === "spec" && texto(b.ajustes, "label"));
  // Si todos los tamaños cuestan lo mismo, la columna del precio no dice nada.
  const conPrecio = !!venta && new Set(venta.tamanos.map((t) => t.precio)).size > 1;
  if (!apartados.length) return null;
  return (
    <section data-seccion="c-detalles" id="detalles" aria-labelledby={`titulo-${seccion.id}`} className={`${claseFondoC(fondo)} py-8 md:py-14`}>
      <div className="marco-version max-w-[880px]">
        <Etiqueta>{formato(textoVersion(a, "subheading"))}</Etiqueta>
        <h2 id={`titulo-${seccion.id}`} className={`${TITULO_C} titulo-c`}>
          {formato(textoVersion(a, "heading"))}
        </h2>
        <div className="mt-6 grid gap-3">
          {apartados.map((b) => {
            const contenido = texto(b.ajustes, "content");
            return (
              <details key={b.id} data-pieza={b.id} className="group rounded-2xl border-2 border-(--c-linea) bg-white open:border-(--c-acento)">
                <summary className="flex min-h-[68px] cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-titulo text-[20px] leading-snug font-medium text-(--c-tinta)">
                  {formato(textoVersion(b.ajustes, "heading"))}
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-(--c-fondo) text-[26px] leading-none text-(--c-acento)" aria-hidden="true">
                    <span className="group-open:hidden">+</span>
                    <span className="hidden group-open:inline">−</span>
                  </span>
                </summary>
                <div className="px-5 pb-5">
                  {contenido === "medidas" && venta && (
                    <table className="w-full border-collapse text-left text-[17px]">
                      <thead>
                        <tr className="border-b-2 border-(--c-linea) text-(--c-suave)">
                          <th className="py-2 pr-3 font-semibold">{tx(b.ajustes, "column_size", "Tamaño")}</th>
                          <th className="py-2 pr-3 font-semibold">{tx(b.ajustes, "column_width", "Ancho de su entrada")}</th>
                          {conPrecio && <th className="py-2 text-right font-semibold">{tx(b.ajustes, "column_price", "Precio")}</th>}
                        </tr>
                      </thead>
                      <tbody>
                        {venta.tamanos.map((t) => (
                          <tr key={t.id} className="border-b border-(--c-linea) last:border-0">
                            <td className="py-2.5 pr-3 font-semibold text-(--c-tinta)">{t.nombre}</td>
                            <td className="py-2.5 pr-3">{t.medidas}</td>
                            {conPrecio && <td className="py-2.5 text-right font-semibold text-(--c-tinta)">{pesos(t.precio)}</td>}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}
                  {contenido === "materiales" && materiales.length > 0 && (
                    <dl className="m-0 grid gap-3">
                      {materiales.map((m) => (
                        <div key={m.id} data-pieza={m.id} className="grid gap-0.5 border-b border-(--c-linea) pb-3 last:border-0 last:pb-0 sm:grid-cols-[13rem_1fr] sm:gap-4">
                          <dt className="text-[17px] font-semibold text-(--c-tinta)">{textoVersion(m.ajustes, "label", venta)}</dt>
                          <dd className="m-0 text-[17px] leading-snug">{textoVersion(m.ajustes, "value", venta)}</dd>
                        </div>
                      ))}
                    </dl>
                  )}
                  {texto(b.ajustes, "description") && <TextoRico html={rellenar(texto(b.ajustes, "description"), venta)} className={`text-[18px] leading-[1.6] text-(--c-texto) ${contenido ? "mt-4" : ""}`} />}
                </div>
              </details>
            );
          })}
        </div>
      </div>
    </section>
  );
}
