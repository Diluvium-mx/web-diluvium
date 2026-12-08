// Sección «e-familia»: la familia de productos en tarjetas que llevan a cada ficha (investigación, portada › 9; aquí sí
// puede aparecer «desde $5,500»). Piezas «product»: el producto (su dirección, sin /products/; vacío para una tarjeta que
// no es un producto, con «link»), foto, título y texto corto. El precio sale del catálogo, nunca escrito a mano.

import Image from "next/image";
import type { PropsSeccion } from "../registro";
import { texto } from "@/lib/contenido";
import { estiloFoto, marcaEditar } from "@/lib/mapa";
import { datosVenta, pesos, tx } from "../landing/datos";
import { formatoE as formato } from "./formatoE";
import { claseFondoE, rellenarE, TARJETA_E, TituloE } from "./comun";

export function FamiliaE({ seccion }: PropsSeccion) {
  const a = seccion.ajustes;
  const t = (clave: string) => rellenarE(texto(a, clave));
  const tarjetas = seccion.bloques.filter((b) => b.tipo === "product" && texto(b.ajustes, "heading"));
  return (
    <section data-seccion={seccion.tipo} id={seccion.id} aria-labelledby={`titulo-${seccion.id}`} className={`${claseFondoE(texto(a, "fondo") || "gris")} py-12 md:py-20`}>
      <div className="marco-version">
        <TituloE id={`titulo-${seccion.id}`}>{formato(t("heading"))}</TituloE>
        {texto(a, "text") && <p className="m-0 mt-5 max-w-[46rem] text-[19px] leading-[1.6]">{formato(t("text"))}</p>}
        <ul className="m-0 mt-7 grid list-none grid-cols-2 gap-3 p-0 md:gap-5 lg:grid-cols-4">
          {tarjetas.map((b) => {
            const venta = texto(b.ajustes, "producto") ? datosVenta(texto(b.ajustes, "producto")) : null;
            const enlace = texto(b.ajustes, "link") || venta?.enlace || "/collections/all-products";
            const foto = texto(b.ajustes, "image");
            const varios = !!venta && new Set(venta.tamanos.map((x) => x.precio)).size > 1;
            const principal = b.ajustes.featured === true;
            return (
              <li key={b.id} data-pieza={b.id} className={principal ? "col-span-2 lg:col-span-1" : ""}>
                <a href={enlace} className={`${TARJETA_E} flex h-full flex-col overflow-hidden hover:border-[#0b2545] ${principal ? "border-2 border-[#0b2545]" : ""}`}>
                  <span className={`relative block bg-[#f4f6f8] ${principal ? "aspect-[16/10] lg:aspect-square" : "aspect-square"}`}>
                    {foto && <Image src={foto} alt={texto(b.ajustes, "alt") || texto(b.ajustes, "heading")} fill sizes={principal ? "(min-width: 1024px) 300px, calc(100vw - 32px)" : "(min-width: 1024px) 300px, 50vw"} className="object-cover" style={estiloFoto(b.ajustes)} {...marcaEditar(seccion.id, b.id, "image")} />}
                  </span>
                  <span className="flex flex-1 flex-col p-3 md:p-4">
                    <span className="block font-titulo text-[18px] leading-snug font-semibold text-[#0b2545] md:text-[20px]">{formato(rellenarE(texto(b.ajustes, "heading")))}</span>
                    {texto(b.ajustes, "text") && <span className="mt-1 block text-[16px] leading-snug text-[#4a5568]">{formato(rellenarE(texto(b.ajustes, "text"), venta))}</span>}
                    <span className="mt-auto block pt-2">
                      {venta && (
                        <span className="block">
                          <span className="text-[15px] text-[#4a5568]">{varios || principal ? tx(a, "from_text", "Desde") : ""} </span>
                          <span className="font-titulo text-[22px] font-bold text-[#0b2545]">{pesos(venta.precio)}</span>
                          {/* El precio de antes siempre tachado, como en la ficha (revisión de la noche, 7-dic-2026). */}
                          {venta.precioAntes && <s className="ml-2 text-[15px] text-[#4a5568]">{pesos(venta.precioAntes)}</s>}
                        </span>
                      )}
                      <span className="mt-2 flex min-h-11 items-center justify-center rounded-lg bg-[#0b2545] px-3 text-center text-[16px] font-semibold text-white">
                        {rellenarE(texto(b.ajustes, "button_text")) || tx(a, "button_text", "Ver producto")}
                      </span>
                    </span>
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
