"use client";

// Dentro de la versión G los enlaces se quedan en la versión. G solo tiene portada y ficha de la compuerta: el logo («/»)
// lleva a /v/g1, la compuerta a su ficha G, y los demás productos y páginas a los de B1, que sí los tiene todos.

import { useEffect } from "react";
import { PAGINAS_VERSION, PRODUCTOS_VERSION } from "@/lib/versiones";
import { BASE_G, FICHA_G } from "./config";

export function EnlacesG() {
  useEffect(() => {
    for (const a of document.querySelectorAll<HTMLAnchorElement>("a[href^='/']")) {
      const href = a.getAttribute("href") ?? "";
      if (href.startsWith("/v/")) continue;
      const [ruta, resto = ""] = href.split(/(?=[?#])/);
      const producto = ruta.match(/^\/(?:collections\/[^/]+\/)?products\/([^/]+)$/)?.[1];
      if (ruta === "/") a.setAttribute("href", BASE_G + resto);
      else if (producto === "compuerta-anti-inundaciones") a.setAttribute("href", FICHA_G + resto);
      else if (producto && PRODUCTOS_VERSION.includes(producto)) a.setAttribute("href", `/v/b1/products/${producto}${resto}`);
      else if (Object.hasOwn(PAGINAS_VERSION, ruta) || /^\/blogs\/blog(\/[\w-]+)?$/.test(ruta)) a.setAttribute("href", `/v/b1${ruta}${resto}`);
    }
  }, []);
  return null;
}
