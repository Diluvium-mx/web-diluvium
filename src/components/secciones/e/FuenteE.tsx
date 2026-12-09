"use client";

// Ícono «más información» (dueño, 8-dic-2026, Mapa 42): la fuente de un dato ya no va en un renglón aparte; un
// círculo con «i» al final del texto la muestra al tocarlo y la esconde al tocarlo otra vez o tocar fuera. El recuadro
// sale justo debajo del bloque con «relative» que lo contiene (dueño, 9-dic-2026: debajo de Mapa 310, no arriba), a todo
// su ancho.

import { useEffect, useId, useRef, useState } from "react";

export function FuenteE({ fuente, etiqueta = "Ver la fuente del dato" }: { fuente: string; etiqueta?: string }) {
  const [abierta, setAbierta] = useState(false);
  const caja = useRef<HTMLSpanElement>(null);
  const id = useId();
  useEffect(() => {
    if (!abierta) return;
    const fuera = (e: PointerEvent) => caja.current && !caja.current.contains(e.target as Node) && setAbierta(false);
    const tecla = (e: KeyboardEvent) => e.key === "Escape" && setAbierta(false);
    document.addEventListener("pointerdown", fuera);
    document.addEventListener("keydown", tecla);
    return () => {
      document.removeEventListener("pointerdown", fuera);
      document.removeEventListener("keydown", tecla);
    };
  }, [abierta]);
  return (
    <span ref={caja} className="inline-block align-middle">
      <button
        type="button"
        onClick={() => setAbierta((v) => !v)}
        aria-expanded={abierta}
        aria-controls={id}
        aria-label={etiqueta}
        className="ml-1.5 flex size-7 cursor-pointer items-center justify-center rounded-full border-[1.5px] border-current text-white/85 hover:text-white"
      >
        <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden="true" focusable="false">
          <circle cx="12" cy="6.8" r="1.6" />
          <path d="M10.4 10.4h3v8h-3z" />
        </svg>
      </button>
      <span
        id={id}
        role="note"
        hidden={!abierta}
        className="absolute top-[calc(100%+10px)] right-0 left-0 z-10 rounded-xl bg-white p-3.5 text-[15px] leading-snug font-normal whitespace-normal text-[#1f2a37] shadow-[0_16px_40px_-12px_rgba(0,0,0,0.6)]"
      >
        {fuente}
      </span>
    </span>
  );
}
