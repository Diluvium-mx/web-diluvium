"use client";

// El botón flotante de WhatsApp de la ficha de D sale hasta que el cliente ya pasó la caja de compra, junto con la barra
// de compra fija (D1-P2, revisión del 7-dic-2026: al abrir la ficha tapaba el título y el precio). Lo sabe por la marca
// data-barra-compra que ElegirTamanoD pone en <html>.

import { useEffect, useState } from "react";

export function MostrarAlPasarCompraD({ children }: { children: React.ReactNode }) {
  const [ver, setVer] = useState(false);
  useEffect(() => {
    const raiz = document.documentElement;
    const revisar = () => setVer("barraCompra" in raiz.dataset);
    revisar();
    const o = new MutationObserver(revisar);
    o.observe(raiz, { attributes: true, attributeFilter: ["data-barra-compra"] });
    return () => o.disconnect();
  }, []);
  return <div className={ver ? "contents" : "hidden"}>{children}</div>;
}
