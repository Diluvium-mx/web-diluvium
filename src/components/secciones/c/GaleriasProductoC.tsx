"use client";

// Fotos del Producto de C (dueño, 26-nov-2026: la vitrina queda solo para la portada; aquí algo completamente distinto).
// Forma elegida (F2, 26-nov-2026), en los 7 productos de C: como los estados de WhatsApp, una foto tras otra con
// rayitas arriba; tocar a la derecha pasa a la siguiente, a la izquierda regresa, y dejar el dedo encima la detiene.
// Las otras formas que se propusieron (mosaico, partes, lupa, cine y cuadrícula) se quitaron al elegir esta.
// Pista de que hay más fotos (dueño, 27-nov-2026): solo la mano, sin flechas ni texto, en la página y también en el
// editor. A la derecha, un dedo que toca la foto una y otra vez (con una onda donde toca) hasta que la persona la toca.
// En el editor (modo Fotos) tocar la foto la elige para cambiarla, así que ahí se pasa de foto tocando las rayitas de
// arriba o «1 de 15».
// La funda que gira (Funda3D, dueño 3-dic-2026) se queda el triple de tiempo y no avanza mientras la giran.

import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type PointerEvent } from "react";
import { Funda3D } from "../landing/Funda3D";

export type FotoProducto = {
  src: string;
  alt: string;
  estilo?: CSSProperties;
  marca?: Record<string, string>;
  /** Funda que gira con el dedo: carpeta de los cuadros y cuántos son (la foto queda de respaldo). */
  giro?: { carpeta: string; cuadros: number };
};

const foto = (f: FotoProducto, sizes: string, extra = "") => <Image src={f.src} alt={f.alt} fill sizes={sizes} className={`object-cover ${extra}`} style={f.estilo} {...f.marca} />;

const DURA = 3500;
/** Modo del editor local cuando la página se ve dentro de él («fotos», «textos»…; data-editor-modo en <html>). */
function useModoEditor() {
  return useSyncExternalStore(
    (avisar) => {
      const mira = new MutationObserver(avisar);
      mira.observe(document.documentElement, { attributes: true, attributeFilter: ["data-editor-modo"] });
      return () => mira.disconnect();
    },
    () => document.documentElement.dataset.editorModo ?? "",
    () => "",
  );
}

/** Dedo que señala (para la pista de «toca aquí»). */
function Dedo({ className = "size-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="#fff" stroke="var(--c-tinta)" strokeWidth="1.4" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d="M9 11.5V4.8a1.6 1.6 0 0 1 3.2 0v5.4l.1-1.3a1.5 1.5 0 0 1 3 .2v1.4l.1-.6a1.5 1.5 0 0 1 2.9.4v1.2l.2-.4a1.4 1.4 0 0 1 2.6.9c0 3.5-.6 5.6-1.6 7.1-1 1.6-2.7 2.4-4.8 2.4h-1.4c-2 0-3.3-.8-4.6-2.4l-2.9-3.7a1.5 1.5 0 0 1 2.2-2l1 1Z" />
    </svg>
  );
}

function Estados({ fotos }: { fotos: FotoProducto[] }) {
  const [i, setI] = useState(0);
  // La mano se quita en cuanto la persona toca la foto.
  const [tocada, setTocada] = useState(false);
  const [avance, setAvance] = useState(0);
  // El avance de la rayita vive en una referencia: así el cambio de foto se pide una sola vez (antes se pedía dentro de
  // otro cambio de estado y, en desarrollo, React lo repetía y se saltaba una foto).
  const avanceActual = useRef(0);
  const quieto = useRef(false);
  // Cuánto dura la foto de ahora (la funda que gira, el triple).
  const dura = useRef(DURA);
  useEffect(() => {
    dura.current = fotos[i]?.giro ? DURA * 3 : DURA;
  }, [i, fotos]);
  const caja = useRef<HTMLDivElement>(null);
  const varias = fotos.length > 1;
  // En el editor, modo «Fotos»: no avanza sola ni cambia al tocar (tocar elige la foto); se pasa con las flechas.
  const enEditor = useModoEditor() === "fotos";
  useEffect(() => {
    if (!varias || enEditor) return;
    let cuadro = 0;
    let antes = performance.now();
    let visible = true;
    const mira = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    if (caja.current) mira.observe(caja.current);
    const paso = (ahora: number) => {
      const dt = Math.min(ahora - antes, 100);
      antes = ahora;
      if (!quieto.current && visible && !document.hidden) {
        avanceActual.current += dt / dura.current;
        if (avanceActual.current >= 1) {
          avanceActual.current = 0;
          setI((x) => (x + 1) % fotos.length);
        }
        setAvance(avanceActual.current);
      }
      cuadro = requestAnimationFrame(paso);
    };
    cuadro = requestAnimationFrame(paso);
    return () => {
      cancelAnimationFrame(cuadro);
      mira.disconnect();
    };
  }, [varias, enEditor, fotos.length]);
  const ir = (d: number) => {
    if (!varias) return;
    setI((x) => (x + d + fotos.length) % fotos.length);
    avanceActual.current = 0;
    setAvance(0);
  };
  const irA = (k: number) => {
    setI(k);
    avanceActual.current = 0;
    setAvance(0);
  };
  const toque = useRef(0);
  return (
    <div
      ref={caja}
      className="relative aspect-[4/5] cursor-pointer overflow-hidden rounded-3xl bg-(--c-tinta) select-none [-webkit-touch-callout:none]"
      onPointerDown={() => {
        quieto.current = true;
        toque.current = performance.now();
      }}
      onPointerUp={(e: PointerEvent<HTMLDivElement>) => {
        quieto.current = false;
        // Un toque corto cambia de foto; dejar el dedo encima solo la detiene.
        if (!enEditor && performance.now() - toque.current < 300) {
          const r = e.currentTarget.getBoundingClientRect();
          ir(e.clientX - r.left < r.width * 0.35 ? -1 : 1);
          setTocada(true);
        }
      }}
      onPointerLeave={() => (quieto.current = false)}
      // Si el dedo empieza a bajar la página encima de la foto, el navegador cancela el toque: se reanuda.
      onPointerCancel={() => (quieto.current = false)}
      onContextMenu={(e) => e.preventDefault()}
      role="region"
      aria-roledescription="carrusel"
      aria-label="Fotos del producto"
    >
      {fotos.map((f, k) => (
        <div key={f.src + k} className={`absolute inset-0 transition-opacity duration-500 ${k === i ? "opacity-100" : "opacity-0"}`} aria-hidden={k !== i}>
          {Math.abs(k - i) <= 1 || (i === fotos.length - 1 && k === 0)
            ? f.giro
              ? <Funda3D carpeta={f.giro.carpeta} cuadros={f.giro.cuadros} alt={f.alt} marca={f.marca} onTocar={(t) => (quieto.current = t)} />
              : foto(f, "(min-width: 1024px) 620px, 100vw")
            : null}
        </div>
      ))}
      {varias && (
        <div className={`absolute inset-x-3 flex gap-1 ${enEditor ? "top-0" : "top-3"} ${fotos[i]?.giro ? "drop-shadow-[0_1px_2px_rgba(0,0,0,0.45)]" : ""}`}>
          {fotos.map((f, k) => {
            const raya = (
              <span className="block h-1 overflow-hidden rounded-full bg-white/40">
                <span className="block h-full bg-white" style={{ width: `${k < i ? 100 : k === i ? (enEditor ? 100 : avance * 100) : 0}%` }} />
              </span>
            );
            // En el editor cada rayita es un botón (alto, para atinarle) que lleva a esa foto.
            return enEditor ? (
              <button key={f.src + k} type="button" onClick={() => irA(k)} aria-label={`Foto ${k + 1}`} className="flex-1 cursor-pointer py-3">
                {raya}
              </button>
            ) : (
              <span key={f.src + k} className="flex-1">
                {raya}
              </span>
            );
          })}
        </div>
      )}
      {varias && !tocada && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 w-1/2">
          <span className="pista-c-dedo absolute top-1/2 right-7 -mt-6 drop-shadow-[0_4px_10px_rgba(0,0,0,0.55)]">
            {/* La onda sale de la punta del dedo. */}
            <span className="pista-c-onda absolute top-[-14px] left-[-3px] size-10 rounded-full border-[3px] border-white" />
            <Dedo className="relative size-12" />
          </span>
        </div>
      )}
      {varias &&
        (enEditor ? (
          <button type="button" onClick={() => ir(1)} aria-label="Siguiente foto" className="absolute right-3 bottom-3 cursor-pointer rounded-full bg-black/55 px-3 py-1 text-[14px] font-semibold text-white">
            {i + 1} de {fotos.length}
          </button>
        ) : (
          // Con la funda que gira, sube para no tapar «Atrás».
          <span className={`absolute right-3 rounded-full bg-black/55 px-3 py-1 text-[14px] font-semibold text-white ${fotos[i]?.giro ? "bottom-16" : "bottom-3"}`}>
            {i + 1} de {fotos.length}
          </span>
        ))}
    </div>
  );
}

export function GaleriaProductoC({ fotos }: { fotos: FotoProducto[] }) {
  if (!fotos.length) return null;
  return <Estados fotos={fotos} />;
}
