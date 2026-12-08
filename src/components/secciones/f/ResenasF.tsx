// Sección «f-resenas»: «Lo que dicen quienes ya lo tienen» de Bebbia (docs/estudio-bebbia.md › 7). Tarjetas de reseña
// en una fila que se pasa con flechas (o con el dedo): estrellas, el texto cortado con «Leer más», la inicial en un
// círculo, el nombre y «Reseña en la tienda». Salen de las reseñas publicadas: las que tienen la calificación mínima
// («min_stars») y texto de al menos 40 letras, hasta «count». Arriba, la pastilla con la calificación de la tienda.

import type { PropsSeccion } from "../registro";
import { numero, texto } from "@/lib/contenido";
import { calificacion, tx } from "../landing/datos";
import { AdornoF, claseFondoF, oscuroF, RESENAS, rellenarF, TituloF } from "./comun";
import { ResenasFCliente } from "./ResenasFCliente";

export function ResenasF({ seccion }: PropsSeccion) {
  const a = seccion.ajustes;
  const minimo = numero(a, "min_stars", 5);
  const cuantas = numero(a, "count", 12);
  const resenas = RESENAS.filter((r) => Number(r.calificacion) >= minimo && r.texto.trim().length >= 40)
    .slice(0, cuantas)
    .map((r, i) => ({ id: `r${i}`, nombre: r.nombre.trim(), estrellas: Number(r.calificacion), texto: r.texto.trim() }));
  const fondo = texto(a, "fondo");
  return (
    <section data-seccion={seccion.tipo} id={seccion.id} aria-labelledby={`titulo-${seccion.id}`} className={`${claseFondoF(fondo)} scroll-mt-28 py-14 md:py-20`}>
      <AdornoF fondo={fondo} palabra={tx(a, "watermark", "4.9")} lado="izquierda" />
      <div className="marco-version">
        <TituloF id={`titulo-${seccion.id}`} centrado oscuro={oscuroF(fondo)}>
          {rellenarF(texto(a, "heading"))}
        </TituloF>
        {texto(a, "rating_text") && (
          <p className="m-0 mt-4 flex justify-center">
            <span className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#dbe6f5] bg-white px-4 text-[16px] font-semibold text-[#0b2545]">
              <svg viewBox="0 0 20 20" className="size-5 text-[#f5a623]" fill="currentColor" aria-hidden="true" focusable="false">
                <path d="M10 1.5l2.6 5.5 6 .7-4.5 4.1 1.2 5.9L10 14.8 4.7 17.7l1.2-5.9L1.4 7.7l6-.7L10 1.5z" />
              </svg>
              <strong>{calificacion()}</strong> {rellenarF(texto(a, "rating_text"))}
            </span>
          </p>
        )}
        <ResenasFCliente
          resenas={resenas}
          textos={{ leerMas: tx(a, "more_text", "Leer más"), leerMenos: tx(a, "less_text", "Leer menos"), origen: tx(a, "source_text", "Reseña en la tienda"), anterior: tx(a, "prev_button", "Reseñas anteriores"), siguiente: tx(a, "next_button", "Más reseñas") }}
        />
      </div>
    </section>
  );
}
