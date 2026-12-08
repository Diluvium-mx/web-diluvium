"use client";

// Fotos que cambian solas en la franja del problema de E (dueño, 8-dic-2026, Mapa 43): la casa después de la
// inundación («image» de la sección) y otras fotos ya aprobadas de lo que hace el agua, una tras otra con un
// desvanecimiento. Si el teléfono pide menos movimiento, se queda la primera.

import Image from "next/image";
import { useEffect, useState, type CSSProperties } from "react";

type Foto = { src: string; alt: string; estilo?: CSSProperties; marca?: Record<string, string> };

export function FotosProblemaE({ fotos, cada = 5000 }: { fotos: Foto[]; cada?: number }) {
  const [actual, setActual] = useState(0);
  useEffect(() => {
    if (fotos.length < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setActual((i) => (i + 1) % fotos.length), cada);
    return () => clearInterval(t);
  }, [fotos.length, cada]);
  return (
    <div className="absolute inset-0 -z-10">
      {fotos.map((f, i) => (
        <Image
          key={f.src}
          src={f.src}
          alt={i === actual ? f.alt : ""}
          aria-hidden={i === actual ? undefined : true}
          fill
          sizes="100vw"
          loading={i === 0 ? undefined : "lazy"}
          className={`object-cover transition-opacity duration-[1400ms] ease-in-out ${i === actual ? "opacity-100" : "opacity-0"} motion-safe:animate-[e-acercar_12s_ease-out_infinite_alternate]`}
          style={f.estilo}
          {...f.marca}
        />
      ))}
    </div>
  );
}
