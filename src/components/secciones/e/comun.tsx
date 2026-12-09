// Piezas comunes de la versión C (1-dic-2026): la que pone en práctica docs/investigacion-portada-y-producto.md.
// La portada cuenta la historia, casi sin precio, y cada parte abre una pregunta que la siguiente contesta («Puente»).
// La ficha ayuda a decidir: precio grande junto a la foto, tamaños, botón a todo lo ancho, garantía junto al botón, la
// pila de lo que recibe, todas las reseñas, secciones plegables y barra fija de compra.
//
// Aspecto: el de la tienda de D (blanco y gris muy claro, azul marino, naranja para comprar y verde para WhatsApp), así
// las piezas que E toma de D y las páginas secundarias se ven como una sola versión. Cada parte lleva solo su título,
// sin etiqueta arriba ni rayita amarilla abajo (dueño, 1-dic-2026: quitaban espacio y la idea no se entendía). Para el cliente ideal (40 a 60 años, en el celular): letra de 18 px o más y botones de 56 px o más. Se le
// habla de «usted». Nunca «:» ni «·» en los textos que se ven.

import Image from "next/image";
import resenas from "@contenido/resenas.json";
import { calificacionTienda } from "@/components/resenas/calificaciones";
import { datosVenta, pesos, rellenar, type DatosVenta } from "../landing/datos";
import { PuenteBoton } from "./PuenteBoton";

export { BOTON_D as BOTON_E, BOTON_D_MARINO as BOTON_E_MARINO, BOTON_D_CONTORNO as BOTON_E_CONTORNO, BOTON_D_WHATSAPP as BOTON_E_WHATSAPP, TARJETA_D as TARJETA_E } from "../d/comun";
export { claseFondoD as claseFondoE, IconoD as IconoE, CalificacionD as CalificacionE } from "../d/comun";

/** Título de cada parte de E: solo el título, sin etiqueta arriba ni rayita amarilla abajo. */
export function TituloE({ id, children, oscuro = false, centrado = false, className = "" }: { id?: string; children: React.ReactNode; oscuro?: boolean; centrado?: boolean; className?: string }) {
  return (
    <h2 id={id} className={`titulo-version m-0 text-[30px] leading-[1.15] md:text-[40px] ${oscuro ? "text-white" : "text-[#0b2545]"} ${centrado ? "text-center" : ""} ${className}`}>
      {children}
    </h2>
  );
}

export type ResenaPublicada = { nombre: string; calificacion: number | string; texto: string; fotos: string[]; producto?: { url?: string; titulo?: string } | null };
export const RESENAS = resenas.pagina as ResenaPublicada[];

/** Cuántas reseñas publicadas tiene la tienda (las mismas con las que se calcula el 4.9). */
export const totalResenas = () => calificacionTienda().total;

/** Lo que se paga cada mes a 6 meses: «$916.67» (con centavos solo si no es exacto). */
export function mensualidad(precio: number, meses = 6): string {
  const m = precio / meses;
  return Number.isInteger(m) ? pesos(m) : `$${m.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

/** Regla del dueño (9-dic-2026): nunca la cifra exacta de reseñas. «más de 200» (238 hoy); sube de 50 en 50 solo cuando
 *  de verdad pasan (251 → «más de 250»). */
export const masDeResenas = (n = totalResenas()) => `más de ${Math.max(0, Math.floor((n - 1) / 50) * 50)}`;

/** Como «rellenar» de las versiones y además {resenas} («más de 200», nunca la cifra exacta) y {mensual} (el pago de cada
 *  mes). */
export function rellenarE(t: string, venta: DatosVenta | null = datosVenta()): string {
  return rellenar(t, venta)
    .replaceAll("{resenas}", masDeResenas())
    .replaceAll("{mensual}", venta ? mensualidad(venta.precio) : "{mensual}");
}

/** La reseña publicada que trae esa foto (así una pieza elige su reseña con solo cambiar la foto en el editor). */
export function resenaPorFoto(foto: string): ResenaPublicada | undefined {
  return foto ? RESENAS.find((r) => r.fotos.includes(foto)) : undefined;
}

/** La pregunta que deja cada parte de la portada para que la siguiente la conteste (NN/g: que se note que hay más). Al
 *  tocarla (la pregunta o la flecha) lleva a la parte siguiente (PuenteBoton, dueño 4-dic-2026). */
export function Puente({ children, oscuro = false }: { children?: React.ReactNode; oscuro?: boolean }) {
  if (!children) return null;
  return (
    <div className="mt-9 flex justify-center md:mt-12">
      <PuenteBoton
        className={`flex min-h-12 cursor-pointer flex-col items-center gap-1 rounded-lg border-0 bg-transparent px-3 py-1 text-center font-titulo text-[19px] leading-snug font-semibold md:text-[21px] ${oscuro ? "text-white" : "text-[#0b2545]"}`}
      >
        {children}
        <svg viewBox="0 0 24 24" className="size-7 text-[#e08a00] motion-safe:animate-bounce" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
          <path d="M6 9l6 6 6-6" />
        </svg>
      </PuenteBoton>
    </div>
  );
}

/** Las estrellas de una reseña: llenas las que tiene y grises las que no. */
export function EstrellasE({ n, className = "size-[18px]" }: { n: number; className?: string }) {
  return (
    <span className="flex" role="img" aria-label={`${n} de 5 estrellas`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <svg key={i} viewBox="0 0 20 20" className={`${className} ${i <= n ? "text-estrella" : "text-[#c9d1db]"}`} fill="currentColor" aria-hidden="true" focusable="false">
          <path d="M10 1.5l2.6 5.5 6 .7-4.5 4.1 1.2 5.9L10 14.8 4.7 17.7l1.2-5.9L1.4 7.7l6-.7L10 1.5z" />
        </svg>
      ))}
    </span>
  );
}

/** Una reseña corta con sus estrellas y el nombre de quien la escribió (la prueba de cada beneficio). */
export function CitaResena({ resena, className = "", oscuro = false, conFoto = true }: { resena: ResenaPublicada; className?: string; oscuro?: boolean; conFoto?: boolean }) {
  const foto = conFoto ? resena.fotos[0] : undefined;
  return (
    <figure className={`m-0 ${foto ? "grid grid-cols-[72px_minmax(0,1fr)] items-start gap-3.5" : ""} ${className}`}>
      {foto && (
        <span className="relative block size-[72px] overflow-hidden rounded-lg bg-[#e6eaef]">
          <Image src={foto} alt={`Foto de ${resena.nombre}`} fill sizes="72px" className="object-cover" />
        </span>
      )}
      <div className="min-w-0">
        <EstrellasE n={Number(resena.calificacion)} />
        <blockquote className={`m-0 mt-1.5 text-[17px] leading-[1.5] ${oscuro ? "text-white/95" : "text-[#1f2a37]"}`}>«{resena.texto.trim()}»</blockquote>
        <figcaption className={`mt-1 text-[16px] font-bold ${oscuro ? "text-white" : "text-[#0b2545]"}`}>{resena.nombre}</figcaption>
      </div>
    </figure>
  );
}
