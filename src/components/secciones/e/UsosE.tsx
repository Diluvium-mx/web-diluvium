// Sección «e-usos»: dónde se usa (investigación, portada › 7). Piezas «place»: foto, título y texto. Desde el
// 8-dic-2026 (dueño: la portada de E, nueva y distinta de C y D) cada lugar es una foto alta con el título y el texto
// encima, sobre una sombra. En el celular se pasan de lado con el dedo (se asoma la siguiente); en la computadora, las
// 3 en fila. Dueño, 8-dic-2026: sin el título de cada foto («En su casa»… ya lo dice el título de la sección); solo el
// texto que explica, más grande. «heading» de cada pieza se conserva para el administrador.

import Image from "next/image";
import type { PropsSeccion } from "../registro";
import { texto } from "@/lib/contenido";
import { estiloFoto, marcaEditar } from "@/lib/mapa";
import { formatoE as formato } from "./formatoE";
import { claseFondoE, rellenarE, TituloE } from "./comun";

export function UsosE({ seccion }: PropsSeccion) {
  const a = seccion.ajustes;
  const t = (clave: string) => rellenarE(texto(a, clave));
  const lugares = seccion.bloques.filter((b) => b.tipo === "place" && (texto(b.ajustes, "text") || texto(b.ajustes, "image")));
  return (
    <section data-seccion={seccion.tipo} id={seccion.id} aria-labelledby={`titulo-${seccion.id}`} className={`${claseFondoE(texto(a, "fondo") || "gris")} py-12 md:py-20`}>
      <div className="marco-version">
        <TituloE id={`titulo-${seccion.id}`}>{formato(t("heading"))}</TituloE>
      </div>
      <div className="marco-version max-md:px-0">
      <ul className="m-0 mt-7 flex list-none snap-x snap-mandatory gap-3.5 overflow-x-auto scroll-px-4 px-4 pb-2 [scrollbar-width:none] md:grid md:grid-cols-3 md:gap-5 md:overflow-visible md:px-0">
        {lugares.map((b, i) => {
          const foto = texto(b.ajustes, "image");
          return (
            <li key={b.id} data-pieza={b.id} className="relative aspect-[3/4] w-[78%] shrink-0 snap-start overflow-hidden rounded-2xl bg-[#0b2545] md:w-auto">
              {foto && <Image src={foto} alt={texto(b.ajustes, "alt")} fill sizes="(min-width: 768px) 400px, 78vw" className="object-cover" style={estiloFoto(b.ajustes)} {...marcaEditar(seccion.id, b.id, "image")} />}
              <div aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-[#0b2545] via-[#0b2545]/45 to-transparent" />
              <span className="absolute top-3 left-3 flex size-10 items-center justify-center rounded-full bg-[#ffc83d] font-titulo text-[18px] font-extrabold text-[#0b2545]">{i + 1}</span>
              <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                {texto(b.ajustes, "text") && <p className="m-0 font-titulo text-[21px] leading-[1.3] font-bold text-white md:text-[22px]">{formato(rellenarE(texto(b.ajustes, "text")))}</p>}
              </div>
            </li>
          );
        })}
      </ul>
      </div>
    </section>
  );
}
