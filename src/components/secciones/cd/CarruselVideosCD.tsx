"use client";

// Videos de reseñas de clientes que avanzan solos y además se deslizan con el dedo (dueño, 9-dic-2026, «Lo que siempre
// lleva la portada» S8 en docs/cro.md). Pieza compartida de A, B y C: cada versión le pasa sus videos y, si quiere, sus
// clases para las flechas y el ancho de cada video.
//   - Avanzan solos, despacio, de derecha a izquierda, y dan la vuelta sin que se note dónde empieza.
//   - Computadora: se detienen mientras el ratón está encima y siguen en cuanto sale (dueño, 9-dic-2026: sin pausa de
//     más). Se revisa con «:hover» en cada cuadro, que no se pierde aunque el video se mueva bajo el ratón.
//   - Celular: tocar un video lo abre; mantenerlo presionado lo detiene y al soltar sigue de inmediato (sin abrirlo).
//     Después de deslizar con el dedo o de tocar una flecha esperan un momento corto.
//   - Flechas de atrás y adelante siempre a la vista, a los lados.
//   - El play es chico y va en la esquina de abajo, con lo que dura, para que se vea la cara del cliente. Al tocar un
//     video se abre grande con sonido en su ventana.
// Viene de los videos de A (antes C1-I8, propuesta 2 del 8-dic-2026, que corrían con una animación de CSS y no se podían
// deslizar).

import { useEffect, useRef, useState } from "react";
import { VideoControles } from "../landing/VideoControles";
import { IconoTache } from "../landing/piezas";

export type VideoCliente = { id: string; video: string; poster: string; duracion: string };

/** Píxeles por segundo que avanzan solos. */
const VELOCIDAD = 28;
/** Cuánto esperan quietos después de que la persona desliza o toca una flecha. */
const ESPERA_MS = 1200;
/** Desde cuánto tiempo con el dedo encima cuenta como «mantener presionado» (y ya no abre el video). */
const PRESIONADO_MS = 350;

/** Play chico y transparente en la esquina de abajo, con lo que dura el video: la cara queda libre. */
function PlayChico({ duracion }: { duracion: string }) {
  return (
    <span className="absolute bottom-2.5 left-2.5 flex items-center gap-1.5 rounded-full bg-black/45 py-1 pr-3 pl-1 text-[15px] font-semibold text-white ring-1 ring-white/40 backdrop-blur-[4px]">
      <span className="flex size-9 items-center justify-center rounded-full bg-white/85 text-[#0d3466]">
        <svg viewBox="0 0 24 24" className="ml-0.5 size-[18px]" fill="currentColor" aria-hidden="true" focusable="false">
          <path d="M8 5.5v13l10.5-6.5L8 5.5z" />
        </svg>
      </span>
      {duracion || "Ver"}
    </span>
  );
}

/** Ventana con el video grande y con sonido. */
function VentanaVideo({ v, n, cerrar }: { v: VideoCliente; n: number; cerrar: () => void }) {
  const caja = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    caja.current?.showModal();
  }, []);
  return (
    <dialog ref={caja} onClose={cerrar} aria-label={`Video del cliente ${n}`} className="m-auto w-[min(92vw,420px)] max-w-none overflow-visible bg-transparent p-0 backdrop:bg-black/80">
      <button type="button" onClick={() => caja.current?.close()} className="mb-3 ml-auto flex h-12 cursor-pointer items-center gap-2 rounded-xl bg-white px-4 text-[17px] font-semibold text-[#0d3466]">
        <IconoTache className="size-6" />
        Cerrar
      </button>
      <div className="relative aspect-[2/3] overflow-hidden rounded-3xl bg-black">
        <VideoControles src={v.video} poster={v.poster} alt={`Video del cliente ${n}`} activo />
      </div>
    </dialog>
  );
}

function Flecha({ atras }: { atras?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" className="size-7" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d={atras ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"} />
    </svg>
  );
}

export function CarruselVideosCD({
  videos,
  claseFlecha = "bg-white text-[#0d3466] ring-1 ring-black/10",
  claseVideo = "rounded-3xl",
  className = "",
}: {
  videos: VideoCliente[];
  /** Colores de las flechas (fondo, color del dibujo y borde). */
  claseFlecha?: string;
  /** Esquinas u orilla de cada video, al estilo de la versión. */
  claseVideo?: string;
  className?: string;
}) {
  const [abierto, setAbierto] = useState<number | null>(null);
  const pista = useRef<HTMLDivElement>(null);
  const encima = useRef(false);
  const toque = useRef({ inicio: 0, x: 0, movio: false, largo: false });
  const quietoHasta = useRef(0);
  const abiertoRef = useRef(false);
  useEffect(() => {
    abiertoRef.current = abierto !== null;
  }, [abierto]);

  useEffect(() => {
    const el = pista.current;
    if (!el) return;
    const quieto = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const conRaton = window.matchMedia("(hover: hover) and (pointer: fine)");
    let pos = el.scrollLeft;
    let antes = performance.now();
    let cuadro = 0;
    const mitad = () => el.scrollWidth / 2;
    const paso = (ahora: number) => {
      const dt = Math.min(ahora - antes, 64);
      antes = ahora;
      // Si la persona movió la fila (con el dedo o con una flecha), se sigue desde donde la dejó.
      if (Math.abs(el.scrollLeft - pos) > 2) pos = el.scrollLeft;
      const sobre = encima.current || (conRaton.matches && el.matches(":hover"));
      if (!quieto && !sobre && !abiertoRef.current && ahora > quietoHasta.current) {
        pos += (VELOCIDAD * dt) / 1000;
        if (pos >= mitad()) pos -= mitad();
        el.scrollLeft = pos;
      }
      cuadro = requestAnimationFrame(paso);
    };
    cuadro = requestAnimationFrame(paso);
    // Da la vuelta también cuando la persona desliza hasta una orilla.
    const alMover = () => {
      const m = mitad();
      if (el.scrollLeft >= m) el.scrollLeft -= m;
      else if (el.scrollLeft <= 0) el.scrollLeft += m;
    };
    el.addEventListener("scroll", alMover, { passive: true });
    return () => {
      cancelAnimationFrame(cuadro);
      el.removeEventListener("scroll", alMover);
    };
  }, []);

  const esperar = () => {
    quietoHasta.current = performance.now() + ESPERA_MS;
  };
  const mover = (lado: 1 | -1) => {
    const el = pista.current;
    if (!el) return;
    esperar();
    const video = el.querySelector("li");
    const ancho = video ? video.getBoundingClientRect().width + 12 : el.clientWidth * 0.5;
    if (lado < 0 && el.scrollLeft < ancho) el.scrollLeft += el.scrollWidth / 2;
    el.scrollBy({ left: lado * ancho, behavior: "smooth" });
  };

  if (!videos.length) return null;
  return (
    <div className={`relative mt-7 ${className}`}>
      <div
        ref={pista}
        className="-mx-4 overflow-x-auto overscroll-x-contain px-0 [scrollbar-width:none] md:mx-0 [&::-webkit-scrollbar]:hidden"
        onTouchStart={(e) => {
          encima.current = true;
          toque.current = { inicio: performance.now(), x: e.touches[0]?.clientX ?? 0, movio: false, largo: false };
        }}
        onTouchMove={(e) => {
          if (Math.abs((e.touches[0]?.clientX ?? 0) - toque.current.x) > 8) toque.current.movio = true;
        }}
        onTouchEnd={() => {
          encima.current = false;
          toque.current.largo = performance.now() - toque.current.inicio > PRESIONADO_MS;
          // Si solo lo mantuvo presionado, sigue de inmediato; si deslizó, espera un momento a que se detenga.
          if (toque.current.movio) esperar();
        }}
        onTouchCancel={() => (encima.current = false)}
        onContextMenu={(e) => e.preventDefault()}
        onWheel={esperar}
      >
        <div className="flex w-max">
          {[0, 1].map((vuelta) => (
            <ul key={vuelta} className="m-0 flex list-none gap-3 p-0 pr-3 md:gap-5 md:pr-5" aria-hidden={vuelta === 1 || undefined}>
              {videos.map((v, i) => (
                <li key={v.id} data-pieza={vuelta === 0 ? v.id : undefined} className={`relative aspect-[2/3] w-[46vw] max-w-[230px] shrink-0 overflow-hidden bg-black shadow-[0_20px_40px_-24px_rgba(0,0,0,0.6)] md:w-[230px] ${claseVideo}`}>
                  <button
                    type="button"
                    tabIndex={vuelta === 1 ? -1 : undefined}
                    onClick={() => {
                      // Mantener presionado detiene la fila, no abre el video.
                      if (toque.current.largo || toque.current.movio) {
                        toque.current.largo = toque.current.movio = false;
                        return;
                      }
                      setAbierto(i);
                    }}
                    data-evento={vuelta === 0 ? "video_cliente" : undefined}
                    aria-label={vuelta === 0 ? `Ver el video del cliente ${i + 1}${v.duracion ? `, dura ${v.duracion}` : ""}` : undefined}
                    className="group absolute inset-0 cursor-pointer select-none [-webkit-touch-callout:none]"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element -- portada del video, se carga junto con él */}
                    <img src={v.poster} alt="" className="absolute inset-0 size-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" loading="lazy" draggable={false} />
                    <PlayChico duracion={v.duracion} />
                  </button>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
      <button type="button" onClick={() => mover(-1)} aria-label="Video anterior" className={`absolute top-1/2 -left-1 z-10 flex size-12 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full shadow-[0_8px_20px_-8px_rgba(0,0,0,0.55)] md:-left-5 md:size-14 ${claseFlecha}`}>
        <Flecha atras />
      </button>
      <button type="button" onClick={() => mover(1)} aria-label="Video siguiente" className={`absolute top-1/2 -right-1 z-10 flex size-12 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full shadow-[0_8px_20px_-8px_rgba(0,0,0,0.55)] md:-right-5 md:size-14 ${claseFlecha}`}>
        <Flecha />
      </button>
      {abierto !== null && <VentanaVideo v={videos[abierto]} n={abierto + 1} cerrar={() => setAbierto(null)} />}
    </div>
  );
}
