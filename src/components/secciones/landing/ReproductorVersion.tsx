"use client";

// El video de cómo se pone, en la página misma de B (sin ventana; dueño 7-dic-2026). Primero su portada con un botón
// grande de play al centro; al tocarlo empieza con sonido el reproductor con controles de B (VideoControles, «video con
// controles»: regresar y adelantar 10 s, pantalla completa), porque es un video que se sigue paso a paso. Hasta que lo
// tocan no baja nada del video (preload «none»).

import { useState } from "react";
import { VideoControles } from "./VideoControles";

export function ReproductorVersion({ src, poster, alt, texto, marca }: { src: string; poster: string; alt: string; texto: string; /** Marca del editor para cambiar la portada del video. */ marca?: Record<string, string> }) {
  const [activo, setActivo] = useState(false);
  return (
    <div className="relative aspect-video overflow-hidden rounded-2xl bg-tinta">
      {activo ? (
        <VideoControles src={src} poster={poster} alt={alt} activo />
      ) : (
        <button type="button" onClick={() => setActivo(true)} data-evento="mira_video" aria-label={`${texto} (video)`} className="group absolute inset-0 flex cursor-pointer items-center justify-center">
          {/* eslint-disable-next-line @next/next/no-img-element -- portada del video, se carga junto con él */}
          {poster && <img src={poster} alt="" className="absolute inset-0 size-full object-cover" loading="lazy" {...marca} />}
          <span className="absolute inset-0 bg-tinta/25" />
          <span className="relative flex flex-col items-center gap-2">
            <span className="flex size-20 items-center justify-center rounded-full bg-white/95 text-marino shadow-[0_10px_30px_-8px_rgba(0,0,0,0.55)] transition-transform group-hover:scale-105">
              <svg viewBox="0 0 24 24" className="ml-1 size-10" fill="currentColor" aria-hidden="true" focusable="false">
                <path d="M8 5.5v13l10.5-6.5L8 5.5z" />
              </svg>
            </span>
            <span className="rounded-full bg-marino/90 px-4 py-1.5 font-titulo text-[17px] font-medium text-white">{texto}</span>
          </span>
        </button>
      )}
    </div>
  );
}
