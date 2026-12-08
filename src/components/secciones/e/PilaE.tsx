// Sección «e-pila»: lo que recibe, en una sola pila (investigación, producto › 7; Hormozi: subir el valor en vez de bajar
// el precio). Piezas «item»: foto chica o ícono, título y texto, cada una con su palomita. Desde el 4-dic-2026 (dueño) la
// pila es lo que trae la caja, con una foto chica de cada cosa. Abajo, el total («total_text», con
// {precio}) y la comparación con lo que cuesta una inundación («compare_text» y su fuente «compare_source»; un dato
// real, nunca inventado), con una foto que lo ilustra debajo («compare_image», dueño 4-dic-2026: «Producto 72»). Sin
// bonos hasta que el dueño diga cuáles son reales (decisión del 1-dic-2026). Desde el 8-dic-2026 (dueño: «suele ser muy
// larga y la gente no la va a ver») la lista va cerrada: el título es la pregunta y la lista se abre ahí mismo al
// tocarlo; el total y la comparación siguen a la vista.

import Image from "next/image";
import type { PropsSeccion } from "../registro";
import { texto } from "@/lib/contenido";
import { estiloFoto, marcaEditar } from "@/lib/mapa";
import { datosVenta } from "../landing/datos";
import { formatoE as formato } from "./formatoE";
import { claseFondoE, IconoE, rellenarE } from "./comun";

export function PilaE({ seccion, producto }: PropsSeccion) {
  const a = seccion.ajustes;
  const venta = datosVenta(texto(a, "producto") || producto?.nombre || undefined);
  const t = (clave: string) => rellenarE(texto(a, clave), venta);
  const cosas = seccion.bloques.filter((b) => b.tipo === "item" && texto(b.ajustes, "heading"));
  if (!cosas.length) return null;
  return (
    <section data-seccion={seccion.tipo} id={seccion.id} aria-labelledby={`titulo-${seccion.id}`} className={`${claseFondoE(texto(a, "fondo") || "gris")} py-12 md:py-20`}>
      <div className="marco-version max-w-[900px]">
        <div className="overflow-hidden rounded-xl border-2 border-[#0b2545] bg-white">
          <details className="group/caja">
            <summary className="flex min-h-16 cursor-pointer list-none items-center gap-3 px-4 py-4 md:px-6 [&::-webkit-details-marker]:hidden">
              <h2 id={`titulo-${seccion.id}`} className="titulo-version m-0 flex-1 text-[24px] leading-tight text-[#0b2545] md:text-[30px]">
                {formato(t("heading"))}
              </h2>
              <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-[#0b2545] text-white transition-transform group-open/caja:rotate-180" aria-hidden="true">
                <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" focusable="false">
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </span>
            </summary>
          <ul className="m-0 grid list-none border-t border-[#dde2e8] p-0">
            {cosas.map((b, i) => (
              <li key={b.id} data-pieza={b.id} className={`flex items-start gap-4 px-4 py-4 md:px-6 ${i ? "border-t border-[#dde2e8]" : ""}`}>
                {texto(b.ajustes, "image") ? (
                  <span className="relative size-16 shrink-0 overflow-hidden rounded-lg border border-[#dde2e8] bg-white">
                    <Image src={texto(b.ajustes, "image")} alt={texto(b.ajustes, "alt")} fill sizes="64px" className="object-contain p-1" style={estiloFoto(b.ajustes)} {...marcaEditar(seccion.id, b.id, "image")} />
                  </span>
                ) : (
                  <span className="flex size-16 shrink-0 items-center justify-center rounded-lg bg-[#fff4d1] text-[#7a5200]">
                    <IconoE nombre={texto(b.ajustes, "icon") || "palomita"} className="size-8" />
                  </span>
                )}
                <div className="min-w-0 flex-1">
                  <p className="m-0 flex items-start gap-2 font-titulo text-[20px] leading-snug font-semibold text-[#0b2545]">{formato(rellenarE(texto(b.ajustes, "heading"), venta))}</p>
                  {texto(b.ajustes, "text") && <p className="m-0 mt-1 text-[17px] leading-[1.5]">{formato(rellenarE(texto(b.ajustes, "text"), venta))}</p>}
                </div>
                <svg viewBox="0 0 24 24" className="mt-2 size-7 shrink-0 text-[#15803d]" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
                  <path d="M5 12.5l4.5 4.5L19 7.5" />
                </svg>
              </li>
            ))}
          </ul>
          </details>
          {texto(a, "total_text") && <p className="m-0 bg-[#0b2545] px-4 py-4 text-center font-titulo text-[24px] leading-tight font-bold text-white md:text-[28px]">{formato(t("total_text"))}</p>}
        </div>
        {texto(a, "compare_text") && (
          <div className="mt-5 rounded-xl border-l-[6px] border-[#b42318] bg-white p-5">
            <p className="m-0 text-[18px] leading-[1.55]">{formato(t("compare_text"))}</p>
            {texto(a, "compare_source") && <p className="m-0 mt-2 text-[15px] leading-snug text-[#4a5568]">{t("compare_source")}</p>}
            {texto(a, "compare_image") && (
              <div className="relative mt-4 aspect-[4/3] overflow-hidden rounded-lg bg-[#e6eaef]">
                <Image
                  src={texto(a, "compare_image")}
                  alt={texto(a, "compare_alt")}
                  fill
                  sizes="(min-width: 900px) 820px, calc(100vw - 72px)"
                  className="object-cover"
                  style={estiloFoto(a, "compare_image")}
                  {...marcaEditar(seccion.id, "", "compare_image")}
                />
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
