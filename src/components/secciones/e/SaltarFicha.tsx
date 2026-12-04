"use client";

// La flecha flotante de la ficha técnica de E (dueño, 4-dic-2026): la tabla es larga, así que mientras la persona va
// pasando por los renglones marcados con «jump» (peso, grosor y marco que necesita) aparece la misma flecha redonda
// que B pone sobre su muro de reseñas (landing/MuroResenas, B1-P3 › 337), y al tocarla lleva a lo que sigue después
// de la tabla, justo debajo del encabezado fijo. Solo se ve con la ficha abierta, porque cerrada no hay renglones.

import { useEffect, useRef, useState } from "react";

export function SaltarFicha({ destino, etiqueta }: { destino: string; etiqueta: string }) {
  const marca = useRef<HTMLSpanElement>(null);
  const [aLaVista, setALaVista] = useState(false);

  useEffect(() => {
    const tabla = marca.current?.closest("details")?.querySelector("table");
    const filas = tabla ? Array.from(tabla.querySelectorAll<HTMLElement>("tr[data-saltar]")) : [];
    if (!filas.length) return;
    const visibles = new Set<Element>();
    const obs = new IntersectionObserver((entradas) => {
      for (const e of entradas) {
        if (e.isIntersecting) visibles.add(e.target);
        else visibles.delete(e.target);
      }
      setALaVista(visibles.size > 0);
    });
    filas.forEach((f) => obs.observe(f));
    return () => obs.disconnect();
  }, []);

  function saltar() {
    const el = document.getElementById(destino);
    if (!el) return;
    const cabecera = document.querySelector("header");
    const alto = cabecera ? Math.max(0, cabecera.getBoundingClientRect().bottom) : 0;
    const quieto = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setALaVista(false);
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - alto, behavior: quieto ? "auto" : "smooth" });
  }

  return (
    <>
      <span ref={marca} hidden />
      {aLaVista && (
        <button
          type="button"
          onClick={saltar}
          aria-label={etiqueta}
          data-evento="saltar_ficha"
          className="fixed right-4 bottom-[96px] z-30 flex size-14 cursor-pointer items-center justify-center rounded-full bg-[#0b2545] text-white shadow-[0_10px_24px_-8px_rgba(12,30,51,0.6)] md:right-8 md:bottom-8"
        >
          <svg viewBox="0 0 24 24" className="size-7" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
            <path d="M12 4v15M6 13l6 6 6-6" />
          </svg>
        </button>
      )}
    </>
  );
}
