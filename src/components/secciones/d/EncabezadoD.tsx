// Sección «d-encabezado»: la franja de avisos y el encabezado blanco de D (EncabezadoDCliente). Avisos: piezas «notice»
// (ícono y texto). Menú: piezas «link» (texto, dirección y grupo). Desde el 7-dic-2026 (dueño: «el mismo diseño que tiene
// de menú la versión C») el menú es el de E: «productos» en cuadros con su foto («image»); «repuestos» es el renglón
// «Repuestos y accesorios» con las fotos chicas de los «repuesto»; los demás («principal») son las páginas con su ícono
// («icon») y también salen arriba en la computadora. Arriba del menú, el empleado con «help_title» y el botón de
// WhatsApp («help_button», «help_image», «help_alt» y su mensaje «help_message»). En el celular, arriba, el WhatsApp va
// solo con su ícono junto al carrito (cro.md I1).

import type { PropsSeccion } from "../registro";
import { texto } from "@/lib/contenido";
import { marcaEditar } from "@/lib/mapa";
import { conMensaje, textoVersion, tx } from "../landing/datos";
import { EncabezadoDCliente } from "./EncabezadoDCliente";

export function EncabezadoD({ seccion }: PropsSeccion) {
  const a = seccion.ajustes;
  const whatsapp = texto(a, "whatsapp_link");
  return (
    <EncabezadoDCliente
      logo={texto(a, "logo")}
      logoMarca={marcaEditar(seccion.id, "", "logo")}
      avisos={seccion.bloques.filter((b) => b.tipo === "notice" && texto(b.ajustes, "text")).map((b) => ({ id: b.id, icono: texto(b.ajustes, "icon"), texto: textoVersion(b.ajustes, "text") }))}
      enlaces={seccion.bloques
        .filter((b) => b.tipo === "link" && texto(b.ajustes, "text") && texto(b.ajustes, "url"))
        .map((b) => ({ id: b.id, texto: textoVersion(b.ajustes, "text"), url: texto(b.ajustes, "url"), grupo: texto(b.ajustes, "group"), foto: texto(b.ajustes, "image"), icono: texto(b.ajustes, "icon") }))}
      ayuda={{
        titulo: textoVersion(a, "help_title"),
        boton: tx(a, "help_button", "Le ayudamos por WhatsApp"),
        foto: texto(a, "help_image"),
        alt: texto(a, "help_alt"),
        // Su propio mensaje, para elegir el tamaño (revisión de ventas del 8-dic-2026); sin él, el de arriba.
        enlace: whatsapp && texto(a, "help_message") ? conMensaje(whatsapp, textoVersion(a, "help_message")) : "",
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
