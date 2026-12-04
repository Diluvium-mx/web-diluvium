// Sección «f-encabezado»: el encabezado de F, como el de Bebbia (docs/estudio-bebbia.md › 1 y 2). Blanco y fijo arriba:
// el logo a la izquierda, los enlaces que bajan a cada parte de la portada al centro (piezas «link»), y a la derecha el
// carrito y la pastilla azul «Comprar». Debajo, la franja de la promoción con el precio de hoy, el de antes y
// «Aprovechar». En el celular los enlaces van en el menú. La ficha (el configurador) lleva el suyo sin enlaces, sin
// franja y sin «Comprar», como el configurador de Bebbia.

import type { PropsSeccion } from "../registro";
import { texto } from "@/lib/contenido";
import { marcaEditar } from "@/lib/mapa";
import { tx } from "../landing/datos";
import { rellenarF } from "./comun";
import { EncabezadoFCliente } from "./EncabezadoFCliente";

export function EncabezadoF({ seccion }: PropsSeccion) {
  const a = seccion.ajustes;
  const enlaces = seccion.bloques
    .filter((b) => b.tipo === "link" && texto(b.ajustes, "text"))
    .map((b) => ({ id: b.id, texto: texto(b.ajustes, "text"), url: texto(b.ajustes, "url") || "/" }));
  return (
    <div data-seccion={seccion.tipo} className="contents">
      <EncabezadoFCliente
        logo={texto(a, "logo")}
        logoMarca={marcaEditar(seccion.id, "", "logo")}
        enlaces={enlaces}
        boton={{ texto: texto(a, "button_text"), url: tx(a, "button_link", "/products/compuerta-anti-inundaciones") }}
        oferta={{
          etiqueta: rellenarF(texto(a, "offer_label")),
          texto: rellenarF(texto(a, "offer_text")),
          antes: rellenarF(texto(a, "offer_before")),
          boton: tx(a, "offer_button", "Aprovechar"),
          url: tx(a, "offer_link", "/products/compuerta-anti-inundaciones"),
        }}
        textos={{ menu: tx(a, "menu_text", "Menú"), cerrar: tx(a, "close_text", "Cerrar"), carrito: tx(a, "cart_label", "Carrito, {n} artículos") }}
      />
    </div>
  );
}
