"use client";

// Enlace que abre un video en una ventana (el «Mira cómo se instala tu purificador (1 min)» de Bebbia). El video lleva
// controles y empieza solo al abrir; al cerrar se detiene.

import { useRef } from "react";
import { IconoTache } from "../landing/piezas";

export function VentanaVideoF({ video, poster, texto, detalle, cerrar = "Cerrar", className = "", evento = "mira_video" }: { video: string; poster?: string; texto: string; detalle?: string; cerrar?: string; className?: string; evento?: string }) {
  const ventana = useRef<HTMLDialogElement>(null);
  const reproductor = useRef<HTMLVideoElement>(null);
  if (!video || !texto) return null;
  const cerrarVentana = () => {
    reproductor.current?.pause();
    ventana.current?.close();
  };
  return (
    <>
      <button
        type="button"
        data-evento={evento}
        onClick={() => {
          ventana.current?.showModal();
          void reproductor.current?.play().catch(() => {});
        }}
        className={`group inline-flex min-h-11 cursor-pointer items-center gap-2.5 text-left text-[17px] font-semibold text-[#0b2545] ${className}`}
      >
        <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[#eef5ff] text-[#155eeb] transition-transform group-hover:scale-110">
          <svg viewBox="0 0 24 24" className="ml-0.5 size-4" fill="currentColor" aria-hidden="true" focusable="false">
            <path d="M7 5v14l12-7z" />
          </svg>
        </span>
        <span>
          <span className="underline decoration-[#155eeb] decoration-2 underline-offset-4">{texto}</span>
          {detalle && <span className="ml-1.5 font-normal text-[#5b6b80]">{detalle}</span>}
        </span>
      </button>
      <dialog
        ref={ventana}
        onClose={() => reproductor.current?.pause()}
        onClick={(e) => e.target === e.currentTarget && cerrarVentana()}
        className="m-auto w-[min(94vw,880px)] max-w-none overflow-visible bg-transparent p-0 backdrop:bg-[#0b2545]/80"
      >
        <div className="flex justify-end pb-2">
          <button type="button" onClick={cerrarVentana} className="flex min-h-12 cursor-pointer items-center gap-2 rounded-full bg-white px-4 font-titulo text-[16px] font-bold text-[#0b2545]">
            <IconoTache className="size-5" />
            {cerrar}
          </button>
        </div>
        <video ref={reproductor} src={video} poster={poster} controls playsInline preload="none" className="block max-h-[80dvh] w-full rounded-2xl bg-black" />
      </dialog>
    </>
  );
}
