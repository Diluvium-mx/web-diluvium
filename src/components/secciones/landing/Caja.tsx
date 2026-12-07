// Sección «landing-caja»: lo que trae la caja (Producto de B1, revisión de portada contra ficha, dueño 7-dic-2026).
// Va en la ficha antes de las reseñas: la persona que ya está decidiendo ve qué recibe. Cada pieza «item» es una cosa
// de la caja con su foto (o, si no tiene, el dibujo de una llave), su nombre y una línea de para qué sirve.
// En el celular, renglones con la foto chica a la izquierda; en computadora, las cinco en fila con la foto arriba.

import Image from "next/image";
import type { PropsSeccion } from "../registro";
import { texto } from "@/lib/contenido";
import { estiloFoto, marcaEditar } from "@/lib/mapa";
import { textoVersion } from "./datos";
import { formato } from "./formato";
import { claseFondo, fondoPropio } from "./Olas";

/** Llave de tuercas, para lo que no tiene foto (la llave de los tornillos de abajo). */
function IconoLlave({ className = "size-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d="M14.7 6.3a4 4 0 0 0-5.4 5.2L3.5 17.3a1.7 1.7 0 0 0 2.4 2.4l5.8-5.8a4 4 0 0 0 5.2-5.4l-2.5 2.5-2.4-.6-.6-2.4 2.5-2.5z" />
    </svg>
  );
}

export function CajaVersion({ seccion }: PropsSeccion) {
  const a = seccion.ajustes;
  const items = seccion.bloques.filter((b) => b.tipo === "item" && texto(b.ajustes, "heading"));
  if (!items.length) return null;
  return (
    <section data-seccion="landing-caja" id="caja" aria-labelledby={`titulo-${seccion.id}`} className={`${claseFondo(fondoPropio(a, "cielo"))} py-14 text-marino md:py-20`}>
      <div className="marco-version">
        <h2 id={`titulo-${seccion.id}`} className="titulo-version m-0 max-w-[40rem] text-[28px] md:text-[38px]">
          {formato(textoVersion(a, "heading"))}
        </h2>
        {texto(a, "text") && <p className="m-0 mt-3 max-w-[40rem] text-[17px] leading-[1.55] text-tinta">{formato(textoVersion(a, "text"))}</p>}
        <ul className="m-0 mt-8 grid list-none gap-3 p-0 md:mt-10 md:grid-cols-3 md:gap-4 lg:grid-cols-5">
          {items.map((b) => {
            const foto = texto(b.ajustes, "image");
            return (
              <li key={b.id} data-pieza={b.id} className="flex items-center gap-4 rounded-2xl bg-white p-3 pr-4 md:flex-col md:items-stretch md:p-4">
                <div className="relative grid size-[76px] shrink-0 place-items-center overflow-hidden rounded-xl bg-white md:aspect-square md:size-auto md:w-full">
                  {foto ? (
                    <Image
                      src={foto}
                      alt={texto(b.ajustes, "alt")}
                      fill
                      sizes="(min-width: 1200px) 230px, (min-width: 1024px) 18vw, (min-width: 768px) 30vw, 76px"
                      className="object-contain"
                      style={estiloFoto(b.ajustes)}
                      {...marcaEditar(seccion.id, b.id, "image")}
                    />
                  ) : (
                    <span className="grid size-full place-items-center rounded-xl bg-niebla text-marino">
                      <IconoLlave className="size-9 md:size-16" />
                    </span>
                  )}
                </div>
                <div className="min-w-0">
                  <h3 className="m-0 font-titulo text-[18px] leading-tight font-medium md:text-[19px]">{formato(textoVersion(b.ajustes, "heading"))}</h3>
                  {texto(b.ajustes, "text") && <p className="m-0 mt-1 text-[15.5px] leading-[1.45] text-texto-suave">{formato(textoVersion(b.ajustes, "text"))}</p>}
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
