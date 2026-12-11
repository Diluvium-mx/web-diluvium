"use client";

// Reseñas de C por tema (25-nov-2026, propuesta R2): los temas con cuántas reseñas lo dicen y la lista de reseñas, 5 al
// abrir y de 10 en 10 con «Ver 10 reseñas más de 222» (el número son las que faltan). Dueño, 26-nov-2026:
//   - los temas van en una sola fila que gira sola de derecha a izquierda y se pueden tocar sin que se detenga
//     (.cinta-c en versiones.css);
//   - las tarjetas son compactas (foto chica a la izquierda, 3 renglones) para que quepan 2 o 3 en el celular;
//   - «Ver más» (o tocar la foto) abre la reseña completa en una ventana, como en B pero con el estilo de C: su número
//     («Reseña 3 de 237»), la foto grande (con varias fotos, flechas y «2/5»), el texto completo y «Anterior» /
//     «Siguiente» abajo, que no se mueven de lugar. También se pasa deslizando o con las flechas del teclado. El texto
//     ya no se abre en la página.
// Dueño, 30-nov-2026: al abrir más reseñas («Ver más» una vez o más) aparece la flecha flotante de B (MuroResenas.tsx)
// que lleva a la parte que sigue (Producto 79 «Más de 2,000 familias…»; en la Portada, la que siga), para no bajar
// todas a mano. Solo mientras la lista está en pantalla.
// Dueño, 9-dic-2026 (C, 528): con «haciaAbajo», al tocar «Ver 10 reseñas más» la página no se mueve. Las 10 nuevas se
// abren debajo, el cliente las baja deslizando y al final vuelve a salir el botón. Sin esto el navegador seguía al botón
// (el ajuste automático de la vista) y las reseñas nuevas parecían salir hacia arriba.
// Dueño, 11-dic-2026 (A, 528 y 183): con «contador», debajo del botón va en letra chica cuántas se ven de cuántas
// («17 de 237»); con «sinTituloTemas», la fila de temas va sin el título «Lo que más dicen» (167), justo debajo de la
// calificación. Las dos son opcionales: B y C siguen igual mientras no las pidan.

import Image from "next/image";
import { useRef, useState } from "react";
import { useFlechaResenas } from "../landing/flechaResenas";
import { IconoTache } from "../landing/piezas";
import { EstrellaC } from "./comun";

type R = { id: string; nombre: string; texto: string; estrellas: number; foto: string; fotos: string[]; temas: string[] };
type Textos = { temas: string; todas: string; verMas: string; leer: string; resena: string; anterior: string; siguiente: string; cerrar: string };

const AL_ABRIR = 5;
const DE_A = 10;

function Flecha({ izquierda = false, className = "size-6" }: { izquierda?: boolean; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d={izquierda ? "M15 6l-6 6 6 6" : "M9 6l6 6-6 6"} />
    </svg>
  );
}

export function ListaResenasC({
  resenas,
  temas,
  textos,
  alAbrir = AL_ABRIR,
  primerBoton,
  haciaAbajo = false,
  botonFino = false,
  contador = false,
  sinTituloTemas = false,
}: {
  resenas: R[];
  temas: { id: string; nombre: string }[];
  textos: Textos;
  /** Cuántas se ven al abrir (5 si no se dice). La portada de E pone 3 (dueño, 7-dic-2026). */
  alAbrir?: number;
  /** Texto del botón mientras solo se ven las del principio ({n} = todas las de la lista); después, «verMas». */
  primerBoton?: string;
  /** La página no sigue al botón al abrir más: las nuevas salen hacia abajo (C, dueño 9-dic-2026). */
  haciaAbajo?: boolean;
  /** Botón de «ver más» chico y fino, con una flecha (A, dueño 9-dic-2026, Mapa 528: el grande se veía tosco). */
  botonFino?: boolean;
  /** Debajo del botón, en letra chica, cuántas se ven de cuántas («17 de 237»). */
  contador?: boolean;
  /** La fila de temas sin su título visible. */
  sinTituloTemas?: boolean;
}) {
  const [tema, setTema] = useState<string | null>(null);
  const [cuantas, setCuantas] = useState(alAbrir);
  const [abierta, setAbierta] = useState<number | null>(null);
  const [foto, setFoto] = useState(0);
  const ventana = useRef<HTMLDialogElement>(null);
  const dedo = useRef<number | null>(null);
  const listaRef = useRef<HTMLUListElement>(null);
  const conFlecha = cuantas > alAbrir;
  // La flecha flotante: sale y se va con las mismas reglas que en B (landing/flechaResenas.ts; dueño, 4-dic-2026).
  const aLaVista = useFlechaResenas(listaRef, conFlecha, `${cuantas}|${tema}`);
  /** Lleva a la parte que sigue después de las reseñas, justo debajo del encabezado fijo. */
  function saltar() {
    let siguiente = listaRef.current?.closest("section")?.nextElementSibling ?? null;
    while (siguiente && !(siguiente as HTMLElement).dataset.seccion) siguiente = siguiente.nextElementSibling;
    if (!siguiente) return;
    const cabeza = document.querySelector("header")?.getBoundingClientRect().height ?? 64;
    window.scrollTo({ top: siguiente.getBoundingClientRect().top + window.scrollY - cabeza, behavior: "smooth" });
  }
  /** Abre 10 más. Con «haciaAbajo», apaga un momento el ajuste automático de la vista para que no siga al botón. */
  function verMas() {
    if (haciaAbajo) {
      const raiz = document.documentElement;
      const y = window.scrollY;
      raiz.style.overflowAnchor = "none";
      requestAnimationFrame(() =>
        requestAnimationFrame(() => {
          if (Math.abs(window.scrollY - y) > 2) window.scrollTo({ top: y, behavior: "instant" });
          raiz.style.overflowAnchor = "";
        }),
      );
    }
    setCuantas((c) => c + DE_A);
  }
  const lista = tema ? resenas.filter((r) => r.temas.includes(tema)) : resenas;
  const elegir = (t: string | null) => {
    setTema(t);
    setCuantas(alAbrir);
  };
  const abrir = (i: number) => {
    setAbierta(i);
    setFoto(0);
    ventana.current?.showModal();
  };
  const ir = (i: number) => {
    if (i < 0 || i >= lista.length) return;
    setAbierta(i);
    setFoto(0);
    // Si pasa de las que se ven en la página, se agregan para que al cerrar siga ahí.
    if (i >= cuantas) setCuantas(i + 1);
  };
  const r = abierta !== null ? lista[abierta] : null;
  const fotosR = r ? (r.fotos.length ? r.fotos : r.foto ? [r.foto] : []) : [];
  const chip = (activo: boolean) =>
    `min-h-12 shrink-0 cursor-pointer rounded-full border-2 px-4 text-[16.5px] font-bold whitespace-nowrap transition-colors ${activo ? "border-(--c-tinta) bg-(--c-tinta) text-white" : "border-(--c-linea-media) bg-white text-(--c-tinta) hover:border-(--c-tinta)"}`;
  const botones = [
    { id: null as string | null, nombre: textos.todas, n: resenas.length },
    ...temas.map((t) => ({ id: t.id as string | null, nombre: t.nombre, n: resenas.filter((x) => x.temas.includes(t.id)).length })).filter((t) => t.n),
  ];
  // La fila va dos veces seguida para que al girar no se note dónde empieza; la copia no la lee el lector de pantalla.
  const fila = (copia: boolean) => (
    <div className="flex shrink-0 gap-2.5 pr-2.5" aria-hidden={copia || undefined}>
      {botones.map((b) => (
        <button key={b.id ?? "todas"} type="button" tabIndex={copia ? -1 : undefined} aria-pressed={copia ? undefined : tema === b.id} onClick={() => elegir(b.id)} className={chip(tema === b.id)}>
          {b.nombre}
        </button>
      ))}
    </div>
  );
  return (
    <div>
      {temas.length > 0 && (
        <>
          {!sinTituloTemas && <p className="m-0 font-titulo text-[18px] font-medium text-(--c-tinta)">{textos.temas}</p>}
          <div className={`cinta-c-marco -mx-4 overflow-hidden ${sinTituloTemas ? "" : "mt-3"} px-4 sm:mx-0 sm:px-0`} role="group" aria-label={textos.temas}>
            <div className="cinta-c flex w-max">
              {fila(false)}
              {fila(true)}
            </div>
          </div>
        </>
      )}
      <ul ref={listaRef} className="m-0 mt-5 grid list-none gap-3 p-0 md:grid-cols-2 lg:grid-cols-3" aria-live="polite">
        {lista.slice(0, cuantas).map((x, i) => (
          <li key={x.id} className="flex gap-3 overflow-hidden rounded-2xl border-2 border-(--c-linea) bg-white p-2.5">
            {x.foto && (
              <button type="button" onClick={() => abrir(i)} aria-label={`Ver la reseña de ${x.nombre} con su foto en grande`} className="relative w-[92px] shrink-0 cursor-zoom-in self-stretch overflow-hidden rounded-xl bg-(--c-fondo)">
                <Image src={x.foto} alt="" fill sizes="92px" className="object-cover" />
                {x.fotos.length > 1 && <span className="absolute right-1 bottom-1 rounded-md bg-(--c-tinta)/85 px-1.5 text-[13px] font-bold text-white">+{x.fotos.length - 1}</span>}
              </button>
            )}
            <figure className="m-0 min-w-0 flex-1 py-0.5 pr-1">
              <span className="flex text-estrella" role="img" aria-label={`${x.estrellas} de 5 estrellas`}>
                {Array.from({ length: x.estrellas }, (_, k) => (
                  <EstrellaC key={k} className="size-[18px]" />
                ))}
              </span>
              <blockquote className="m-0 mt-1 line-clamp-3 text-[16px] leading-[1.45] text-(--c-texto)">{x.texto}</blockquote>
              <div className="mt-1 flex items-center justify-between gap-2">
                <figcaption className="truncate text-[16px] font-bold text-(--c-tinta)">{x.nombre}</figcaption>
                <button type="button" onClick={() => abrir(i)} data-evento="abre_resena" className="min-h-10 shrink-0 cursor-pointer text-[15px] font-semibold text-(--c-acento) underline underline-offset-2">
                  {textos.leer}
                </button>
              </div>
            </figure>
          </li>
        ))}
      </ul>
      {conFlecha && aLaVista && (
        <button
          type="button"
          onClick={saltar}
          aria-label="Ir a la siguiente parte (dejar de ver reseñas)"
          className="fixed right-4 bottom-[104px] z-30 flex size-14 cursor-pointer items-center justify-center rounded-full bg-(--c-tinta) text-white shadow-[0_10px_24px_-8px_rgba(6,24,47,0.6)] md:right-8 md:bottom-8"
        >
          <svg viewBox="0 0 24 24" className="size-7" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
            <path d="M12 4v15M6 13l6 6 6-6" />
          </svg>
        </button>
      )}
      {cuantas < lista.length && (
        <div className={`mt-6 flex justify-center ${contador ? "flex-col items-center gap-1.5" : ""}`}>
          <button
            type="button"
            onClick={verMas}
            data-evento="ver_mas_resenas"
            className={
              botonFino
                ? "inline-flex min-h-11 cursor-pointer items-center justify-center gap-1.5 rounded-full border-[1.5px] border-(--c-tinta)/35 bg-white px-5 font-titulo text-[16px] font-medium text-(--c-tinta) shadow-[0_6px_16px_-10px_rgba(15,39,71,0.5)] transition-colors hover:border-(--c-tinta) hover:bg-(--c-tinta) hover:text-white"
                : "inline-flex min-h-[60px] w-full cursor-pointer flex-wrap items-center justify-center gap-x-2 rounded-2xl border-[2.5px] border-(--c-tinta) bg-white px-7 font-titulo text-[18px] font-medium text-(--c-tinta) hover:bg-(--c-tinta) hover:text-white sm:w-auto"
            }
          >
            {primerBoton && cuantas <= alAbrir ? primerBoton.replace("{n}", String(lista.length)) : textos.verMas.replace("{n}", String(lista.length - cuantas))}
            {botonFino && (
              <svg viewBox="0 0 24 24" className="size-[18px]" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
                <path d="M6 9l6 6 6-6" />
              </svg>
            )}
          </button>
          {contador && (
            <p className="m-0 text-[14px] leading-none text-(--c-suave)" aria-live="polite">
              {Math.min(cuantas, lista.length)} de {lista.length}
            </p>
          )}
        </div>
      )}

      <dialog
        ref={ventana}
        onClose={() => setAbierta(null)}
        onClick={(e) => e.target === ventana.current && ventana.current?.close()}
        onKeyDown={(e) => {
          if (abierta === null) return;
          if (e.key === "ArrowRight") ir(abierta + 1);
          if (e.key === "ArrowLeft") ir(abierta - 1);
        }}
        aria-label={r && abierta !== null ? textos.resena.replace("{n}", String(abierta + 1)).replace("{total}", String(lista.length)) : textos.leer}
        className="version m-auto h-[min(90dvh,780px)] max-h-none w-[min(94vw,560px)] max-w-none overflow-hidden rounded-3xl bg-white p-0 text-(--c-texto) backdrop:bg-(--c-tinta)/75"
      >
        {r && abierta !== null && (
          <div
            className="flex h-full flex-col"
            onPointerDown={(e) => (dedo.current = e.clientX)}
            onPointerUp={(e) => {
              // Deslizar a la izquierda: la siguiente; a la derecha: la anterior.
              const d = dedo.current === null ? 0 : e.clientX - dedo.current;
              dedo.current = null;
              if (Math.abs(d) > 60) ir(abierta + (d < 0 ? 1 : -1));
            }}
          >
            <div className="flex items-center gap-3 bg-(--c-fondo) py-2 pr-2 pl-5">
              <p className="m-0 flex-1 font-titulo text-[18px] font-semibold text-(--c-titulo)">
                {textos.resena.replace("{n}", String(abierta + 1)).replace("{total}", String(lista.length))}
              </p>
              <button type="button" onClick={() => ventana.current?.close()} className="flex h-12 cursor-pointer items-center gap-1.5 rounded-xl px-3 text-[17px] font-semibold text-(--c-tinta) hover:bg-white">
                <IconoTache className="size-6" />
                {textos.cerrar}
              </button>
            </div>
            <div className="min-h-0 flex-1 overflow-y-auto">
              {fotosR.length > 0 && (
                <div className="relative h-[40dvh] max-h-[360px] bg-(--c-fondo)">
                  <Image key={fotosR[foto]} src={fotosR[foto]} alt={`Compuerta de ${r.nombre} colocada en su entrada`} fill sizes="560px" className="object-contain" />
                  {fotosR.length > 1 && (
                    <>
                      <button type="button" aria-label="Foto anterior" onClick={() => setFoto((f) => (f - 1 + fotosR.length) % fotosR.length)} onPointerDown={(e) => e.stopPropagation()} className="absolute top-1/2 left-2 flex size-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/90 text-(--c-tinta) shadow">
                        <Flecha izquierda />
                      </button>
                      <button type="button" aria-label="Foto siguiente" onClick={() => setFoto((f) => (f + 1) % fotosR.length)} onPointerDown={(e) => e.stopPropagation()} className="absolute top-1/2 right-2 flex size-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/90 text-(--c-tinta) shadow">
                        <Flecha />
                      </button>
                      <span className="absolute bottom-2 left-1/2 -translate-x-1/2 rounded-full bg-(--c-tinta)/80 px-3 py-0.5 text-[15px] font-bold text-white">
                        {foto + 1}/{fotosR.length}
                      </span>
                    </>
                  )}
                </div>
              )}
              <figure className="m-0 p-5">
                <span className="flex text-estrella" role="img" aria-label={`${r.estrellas} de 5 estrellas`}>
                  {Array.from({ length: r.estrellas }, (_, k) => (
                    <EstrellaC key={k} className="size-6" />
                  ))}
                </span>
                <blockquote className="m-0 mt-3 text-[18px] leading-[1.6]">{r.texto}</blockquote>
                <figcaption className="mt-3 text-[18px] font-bold text-(--c-tinta)">{r.nombre}</figcaption>
              </figure>
            </div>
            <div className="grid grid-cols-2 gap-3 border-t-2 border-(--c-linea) p-3">
              <button type="button" onClick={() => ir(abierta - 1)} disabled={abierta === 0} className="flex min-h-14 cursor-pointer items-center justify-center gap-1.5 rounded-2xl border-[2.5px] border-(--c-tinta) bg-white font-titulo text-[17px] font-medium text-(--c-tinta) disabled:cursor-not-allowed disabled:opacity-30">
                <Flecha izquierda className="size-5" />
                {textos.anterior}
              </button>
              <button type="button" onClick={() => ir(abierta + 1)} disabled={abierta === lista.length - 1} className="flex min-h-14 cursor-pointer items-center justify-center gap-1.5 rounded-2xl bg-(--c-acento) font-titulo text-[17px] font-medium text-white disabled:cursor-not-allowed disabled:opacity-30">
                {textos.siguiente}
                <Flecha className="size-5" />
              </button>
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
