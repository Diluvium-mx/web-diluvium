"use client";

// Video de una parte de C que la persona pone cuando quiere (7-dic-2026: «Mire cómo se pone en minutos» de la ficha y
// el video del tapón): se ve su portada con un botón de play grande al centro y su texto; al tocarlo empieza con sonido
// el mismo reproductor con controles de B (VideoControles). Nada se mueve solo (C es para 40-60 años).

import { useState } from "react";
import { VideoControles } from "../landing/VideoControles";

export function VideoC({ src, poster, alt, texto, forma = "aspect-video" }: { src: string; poster: string; alt: string; texto: string; forma?: string }) {
  const [activo, setActivo] = useState(false);
  return (
    <div className={`relative overflow-hidden rounded-3xl bg-(--c-tinta) ${forma}`}>
      {activo ? (
        <VideoControles src={src} poster={poster} alt={alt} activo />
      ) : (
        <button type="button" onClick={() => setActivo(true)} data-evento="video_c" aria-label={texto} className="group absolute inset-0 flex cursor-pointer flex-col items-center justify-center gap-3">
          {poster && (
            // eslint-disable-next-line @next/next/no-img-element -- portada del video, se carga junto con él
            <img src={poster} alt="" className="absolute inset-0 size-full object-cover" loading="lazy" />
          )}
          <span className="absolute inset-0 bg-(--c-tinta)/25" />
          <span className="relative flex size-20 items-center justify-center rounded-full bg-white/95 text-(--c-tinta) shadow-[0_10px_30px_-8px_rgba(0,0,0,0.55)] transition-transform group-hover:scale-105">
            <svg viewBox="0 0 24 24" className="ml-1 size-10" fill="currentColor" aria-hidden="true" focusable="false">
              <path d="M8 5.5v13l10.5-6.5L8 5.5z" />
            </svg>
          </span>
          <span className="relative rounded-full bg-white/95 px-4 py-1.5 font-titulo text-[18px] font-medium text-(--c-tinta)">{texto}</span>
        </button>
      )}
    </div>
  );
}
