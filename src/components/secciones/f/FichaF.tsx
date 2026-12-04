// Sección «f-configurador»: la ficha de F es el configurador de Bebbia (docs/estudio-bebbia.md › Configurador). Arriba
// una barra de avance con el producto y su precio (el de antes tachado); debajo, una sola pregunta por pantalla:
//   1. ¿Cuánto mide su entrada? (solo si los tamaños traen medidas), que elige el tamaño que le queda;
//   2. Elija su tamaño (solo si hay más de uno);
//   3. Revise su pedido, con la foto, lo que viene en la caja (piezas «include», del producto que digan o de todos),
//      los meses, las garantías (piezas «guarantee») y «Añadir al carrito».
// Una sola plantilla sirve para todos los productos: el producto sale de la dirección. Usa el mismo carrito de las
// demás versiones. Abajo, la ayuda por WhatsApp y «Compra segura con».

import type { PropsSeccion } from "../registro";
import { texto } from "@/lib/contenido";
import { datosVenta, tx, PRODUCTO_PRINCIPAL } from "../landing/datos";
import { rellenarF } from "./comun";
import { ConfiguradorF } from "./ConfiguradorF";

export function FichaF({ seccion, producto }: PropsSeccion) {
  const a = seccion.ajustes;
  const nombre = producto?.nombre ?? (texto(a, "producto") || PRODUCTO_PRINCIPAL);
  const venta = datosVenta(nombre);
  if (!venta) return null;
  const t = (clave: string) => rellenarF(texto(a, clave), venta).replaceAll("{producto}", venta.nombre);
  const conTodos = (b: { ajustes: Record<string, unknown> }) => !texto(b.ajustes, "producto") || texto(b.ajustes, "producto") === nombre;
  const foto = producto?.imagenes[0]?.src ?? "";
  return (
    <section data-seccion={seccion.tipo} data-configurador="" className="min-h-[70dvh] bg-[#f7faff]">
      <ConfiguradorF
        nombre={venta.nombre}
        foto={foto}
        tamanos={venta.tamanos}
        esCompuerta={nombre === PRODUCTO_PRINCIPAL}
        incluye={seccion.bloques.filter((b) => b.tipo === "include" && texto(b.ajustes, "text") && conTodos(b)).map((b) => t2(b.ajustes))}
        garantias={seccion.bloques.filter((b) => b.tipo === "guarantee" && texto(b.ajustes, "text")).map((b) => ({ icono: texto(b.ajustes, "icon") || "garantia", texto: t2(b.ajustes) }))}
        enlaces={{
          medida: tx(a, "wider_link", "/products/compuerta-anti-inundaciones-hecha-a-la-medida"),
          mini: tx(a, "mini_link", "/products/mini-compuerta"),
          whatsapp: tx(a, "whatsapp_link", "https://api.whatsapp.com/send?phone=526682419579"),
          comoMedir: texto(a, "measure_image"),
        }}
        textos={{
          promo: t("promo_text"),
          paso: tx(a, "step_text", "Paso {n} de {total}"),
          medidaTitulo: t("measure_heading"),
          medidaTexto: t("measure_text"),
          medidaEjemplo: tx(a, "measure_placeholder", "Ej. 95"),
          medidaBoton: tx(a, "measure_button", "Ver mi tamaño"),
          medidaAlt: texto(a, "measure_alt"),
          sinMedida: t("skip_text"),
          ayudaMedida: t("measure_help"),
          tamanoTitulo: t("size_heading"),
          tamanoTexto: t("size_text"),
          leQueda: tx(a, "fit_badge", "Le queda"),
          agotado: tx(a, "sold_out", "Agotado"),
          continuar: tx(a, "continue_button", "Continuar"),
          revisarTitulo: t("review_heading"),
          incluyeTitulo: t("include_heading"),
          meses: texto(a, "months_text"),
          envio: t("shipping_text"),
          anadir: tx(a, "add_button", "Añadir al carrito"),
          anterior: tx(a, "back_button", "Regresar"),
          cambiar: tx(a, "change_text", "Cambiar"),
          paraSuEntrada: tx(a, "for_text", "Para su entrada de {cm} cm"),
          masAncha: t("wider_text"),
          masAnchaBoton: tx(a, "wider_button", "Ver la hecha a la medida"),
          masAngosta: t("narrower_text"),
          masAngostaMini: t("narrower_mini_text"),
          miniBoton: tx(a, "mini_button", "Ver la Mini compuerta"),
          whatsappAngosta: tx(a, "narrow_message", "Hola, mi entrada mide {cm} cm, ¿qué compuerta me recomiendan?"),
          ayuda: t("help_text"),
          ayudaBoton: tx(a, "help_button", "Escríbanos por WhatsApp"),
          ayudaMensaje: t("whatsapp_message"),
          botonWhatsapp: tx(a, "whatsapp_button", "Preguntar por WhatsApp"),
          seguro: t("secure_text"),
        }}
      />
    </section>
  );

  function t2(ajustes: Record<string, unknown>) {
    return rellenarF(texto(ajustes, "text"), venta).replaceAll("{producto}", venta!.nombre);
  }
}
