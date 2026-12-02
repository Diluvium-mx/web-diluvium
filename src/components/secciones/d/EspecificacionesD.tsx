// Sección «d-especificaciones»: la ficha técnica, como en las tiendas grandes: una tabla de dos columnas (qué y
// cuánto) en renglones grandes con un renglón sí y otro no en gris. Piezas «spec»: dato y valor. Abajo, una nota.
// En ventana emergente (dueño, 1-dic-2026): en su lugar de la página queda un botón y la tabla se abre encima.

import type { PropsSeccion } from "../registro";
import { texto } from "@/lib/contenido";
import { datosVenta, textoVersion } from "../landing/datos";
import { formato } from "../landing/formato";
import { claseFondoD } from "./comun";
import { VentanaFichaD } from "./VentanaFichaD";
import { tx } from "../landing/datos";

export function EspecificacionesD({ seccion, producto }: PropsSeccion) {
  const a = seccion.ajustes;
  const venta = datosVenta(texto(a, "producto") || producto?.nombre || undefined);
  const datos = seccion.bloques.filter((b) => b.tipo === "spec" && texto(b.ajustes, "label"));
  if (!datos.length) return null;
  return (
    <section data-seccion="d-especificaciones" aria-label={textoVersion(a, "subheading", venta) || "Ficha técnica"} className={`${claseFondoD(texto(a, "fondo") || "blanco")} py-6 md:py-10`}>
      <div className="marco-version max-w-[900px]">
        <VentanaFichaD
          etiqueta={textoVersion(a, "subheading", venta)}
          titulo={textoVersion(a, "heading", venta)}
          boton={tx(a, "button_text", "Ver la ficha completa")}
          cerrar={tx(a, "close_text", "Cerrar")}
        >
          <table className="w-full border-collapse overflow-hidden rounded-xl text-left text-[17px] ring-1 ring-[#dde2e8]">
            <tbody>
              {datos.map((b, i) => (
                <tr key={b.id} data-pieza={b.id} className={i % 2 ? "bg-white" : "bg-[#f4f6f8]"}>
                  <th scope="row" className="w-[42%] px-4 py-3.5 align-top font-titulo font-semibold text-[#0b2545]">
                    {textoVersion(b.ajustes, "label", venta)}
                  </th>
                  <td className="px-4 py-3.5 align-top leading-[1.5] text-[#1f2a37]">{formato(textoVersion(b.ajustes, "value", venta))}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {texto(a, "note") && <p className="m-0 mt-4 text-[16px] leading-[1.5] text-[#4a5568]">{formato(textoVersion(a, "note", venta))}</p>}
        </VentanaFichaD>
      </div>
    </section>
  );
}
