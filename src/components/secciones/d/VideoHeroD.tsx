"use client";

// El video de la compuerta en la primera pantalla de B (dueño, 10-dic-2026). Al cargar se ve la foto de inicio, solo
// la compuerta por detrás («inicio», la carga el servidor con prioridad, así la pantalla aparece al instante); encima
// corre una vez el video grabado de la escena (herramientas/render-hero-b.mjs), sin sonido y con fondo transparente, y
// al terminar queda la foto final, la funda atrás y la compuerta enfrente («final»). Las fotos son el primer y el
// último cuadro del video: los cambios no se notan. Safari y el iPhone toman el .mov (HEVC con transparencia); Chrome,
// Edge, Firefox y Android el .webm (VP9 con transparencia). Quien pidió menos movimiento o ahorro de datos no ve el
// video: ve directo la foto final.

import { useEffect, useRef, useState } from "react";
import { VIDEO_HERO } from "./escena-ola-medidas";

const COMPU = "(min-width: 768px)";

export function VideoHeroD({ inicio, final }: { inicio: React.ReactNode; final: React.ReactNode }) {
  const video = useRef<HTMLVideoElement>(null);
  const fotoInicio = useRef<HTMLDivElement>(null);
  const fotoFinal = useRef<HTMLDivElement>(null);
  const [usar, setUsar] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const menos = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ahorro = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData === true;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- solo se sabe en el navegador
    if (!menos && !ahorro) setUsar(true);
    else if (ahorro) mostrarFinal(fotoInicio.current, fotoFinal.current, true);
  }, []);

  useEffect(() => {
    const v = video.current;
    const a = fotoInicio.current;
    const b = fotoFinal.current;
    if (!usar || !v || !a || !b) return;
    let corrio = false;
    // La foto de inicio se esconde cuando el video ya corre y la final aparece al terminar, debajo del último cuadro.
    // Si el navegador no deja correrlo, la foto final llega con un desvanecido suave.
    const alCorrer = () => {
      corrio = true;
      setVisible(true);
      requestAnimationFrame(() => (a.style.opacity = "0"));
    };
    const alTerminar = () => {
      mostrarFinal(a, b, !corrio);
      requestAnimationFrame(() => setVisible(false));
    };
    v.addEventListener("playing", alCorrer, { once: true });
    v.addEventListener("ended", alTerminar, { once: true });
    v.addEventListener("error", alTerminar, { once: true });
    v.muted = true;
    v.play().catch(alTerminar);
    return () => {
      v.removeEventListener("playing", alCorrer);
      v.removeEventListener("ended", alTerminar);
      v.removeEventListener("error", alTerminar);
    };
  }, [usar]);

  return (
    <>
      {/* Con menos movimiento, solo la foto final (sin esperar al navegador). */}
      <div ref={fotoFinal} className="absolute inset-0 opacity-0 motion-reduce:opacity-100">
        {final}
      </div>
      <div ref={fotoInicio} className="absolute inset-0 motion-reduce:opacity-0">
        {inicio}
      </div>
      {usar && (
        <video
          ref={video}
          muted
          playsInline
          preload="auto"
          disablePictureInPicture
          aria-hidden="true"
          tabIndex={-1}
          className={`pointer-events-none absolute inset-0 h-full w-full ${visible ? "opacity-100" : "opacity-0"}`}
        >
          {/* El .mov primero: Safari lo toma; Chrome no entiende «video/quicktime» y pasa al .webm. */}
          <source src={VIDEO_HERO.compu.mov} type='video/quicktime; codecs="hvc1"' media={COMPU} />
          <source src={VIDEO_HERO.cel.mov} type='video/quicktime; codecs="hvc1"' />
          <source src={VIDEO_HERO.compu.webm} type='video/webm; codecs="vp9"' media={COMPU} />
          <source src={VIDEO_HERO.cel.webm} type='video/webm; codecs="vp9"' />
        </video>
      )}
    </>
  );
}

function mostrarFinal(a: HTMLDivElement | null, b: HTMLDivElement | null, suave: boolean) {
  if (!a || !b) return;
  const t = suave ? "opacity 0.6s ease" : "none";
  a.style.transition = t;
  b.style.transition = t;
  b.style.opacity = "1";
  a.style.opacity = "0";
}
