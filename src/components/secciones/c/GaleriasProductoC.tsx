"use client";

// Fotos del Producto de C (dueño, 3-dic-2026: propuesta VF6, en lugar de los estados de WhatsApp que se usaban desde el
// 26-nov-2026). Todas las fotos chicas en una columna a la izquierda y la grande a la derecha: se toca la chica y cambia
// la grande, sin que nada pase solo. Se ven todas desde el principio, pensado para 40 a 60 años.
// La columna se mueve con el dedo, y para que se note (dueño, 3-dic-2026): abajo hay una mano (A1-P 276) mientras quedan
// fotos más abajo, y al abrir la página la mano hace el gesto de deslizar y la columna se mueve un poco con ella y regresa.
// Si la persona la toca antes, ya no se mueve sola.
// En el editor (modo Fotos) tocar la foto grande la elige para cambiarla; se cambia de foto con las chicas.
// La funda que gira (Funda3D, dueño 3-dic-2026) va en la grande; su foto queda de miniatura.
// Dueño, 11-dic-2026 (A, Mapa 1): en la esquina de arriba a la derecha de la foto grande, una lupa que la abre en
// grande en una ventana, con «Anterior» y «Siguiente» para pasar a las demás.

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Funda3D } from "../landing/Funda3D";
import { VideoGaleria } from "../landing/VideoGaleria";
import { IconoTache } from "../landing/piezas";

export type FotoProducto = {
  src: string;
  alt: string;
  estilo?: CSSProperties;
  marca?: Record<string, string>;
  /** Funda que gira con el dedo: carpeta de los cuadros y cuántos son (la foto queda de respaldo). */
  giro?: { carpeta: string; cuadros: number };
  /** Video (dueño, 11-dic-2026: las mismas fotos y videos en A, B y C); «src» es entonces su primer cuadro. */
  video?: { src: string; sinSonido?: boolean };
};

/** Mano que señala con el dedo (A1-P 276; dueño, 3-dic-2026: en lugar de la flechita). */
function Mano({ className = "size-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="#fff" stroke="var(--c-tinta)" strokeWidth="1.4" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d="M9 11.5V4.8a1.6 1.6 0 0 1 3.2 0v5.4l.1-1.3a1.5 1.5 0 0 1 3 .2v1.4l.1-.6a1.5 1.5 0 0 1 2.9.4v1.2l.2-.4a1.4 1.4 0 0 1 2.6.9c0 3.5-.6 5.6-1.6 7.1-1 1.6-2.7 2.4-4.8 2.4h-1.4c-2 0-3.3-.8-4.6-2.4l-2.9-3.7a1.5 1.5 0 0 1 2.2-2l1 1Z" />
    </svg>
  );
}

function Lupa({ className = "size-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true" focusable="false">
      <circle cx="10.5" cy="10.5" r="6.5" />
      <path d="M15.5 15.5 21 21M10.5 7.5v6M7.5 10.5h6" />
    </svg>
  );
}

/** La foto en grande, con «Anterior» y «Siguiente» si hay varias. */
function FotoEnGrande({ fotos, inicio, cerrar }: { fotos: FotoProducto[]; inicio: number; cerrar: (k: number) => void }) {
  const caja = useRef<HTMLDialogElement>(null);
  const [k, setK] = useState(inicio);
  const dedo = useRef<number | null>(null);
  useEffect(() => {
    caja.current?.showModal();
  }, []);
  const ir = (n: number) => setK((n + fotos.length) % fotos.length);
  const f = fotos[k];
  const boton =
    "flex h-12 min-w-12 cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-white px-4 font-titulo text-[17px] font-semibold text-(--c-tinta) hover:bg-(--c-fondo)";
  return (
    <dialog
      ref={caja}
      onClose={() => cerrar(k)}
      aria-label={`Foto ${k + 1} de ${fotos.length}`}
      onClick={(e) => e.target === caja.current && caja.current?.close()}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") ir(k + 1);
        if (e.key === "ArrowLeft") ir(k - 1);
      }}
      className="m-auto w-[min(94vw,900px)] max-w-none overflow-visible bg-transparent p-0 backdrop:bg-black/85"
    >
      <button type="button" onClick={() => caja.current?.close()} className={`${boton} mb-3 ml-auto`}>
        <IconoTache className="size-6" />
        Cerrar
      </button>
      <div
        className="overflow-hidden rounded-3xl bg-white p-2"
        onPointerDown={(e) => (dedo.current = e.clientX)}
        onPointerUp={(e) => {
          if (dedo.current === null) return;
          const d = e.clientX - dedo.current;
          dedo.current = null;
          if (Math.abs(d) > 50) ir(d < 0 ? k + 1 : k - 1);
        }}
      >
        {f.video ? (
          <video key={f.video.src} src={f.video.src} poster={f.src} aria-label={f.alt} controls autoPlay muted playsInline className="block h-auto max-h-[74dvh] w-full rounded-2xl object-contain" />
        ) : (
          // eslint-disable-next-line @next/next/no-img-element -- la foto en grande se baja solo al abrirla
          <img src={f.src} alt={f.alt} className="block h-auto max-h-[74dvh] w-full rounded-2xl object-contain select-none" draggable={false} />
        )}
      </div>
      {fotos.length > 1 && (
        <div className="mt-3 flex items-center justify-between gap-3">
          <button type="button" onClick={() => ir(k - 1)} className={boton}>
            <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
              <path d="m15 6-6 6 6 6" />
            </svg>
            Anterior
          </button>
          <span className="text-[16px] font-semibold text-white" aria-live="polite">
            {k + 1} de {fotos.length}
          </span>
          <button type="button" onClick={() => ir(k + 1)} className={boton}>
            Siguiente
            <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
              <path d="m9 6 6 6-6 6" />
            </svg>
          </button>
        </div>
      )}
    </dialog>
  );
}

export function GaleriaProductoC({ fotos }: { fotos: FotoProducto[] }) {
  const [i, setI] = useState(0);
  const columna = useRef<HTMLDivElement>(null);
  // ¿Quedan fotos más abajo en la columna? (para la flechita).
  const [masAbajo, setMasAbajo] = useState(false);
  // La persona ya movió o tocó la columna: se acaba la demostración.
  const tocada = useRef(false);
  // La mano está haciendo el gesto de deslizar (al mismo tiempo que la columna se mueve sola).
  const [desliza, setDesliza] = useState(false);
  // La mano (276) solo se ve al abrir la página: al terminar su animación se desvanece (dueño, 3 y 8-dic-2026).
  const [conMano, setConMano] = useState(true);
  const varias = fotos.length > 1;
  // La foto en grande (lupa, dueño 11-dic-2026).
  const [grande, setGrande] = useState(false);

  // Con pocas fotos no hay nada más abajo: la flechita solo sale si la columna se puede mover (y se revisa si cambia
  // de tamaño).
  useEffect(() => {
    const el = columna.current;
    if (!el) return;
    const checa = () => setMasAbajo(el.scrollTop + el.clientHeight < el.scrollHeight - 4);
    const revisa = new ResizeObserver(checa);
    // También la primera foto chica: al principio mide 0 y la columna todavía no sabe cuánto se puede mover.
    revisa.observe(el);
    if (el.firstElementChild) revisa.observe(el.firstElementChild);
    // Y por si el navegador tarda en avisar el tamaño, se revisa también al entrar a la pantalla y un poco después.
    const mira = new IntersectionObserver(checa);
    mira.observe(el);
    const t = setTimeout(checa, 600);
    return () => {
      revisa.disconnect();
      mira.disconnect();
      clearTimeout(t);
    };
  }, [fotos.length]);

  // La primera vez que la columna se ve casi completa, baja sola un poco y regresa.
  useEffect(() => {
    const el = columna.current;
    if (!el || !varias || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let t1: ReturnType<typeof setTimeout> | undefined;
    let t2: ReturnType<typeof setTimeout> | undefined;
    let t3: ReturnType<typeof setTimeout> | undefined;
    let t4: ReturnType<typeof setTimeout> | undefined;
    let t5: ReturnType<typeof setTimeout> | undefined;
    const mira = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting || tocada.current) return;
        mira.disconnect();
        const baja = Math.min(el.scrollHeight - el.clientHeight, el.clientHeight * 0.45);
        if (baja <= 0) return;
        // La mano sube con el dedo pegado a la columna y las fotos chicas suben con ella (como al deslizar para ver
        // más abajo); luego todo regresa a su lugar.
        // Tiempos al compás de la animación «mano-c-desliza» (1.8 s): el dedo apoya, sube y regresa.
        t1 = setTimeout(() => {
          if (tocada.current) return;
          setDesliza(true);
          t4 = setTimeout(() => !tocada.current && el.scrollTo({ top: baja, behavior: "smooth" }), 220);
        }, 700);
        t2 = setTimeout(() => {
          if (!tocada.current) el.scrollTo({ top: 0, behavior: "smooth" });
        }, 1750);
        // Al terminar el gesto, la mano se desvanece despacio (dueño, 8-dic-2026: que no se quite de golpe) y solo
        // después se quita la animación, para que no brinque.
        t5 = setTimeout(() => setConMano(false), 2700);
        t3 = setTimeout(() => setDesliza(false), 4200);
      },
      { threshold: 0.6 },
    );
    mira.observe(el);
    return () => {
      mira.disconnect();
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
      clearTimeout(t5);
    };
  }, [varias]);

  // Sin animación (movimiento reducido o si la tocan antes), la mano también se va a los pocos segundos.
  useEffect(() => {
    const t = setTimeout(() => setConMano(false), 8000);
    return () => clearTimeout(t);
  }, []);

  if (!fotos.length) return null;
  const actual = fotos[i];
  const alMover = () => {
    const el = columna.current;
    if (el) setMasAbajo(el.scrollTop + el.clientHeight < el.scrollHeight - 4);
  };

  return (
    <div className="flex gap-2 lg:gap-3" role="region" aria-label="Fotos del producto">
      {varias && (
        <div className="relative w-[68px] shrink-0 lg:w-[92px]">
          <div
            ref={columna}
            onScroll={alMover}
            onPointerDown={() => (tocada.current = true)}
            onWheel={() => (tocada.current = true)}
            className="absolute inset-0 flex flex-col gap-2 overflow-y-auto overscroll-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {fotos.map((f, k) => (
              <button
                key={f.src + k}
                type="button"
                onClick={() => setI(k)}
                aria-label={`Ver la foto ${k + 1} de ${fotos.length}`}
                aria-current={k === i}
                className={`relative aspect-square w-full shrink-0 cursor-pointer overflow-hidden rounded-xl border-[3px] bg-(--c-fondo) ${k === i ? "border-(--c-acento)" : "border-transparent opacity-80 hover:opacity-100"}`}
              >
                <Image src={f.src} alt="" fill sizes="(min-width: 1024px) 92px, 68px" className="object-cover" style={f.estilo} />
                {f.video && <span aria-hidden="true" className="absolute inset-0 flex items-center justify-center"><span className="flex size-7 items-center justify-center rounded-full bg-black/60"><svg viewBox="0 0 24 24" className="ml-0.5 size-4" fill="white"><path d="M8 5v14l11-7z" /></svg></span></span>}
              </button>
            ))}
          </div>
          {/* Abajo, un desvanecido mientras quedan fotos más abajo, y la mano (276) que dice que la columna se desliza; la
              mano se va sola unos segundos después de su animación. */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute -inset-x-1 -bottom-px flex h-24 items-end justify-center bg-gradient-to-t from-white from-25% via-white/85 via-55% to-transparent pb-1 transition-opacity duration-300 ${masAbajo || desliza ? "opacity-100" : "opacity-0"}`}
          >
            <span className={`inline-block drop-shadow-[0_3px_6px_rgba(6,24,47,0.45)] transition-opacity duration-[1200ms] ease-out ${desliza ? "mano-c-desliza" : ""} ${conMano ? "opacity-100" : "opacity-0"}`}>
              <Mano className="size-10" />
            </span>
          </div>
        </div>
      )}
      <div className="relative aspect-square min-w-0 flex-1 lg:aspect-[4/5] overflow-hidden rounded-3xl bg-(--c-fondo)">
        {actual.giro ? (
          <Funda3D key={actual.src} carpeta={actual.giro.carpeta} cuadros={actual.giro.cuadros} alt={actual.alt} marca={actual.marca} />
        ) : actual.video ? (
          <VideoGaleria key={actual.video.src} src={actual.video.src} poster={actual.src} alt={actual.alt} activo estilo={actual.estilo} marca={actual.marca} sinSonido={actual.video.sinSonido} />
        ) : (
          <Image key={actual.src} src={actual.src} alt={actual.alt} fill sizes="(min-width: 1024px) 560px, 80vw" priority={i === 0} className="object-cover" style={actual.estilo} {...actual.marca} />
        )}
        {varias && (
          // Con la funda que gira, sube para no tapar «Atrás».
          <span className={`absolute left-3 rounded-full bg-black/55 px-3 py-1 text-[15px] font-semibold text-white ${actual.giro ? "bottom-16" : "bottom-3"}`} aria-live="polite">
            {i + 1} de {fotos.length}
          </span>
        )}
        {!actual.giro && (
          <button
            type="button"
            onClick={() => setGrande(true)}
            aria-label={`Ver en grande la foto ${i + 1}`}
            data-evento="foto_en_grande"
            className="absolute top-3 right-3 flex size-12 cursor-zoom-in items-center justify-center rounded-full bg-white/92 text-(--c-tinta) shadow-[0_4px_14px_-4px_rgba(6,24,47,0.5)] transition-transform hover:scale-105"
          >
            <Lupa />
          </button>
        )}
      </div>
      {grande && (
        <FotoEnGrande
          fotos={fotos}
          inicio={i}
          cerrar={(k) => {
            setGrande(false);
            setI(k);
          }}
        />
      )}
    </div>
  );
}
