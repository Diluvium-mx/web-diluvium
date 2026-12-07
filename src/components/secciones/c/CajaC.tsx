// Sección «c-caja»: «Esto trae la caja» (dueño, 7-dic-2026: revisión de portada y ficha de C). Cada pieza que llega
// con su foto, su nombre y para qué sirve, para que la persona sepa que no tiene que comprar nada más. Piezas «item»:
// foto (o «icon»: «llave» dibuja la llave), título y texto. En el celular, un renglón por pieza con la foto a un lado;
// en la computadora, todas en una fila.

import Image from "next/image";
import type { PropsSeccion } from "../registro";
import { texto } from "@/lib/contenido";
import { estiloFoto, marcaEditar } from "@/lib/mapa";
import { textoVersion } from "../landing/datos";
import { formato } from "../landing/formato";
import { claseFondoC, Etiqueta, TITULO_C } from "./comun";

function Llave() {
  return (
    <svg viewBox="0 0 24 24" className="size-[55%] text-(--c-acento)" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d="M14.7 6.3a4 4 0 0 0 5 5l-8.4 8.4a2.1 2.1 0 0 1-3-3z" fill="currentColor" fillOpacity="0.2" />
      <path d="M14.7 6.3a4 4 0 0 1 5-2.2l-2.6 2.6.5 2.3 2.3.5 2.6-2.6a4 4 0 0 1-5.3 5.2" />
    </svg>
  );
}

export function CajaC({ seccion }: PropsSeccion) {
  const a = seccion.ajustes;
  const fondo = texto(a, "fondo") || "claro";
  const piezas = seccion.bloques.filter((b) => b.tipo === "item" && texto(b.ajustes, "heading"));
  if (!piezas.length) return null;
  return (
    <section data-seccion="c-caja" aria-labelledby={`titulo-${seccion.id}`} className={`${claseFondoC(fondo)} py-8 md:py-14`}>
      <div className="marco-version">
        <Etiqueta>{formato(textoVersion(a, "subheading"))}</Etiqueta>
        <h2 id={`titulo-${seccion.id}`} className={`${TITULO_C} titulo-c`}>
          {formato(textoVersion(a, "heading"))}
        </h2>
        {texto(a, "text") && <p className="m-0 mt-3 text-[19px] leading-[1.6]">{formato(textoVersion(a, "text"))}</p>}
        <ul className="m-0 mt-6 grid list-none gap-3 p-0 md:grid-cols-5 md:gap-4">
          {piezas.map((b) => {
            const foto = texto(b.ajustes, "image");
            return (
              <li key={b.id} data-pieza={b.id} className="flex items-center gap-4 rounded-2xl bg-white p-3 ring-1 ring-(--c-linea) md:flex-col md:items-stretch md:p-4 md:text-center">
                <div className="relative flex size-24 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white md:aspect-square md:size-auto md:w-full">
                  {foto ? (
                    <Image src={foto} alt={texto(b.ajustes, "alt")} fill sizes="(min-width: 768px) 200px, 96px" className="object-contain" style={estiloFoto(b.ajustes)} {...marcaEditar(seccion.id, b.id, "image")} />
                  ) : (
                    <span className="flex size-full items-center justify-center rounded-xl bg-(--c-acento-claro)">
                      <Llave />
                    </span>
                  )}
                </div>
                <div>
                  <p className="m-0 font-titulo text-[19px] leading-snug font-medium text-(--c-tinta)">{formato(textoVersion(b.ajustes, "heading"))}</p>
                  {texto(b.ajustes, "text") && <p className="m-0 mt-1 text-[17px] leading-snug text-(--c-suave)">{formato(textoVersion(b.ajustes, "text"))}</p>}
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
