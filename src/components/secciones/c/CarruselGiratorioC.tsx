"use client";

// Carrusel giratorio de C (dueño, 26-nov-2026): unas 15 fotos de la compuerta, todas del mismo formato (4:5), puestas
// en un círculo que gira solo, despacio, de izquierda a derecha y sin parar. Se puede girar con el dedo, con el mouse o
// con dos dedos de lado en el trackpad; al soltar sigue girando solo. Al tocar una foto (sin arrastrar) se ve en
// grande. Si la persona pidió menos movimiento, no gira solo; fuera de la pantalla se detiene (no gasta pila).
// Sin difuminado en las orillas ni línea abajo (dueño, 26-nov-2026): el carrusel es parte de la página.
//
// Forma elegida por el dueño (26-nov-2026, «vitrina-grande»): las fotos siempre de frente dando vueltas en un óvalo,
// separadas lo justo para que nunca se enciman al pasar por enfrente, y la de enfrente crece un poco y se levanta, poco
// a poco. Las otras formas que se propusieron se quitaron al elegir esta.
//
// Sin pausa al abrir una foto (dueño, 30-nov-2026: al abrirla se notaba que la vitrina se detenía un momento):
//   - la ventana de la foto es un componente aparte con su propio estado: abrirla ya no vuelve a dibujar las 15 fotos;
//   - lo oscuro de las fotos de atrás es una capa negra con transparencia (la mueve la tarjeta de video) y no un
//     filtro de brillo, que obligaba a repintar las 15 fotos en cada cuadro;
//   - en la ventana se ve al instante la misma foto chica que ya está cargada y la grande aparece encima, suave, en
//     cuanto termina de cargar; la ventana entra con un desvanecido corto.
//
// Con flechas (dueño, 8-dic-2026, fotos de «Lo que está en juego» en C1-I3): dos flechas grandes debajo giran a la foto
// de al lado, suave. Si hay pocas fotos se repiten para llenar el círculo.

import Image from "next/image";
import { memo, useEffect, useImperativeHandle, useRef, useState, type CSSProperties, type PointerEvent, type Ref } from "react";
import { IconoTache } from "../landing/piezas";

export type FotoGiratoria = { src: string; alt: string; estilo?: CSSProperties; marca?: Record<string, string> };

/** Grados por segundo cuando gira solo (una vuelta en unos 50 s). */
const VELOCIDAD = 7.2;
/** Grados que gira por cada pixel que se arrastra. */
const POR_PIXEL = 0.32;

type Lugar = { x: number; y: number; z: number; luz: number; escala: number };

/** Curva suave de 0 a 1. */
const suave = (t: number) => {
  const x = Math.min(1, Math.max(0, t));
  return x * x * (3 - 2 * x);
};

/** Dónde va una foto según su ángulo en el círculo (f, en radianes; 0 es enfrente), el ancho de la foto (w) y cuántas
 *  son (n). */
function lugar(f: number, w: number, n: number): Lugar {
  const cos = Math.cos(f);
  const luz = 0.5 + 0.5 * ((cos + 1) / 2);
  const z = w * 1.9 * (cos - 1);
  const frente = suave(1 - Math.abs((f * 180) / Math.PI) / (360 / n));
  return { x: w * 2.65 * Math.sin(f), y: (cos - 1) * w * 0.26 - frente * w * 0.05, z, luz: Math.min(1, luz + frente * 0.05), escala: 1 + frente * 0.16 };
}

/** Menos de estas fotos no llenan el círculo: se repiten. */
const MINIMO = 6;

function Flecha({ izquierda }: { izquierda?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" className="size-7" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d={izquierda ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"} />
    </svg>
  );
}

export function CarruselGiratorioC({ fotos: originales, etiqueta, flechas }: { fotos: FotoGiratoria[]; etiqueta: string; flechas?: boolean }) {
  const fotos = originales.length > 1 && originales.length < MINIMO ? Array.from({ length: Math.ceil(MINIMO / originales.length) }, () => originales).flat() : originales;
  const caja = useRef<HTMLDivElement>(null);
  const piezas = useRef<(HTMLButtonElement | null)[]>([]);
  const angulo = useRef(0);
  /** A dónde va el círculo después de tocar una flecha (null: gira solo). */
  const objetivo = useRef<number | null>(null);
  const arrastre = useRef<{ x: number; angulo: number; movio: boolean } | null>(null);
  const ventana = useRef<VentanaFotoC>(null);
  const n = fotos.length;

  // Gira solo y acomoda cada foto en su lugar del círculo, una vez por cuadro.
  useEffect(() => {
    const el = caja.current;
    if (!el || n === 0) return;
    const quieto = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const paso = 360 / n;
    let visible = true;
    let cuadro = 0;
    let antes = performance.now();
    const pintar = () => {
      const w = piezas.current[0]?.offsetWidth ?? 200;
      piezas.current.forEach((p, i) => {
        if (!p) return;
        const grados = ((((i * paso + angulo.current) % 360) + 540) % 360) - 180;
        const l = lugar((grados * Math.PI) / 180, w, n);
        p.style.transform = `translate(-50%, -50%) translate3d(${l.x}px, ${l.y}px, ${l.z}px) scale(${l.escala})`;
        p.style.zIndex = String(Math.round(1000 + l.z));
        const sombra = p.firstElementChild as HTMLElement | null;
        if (sombra) sombra.style.opacity = String(1 - l.luz);
        p.style.pointerEvents = Math.abs(grados) < 60 ? "auto" : "none";
      });
    };
    const vuelta = (ahora: number) => {
      const dt = Math.min(0.05, (ahora - antes) / 1000);
      antes = ahora;
      if (objetivo.current !== null) {
        const falta = objetivo.current - angulo.current;
        if (Math.abs(falta) < 0.2) {
          angulo.current = objetivo.current;
          objetivo.current = null;
        } else angulo.current += falta * Math.min(1, dt * 7);
      } else if (!quieto && visible && !document.hidden && !arrastre.current) angulo.current += VELOCIDAD * dt;
      pintar();
      cuadro = requestAnimationFrame(vuelta);
    };
    pintar();
    cuadro = requestAnimationFrame(vuelta);
    const mira = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
    });
    mira.observe(el);
    // Trackpad: dos dedos de lado giran el círculo (y no hacen «atrás» en el navegador).
    const rodar = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      e.preventDefault();
      angulo.current -= e.deltaX * POR_PIXEL * 0.6;
    };
    el.addEventListener("wheel", rodar, { passive: false });
    return () => {
      cancelAnimationFrame(cuadro);
      mira.disconnect();
      el.removeEventListener("wheel", rodar);
    };
  }, [n]);

  /** Gira a la foto de al lado: «1» la que sigue (entra por la derecha), «-1» la de antes. */
  const girar = (lado: 1 | -1) => {
    const paso = 360 / n;
    const desde = objetivo.current ?? angulo.current;
    objetivo.current = Math.round(desde / paso) * paso - lado * paso;
  };
  const bajar = (e: PointerEvent<HTMLDivElement>) => {
    objetivo.current = null;
    arrastre.current = { x: e.clientX, angulo: angulo.current, movio: false };
  };
  const mover = (e: PointerEvent<HTMLDivElement>) => {
    const s = arrastre.current;
    if (!s) return;
    const dx = e.clientX - s.x;
    if (!s.movio && Math.abs(dx) > 6) {
      s.movio = true;
      try {
        caja.current?.setPointerCapture(e.pointerId);
      } catch {
        // Sin captura sigue girando mientras el dedo esté encima.
      }
    }
    if (s.movio) angulo.current = s.angulo + dx * POR_PIXEL;
  };
  const soltar = () => {
    // Deja pasar un momento para que el toque que termina un arrastre no abra la foto.
    const s = arrastre.current;
    setTimeout(() => {
      if (arrastre.current === s) arrastre.current = null;
    }, 0);
  };
  const abrir = (f: FotoGiratoria) => {
    if (arrastre.current?.movio) return;
    ventana.current?.abrir(f);
  };

  if (!n) return null;
  return (
    <>
      <div
        ref={caja}
        onPointerDown={bajar}
        onPointerMove={mover}
        onPointerUp={soltar}
        onPointerCancel={() => {
          arrastre.current = null;
        }}
        className="relative h-[262px] touch-pan-y overflow-x-clip overscroll-x-contain select-none [--ancho-giro:160px] md:h-[345px] md:[--ancho-giro:220px]"
        style={{ perspective: "1100px" }}
        role="region"
        aria-roledescription="carrusel"
        aria-label={etiqueta}
      >
        {fotos.map((f, i) => (
          <button
            key={f.src + i}
            ref={(el) => {
              piezas.current[i] = el;
            }}
            type="button"
            onClick={() => abrir(f)}
            aria-label={f.alt ? `Ver en grande ${f.alt}` : "Ver la foto en grande"}
            className="absolute top-1/2 left-1/2 aspect-[4/5] w-(--ancho-giro) cursor-pointer overflow-hidden rounded-3xl bg-(--c-fondo) shadow-[0_18px_30px_-20px_rgba(6,24,47,0.6)] will-change-transform"
          >
            <span aria-hidden="true" className="pointer-events-none absolute inset-0 z-10 bg-black opacity-0 will-change-[opacity]" />
            <Image src={f.src} alt={f.alt} fill sizes="(min-width: 768px) 270px, 210px" loading={i < 3 || i > n - 3 ? "eager" : "lazy"} draggable={false} className="object-cover" style={f.estilo} {...f.marca} />
          </button>
        ))}
      </div>
      {flechas && (
        <div className="mt-3 flex items-center justify-center gap-4">
          <button type="button" onClick={() => girar(-1)} aria-label="Ver la foto anterior" className="flex size-14 cursor-pointer items-center justify-center rounded-full bg-white text-(--c-tinta) shadow-[0_8px_20px_-12px_rgba(6,24,47,0.6)] ring-1 ring-(--c-linea) hover:bg-(--c-fondo)">
            <Flecha izquierda />
          </button>
          <button type="button" onClick={() => girar(1)} aria-label="Ver la foto siguiente" className="flex size-14 cursor-pointer items-center justify-center rounded-full bg-white text-(--c-tinta) shadow-[0_8px_20px_-12px_rgba(6,24,47,0.6)] ring-1 ring-(--c-linea) hover:bg-(--c-fondo)">
            <Flecha />
          </button>
        </div>
      )}
      <VentanaFoto ref={ventana} />
    </>
  );
}

type VentanaFotoC = { abrir: (f: FotoGiratoria) => void };

/** La foto en grande. Va aparte (memo, con su propio estado) para que abrirla no vuelva a dibujar la vitrina. */
const VentanaFoto = memo(function VentanaFoto({ ref }: { ref: Ref<VentanaFotoC> }) {
  const dialogo = useRef<HTMLDialogElement>(null);
  const [foto, setFoto] = useState<FotoGiratoria | null>(null);
  const [lista, setLista] = useState(false);
  useImperativeHandle(ref, () => ({
    abrir: (f) => {
      setLista(false);
      setFoto(f);
      dialogo.current?.showModal();
    },
  }));
  return (
    <dialog
      ref={dialogo}
      onClose={() => setFoto(null)}
      aria-label={foto?.alt || "Foto"}
      className="version ventana-foto-c m-auto w-[min(94vw,720px)] rounded-3xl bg-white p-0 backdrop:bg-black/75"
    >
      {foto && (
        <div>
          <div className="flex justify-end p-2">
            <button type="button" onClick={() => dialogo.current?.close()} className="flex h-12 cursor-pointer items-center gap-2 rounded-xl px-3 text-[17px] font-semibold text-(--c-tinta) hover:bg-(--c-fondo)">
              <IconoTache className="size-6" />
              Cerrar
            </button>
          </div>
          <div className="relative aspect-square w-full overflow-hidden bg-(--c-fondo)">
            {/* La misma foto chica de la vitrina (ya está cargada): se ve al instante mientras llega la grande. */}
            <Image src={foto.src} alt="" aria-hidden="true" fill sizes="(min-width: 768px) 270px, 210px" className="object-contain" />
            <Image
              src={foto.src}
              alt={foto.alt}
              fill
              sizes="(min-width: 768px) 720px, 94vw"
              onLoad={() => setLista(true)}
              className={`object-contain transition-opacity duration-300 ${lista ? "opacity-100" : "opacity-0"}`}
            />
          </div>
        </div>
      )}
    </dialog>
  );
});

