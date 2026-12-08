"use client";

// Fuente de un dato en C (dueño, 8-dic-2026: docs/cro.md › Lo que no se hace). Las notas largas ya no van en la
// pantalla: junto al dato hay un botón redondo con una «i» (44 px para tocarlo, con nombre para lectores de pantalla)
// que abre una ventana chica con la fuente exacta y un «Cerrar» grande. La ventana es un <dialog>: atrapa el foco, se
// cierra con «Esc» o tocando afuera, y nunca se abre sola.

import { useRef, type ReactNode } from "react";

export function NotaFuenteC({ children, titulo = "Fuente del dato", etiqueta = "Ver la fuente del dato" }: { children: ReactNode; titulo?: string; etiqueta?: string }) {
  const ventana = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button
        type="button"
        aria-label={etiqueta}
        aria-haspopup="dialog"
        data-evento="ver_fuente_dato"
        onClick={() => ventana.current?.showModal()}
        className="flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full border-2 border-(--c-acento) bg-white text-(--c-acento) transition-colors hover:bg-(--c-acento) hover:text-white focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-(--c-acento)"
      >
        <svg viewBox="0 0 24 24" className="size-6" fill="currentColor" aria-hidden="true" focusable="false">
          <circle cx="12" cy="6.5" r="1.9" />
          <path d="M10.2 10h3.4v8.2h1.6V20H8.8v-1.8h1.6v-6.4H8.8V10z" />
        </svg>
      </button>
      <dialog
        ref={ventana}
        aria-label={titulo}
        onClick={(e) => e.target === ventana.current && ventana.current?.close()}
        className="version m-auto w-[min(92vw,460px)] max-w-none rounded-3xl bg-white p-0 text-(--c-texto) shadow-2xl backdrop:bg-(--c-tinta)/70"
      >
        <div className="p-6">
          <p className="m-0 font-titulo text-[20px] font-semibold text-(--c-titulo)">{titulo}</p>
          <p className="m-0 mt-3 text-[18px] leading-[1.55] text-(--c-texto)">{children}</p>
          <button
            type="button"
            onClick={() => ventana.current?.close()}
            className="mt-6 inline-flex min-h-[56px] w-full cursor-pointer items-center justify-center rounded-2xl bg-(--c-tinta) px-6 font-titulo text-[19px] font-medium text-white transition-colors hover:bg-(--c-acento-hondo)"
          >
            Cerrar
          </button>
        </div>
      </dialog>
    </>
  );
}
