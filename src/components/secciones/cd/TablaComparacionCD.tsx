// Tabla «¿Por qué una compuerta?»: Diluvium contra sacos de arena y tablas de madera (dueño, 9-dic-2026, «Lo que siempre
// lleva la portada» S7 en docs/cro.md). Pieza compartida de A, B y C, con todos los datos de la tabla de hoy:
//   - piezas «option» (foto y nombre de cada otra opción; la foto se abre en grande al tocarla),
//   - piezas «row» (lo que se compara: «diluvium», «op_1», «op_2» con «si» o «no»),
//   - «logo» de Diluvium en sus colores, bien visible en lo alto de su columna.
// Diseño T4 «Noche», el que eligió el dueño el 9-dic-2026 (las otras opciones están en _para-borrar/2026-12-09):
//   - la tabla en azul marino y la columna de Diluvium como una tarjeta blanca que sobresale, con el logo arriba,
//   - las fotos de los sacos y de las tablas grandes, a todo lo ancho de su columna y sin el nombre escrito (el nombre
//     queda para quien no ve la pantalla); la lupa es chica,
//   - los textos de lo que se compara siempre en su columna de la izquierda, como en la tabla de antes (nunca encima de
//     los renglones). En el celular las columnas de las fotos son más anchas y la tabla usa casi todo el ancho.
// Cada versión puede cambiar solo el color con «claseCaja» (el fondo azul de la tabla) y «claseResalte» (la palabra
// resaltada del título); sin ellas se ve como en A.

import Image from "next/image";
import type { ReactNode } from "react";
import type { Seccion } from "@/lib/contenido";
import { texto } from "@/lib/contenido";
import { marcaEditar } from "@/lib/mapa";
import { textoVersion } from "../landing/datos";
import { formato } from "../landing/formato";
import { FotoAmpliableCD } from "./FotoAmpliableCD";

function Marca({ si, clase }: { si: boolean; clase: string }) {
  return (
    <span className={`mx-auto flex size-9 items-center justify-center rounded-full md:size-11 ${clase}`}>
      {si ? (
        <svg viewBox="0 0 24 24" className="size-6 md:size-7" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" aria-label="Sí" role="img">
          <path d="M5 12.5l4.5 4.5L19 7.5" />
        </svg>
      ) : (
        <svg viewBox="0 0 24 24" className="size-5 md:size-6" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" aria-label="No" role="img">
          <path d="M6.5 6.5l11 11M17.5 6.5l-11 11" />
        </svg>
      )}
    </span>
  );
}

const CAJA_A = "bg-linear-to-b from-[#0d2c55] to-[#06182f] shadow-[0_30px_60px_-30px_rgba(6,24,47,0.8)]";
const RESALTE_A = "[&_.text-boton]:text-[#9fd2fb]!";

export function TablaComparacionCD({
  seccion,
  titulo,
  claseTitulo = "",
  claseCaja = CAJA_A,
  claseResalte = RESALTE_A,
}: {
  seccion: Seccion;
  titulo: ReactNode;
  claseTitulo?: string;
  /** Fondo y sombra de la tabla (por omisión, el azul de A). */
  claseCaja?: string;
  /** Color de la palabra resaltada (==así==) del título. */
  claseResalte?: string;
}) {
  const a = seccion.ajustes;
  const opciones = seccion.bloques.filter((b) => b.tipo === "option").slice(0, 2);
  const filas = seccion.bloques.filter((b) => b.tipo === "row" && texto(b.ajustes, "text"));
  if (!filas.length) return null;
  const logo = texto(a, "logo");
  const logoAlt = texto(a, "logo_alt") || "Diluvium";
  const ultima = filas.length - 1;
  return (
    <div className={`-mx-2 max-w-[880px] overflow-hidden rounded-3xl px-2 pt-6 pb-4 sm:mx-auto md:px-6 md:pt-10 md:pb-6 ${claseCaja}`}>
      <h2 id={`titulo-${seccion.id}`} className={`${claseTitulo} px-3 pt-6 pb-6 text-center text-white! md:pt-8 md:pb-8 ${claseResalte}`}>
        {titulo}
      </h2>
      <table className="w-full table-fixed border-separate border-spacing-0 text-left">
        <caption className="sr-only">{textoVersion(a, "heading").replace(/==/g, "")}</caption>
        <colgroup>
          <col className="w-[28%] md:w-[34%]" />
          <col className="w-[22%] md:w-[24%]" />
          <col />
          <col />
        </colgroup>
        <thead>
          <tr>
            <td />
            <th scope="col" className="rounded-t-2xl bg-white px-1 py-4 align-middle shadow-[0_-12px_30px_-12px_rgba(0,0,0,0.5)] md:px-3">
              {logo ? (
                <Image src={logo} alt={logoAlt} width={1572} height={413} sizes="220px" className="mx-auto h-auto w-full max-w-[190px]" {...marcaEditar(seccion.id, "", "logo")} />
              ) : (
                <span className="block text-center font-titulo text-[18px] font-bold">Diluvium</span>
              )}
            </th>
            {opciones.map((o) => {
              const nombre = textoVersion(o.ajustes, "heading");
              return (
                <th key={o.id} scope="col" data-pieza={o.id} className="px-0.5 py-3 align-top md:px-2.5">
                  <span className="sr-only">{nombre}</span>
                  {texto(o.ajustes, "image") && (
                    <FotoAmpliableCD src={texto(o.ajustes, "image")} nombre={nombre} className="aspect-[3/4] w-full rounded-xl bg-white ring-2 ring-white/20 md:aspect-square" marca={marcaEditar(seccion.id, o.id, "image")} />
                  )}
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {filas.map((f, i) => (
            <tr key={f.id} data-pieza={f.id}>
              <th scope="row" className="border-t border-white/12 py-3.5 pr-1 pl-3 text-[16px] leading-snug font-semibold text-white md:px-6 md:py-4 md:text-[19px]">
                {formato(textoVersion(f.ajustes, "text"))}
              </th>
              <td className={`border-t border-[#e6edf5] bg-white py-3.5 md:py-4 ${i === ultima ? "rounded-b-2xl" : ""}`}>
                <Marca si={texto(f.ajustes, "diluvium") !== "no"} clase="bg-[#16a34a] text-white" />
              </td>
              {opciones.map((o, k) => {
                const si = texto(f.ajustes, `op_${k + 1}`) === "si";
                return (
                  <td key={o.id} className="border-t border-white/12 py-3.5 md:py-4">
                    <Marca si={si} clase={si ? "bg-[#16a34a]/85 text-white" : "bg-white/10 text-[#fca5a5]"} />
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
