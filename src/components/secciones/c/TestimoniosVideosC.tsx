"use client";

// Los videos de clientes de «Confíe en ellos» (c-testimonios). El dueño pidió el 8-dic-2026 que se entienda solo que
// hay más videos, que el botón de play no tape la cara (lo que importa es que se vea que son personas reales) y que
// estén todos los videos de clientes que hay. Mientras elige, hay tres formas («diseno»):
// - "1" Flechas: uno grande con el siguiente asomado, flechas grandes, «Video 2 de 11» y una barra que avanza.
// - "2" Corren solos: los videos pasan despacio de lado como los logos; al tocar uno se abre grande.
// - "3" Cuadrícula: cuatro a la vista y un botón «Ver los otros 7 videos».
// Sin «diseno», la fila de antes. En todas, el play es chico y transparente, en la esquina de abajo, con lo que dura.

import { useEffect, useRef, useState } from "react";
import { VideoControles } from "../landing/VideoControles";
import { IconoTache } from "../landing/piezas";

export type VideoCliente = { id: string; video: string; poster: string; duracion: string };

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

function Portada({ v, n, alTocar }: { v: VideoCliente; n: number; alTocar: () => void }) {
  return (
    <button type="button" onClick={alTocar} data-evento="video_cliente" aria-label={`Ver el video del cliente ${n}${v.duracion ? `, dura ${v.duracion}` : ""}`} className="group absolute inset-0 cursor-pointer">
      {/* eslint-disable-next-line @next/next/no-img-element -- portada del video, se carga junto con él */}
      <img src={v.poster} alt="" className="absolute inset-0 size-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" loading="lazy" />
      <PlayChico duracion={v.duracion} />
    </button>
  );
}

/** Un video que se ve en su lugar: portada y, al tocarla, el reproductor con sonido. */
function VideoEnSuLugar({ v, n }: { v: VideoCliente; n: number }) {
  const [activo, setActivo] = useState(false);
  return (
    <div className="relative aspect-[2/3] overflow-hidden rounded-3xl bg-black shadow-[0_20px_40px_-24px_rgba(0,0,0,0.6)]">
      {activo ? <VideoControles src={v.video} poster={v.poster} alt={`Video del cliente ${n}`} activo /> : <Portada v={v} n={n} alTocar={() => setActivo(true)} />}
    </div>
  );
}

function Flecha({ lado, alTocar, apagada }: { lado: "izq" | "der"; alTocar: () => void; apagada: boolean }) {
  return (
    <button
      type="button"
      onClick={alTocar}
      disabled={apagada}
      aria-label={lado === "izq" ? "Video anterior" : "Siguiente video"}
      className="flex size-14 shrink-0 cursor-pointer items-center justify-center rounded-full bg-white text-[#0d3466] shadow-[0_10px_24px_-12px_rgba(0,0,0,0.6)] transition hover:bg-[#f8a01d] hover:text-white disabled:cursor-default disabled:opacity-35 disabled:hover:bg-white disabled:hover:text-[#0d3466]"
    >
      <svg viewBox="0 0 24 24" className="size-7" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
        <path d={lado === "izq" ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"} />
      </svg>
    </button>
  );
}

/** Diseño 1: carrusel con flechas, contador y barra. La primera vez que se ve, se asoma solo un poco hacia la izquierda
 *  y regresa, para que se note que se puede deslizar. */
function ConFlechas({ videos }: { videos: VideoCliente[] }) {
  const fila = useRef<HTMLUListElement>(null);
  const [actual, setActual] = useState(0);
  const total = videos.length;

  useEffect(() => {
    const ul = fila.current;
    if (!ul) return;
    const alMover = () => {
      const primero = ul.children[0] as HTMLElement | undefined;
      if (!primero) return;
      const paso = primero.offsetWidth + 16;
      setActual(Math.min(total - 1, Math.round(ul.scrollLeft / paso)));
    };
    ul.addEventListener("scroll", alMover, { passive: true });
    const quieto = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ojo = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting || quieto) return;
        ojo.disconnect();
        if (ul.scrollLeft > 0) return;
        ul.scrollTo({ left: 90, behavior: "smooth" });
        window.setTimeout(() => ul.scrollTo({ left: 0, behavior: "smooth" }), 700);
      },
      { threshold: 0.6 },
    );
    ojo.observe(ul);
    return () => {
      ul.removeEventListener("scroll", alMover);
      ojo.disconnect();
    };
  }, [total]);

  const ir = (i: number) => {
    const ul = fila.current;
    const el = ul?.children[Math.max(0, Math.min(total - 1, i))] as HTMLElement | undefined;
    if (ul && el) ul.scrollTo({ left: el.offsetLeft - ul.offsetLeft - parseFloat(getComputedStyle(ul).paddingLeft), behavior: "smooth" });
  };

  return (
    <div className="mt-7">
      <ul ref={fila} className="-mx-4 flex list-none snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-4 px-4 pb-2 [scrollbar-width:none] md:mx-0 md:scroll-px-0 md:px-0 [&::-webkit-scrollbar]:hidden">
        {videos.map((v, i) => (
          <li key={v.id} data-pieza={v.id} className="w-[74%] shrink-0 snap-start min-[480px]:w-[46%] md:w-[calc(25%-12px)]">
            <VideoEnSuLugar v={v} n={i + 1} />
          </li>
        ))}
      </ul>
      <div className="mt-5 flex items-center gap-4">
        <Flecha lado="izq" alTocar={() => ir(actual - 1)} apagada={actual === 0} />
        <div className="min-w-0 flex-1 text-center">
          <p className="m-0 text-[18px] font-bold text-white" aria-live="polite">
            Video {actual + 1} de {total}
          </p>
          <div className="mx-auto mt-2 h-1.5 max-w-[260px] overflow-hidden rounded-full bg-white/20">
            <div className="h-full rounded-full bg-[#f8a01d] transition-[width] duration-300" style={{ width: `${((actual + 1) / total) * 100}%` }} />
          </div>
        </div>
        <Flecha lado="der" alTocar={() => ir(actual + 1)} apagada={actual >= total - 1} />
      </div>
      <p className="m-0 mt-3 flex items-center justify-center gap-2 text-[16px] text-(--c-suave) md:hidden">
        <ManoDeslizar />
        Deslice con el dedo para ver más
      </p>
    </div>
  );
}

function ManoDeslizar() {
  return (
    <svg viewBox="0 0 32 24" className="c-mano size-7 shrink-0 text-[#f8a01d]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d="M2 6h9M8 3l3 3-3 3" />
      <path d="M17 22l-4-5.5a1.6 1.6 0 012.5-2l1.5 1.8V6.5a1.5 1.5 0 013 0V12l5.4 1a2 2 0 011.6 2.2L26.4 22" />
    </svg>
  );
}

/** Ventana con el video grande, para el diseño 2 (los videos se mueven y no se pueden ver en su lugar). */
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

/** Diseño 2: los videos corren solos de lado, como los logos. Se detienen al poner el dedo o el ratón encima. */
function CorrenSolos({ videos }: { videos: VideoCliente[] }) {
  const [abierto, setAbierto] = useState<number | null>(null);
  return (
    <div className="mt-7">
      <p className="m-0 flex items-center gap-2 text-[17px] font-semibold text-white">
        <svg viewBox="0 0 24 24" className="size-6 shrink-0 text-[#f8a01d]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
          <path d="M9 11V5.5a1.5 1.5 0 013 0V11m0-1.5a1.5 1.5 0 013 0V12m0-1a1.5 1.5 0 013 0v4a7 7 0 01-7 7h-.5a6 6 0 01-5-2.7L3.7 15a1.6 1.6 0 012.6-1.9L9 16" />
        </svg>
        Toque a un cliente para ver su video
      </p>
      <div className="-mx-4 mt-4 overflow-hidden md:mx-0">
        <div className="c-videos flex w-max">
          {[0, 1].map((vuelta) => (
            <ul key={vuelta} className="m-0 flex list-none gap-3 p-0 pr-3 md:gap-5 md:pr-5" aria-hidden={vuelta === 1 || undefined}>
              {videos.map((v, i) => (
                <li key={v.id} data-pieza={vuelta === 0 ? v.id : undefined} className="relative aspect-[2/3] w-[46vw] max-w-[230px] shrink-0 overflow-hidden rounded-3xl bg-black shadow-[0_20px_40px_-24px_rgba(0,0,0,0.6)] md:w-[230px]">
                  {vuelta === 0 ? (
                    <Portada v={v} n={i + 1} alTocar={() => setAbierto(i)} />
                  ) : (
                    <button type="button" tabIndex={-1} onClick={() => setAbierto(i)} className="absolute inset-0 cursor-pointer">
                      {/* eslint-disable-next-line @next/next/no-img-element -- copia de la portada para que la fila no se corte */}
                      <img src={v.poster} alt="" className="absolute inset-0 size-full object-cover" loading="lazy" />
                      <PlayChico duracion={v.duracion} />
                    </button>
                  )}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
      <p className="m-0 mt-3 text-[16px] text-(--c-suave)">{videos.length} clientes reales contando cómo les fue</p>
      {abierto !== null && <VentanaVideo v={videos[abierto]} n={abierto + 1} cerrar={() => setAbierto(null)} />}
    </div>
  );
}

/** Diseño 3: cuatro a la vista, sin deslizar, y un botón para ver los demás. */
function Cuadricula({ videos }: { videos: VideoCliente[] }) {
  const [todos, setTodos] = useState(false);
  const vistos = todos ? videos : videos.slice(0, 4);
  const faltan = videos.length - 4;
  return (
    <div className="mt-7">
      <ul className="m-0 grid list-none grid-cols-2 gap-3 p-0 md:grid-cols-4 md:gap-6">
        {vistos.map((v, i) => (
          <li key={v.id} data-pieza={v.id}>
            <VideoEnSuLugar v={v} n={i + 1} />
          </li>
        ))}
      </ul>
      {faltan > 0 && (
        <button
          type="button"
          onClick={() => setTodos((t) => !t)}
          aria-expanded={todos}
          className="mx-auto mt-6 flex min-h-14 w-full max-w-[420px] cursor-pointer items-center justify-center gap-2 rounded-2xl bg-white px-5 font-titulo text-[19px] font-bold text-[#0d3466] shadow-[0_12px_28px_-14px_rgba(0,0,0,0.6)] hover:bg-[#fff6e8]"
        >
          {todos ? "Ver menos videos" : `Ver los otros ${faltan} videos`}
          <svg viewBox="0 0 24 24" className={`size-6 transition-transform ${todos ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
            <path d="M6 9l6 6 6-6" />
          </svg>
        </button>
      )}
    </div>
  );
}

/** Como estaba antes de las propuestas: la fila que se desliza, sin flechas. Con «mano» (cualquier valor; el dueño
 *  eligió el 8-dic-2026 la que va encima del video que se asoma a la derecha), la mano enseña a deslizar: al llegar a
 *  la parte se desliza a la izquierda, la fila se mueve un poco con ella y regresa, y la mano se desvanece. */
function FilaSencilla({ videos, mano = "" }: { videos: VideoCliente[]; mano?: string }) {
  const fila = useRef<HTMLUListElement>(null);
  const caja = useRef<HTMLDivElement>(null);
  const [desliza, setDesliza] = useState(false);
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    if (!mano || !caja.current) return;
    const tiempos: ReturnType<typeof setTimeout>[] = [];
    const quieto = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ob = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        ob.disconnect();
        tiempos.push(setTimeout(() => {
          setDesliza(true);
          if (!quieto) {
            tiempos.push(setTimeout(() => fila.current?.scrollBy({ left: 90, behavior: "smooth" }), 250));
            tiempos.push(setTimeout(() => fila.current?.scrollTo({ left: 0, behavior: "smooth" }), 1100));
          }
        }, 500));
        tiempos.push(setTimeout(() => setVisible(false), 3200));
      },
      { threshold: 0.6 },
    );
    ob.observe(caja.current);
    const parar = () => setVisible(false);
    const f = fila.current;
    f?.addEventListener("touchstart", parar, { passive: true });
    return () => {
      ob.disconnect();
      tiempos.forEach(clearTimeout);
      f?.removeEventListener("touchstart", parar);
    };
  }, [mano]);
  const laMano = (
    <span aria-hidden="true" className={`inline-block drop-shadow-[0_3px_6px_rgba(6,24,47,0.45)] transition-opacity duration-[1200ms] ease-out ${desliza ? "mano-c-lado" : ""} ${visible ? "opacity-100" : "opacity-0"}`}>
      <ManoC className="size-12" />
    </span>
  );
  return (
    <div ref={caja} className="relative">
      <ul ref={fila} className="-mx-4 mt-7 flex list-none snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 md:mx-0 md:grid md:grid-cols-4 md:gap-6 md:overflow-visible md:px-0">
        {videos.map((v, i) => (
          <li key={v.id} data-pieza={v.id} className="w-[66%] shrink-0 snap-start md:w-auto">
            <VideoEnSuLugar v={v} n={i + 1} />
          </li>
        ))}
      </ul>
      {mano && <div className="pointer-events-none absolute top-1/2 right-6 -translate-y-1/2 md:hidden">{laMano}</div>}
    </div>
  );
}

/** Mano que señala con el dedo, la misma de la columna de fotos de la ficha (C1-P 276). */
function ManoC({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="#fff" stroke="var(--c-tinta)" strokeWidth="1.4" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d="M9 11.5V4.8a1.6 1.6 0 0 1 3.2 0v5.4l.1-1.3a1.5 1.5 0 0 1 3 .2v1.4l.1-.6a1.5 1.5 0 0 1 2.9.4v1.2l.2-.4a1.4 1.4 0 0 1 2.6.9c0 3.5-.6 5.6-1.6 7.1-1 1.6-2.7 2.4-4.8 2.4h-1.4c-2 0-3.3-.8-4.6-2.4l-2.9-3.7a1.5 1.5 0 0 1 2.2-2l1 1Z" />
    </svg>
  );
}

export function TestimoniosVideosC({ videos, diseno, mano = "" }: { videos: VideoCliente[]; diseno: string; mano?: string }) {
  if (diseno === "1") return <ConFlechas videos={videos} />;
  if (diseno === "2") return <CorrenSolos videos={videos} />;
  if (diseno === "3") return <Cuadricula videos={videos} />;
  return <FilaSencilla videos={videos} mano={mano} />;
}
