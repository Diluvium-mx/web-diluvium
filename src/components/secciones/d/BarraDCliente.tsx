"use client";

// El botón flotante de WhatsApp de D sale hasta que el cliente baja. En la ficha, cuando ya pasó la caja de compra, junto
// con la barra de compra fija (B1-P2, revisión del 7-dic-2026: al abrir la ficha tapaba el título y el precio); lo sabe
// por la marca data-barra-compra que ElegirTamanoD pone en <html>. En las páginas sin caja de compra (la portada), al
// pasar la primera pantalla (B1-I2, revisión de ventas del 8-dic-2026: tapaba el renglón de envío gratis).

import { useEffect, useState } from "react";

export function MostrarAlPasarCompraD({ children }: { children: React.ReactNode }) {
  const [ver, setVer] = useState(false);
  useEffect(() => {
    const raiz = document.documentElement;
    const conCaja = () => document.querySelector('[data-seccion="d-ficha"]') !== null;
    const revisar = () => setVer(conCaja() ? "barraCompra" in raiz.dataset : window.scrollY > window.innerHeight * 0.9);
    revisar();
    const o = new MutationObserver(revisar);
    o.observe(raiz, { attributes: true, attributeFilter: ["data-barra-compra"] });
    window.addEventListener("scroll", revisar, { passive: true });
    return () => {
      o.disconnect();
      window.removeEventListener("scroll", revisar);
    };
  }, []);
  return <div className={ver ? "contents" : "hidden"}>{children}</div>;
}
