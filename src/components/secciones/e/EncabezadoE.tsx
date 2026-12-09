// Sección «e-encabezado»: la barra delgada con la oferta («offer_text») y el encabezado de E (EncabezadoECliente).
// Menú: piezas «link» (texto, dirección y grupo). Desde el 5-dic-2026 (dueño eligió la propuesta D, «ayuda primero»):
// «productos» van en cuadros con su foto («image»); «repuestos» es el renglón «Repuestos y accesorios» y lleva las fotos
// chicas de los «repuesto»; los demás («principal») son las páginas con su ícono («icon») y también salen arriba en la
// computadora. Arriba del menú, el empleado con «help_title» y el botón de WhatsApp («help_button», «help_image»).
// Las demás páginas de E lo toman de la portada.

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
        .map((b) => ({ id: b.id, texto: textoVersion(b.ajustes, "text"), url: texto(b.ajustes, "url"), grupo: texto(b.ajustes, "group"), foto: texto(b.ajustes, "image"), icono: texto(b.ajustes, "icon") }))}
      ayuda={{
        titulo: textoVersion(a, "help_title"),
        boton: tx(a, "help_button", "Le ayudamos por WhatsApp"),
        foto: texto(a, "help_image"),
        alt: texto(a, "help_alt"),
        // El botón junto al empleado pide ayuda para elegir el tamaño, no información general (revisión de ventas,
        // 9-dic-2026). E no tiene la clave en el administrador: el mensaje va fijo aquí, como en D.
        enlace: whatsapp ? conMensaje(whatsapp, tx(a, "help_message", "Hola, no sé qué tamaño de compuerta necesito para mi entrada, ¿me ayudan a elegirlo?")) : "",
      }}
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
