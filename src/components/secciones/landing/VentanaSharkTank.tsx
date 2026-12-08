"use client";

// Ventana emergente de Shark Tank (dueño, 1-dic-2026). El botón de Shark Tank de la portada (B 276, D 216) ya no manda a
// la mitad de la página Nosotros: en el celular el cliente seguía bajando y se perdía. Ahora abre una ventana corta,
// como la de «¿Cómo medir?», con la foto, el título y el video de YouTube del programa; se cierra con la ✕, con
// «Seguir viendo» o tocando fuera, y la persona sigue en la portada donde iba.

import Image from "next/image";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { VideoYoutubeC } from "../c/VideosC";
import { IconoTache } from "./piezas";

export function VentanaSharkTank({
  children,
  className,
  titulo,
  foto,
  alt,
  video,
  cerrar = "Seguir viendo la página",
  etiqueta,
  marca,
  reproducir = false,
}: {
  /** Lo que se ve en el botón (el logo, la etiqueta…). */
  children: ReactNode;
  className?: string;
  titulo: string;
  foto?: string;
  alt?: string;
  video?: string;
  cerrar?: string;
  /** Nombre del botón para lectores de pantalla. */
  etiqueta: string;
  /** data-pieza / data-el del mapa (el botón conserva su número). */
  marca?: Record<string, string>;
  /** Solo el video, grande, y empieza en cuanto se abre la ventana (C, ficha; dueño 8-dic-2026: como «¿Cómo medir?» de
   *  B). Sin esto, como siempre: foto, video con su play y botón para cerrar. */
  reproducir?: boolean;
}) {
  const ventana = useRef<HTMLDialogElement>(null);
  const [abierta, setAbierta] = useState(false);
  useEffect(() => {
    const d = ventana.current;
    if (abierta && d && !d.open) d.showModal();
  }, [abierta]);
  const salir = () => ventana.current?.close();
  return (
    <>
      <button type="button" onClick={() => setAbierta(true)} aria-haspopup="dialog" aria-label={etiqueta} data-evento="abre_shark_tank" className={className} {...marca}>
        {children}
      </button>
      <dialog
        ref={ventana}
        aria-label={titulo}
        onClose={() => setAbierta(false)}
        onClick={(e) => e.target === e.currentTarget && salir()}
        className={`version m-auto max-h-[94dvh] ${reproducir ? "w-[min(96vw,960px)]" : "w-[min(94vw,560px)]"} max-w-none overflow-y-auto rounded-2xl bg-white p-0 text-marino backdrop:bg-tinta/70`}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-linea bg-white py-2.5 pr-2 pl-5">
          <h2 className="titulo-version m-0 text-[20px]">{titulo}</h2>
          <button type="button" onClick={salir} aria-label="Cerrar" className="flex size-11 cursor-pointer items-center justify-center rounded-full hover:bg-niebla">
            <IconoTache className="size-6" />
          </button>
        </div>
        {abierta && (
          <div className="grid gap-4 p-4">
            {foto && !reproducir && (
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-niebla">
                <Image src={foto} alt={alt ?? ""} fill sizes="(min-width: 640px) 528px, 90vw" className="object-cover object-[50%_15%]" />
              </div>
            )}
            {video && <VideoYoutubeC enlace={video} titulo={titulo} inicio={reproducir} />}
            <button type="button" onClick={salir} className="flex min-h-12 w-full cursor-pointer items-center justify-center rounded-xl border-2 border-marino font-titulo text-[16px] font-medium text-marino hover:bg-niebla">
              {cerrar}
            </button>
          </div>
        )}
      </dialog>
    </>
  );
}
