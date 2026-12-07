"use client";

// El video «Así se instala» de la ficha de D (revisión del 7-dic-2026), en la página misma: primero su portada con un
// botón grande de play al centro; al tocarlo empieza con sonido el reproductor con controles (VideoControles, «video
// con controles»), porque es un video que se sigue paso a paso. Igual que el de E, con los colores de D.

import { useState } from "react";
import { VideoControles } from "../landing/VideoControles";

export function ReproductorD({ src, poster, alt, texto, marca }: { src: string; poster: string; alt: string; texto: string; marca?: Record<string, string> }) {
  const [activo, setActivo] = useState(false);
  return (
    <div className="relative aspect-video overflow-hidden rounded-xl bg-[#0b2545]" {...marca}>
      {activo ? (
        <VideoControles src={src} poster={poster} alt={alt} activo />
      ) : (
        <button type="button" onClick={() => setActivo(true)} data-evento="mira_video" aria-label={texto} className="group absolute inset-0 flex cursor-pointer items-center justify-center">
          {/* eslint-disable-next-line @next/next/no-img-element -- portada del video, se carga junto con él */}
          {poster && <img src={poster} alt="" className="absolute inset-0 size-full object-cover" loading="lazy" />}
          <span className="absolute inset-0 bg-[#0b2545]/25" />
          <span className="relative flex flex-col items-center gap-2">
            <span className="flex size-20 items-center justify-center rounded-full bg-[#ffc83d] text-[#0b2545] shadow-[0_10px_30px_-8px_rgba(0,0,0,0.55)] transition-transform group-hover:scale-105">
              <svg viewBox="0 0 24 24" className="ml-1 size-10" fill="currentColor" aria-hidden="true" focusable="false">
                <path d="M8 5.5v13l10.5-6.5L8 5.5z" />
              </svg>
            </span>
            <span className="rounded-full bg-[#0b2545]/85 px-4 py-1.5 font-titulo text-[17px] font-semibold text-white">{texto}</span>
          </span>
        </button>
      )}
    </div>
  );
}
