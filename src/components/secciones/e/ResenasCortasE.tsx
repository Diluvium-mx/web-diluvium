// Sección «e-resenas-cortas»: tres reseñas con foto en la portada y «Ver las 238 reseñas», que lleva a todas en la
// ficha (investigación, portada › 8: en la portada solo 3 cortas; todas viven en la página de producto). Piezas
// «review»: la foto de una reseña publicada («photo»), y con ella se toman el nombre, las estrellas y el texto tal como
// los escribió el cliente (Cialdini, prueba social; Joanna Wiebe, las palabras de los clientes).

import Image from "next/image";
import type { PropsSeccion } from "../registro";
import { texto } from "@/lib/contenido";
import { calificacion, tx } from "../landing/datos";
import { formatoE as formato } from "./formatoE";
import { BOTON_E_CONTORNO, CalificacionE, claseFondoE, EstrellasE, Puente, rellenarE, resenaPorFoto, TARJETA_E, TituloE } from "./comun";

export function ResenasCortasE({ seccion }: PropsSeccion) {
  const a = seccion.ajustes;
  const t = (clave: string) => rellenarE(texto(a, clave));
  const lista = seccion.bloques
    .filter((b) => b.tipo === "review")
    .map((b) => ({ b, r: resenaPorFoto(texto(b.ajustes, "photo")) }))
    .filter((x) => x.r);
  return (
    <section data-seccion={seccion.tipo} id="resenas" aria-labelledby={`titulo-${seccion.id}`} className={`${claseFondoE(texto(a, "fondo") || "blanco")} py-12 md:py-20`}>
      <div className="marco-version">
        <TituloE id={`titulo-${seccion.id}`}>{formato(t("heading"))}</TituloE>
        {texto(a, "rating_text") && (
          <div className="mt-5">
            <CalificacionE numero={calificacion()} texto={t("rating_text")} />
          </div>
        )}
        <ul className="m-0 mt-6 grid list-none gap-4 p-0 md:grid-cols-3 md:gap-5">
          {lista.map(({ b, r }) => (
            <li key={b.id} data-pieza={b.id} className={`${TARJETA_E} grid grid-cols-[112px_minmax(0,1fr)] overflow-hidden md:flex md:flex-col`}>
              <div className="relative min-h-[150px] bg-[#e6eaef] md:aspect-[4/3] md:min-h-0">
                <Image src={texto(b.ajustes, "photo")} alt={`Compuerta de ${r!.nombre} colocada en su entrada`} fill sizes="(min-width: 768px) 380px, 112px" className="object-cover" />
              </div>
              <figure className="m-0 flex flex-1 flex-col p-3.5 md:p-5">
                <EstrellasE n={Number(r!.calificacion)} className="size-[18px]" />
                <blockquote className="m-0 mt-1.5 text-[17px] leading-[1.45] text-[#1f2a37] md:text-[18px] md:leading-[1.5]">«{r!.texto.trim()}»</blockquote>
                <figcaption className="mt-auto pt-1.5 text-[16px] font-bold text-[#0b2545] md:text-[17px]">{r!.nombre}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
        <a href={tx(a, "button_link", "/products/compuerta-anti-inundaciones#resenas")} data-evento="ver_resenas" className={`${BOTON_E_CONTORNO} mt-6 sm:min-w-[320px]`}>
          {t("button_text") || "Ver todas las reseñas"}
        </a>
        <Puente>{formato(t("bridge"))}</Puente>
      </div>
    </section>
  );
}
