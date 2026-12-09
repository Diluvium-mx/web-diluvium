"use client";

// Los videos de clientes de «Confíe en ellos» (c-testimonios). El dueño pidió el 8-dic-2026 que se entienda solo que
// hay más videos, que el botón de play no tape la cara (lo que importa es que se vea que son personas reales) y que
// estén todos los videos de clientes que hay. De tres propuestas eligió la 2 (8-dic-2026): los videos pasan despacio
// de lado como los logos, se detienen al poner el dedo encima y al tocar uno se abre grande con sonido. El play es
// chico y transparente, en la esquina de abajo, con lo que dura («duration» de cada pieza «video»). Las otras dos
// propuestas están en _para-borrar/2026-12-08/propuestas-c-portada-codigo. Sin el aviso de arriba ni el renglón con
// cuántos clientes son (dueño, 9-dic-2026, 615 y 638).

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

/** Ventana con el video grande, porque los videos se mueven y no se pueden ver en su lugar. */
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

/** Los videos corren solos de lado, como los logos. Se detienen al poner el dedo o el ratón encima. */
export function TestimoniosVideosC({ videos }: { videos: VideoCliente[] }) {
  const [abierto, setAbierto] = useState<number | null>(null);
  return (
    <div className="mt-7">
      <div className="-mx-4 overflow-hidden md:mx-0">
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
      {abierto !== null && <VentanaVideo v={videos[abierto]} n={abierto + 1} cerrar={() => setAbierto(null)} />}
    </div>
  );
}
