// Sección «c-beneficios»: los beneficios con su prueba (dueño, 7-dic-2026: revisión de portada y ficha de C; aquí
// quedaron los 3 puntos que antes iban debajo del botón). Cada uno con una foto que lo demuestra, un título corto y el
// porqué. Piezas «benefit»: foto, título, texto y, si traen «video» (el de Shark Tank), un botón que abre su ventana.
// En el celular, una tarjeta debajo de otra; en la computadora, de dos en dos. Con una sola pieza (Shark Tank, que el
// dueño separó de los beneficios el 8-dic-2026) la tarjeta va a lo ancho, con la foto a un lado en la computadora.
// Desde el 9-dic-2026 (revisión de ventas, A1-P4 y A1-P6 juntos) Shark Tank vuelve como cuarta pieza, y en el celular
// cada tarjeta lleva la foto chica a un lado, para que las 4 quepan en poco más de una pantalla.

import Image from "next/image";
import type { PropsSeccion } from "../registro";
import { texto } from "@/lib/contenido";
import { estiloFoto, marcaEditar } from "@/lib/mapa";
import { textoVersion, tx } from "../landing/datos";
import { formato } from "../landing/formato";
import { VentanaSharkTank } from "../landing/VentanaSharkTank";
import { claseFondoC, Etiqueta, TITULO_C } from "./comun";

export function BeneficiosC({ seccion }: PropsSeccion) {
  const a = seccion.ajustes;
  const fondo = texto(a, "fondo") || "blanco";
  const lista = seccion.bloques.filter((b) => b.tipo === "benefit" && texto(b.ajustes, "heading"));
  if (!lista.length) return null;
  const sola = lista.length === 1;
  return (
    <section data-seccion="c-beneficios" aria-labelledby={`titulo-${seccion.id}`} className={`${claseFondoC(fondo)} py-8 md:py-14`}>
      <div className="marco-version">
        <Etiqueta>{formato(textoVersion(a, "subheading"))}</Etiqueta>
        <h2 id={`titulo-${seccion.id}`} className={`${TITULO_C} titulo-c`}>
          {formato(textoVersion(a, "heading"))}
        </h2>
        <ul className={`m-0 mt-6 grid list-none gap-5 p-0 md:gap-6 ${sola ? "max-w-[1000px]" : "md:grid-cols-2"}`}>
          {lista.map((b) => {
            const ba = b.ajustes;
            const foto = texto(ba, "image");
            const video = texto(ba, "video");
            return (
              <li key={b.id} data-pieza={b.id} className={`overflow-hidden rounded-3xl bg-(--c-fondo) ring-1 ring-(--c-linea) ${sola ? "md:grid md:grid-cols-2 md:items-center" : "flex items-center md:block"}`}>
                {foto && (
                  <div className={`relative ${sola ? "aspect-[4/3] md:h-full" : "aspect-square w-[40%] shrink-0 self-stretch md:aspect-[16/10] md:w-auto"}`}>
                    <Image src={foto} alt={texto(ba, "alt")} fill sizes={sola ? "(min-width: 768px) 560px, calc(100vw - 32px)" : "(min-width: 768px) 560px, 40vw"} className="object-cover" style={estiloFoto(ba)} {...marcaEditar(seccion.id, b.id, "image")} />
                  </div>
                )}
                <div className={`min-w-0 ${texto(ba, "text") || video ? "p-4 md:p-6" : "px-4 py-4 md:px-6"}`}>
                  <p className={`m-0 font-titulo leading-snug font-medium text-(--c-tinta) ${sola ? "text-[23px]" : "text-[21px] md:text-[23px]"}`}>{formato(textoVersion(ba, "heading"))}</p>
                  {texto(ba, "text") && <p className="m-0 mt-2 text-[18px] leading-[1.6]">{formato(textoVersion(ba, "text"))}</p>}
                  {video && (
                    <VentanaSharkTank
                      className="mt-3 inline-flex min-h-11 cursor-pointer items-center gap-2 text-left text-[18px] font-semibold text-(--c-tinta) underline decoration-boton decoration-[3px] underline-offset-4"
                      etiqueta={tx(ba, "video_text", "Ver el video del programa")}
                      titulo={tx(ba, "popup_title", "Shark Tank México")}
                      video={video}
                      reproducir
                      cerrar={tx(ba, "close_text", "Seguir viendo la compuerta")}
                    >
                      {tx(ba, "video_text", "Ver el video del programa")}
                    </VentanaSharkTank>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
