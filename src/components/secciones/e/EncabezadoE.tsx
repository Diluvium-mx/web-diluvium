// Sección «e-encabezado»: la barra delgada con la oferta («offer_text») y el encabezado de E (EncabezadoECliente).
// Menú: piezas «link» (texto, dirección y grupo: «productos» va bajo «Productos»; los demás también salen arriba en la
// computadora). Las demás páginas de E lo toman de la portada.

import type { PropsSeccion } from "../registro";
import { texto } from "@/lib/contenido";
import { marcaEditar } from "@/lib/mapa";
import { conMensaje, textoVersion, tx } from "../landing/datos";
import { EncabezadoECliente } from "./EncabezadoECliente";

export function EncabezadoE({ seccion }: PropsSeccion) {
  const a = seccion.ajustes;
  const whatsapp = texto(a, "whatsapp_link");
  return (
    <EncabezadoECliente
      logo={texto(a, "logo")}
      logoMarca={marcaEditar(seccion.id, "", "logo")}
      oferta={textoVersion(a, "offer_text")}
      enlaces={seccion.bloques
        .filter((b) => b.tipo === "link" && texto(b.ajustes, "text") && texto(b.ajustes, "url"))
        .map((b) => ({ id: b.id, texto: textoVersion(b.ajustes, "text"), url: texto(b.ajustes, "url"), grupo: texto(b.ajustes, "group") }))}
      whatsapp={whatsapp ? conMensaje(whatsapp, tx(a, "whatsapp_message", "Hola, vi su página, ¿me pueden dar información sobre la compuerta anti-inundaciones?")) : ""}
      textos={{
        menu: tx(a, "menu_text", "Menú"),
        cerrar: tx(a, "close_text", "Cerrar"),
        whatsapp: tx(a, "whatsapp_text", "WhatsApp"),
        whatsappMenu: tx(a, "whatsapp_menu_text", "Escríbanos por WhatsApp"),
        productos: tx(a, "products_heading", "Productos"),
        ayuda: tx(a, "pages_heading", "Diluvium"),
        carrito: tx(a, "cart_label", "Carrito, {n} artículos"),
      }}
    />
  );
}
