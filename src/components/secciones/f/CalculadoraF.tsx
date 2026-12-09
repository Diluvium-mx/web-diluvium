// Sección «f-calculadora»: «¿Cuánto puedes ahorrar con bebbia?» (docs/estudio-bebbia.md › 9), contado con la compuerta:
// cuánto le cuesta cada temporada de lluvias sin compuerta (costales y limpieza) contra un solo pago. Los valores de
// arriba son de ejemplo y la persona los cambia; la compuerta dura de 5 a 7 años («years»). No promete un ahorro: el
// texto «note» dice que es un cálculo.

import type { PropsSeccion } from "../registro";
import { numero, texto } from "@/lib/contenido";
import { datosVenta, PRODUCTO_PRINCIPAL, tx } from "../landing/datos";
import { claseFondoF, rellenarF, soloOtroProducto, TituloF } from "./comun";
import { CalculadoraFCliente } from "./CalculadoraFCliente";

export function CalculadoraF({ seccion, producto }: PropsSeccion) {
  const a = seccion.ajustes;
  // En la ficha (dueño, 9-dic-2026: la portada es la empresa) sale solo en el producto de «producto» o, si la plantilla
  // no lo trae, en la compuerta.
  if (soloOtroProducto({ producto: texto(a, "producto") || PRODUCTO_PRINCIPAL }, producto)) return null;
  const t = (clave: string) => rellenarF(texto(a, clave));
  const precio = datosVenta()?.precio ?? 0;
  return (
    <section data-seccion={seccion.tipo} id={seccion.id} aria-labelledby={`titulo-${seccion.id}`} className={`${claseFondoF(texto(a, "fondo") || "cielo")} scroll-mt-28 py-14 md:py-20`}>
      <div className="marco-version">
        <CalculadoraFCliente
          precio={precio}
          anos={numero(a, "years", 5)}
          inicial={{ lluvias: numero(a, "rains", 4), costales: numero(a, "bags", 15), costal: numero(a, "bag_price", 35), limpieza: numero(a, "cleanup", 600) }}
          titulo={<TituloF id={`titulo-${seccion.id}`}>{t("heading")}</TituloF>}
          textos={{
            resumen: t("summary_text"),
            explica: t("text"),
            comparaTitulo: t("compare_heading"),
            sin: tx(a, "without_label", "Costales y limpieza"),
            con: tx(a, "with_label", "Con Diluvium"),
            alAno: tx(a, "per_year", "al año"),
            unaVez: tx(a, "one_time", "una sola vez"),
            tarjeta: t("card_heading"),
            tarjetaTexto: t("card_text"),
            lluvias: tx(a, "rains_label", "Lluvias fuertes al año"),
            lluviasUnidad: tx(a, "rains_unit", "lluvias"),
            costales: tx(a, "bags_label", "Costales que usa cada vez"),
            costal: tx(a, "bag_price_label", "Precio por costal"),
            limpieza: tx(a, "cleanup_label", "Limpieza y daños por lluvia"),
            gastoAno: tx(a, "year_label", "Gasto al año sin compuerta"),
            ahorro: tx(a, "saving_label", "Ahorro en {anos} años"),
            ahorroNota: t("saving_note"),
            boton: tx(a, "button_text", "Proteger mi casa"),
            enlace: tx(a, "button_link", "/products/compuerta-anti-inundaciones"),
            nota: t("note"),
          }}
        />
      </div>
    </section>
  );
}
