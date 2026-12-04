"use client";

// Barra de compra fija abajo (celular y tableta). Aparece cuando el botón principal ya no se ve y se va cuando vuelve a
// verse. Si aún no eligen tamaño, lleva a la cinta.

import { useEffect, useState } from "react";
import { pesos, type Tamano } from "@/components/secciones/landing/datos";
import { agregarElegido, useElegido } from "@/components/secciones/landing/eleccion";
import { CLASE_BOTON } from "@/components/secciones/landing/piezas";

export function BarraFijaG({ tamanos, precio, precioAntes }: { tamanos: Tamano[]; precio: number; precioAntes: number | null }) {
  const elegido = useElegido();
  const [visible, setVisible] = useState(false);
  const tamano = tamanos.find((t) => t.id === elegido);

  useEffect(() => {
    const boton = document.getElementById("g-comprar");
    if (!boton) return;
    const ojo = new IntersectionObserver(([e]) => setVisible(!e.isIntersecting && e.boundingClientRect.top < 0));
    ojo.observe(boton);
    return () => ojo.disconnect();
  }, []);

  const tocar = () => {
    if (tamano) {
      agregarElegido(tamano.id);
      return;
    }
    const zona = document.getElementById("tamanos");
    zona?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "center" });
    zona?.parentElement?.parentElement?.querySelector<HTMLInputElement>("input")?.focus({ preventScroll: true });
  };

  return (
    <div
      aria-hidden={!visible}
      inert={!visible}
      className={`fixed inset-x-0 bottom-0 z-30 border-t border-linea bg-white/95 px-4 pt-3 pb-[max(12px,env(safe-area-inset-bottom))] backdrop-blur transition-transform duration-300 lg:hidden ${
        visible ? "translate-y-0 shadow-[0_-10px_30px_-18px_rgba(12,30,51,0.5)]" : "translate-y-[calc(100%+24px)]"
      }`}
    >
      <div className="mx-auto flex max-w-[640px] items-center gap-3">
        <div className="min-w-0 flex-1 leading-tight">
          <p className="m-0 flex items-baseline gap-2">
            <span className="font-titulo text-[22px] font-extrabold text-tinta">{pesos(tamano?.precio ?? precio)}</span>
            {precioAntes && <s className="text-[15px] text-texto-suave">{pesos(precioAntes)}</s>}
          </p>
          <p className="m-0 truncate text-[14px] text-texto-suave">{tamano ? `Tamaño ${tamano.nombre}` : "Envío gratis"}</p>
        </div>
        <button type="button" onClick={tocar} className={`${CLASE_BOTON} min-h-13 px-5 text-[17px] font-bold`}>
          {tamano ? "Agregar al carrito" : "Elegir tamaño"}
        </button>
      </div>
    </div>
  );
}
