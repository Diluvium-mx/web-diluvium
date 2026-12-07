// Sección «c-familia»: los productos de Diluvium en la portada de C (dueño, 7-dic-2026: revisión de portada y ficha). La
// compuerta, la XXL a su medida, la mini, el tapón y los repuestos, cada uno con su foto, para qué sirve y su precio
// «Desde», que lleva a su página. El precio sale del catálogo, nunca escrito a mano. Piezas «product»: «producto» (su
// dirección, sin /products/) o, para una tarjeta que junta varios (los repuestos), «productos» separados por comas y
// «link»; foto, título, texto (acepta {desde} y {hasta}) y el texto del botón.
// En el celular, renglones con la foto a la izquierda; en la computadora, tarjetas en fila.

import Image from "next/image";
import type { PropsSeccion } from "../registro";
import { texto } from "@/lib/contenido";
import { estiloFoto, marcaEditar } from "@/lib/mapa";
import { datosVenta, pesos, rellenar, textoVersion, tx } from "../landing/datos";
import { formato } from "../landing/formato";
import { claseFondoC, Etiqueta, TITULO_C } from "./comun";

export function FamiliaC({ seccion }: PropsSeccion) {
  const a = seccion.ajustes;
  const fondo = texto(a, "fondo") || "claro";
  const tarjetas = seccion.bloques.filter((b) => b.tipo === "product" && texto(b.ajustes, "heading"));
  if (!tarjetas.length) return null;
  return (
    <section data-seccion="c-familia" aria-labelledby={`titulo-${seccion.id}`} className={`${claseFondoC(fondo)} py-8 md:py-14`}>
      <div className="marco-version">
        <Etiqueta>{formato(textoVersion(a, "subheading"))}</Etiqueta>
        <h2 id={`titulo-${seccion.id}`} className={`${TITULO_C} titulo-c`}>
          {formato(textoVersion(a, "heading"))}
        </h2>
        <ul className="m-0 mt-6 grid list-none gap-3 p-0 md:grid-cols-3 md:gap-4 lg:grid-cols-5">
          {tarjetas.map((b) => {
            const ba = b.ajustes;
            const venta = texto(ba, "producto") ? datosVenta(texto(ba, "producto")) : null;
            // Una tarjeta de varios productos (los repuestos): el precio más bajo de todos.
            const varios = texto(ba, "productos")
              .split(",")
              .map((n) => datosVenta(n.trim()))
              .filter((v) => v !== null);
            const precio = venta ? venta.precio : varios.length ? Math.min(...varios.map((v) => v.precio)) : null;
            const enlace = texto(ba, "link") || venta?.enlace || "/collections/all-products";
            const foto = texto(ba, "image");
            return (
              <li key={b.id} data-pieza={b.id}>
                <a href={enlace} className={`flex h-full items-center gap-4 rounded-3xl ${fondo === "blanco" ? "bg-(--c-fondo)" : "bg-white"} p-3 pr-4 text-inherit no-underline ring-1 ring-(--c-linea) hover:ring-2 hover:ring-(--c-acento) md:flex-col md:items-stretch md:gap-0 md:p-0`}>
                  <span className="relative block aspect-square w-[34%] max-w-[140px] shrink-0 overflow-hidden rounded-2xl bg-(--c-fondo) md:w-full md:max-w-none md:rounded-none">
                    {foto && <Image src={foto} alt={texto(ba, "alt")} fill sizes="(min-width: 1024px) 230px, (min-width: 768px) 33vw, 140px" className="object-cover" style={estiloFoto(ba)} {...marcaEditar(seccion.id, b.id, "image")} />}
                  </span>
                  <span className="flex min-w-0 flex-1 flex-col md:p-4">
                    <span className="block font-titulo text-[20px] leading-snug font-medium text-(--c-tinta)">{formato(textoVersion(ba, "heading"))}</span>
                    {texto(ba, "text") && <span className="mt-1 block text-[16px] leading-snug">{formato(rellenar(textoVersion(ba, "text"), venta))}</span>}
                    {precio !== null && (
                      <span className="mt-2 flex flex-wrap items-baseline gap-x-1.5 text-(--c-tinta)">
                        <span className="text-[15px] text-(--c-suave)">{tx(a, "from_text", "Desde")}</span>
                        <span className="font-titulo text-[22px] font-semibold">{pesos(precio)}</span>
                      </span>
                    )}
                    <span className="mt-2 block text-[17px] font-semibold text-(--c-tinta) underline decoration-boton decoration-[3px] underline-offset-4 md:mt-auto md:pt-2">
                      {texto(ba, "button_text") ? textoVersion(ba, "button_text") : tx(a, "button_text", "Ver producto")} →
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
