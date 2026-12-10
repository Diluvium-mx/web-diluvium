"use client";

import { useEffect } from "react";

/** Al abrir la vista, la baja hasta la parte pedida (su tipo, p. ej. «landing-beneficios») con la división de arriba a la vista. */
export function IrA({ parte }: { parte: string }) {
  useEffect(() => {
    if (!parte) return;
    const ir = () => {
      const el = document.querySelector(`[data-seccion="${CSS.escape(parte)}"]`);
      if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - window.innerHeight * 0.3 });
    };
    ir();
    const t = window.setTimeout(ir, 900);
    return () => window.clearTimeout(t);
  }, [parte]);
  return null;
}
