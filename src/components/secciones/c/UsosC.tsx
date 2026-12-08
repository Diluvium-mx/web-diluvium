// Sección «c-usos»: «En su casa, su cochera o su negocio» (dueño, 7-dic-2026: revisión de portada y ficha de C). Dónde
// se pone, con fotos reales: la casa, la cochera de un cliente y un negocio. Piezas «place»: foto, título y texto corto.
// En el celular, una debajo de otra con la foto a lo ancho; en la computadora, las tres en fila.

import Image from "next/image";
import type { PropsSeccion } from "../registro";
import { texto } from "@/lib/contenido";
import { estiloFoto, marcaEditar } from "@/lib/mapa";
import { textoVersion } from "../landing/datos";
import { formato } from "../landing/formato";
import { claseFondoC, Etiqueta, TITULO_C } from "./comun";

export function UsosC({ seccion }: PropsSeccion) {
  const a = seccion.ajustes;
  const fondo = texto(a, "fondo") || "claro";
  const lugares = seccion.bloques.filter((b) => b.tipo === "place" && (texto(b.ajustes, "heading") || texto(b.ajustes, "text")));
  if (!lugares.length) return null;
  return (
    <section data-seccion="c-usos" aria-labelledby={`titulo-${seccion.id}`} className={`${claseFondoC(fondo)} py-8 md:py-14`}>
      <div className="marco-version">
        <Etiqueta>{formato(textoVersion(a, "subheading"))}</Etiqueta>
        <h2 id={`titulo-${seccion.id}`} className={`${TITULO_C} titulo-c`}>
          {formato(textoVersion(a, "heading"))}
        </h2>
        <ul className="m-0 mt-7 grid list-none gap-4 p-0 md:grid-cols-3 md:gap-5">
          {lugares.map((b) => {
            const foto = texto(b.ajustes, "image");
            return (
              <li key={b.id} data-pieza={b.id} className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-(--c-tinta) shadow-[0_22px_44px_-26px_rgba(15,39,71,0.55)]">
                {foto && <Image src={foto} alt={texto(b.ajustes, "alt")} fill sizes="(min-width: 768px) 380px, calc(100vw - 32px)" className="object-cover" style={estiloFoto(b.ajustes)} {...marcaEditar(seccion.id, b.id, "image")} />}
                {/* La frase va sobre la foto, abajo, con una sombra azul que sube para que se lea (dueño, 8-dic-2026:
                    sin el título de cada foto, la foto ya dice si es casa, cochera o negocio). */}
                <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-[rgba(6,24,47,0.92)] via-[rgba(6,24,47,0.6)] to-transparent px-5 pt-20 pb-5">
                  {texto(b.ajustes, "heading") && <p className="m-0 font-titulo text-[24px] leading-tight font-bold text-white">{formato(textoVersion(b.ajustes, "heading"))}</p>}
                  {texto(b.ajustes, "text") && <p className="m-0 mt-1 font-titulo text-[22px] leading-[1.2] font-semibold text-white">{formato(textoVersion(b.ajustes, "text"))}</p>}
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
