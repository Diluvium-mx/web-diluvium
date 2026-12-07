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
  const lugares = seccion.bloques.filter((b) => b.tipo === "place" && texto(b.ajustes, "heading"));
  if (!lugares.length) return null;
  return (
    <section data-seccion="c-usos" aria-labelledby={`titulo-${seccion.id}`} className={`${claseFondoC(fondo)} py-8 md:py-14`}>
      <div className="marco-version">
        <Etiqueta>{formato(textoVersion(a, "subheading"))}</Etiqueta>
        <h2 id={`titulo-${seccion.id}`} className={`${TITULO_C} titulo-c`}>
          {formato(textoVersion(a, "heading"))}
        </h2>
        <ul className="m-0 mt-6 grid list-none gap-4 p-0 md:grid-cols-3 md:gap-5">
          {lugares.map((b) => {
            const foto = texto(b.ajustes, "image");
            return (
              <li key={b.id} data-pieza={b.id} className={`overflow-hidden rounded-3xl ${fondo === "blanco" ? "bg-(--c-fondo)" : "bg-white"} ring-1 ring-(--c-linea)`}>
                {foto && (
                  <div className="relative aspect-[4/3] md:aspect-[4/5]">
                    <Image src={foto} alt={texto(b.ajustes, "alt")} fill sizes="(min-width: 768px) 380px, calc(100vw - 32px)" className="object-cover" style={estiloFoto(b.ajustes)} {...marcaEditar(seccion.id, b.id, "image")} />
                  </div>
                )}
                <div className="p-5">
                  <p className="m-0 font-titulo text-[23px] leading-snug font-medium text-(--c-tinta)">{formato(textoVersion(b.ajustes, "heading"))}</p>
                  {texto(b.ajustes, "text") && <p className="m-0 mt-1.5 text-[18px] leading-[1.55]">{formato(textoVersion(b.ajustes, "text"))}</p>}
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
