// Sección «c-encabezado»: la oferta, la barra blanca con el menú, el logo al centro, WhatsApp y el carrito, y el menú
// con las piezas «link» (páginas, productos con foto y repuestos) como el de E (EncabezadoCNuevo; dueño, 8-dic-2026).

import type { PropsSeccion } from "../registro";
import { texto } from "@/lib/contenido";
import { marcaEditar } from "@/lib/mapa";
import { conMensaje, textoVersion, tx } from "../landing/datos";
import { EncabezadoCNuevo } from "./EncabezadoCNuevo";

export function EncabezadoC({ seccion }: PropsSeccion) {
  const a = seccion.ajustes;
  const whatsapp = texto(a, "whatsapp_link");
  return (
    <EncabezadoCNuevo
      abierto={texto(a, "abierto") === "si"}
      logo={texto(a, "logo")}
      logoMarca={marcaEditar(seccion.id, "", "logo")}
      oferta={textoVersion(a, "offer_text")}
      enlaces={seccion.bloques
        .filter((b) => b.tipo === "link" && texto(b.ajustes, "text") && texto(b.ajustes, "url"))
        .map((b) => ({ id: b.id, texto: textoVersion(b.ajustes, "text"), url: texto(b.ajustes, "url"), grupo: texto(b.ajustes, "group"), foto: texto(b.ajustes, "image"), icono: texto(b.ajustes, "icon") }))}
      whatsapp={whatsapp ? conMensaje(whatsapp, tx(a, "whatsapp_message", "Hola, vi su página, ¿me pueden dar información sobre la compuerta anti-inundaciones?")) : ""}
      telefono={texto(a, "phone_link")}
      textoTelefono={tx(a, "phone_text", "Llámenos al (668) 241 9579")}
      ayuda={{ texto: textoVersion(a, "help_text"), boton: tx(a, "help_button", "Escríbanos por WhatsApp"), foto: texto(a, "help_image") }}
      textos={{
        menu: tx(a, "menu_text", "Menú"),
        cerrar: tx(a, "close_text", "Cerrar"),
        whatsapp: tx(a, "whatsapp_text", "WhatsApp"),
        productos: tx(a, "products_heading", "Productos"),
        carrito: tx(a, "cart_label", "Carrito, {n} artículos"),
      }}
    />
  );
}
