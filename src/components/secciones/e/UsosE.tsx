// Sección «e-usos»: dónde se usa (investigación, portada › 7). Piezas «place»: foto (que informe, de clientes o de la
// tienda), título y texto. En el celular, una debajo de otra; en la computadora, en 3 columnas. Termina con la pregunta
// para la parte siguiente («bridge»).

import Image from "next/image";
import type { PropsSeccion } from "../registro";
import { texto } from "@/lib/contenido";
import { estiloFoto, marcaEditar } from "@/lib/mapa";
import { formato } from "../landing/formato";
import { claseFondoE, Puente, rellenarE, TARJETA_E, TituloE } from "./comun";

export function UsosE({ seccion }: PropsSeccion) {
  const a = seccion.ajustes;
  const t = (clave: string) => rellenarE(texto(a, clave));
  const lugares = seccion.bloques.filter((b) => b.tipo === "place" && texto(b.ajustes, "heading"));
  return (
    <section data-seccion={seccion.tipo} id={seccion.id} aria-labelledby={`titulo-${seccion.id}`} className={`${claseFondoE(texto(a, "fondo") || "gris")} py-12 md:py-20`}>
      <div className="marco-version">
        <TituloE id={`titulo-${seccion.id}`}>{formato(t("heading"))}</TituloE>
        <ul className="m-0 mt-7 grid list-none gap-4 p-0 md:grid-cols-3 md:gap-5">
          {lugares.map((b) => {
            const foto = texto(b.ajustes, "image");
            return (
              <li key={b.id} data-pieza={b.id} className={`${TARJETA_E} grid grid-cols-[128px_minmax(0,1fr)] overflow-hidden md:block`}>
                <div className="relative min-h-[150px] bg-[#e6eaef] md:aspect-[4/3] md:min-h-0">
                  {foto && <Image src={foto} alt={texto(b.ajustes, "alt")} fill sizes="(min-width: 768px) 380px, 128px" className="object-cover" style={estiloFoto(b.ajustes)} {...marcaEditar(seccion.id, b.id, "image")} />}
                </div>
                <div className="p-4 md:p-5">
                  <h3 className="titulo-version m-0 text-[22px] leading-[1.2] text-[#0b2545]">{formato(rellenarE(texto(b.ajustes, "heading")))}</h3>
                  {texto(b.ajustes, "text") && <p className="m-0 mt-1.5 text-[17px] leading-[1.5]">{formato(rellenarE(texto(b.ajustes, "text")))}</p>}
                </div>
              </li>
            );
          })}
        </ul>
        <Puente>{formato(t("bridge"))}</Puente>
      </div>
    </section>
  );
}
