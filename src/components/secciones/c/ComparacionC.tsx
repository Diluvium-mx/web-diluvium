// Sección «c-comparacion»: Diluvium contra sacos de arena y tablas de madera (dueño, 8-dic-2026: viene de la tabla
// «¿Por qué somos tu mejor opción?» de la tienda de hoy, rehecha como tabla de verdad). Va en la portada en lugar de los
// premios. Piezas «option» (foto y nombre de cada otra opción) y «row» (lo que se compara: «diluvium», «op_1», «op_2»
// con «si» o «no»). Diluvium siempre en la primera columna, en naranja.

import Image from "next/image";
import type { PropsSeccion } from "../registro";
import { texto } from "@/lib/contenido";
import { marcaEditar } from "@/lib/mapa";
import { textoVersion } from "../landing/datos";
import { formato } from "../landing/formato";
import { claseFondoC, TITULO_C } from "./comun";

function Marca({ si }: { si: boolean }) {
  return si ? (
    <svg viewBox="0 0 24 24" className="mx-auto size-8 text-[#15803d]" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" aria-label="Sí" role="img">
      <path d="M4.5 12.5l5 5L19.5 7" />
    </svg>
  ) : (
    <svg viewBox="0 0 24 24" className="mx-auto size-7 text-[#dc2626]" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" aria-label="No" role="img">
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
}

export function ComparacionC({ seccion }: PropsSeccion) {
  const a = seccion.ajustes;
  const fondo = texto(a, "fondo") || "claro";
  const opciones = seccion.bloques.filter((b) => b.tipo === "option").slice(0, 2);
  const filas = seccion.bloques.filter((b) => b.tipo === "row" && texto(b.ajustes, "text"));
  if (!filas.length) return null;
  const logo = texto(a, "logo");
  return (
    <section data-seccion="c-comparacion" aria-labelledby={`titulo-${seccion.id}`} className={`${claseFondoC(fondo)} py-10 md:py-16`}>
      <div className="marco-version">
        <h2 id={`titulo-${seccion.id}`} className={`${TITULO_C} titulo-c text-center`}>
          {formato(textoVersion(a, "heading"))}
        </h2>
        <div className="mx-auto mt-7 max-w-[860px] overflow-hidden rounded-3xl bg-white shadow-[0_24px_50px_-30px_rgba(15,39,71,0.45)] ring-1 ring-(--c-linea)">
          <table className="w-full table-fixed border-collapse text-left">
            <caption className="sr-only">{textoVersion(a, "heading").replace(/==/g, "")}</caption>
            <colgroup>
              <col className="w-[37%] md:w-[40%]" />
              <col />
              <col />
              <col />
            </colgroup>
            <thead>
              <tr>
                <td />
                <th scope="col" className="bg-[#f8a01d] px-1 py-3 text-center align-middle md:py-5">
                  {logo ? (
                    <Image src={logo} alt={texto(a, "logo_alt") || "Diluvium"} width={160} height={48} className="mx-auto h-auto w-[96%] max-w-[170px] brightness-0 invert" {...marcaEditar(seccion.id, "", "logo")} />
                  ) : (
                    <span className="font-titulo text-[18px] font-bold text-white">Diluvium</span>
                  )}
                </th>
                {opciones.map((o) => (
                  <th key={o.id} scope="col" data-pieza={o.id} className="bg-(--c-fondo) px-1 pt-3 pb-2 text-center align-bottom md:px-3">
                    {texto(o.ajustes, "image") && (
                      <span className="relative mx-auto block aspect-[4/3] w-[88%] max-w-[120px] overflow-hidden rounded-xl">
                        <Image src={texto(o.ajustes, "image")} alt="" fill sizes="120px" className="object-cover" {...marcaEditar(seccion.id, o.id, "image")} />
                      </span>
                    )}
                    <span className="mt-1.5 block text-[15px] leading-tight font-semibold text-(--c-titulo) md:text-[17px]">{textoVersion(o.ajustes, "heading")}</span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filas.map((f) => (
                <tr key={f.id} data-pieza={f.id} className="border-t border-(--c-linea)">
                  <th scope="row" className="px-3 py-4 text-[16px] leading-snug font-semibold text-(--c-titulo) md:px-6 md:text-[19px]">
                    {formato(textoVersion(f.ajustes, "text"))}
                  </th>
                  <td className="bg-[#fff6e8] py-4">
                    <Marca si={texto(f.ajustes, "diluvium") !== "no"} />
                  </td>
                  {opciones.map((o, i) => (
                    <td key={o.id} className="py-4">
                      <Marca si={texto(f.ajustes, `op_${i + 1}`) === "si"} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
