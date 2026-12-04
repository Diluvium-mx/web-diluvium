"use client";

// Cuándo sale la flecha flotante que salta las reseñas (Producto B1-P3 337; dueño, 4-dic-2026). La usan el muro de B
// (MuroResenas.tsx) y la lista de C (c/ListaResenasC.tsx), así las dos se portan igual. Sale solo cuando sirve, es
// decir cuando se cumplen las 4:
//   1. las reseñas llenan la pantalla (no se asoma la parte de arriba ni la siguiente);
//   2. la persona ya recorrió dentro de ellas al menos una pantalla, bajando o subiendo (se cuenta desde que entró o
//      desde que abrió más reseñas);
//   3. abajo de la pantalla quedan todavía 2 pantallas o más de reseñas (cerca del final, en las últimas reseñas, en
//      «Ver más» o en «¿Ya tiene su compuerta?», ya no hace falta);
//   4. lo anterior se sostiene medio segundo (así no se asoma un instante al pasar).
// Se va al momento en que deja de cumplirse cualquiera.

import { useEffect, useState, type RefObject } from "react";

/** Pantallas de reseñas que deben quedar abajo para que salga. */
const QUEDAN_PANTALLAS = 2;
/** Tiempo (ms) que debe sostenerse antes de salir. */
const ESPERA_FLECHA = 500;

/** ¿Se muestra la flecha? `activa`: ya hay reseñas extra abiertas. `cambio`: cambia cuando se abren más o se filtra. */
export function useFlechaResenas(ref: RefObject<HTMLElement | null>, activa: boolean, cambio: unknown): boolean {
  const [flecha, setFlecha] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || !activa) return;
    let entrada: number | null = null;
    let espera: ReturnType<typeof setTimeout> | undefined;
    const sirve = () => {
      const r = el.getBoundingClientRect();
      const alto = window.innerHeight;
      if (!(r.top < alto * 0.15 && r.bottom > alto * 0.85)) {
        entrada = null;
        return false;
      }
      if (entrada === null) entrada = window.scrollY;
      return Math.abs(window.scrollY - entrada) > alto && r.bottom - alto > alto * QUEDAN_PANTALLAS;
    };
    const revisar = () => {
      if (!sirve()) {
        clearTimeout(espera);
        espera = undefined;
        setFlecha(false);
        return;
      }
      if (espera === undefined) {
        espera = setTimeout(() => {
          espera = undefined;
          if (sirve()) setFlecha(true);
        }, ESPERA_FLECHA);
      }
    };
    const primera = setTimeout(revisar, 0);
    window.addEventListener("scroll", revisar, { passive: true });
    window.addEventListener("resize", revisar);
    return () => {
      clearTimeout(primera);
      clearTimeout(espera);
      window.removeEventListener("scroll", revisar);
      window.removeEventListener("resize", revisar);
    };
  }, [ref, activa, cambio]);
  return activa && flecha;
}
