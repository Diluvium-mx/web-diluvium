"use client";

// Fotos que cambian solas en la franja del problema de E (dueño, 8-dic-2026, Mapa 43): la casa después de la
// inundación («image» de la sección) y otras fotos ya aprobadas de lo que hace el agua, una tras otra con un
// desvanecimiento. Mientras se ve, cada foto se mueve un poco: una se acerca y la siguiente se aleja, alternadas (dueño,
// 8-dic-2026, Mapa 305–307). Si el teléfono pide menos movimiento, se queda la primera, quieta.

import Image from "next/image";
import { useEffect, useState, type CSSProperties } from "react";

type Foto = { src: string; alt: string; estilo?: CSSProperties; marca?: Record<string, string> };

export function FotosProblemaE({ fotos, cada = 5000 }: { fotos: Foto[]; cada?: number }) {
  const [actual, setActual] = useState(0);
  const [movimiento, setMovimiento] = useState(false);
  useEffect(() => {
    if (fotos.length < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Un instante después de cargar, para que la primera foto también se mueva desde su tamaño normal.
    const inicio = setTimeout(() => setMovimiento(true), 60);
    const t = setInterval(() => setActual((i) => (i + 1) % fotos.length), cada);
    return () => {
      clearTimeout(inicio);
      clearInterval(t);
    };
  }, [fotos.length, cada]);
  return (
    <div className="e-foto-funde absolute inset-0 -z-10">
      {fotos.map((f, i) => (
        <Image
          key={f.src}
          src={f.src}
          alt={i === actual ? f.alt : ""}
          aria-hidden={i === actual ? undefined : true}
          fill
          sizes="100vw"
          loading={i === 0 ? undefined : "lazy"}
          className={`object-cover ${i === actual ? "opacity-100" : "opacity-0"}`}
          style={{
            ...f.estilo,
            // Pares se acercan (de 1 a 1.08) y nones se alejan (de 1.08 a 1) mientras están a la vista.
            transform: `scale(${(i % 2 === 0) === (movimiento && i === actual) ? 1.08 : 1})`,
            transition: movimiento ? `opacity 1400ms ease-in-out, transform ${cada + 1400}ms linear` : "opacity 1400ms ease-in-out",
          }}
          {...f.marca}
        />
      ))}
    </div>
  );
}
