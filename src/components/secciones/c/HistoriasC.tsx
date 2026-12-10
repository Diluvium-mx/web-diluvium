// Sección «c-historias»: «Así funciona, paso a paso». Desde el 25-nov-2026 (40-60 años) ya no son historias que pasan
// solas: los 4 pasos van uno abajo de otro, cada uno con su foto, un número grande, el título y el texto, para leerlos
// con calma. En computadora, de dos en dos. Piezas «slide»: foto, título y texto.
// Desde el 9-dic-2026 (revisión de ventas, A1-I5 medía más de 2 pantallas) en el celular también van de dos en dos,
// con la foto cuadrada y el número encima de la foto, para que los 4 pasos quepan en una pantalla.
// Con «diseno: fila» (propuesta del 9-dic-2026, como los pasos de G, f-pasos): los números van sobre una línea en forma de
// ola, en fila en la computadora y uno debajo de otro en el celular, cada uno con su foto, título y texto.
// Desde el 9-dic-2026 (dueño) una luz recorre la línea del 1 al 4 (Mapa 28, 32, 36 y 40) y cada número se enciende en
// naranja al llegar, una vuelta cada 6 s (c/fondos-c.css › c-pasos-linea, c-paso-…, c-tramo-…).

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
  if (texto(a, "diseno") === "fila") return <PasosEnFila seccion={seccion} />;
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

// Las clases van completas para que Tailwind las encuentre: animación del número en el celular y en la computadora, y
// del tramo de línea que baja hasta el siguiente número en el celular.
const ANIM_NUMERO = [
  "animate-[c-paso-1-cel_6s_linear_infinite] md:animate-[c-paso-1_6s_linear_infinite]",
  "animate-[c-paso-2-cel_6s_linear_infinite] md:animate-[c-paso-2_6s_linear_infinite]",
  "animate-[c-paso-3-cel_6s_linear_infinite] md:animate-[c-paso-3_6s_linear_infinite]",
  "animate-[c-paso-4-cel_6s_linear_infinite] md:animate-[c-paso-4_6s_linear_infinite]",
];
const ANIM_TRAMO = ["animate-[c-tramo-1_6s_linear_infinite]", "animate-[c-tramo-2_6s_linear_infinite]", "animate-[c-tramo-3_6s_linear_infinite]"];
const OLA = "M0 48 C 120 48, 200 18, 300 22 S 480 58, 600 50 S 780 12, 900 20 S 1080 52, 1200 40";

/** Los pasos en fila sobre una línea de ola, como los de G (f-pasos), con su foto. */
function PasosEnFila({ seccion }: PropsSeccion) {
  const a = seccion.ajustes;
  const fondo = texto(a, "fondo") || "blanco";
  const pasos = seccion.bloques.filter((b) => b.tipo === "slide");
  return (
    <section data-seccion="c-historias" id="como-funciona" aria-labelledby={`titulo-${seccion.id}`} className={`${claseFondoC(fondo)} py-8 md:py-14`}>
      <div className="marco-version">
        <div className="lg:text-center">
          <Etiqueta>{formato(textoVersion(a, "subheading"))}</Etiqueta>
          <h2 id={`titulo-${seccion.id}`} className={`${TITULO_C} titulo-c`}>
            {formato(textoVersion(a, "heading"))}
          </h2>
          {texto(a, "text") && <p className="m-0 mt-3 text-[18px] leading-[1.6] lg:mx-auto lg:max-w-[40rem]">{formato(textoVersion(a, "text"))}</p>}
        </div>
        <div className="relative mt-8 md:mt-10">
          <svg viewBox="0 0 1200 80" preserveAspectRatio="none" className="absolute top-[4px] left-0 hidden h-[60px] w-full md:block" aria-hidden="true" focusable="false">
            <defs>
              <linearGradient id={`ola-${seccion.id}`} x1="0" x2="1">
                <stop offset="0" stopColor="#9fd0ff" />
                <stop offset="1" stopColor="#1663a8" />
              </linearGradient>
            </defs>
            <path d={OLA} fill="none" stroke={`url(#ola-${seccion.id})`} strokeWidth="5" strokeLinecap="round" />
            <path d={OLA} pathLength={1} fill="none" stroke="#e07b0c" strokeWidth="5" strokeLinecap="round" strokeDasharray="1" strokeDashoffset="1" className="animate-[c-pasos-linea_6s_linear_infinite] motion-reduce:hidden" />
          </svg>
          <ol className="relative m-0 grid list-none gap-6 p-0 md:grid-cols-4 md:gap-5">
            {pasos.map((b, i) => (
              <li key={b.id} data-pieza={b.id} className="relative grid grid-cols-[52px_minmax(0,1fr)] gap-4 md:block md:text-center">
                {i < pasos.length - 1 && (
                  <span aria-hidden="true" className="absolute top-14 bottom-[-24px] left-[25px] w-[3px] overflow-hidden rounded-full bg-[#cfe0fa] md:hidden">
                    <span className={`absolute inset-0 origin-top scale-y-0 bg-[#e07b0c] motion-reduce:hidden ${ANIM_TRAMO[i] ?? ""}`} />
                  </span>
                )}
                <span
                  aria-hidden="true"
                  className={`relative z-[1] flex size-[52px] items-center justify-center rounded-full border-[5px] border-white bg-(--c-tinta) font-titulo text-[21px] font-bold text-white shadow-[0_6px_16px_-6px_rgba(15,39,71,0.7)] motion-reduce:animate-none md:mx-auto ${ANIM_NUMERO[i] ?? ""} ${["md:mt-[16px]", "md:-mt-[2px]", "md:mt-[20px]", "md:mt-[6px]"][i % 4]}`}
                >
                  {i + 1}
                </span>
                <div className="md:mt-4">
                  {texto(b.ajustes, "image") && (
                    <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border-2 border-(--c-linea) bg-white">
                      <Image src={texto(b.ajustes, "image")} alt={texto(b.ajustes, "alt")} fill sizes="(min-width: 768px) 300px, calc(100vw - 100px)" className="object-cover" style={estiloFoto(b.ajustes)} {...marcaEditar(seccion.id, b.id, "image")} />
                    </div>
                  )}
                  <h3 className="titulo-c m-0 mt-3 font-titulo text-[20px] leading-tight font-medium md:text-[22px]">
                    <span className="sr-only">Paso {i + 1}. </span>
                    {formato(textoVersion(b.ajustes, "heading"))}
                  </h3>
                  {texto(b.ajustes, "text") && <p className="m-0 mt-1.5 text-[17px] leading-[1.5]">{formato(textoVersion(b.ajustes, "text"))}</p>}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
