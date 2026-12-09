// Sección «c-historias»: «Así funciona, paso a paso». Desde el 25-nov-2026 (40-60 años) ya no son historias que pasan
// solas: los 4 pasos van uno abajo de otro, cada uno con su foto, un número grande, el título y el texto, para leerlos
// con calma. En computadora, de dos en dos. Piezas «slide»: foto, título y texto.
// Desde el 9-dic-2026 (revisión de ventas, C1-I5 medía más de 2 pantallas) en el celular también van de dos en dos,
// con la foto cuadrada y el número encima de la foto, para que los 4 pasos quepan en una pantalla.

import Image from "next/image";
import type { PropsSeccion } from "../registro";
import { texto } from "@/lib/contenido";
import { estiloFoto, marcaEditar } from "@/lib/mapa";
import { textoVersion } from "../landing/datos";
import { formato } from "../landing/formato";
import { claseFondoC, Etiqueta, TITULO_C } from "./comun";

export function HistoriasC({ seccion }: PropsSeccion) {
  const a = seccion.ajustes;
  const fondo = texto(a, "fondo") || "blanco";
  const pasos = seccion.bloques.filter((b) => b.tipo === "slide");
  return (
    <section data-seccion="c-historias" id="como-funciona" aria-labelledby={`titulo-${seccion.id}`} className={`${claseFondoC(fondo)} py-8 md:py-14`}>
      <div className="marco-version">
        <Etiqueta>{formato(textoVersion(a, "subheading"))}</Etiqueta>
        <h2 id={`titulo-${seccion.id}`} className={`${TITULO_C} titulo-c`}>
          {formato(textoVersion(a, "heading"))}
        </h2>
        {texto(a, "text") && <p className="m-0 mt-3 max-w-[40rem] text-[18px] leading-[1.6]">{formato(textoVersion(a, "text"))}</p>}
        <ol className="m-0 mt-6 grid list-none grid-cols-2 gap-3 p-0 md:mt-8 md:gap-6 lg:gap-8">
          {pasos.map((b, i) => (
            <li key={b.id} data-pieza={b.id} className="relative overflow-hidden rounded-2xl border-2 border-(--c-linea) bg-white md:rounded-3xl">
              {texto(b.ajustes, "image") && (
                <div className="relative aspect-square overflow-hidden bg-(--c-fondo) md:aspect-[4/3]">
                  <Image src={texto(b.ajustes, "image")} alt={texto(b.ajustes, "alt")} fill sizes="(min-width: 768px) 600px, 50vw" className="object-cover" style={estiloFoto(b.ajustes)} {...marcaEditar(seccion.id, b.id, "image")} />
                </div>
              )}
              <div className={`flex gap-4 p-3 md:p-5 ${texto(b.ajustes, "text") ? "" : "items-center"}`}>
                <span className="absolute top-2 left-2 flex size-10 shrink-0 items-center justify-center rounded-full bg-(--c-tinta) font-titulo text-[21px] font-semibold text-white ring-2 ring-white md:static md:size-12 md:text-[24px] md:ring-0" aria-hidden="true">
                  {i + 1}
                </span>
                <div>
                  <h3 className="titulo-c m-0 font-titulo text-[19px] leading-tight font-medium md:text-[23px]">
                    <span className="sr-only">Paso {i + 1}. </span>
                    {formato(textoVersion(b.ajustes, "heading"))}
                  </h3>
                  {texto(b.ajustes, "text") && <p className="m-0 mt-2 text-[18px] leading-[1.55]">{formato(textoVersion(b.ajustes, "text"))}</p>}
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
