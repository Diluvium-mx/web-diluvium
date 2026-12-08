"use client";

// Videos de C (dueño, 26-nov-2026), en la página misma (sin ventana):
// - VideoMedirC: el video «Dónde medir» debajo de «¿No sabes cómo medir?…» en «Elige tu tamaño». Se ve su portada con
//   un botón grande de play; al tocarlo empieza con sonido el mismo reproductor con controles de B (VideoControles).
// - VideoYoutubeC: el reproductor de YouTube (el video de Shark Tank, en Nosotros › reconocimientos). Primero se ve la
//   portada del video con su botón de play; YouTube se carga hasta que la persona lo toca (la página abre más rápido y
//   YouTube no pone cookies antes; usa youtube-nocookie).

import { useState } from "react";
import { VideoControles } from "../landing/VideoControles";

function BotonPlay() {
  return (
    <span className="flex size-20 items-center justify-center rounded-full bg-white/95 text-(--c-tinta) shadow-[0_10px_30px_-8px_rgba(0,0,0,0.55)] transition-transform group-hover:scale-105">
      <svg viewBox="0 0 24 24" className="ml-1 size-10" fill="currentColor" aria-hidden="true" focusable="false">
        <path d="M8 5.5v13l10.5-6.5L8 5.5z" />
      </svg>
    </span>
  );
}

export function VideoMedirC({ src, poster, alt, texto }: { src: string; poster: string; alt: string; texto: string }) {
  const [activo, setActivo] = useState(false);
  return (
    <div className="relative aspect-video overflow-hidden rounded-2xl bg-(--c-fondo)">
      {activo ? (
        <VideoControles src={src} poster={poster} alt={alt} activo />
      ) : (
        // La portada es el principio del video (el logo y «¿Dónde medir e instalar tu compuerta?»), limpia: sin
        // oscurecer ni letreros encima, solo el botón de play transparente (dueño, 26-nov-2026).
        <button type="button" onClick={() => setActivo(true)} data-evento="video_medir" aria-label={texto} className="group absolute inset-0 flex cursor-pointer items-end justify-end p-[2%]">
          {/* eslint-disable-next-line @next/next/no-img-element -- portada del video, se carga junto con él */}
          <img src={poster} alt="" className="absolute inset-0 size-full object-cover" loading="lazy" />
          {/* En la esquina de abajo, donde la portada está vacía, para no tapar el título del video. */}
          <span className="relative flex size-10 items-center justify-center rounded-full bg-white/60 text-(--c-tinta) shadow-[0_8px_24px_-8px_rgba(0,0,0,0.45)] ring-1 ring-white/70 backdrop-blur-[3px] transition-transform group-hover:scale-105">
            <svg viewBox="0 0 24 24" className="ml-0.5 size-5 opacity-90" fill="currentColor" aria-hidden="true" focusable="false">
              <path d="M8 5.5v13l10.5-6.5L8 5.5z" />
            </svg>
          </span>
        </button>
      )}
    </div>
  );
}

/** El id del video a partir de su enlace de YouTube (watch?v=…, youtu.be/… o /embed/…). */
export function idYoutube(enlace: string): string | null {
  return enlace.match(/(?:v=|youtu\.be\/|embed\/|shorts\/)([\w-]{11})/)?.[1] ?? null;
}

export function VideoYoutubeC({ enlace, titulo, inicio = false }: { enlace: string; titulo: string; /** Empieza solo, sin tocar el play (ya se tocó un botón para abrirlo). */ inicio?: boolean }) {
  const [activo, setActivo] = useState(inicio);
  const id = idYoutube(enlace);
  if (!id) return null;
  return (
    <div className="relative aspect-video overflow-hidden rounded-2xl bg-black">
      {activo ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1`}
          title={titulo}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
          className="absolute inset-0 size-full border-0"
        />
      ) : (
        <button type="button" onClick={() => setActivo(true)} data-evento="video_youtube" aria-label={`Ver el video ${titulo}`} className="group absolute inset-0 flex cursor-pointer items-center justify-center">
          {/* eslint-disable-next-line @next/next/no-img-element -- portada que da YouTube para el video */}
          <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" className="absolute inset-0 size-full object-cover" loading="lazy" />
          <span className="absolute inset-0 bg-black/20" />
          <span className="relative">
            <BotonPlay />
          </span>
        </button>
      )}
    </div>
  );
}

/** Video de un cliente (dueño, 8-dic-2026: «No necesita confiar en nosotros»): de pie (2:3), con su portada y un botón
 *  de play grande; al tocarlo empieza con sonido en el reproductor con controles de B. */
export function VideoClienteC({ src, poster, etiqueta }: { src: string; poster: string; etiqueta: string }) {
  const [activo, setActivo] = useState(false);
  return (
    <div className="relative aspect-[2/3] overflow-hidden rounded-3xl bg-black shadow-[0_20px_40px_-24px_rgba(0,0,0,0.6)]">
      {activo ? (
        <VideoControles src={src} poster={poster} alt={etiqueta} activo />
      ) : (
        <button type="button" onClick={() => setActivo(true)} data-evento="video_cliente" aria-label={etiqueta} className="group absolute inset-0 flex cursor-pointer items-center justify-center">
          {/* eslint-disable-next-line @next/next/no-img-element -- portada del video, se carga junto con él */}
          <img src={poster} alt="" className="absolute inset-0 size-full object-cover" loading="lazy" />
          <span className="relative">
            <BotonPlay />
          </span>
        </button>
      )}
    </div>
  );
}
