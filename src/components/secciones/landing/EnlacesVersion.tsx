"use client";

// Dentro de una versión (/v/<clave>…), los enlaces se quedan en la versión: «/products/compuerta-anti-inundaciones»
// lleva a la ficha de esa versión y el logo («/») a su portada. Así el contenido guarda las direcciones de la tienda
// (las mismas que en Shopify, para poder pasar una versión tal cual) y la prueba no se sale de la versión a la mitad.
// Las versiones con páginas propias (F1, 23-nov-2026) también se quedan en su Contacto, Nosotros, Blog y Productos.

import { useEffect } from "react";
import { PAGINAS_VERSION, PRODUCTOS_VERSION } from "@/lib/versiones";

// Los enlaces que aparecen después (al abrir «Más de 120 cm» en la caja de compra, un menú o una ventana) también se
// ajustan: se vigila la página y se vuelve a pasar por los enlaces nuevos (Coordinación, 10-dic-2026).
export function EnlacesVersion({ clave, conPaginas = false }: { clave: string; conPaginas?: boolean }) {
  useEffect(() => {
    const base = `/v/${clave}`;
    const ajustar = () => {
      for (const a of document.querySelectorAll<HTMLAnchorElement>("a[href]")) {
        const href = a.getAttribute("href") ?? "";
        const [ruta, resto = ""] = href.split(/(?=[?#])/);
        if (ruta === "/") a.setAttribute("href", base + resto);
        else if (conPaginas && (Object.hasOwn(PAGINAS_VERSION, ruta) || /^\/blogs\/blog\/[\w-]+$/.test(ruta))) a.setAttribute("href", base + ruta + resto);
        else {
          const m = ruta.match(/^\/(?:collections\/[^/]+\/)?products\/([^/]+)$/);
          if (m && PRODUCTOS_VERSION.includes(m[1])) a.setAttribute("href", `${base}/products/${m[1]}${resto}`);
        }
      }
    };
    ajustar();
    let pendiente = 0;
    const vigia = new MutationObserver(() => {
      if (!pendiente) pendiente = requestAnimationFrame(() => {
        pendiente = 0;
        ajustar();
      });
    });
    vigia.observe(document.body, { childList: true, subtree: true });
    return () => {
      vigia.disconnect();
      cancelAnimationFrame(pendiente);
    };
  }, [clave, conPaginas]);
  return null;
}
