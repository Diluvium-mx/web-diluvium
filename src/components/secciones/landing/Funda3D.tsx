"use client";

// Funda de repuesto en 3D (dueño, 3-dic-2026): en vez de solo la foto de la funda por detrás, una funda que el cliente
// gira con el dedo, para que se entienda que es solo la funda (sin la compuerta) y cómo es por delante y por detrás.
// La funda se modeló en Blender (neopreno con su tela, el acolchado, la orilla enrollada de la abertura y las costuras
// dobles de las esquinas, como en las fotos del taller) y se tomaron «cuadros» alrededor de ella, una vuelta completa.
// Aquí se cambia de cuadro según el dedo: sin librerías ni programa 3D en el teléfono.
// - Se ve el primer cuadro de inmediato; los demás bajan cuando la funda llega a la pantalla.
// - Mientras nadie la toca, da vueltas despacio (no si el teléfono pide menos movimiento).
// - Deslizar de lado la gira; deslizar hacia arriba o abajo mueve la página como siempre.
// - «Frente» y «Atrás» la ponen derecha. Los toques no pasan a la galería (girar no cambia de foto).
// - Los cuadros son transparentes, con una sola sombra suave abajo, y la funda va sobre el blanco de la página: sin
//   recuadro que la separe (dueño, 3-dic-2026).

import { useEffect, useRef, useState } from "react";

type Props = {
  /** Carpeta de los cuadros (cuadro-00.webp, cuadro-01.webp…), el 00 de frente. */
  carpeta: string;
  /** Cuántos cuadros hay en la vuelta completa. */
  cuadros: number;
  alt: string;
  texto?: string;
  textoFrente?: string;
  textoAtras?: string;
  /** Avisa cuando el dedo la toca y la suelta (la galería de C deja de avanzar sola mientras la giran). */
  onTocar?: (tocando: boolean) => void;
  /** Marca del editor local (marcaEditar) de la pieza, para elegirla ahí. */
  marca?: Record<string, string>;
};

const ruta = (carpeta: string, i: number) => `${carpeta}/cuadro-${String(i).padStart(2, "0")}.webp`;

export function Funda3D({ carpeta, cuadros, alt, texto = "Gírela con el dedo", textoFrente = "Frente", textoAtras = "Atrás", onTocar, marca }: Props) {
  const caja = useRef<HTMLDivElement>(null);
  const [cuadro, setCuadro] = useState(0);
  const [listos, setListos] = useState(1);
  const [visible, setVisible] = useState(false);
  const [tocada, setTocada] = useState(false);
  const arrastre = useRef<{ x: number; c: number } | null>(null);
  const actual = useRef(0);
  const animacion = useRef(0);

  const ir = (c: number) => {
    const n = ((Math.round(c) % cuadros) + cuadros) % cuadros;
    actual.current = n;
    setCuadro(n);
  };

  // Ve cuándo llega a la pantalla.
  useEffect(() => {
    const e = caja.current;
    if (!e) return;
    const vigia = new IntersectionObserver(([d]) => setVisible(d.isIntersecting), { threshold: 0.3 });
    vigia.observe(e);
    return () => vigia.disconnect();
  }, []);

  // Al llegar, baja los demás cuadros (uno tras otro, sin saturar la conexión).
  useEffect(() => {
    if (!visible || listos >= cuadros) return;
    let cancelado = false;
    (async () => {
      for (let i = 1; i < cuadros && !cancelado; i++) {
        await new Promise<void>((r) => {
          const img = new Image();
          img.onload = img.onerror = () => r();
          img.src = ruta(carpeta, i);
        });
        if (!cancelado) setListos(i + 1);
      }
    })();
    return () => {
      cancelado = true;
    };
    // Solo al llegar la primera vez.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visible]);

  // Vueltas despacio mientras nadie la toca y ya están todos los cuadros.
  useEffect(() => {
    if (tocada || !visible || listos < cuadros || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => ir(actual.current + 1), 120);
    return () => clearInterval(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tocada, visible, listos]);

  useEffect(() => () => cancelAnimationFrame(animacion.current), []);

  function bajar(e: React.PointerEvent) {
    e.stopPropagation();
    cancelAnimationFrame(animacion.current);
    setTocada(true);
    onTocar?.(true);
    arrastre.current = { x: e.clientX, c: actual.current };
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  }
  function mover(e: React.PointerEvent) {
    const a = arrastre.current;
    if (!a || !caja.current) return;
    e.stopPropagation();
    // Deslizar el ancho completo de la funda = una vuelta.
    const porCuadro = caja.current.clientWidth / cuadros;
    ir(a.c - (e.clientX - a.x) / porCuadro);
  }
  function soltar(e: React.PointerEvent) {
    e.stopPropagation();
    arrastre.current = null;
    onTocar?.(false);
  }
  function ver(meta: number) {
    setTocada(true);
    cancelAnimationFrame(animacion.current);
    // La vuelta más corta hacia ese lado, cuadro por cuadro.
    const paso = () => {
      const c = actual.current;
      if (c === meta) return;
      const adelante = (meta - c + cuadros) % cuadros;
      ir(c + (adelante <= cuadros / 2 ? 1 : -1));
      animacion.current = requestAnimationFrame(() => setTimeout(paso, 28));
    };
    paso();
  }

  // Si el cuadro todavía no baja, se queda el más cercano que ya bajó (siguen en orden).
  const mostrado = cuadro < listos ? cuadro : 0;

  return (
    <div className="absolute inset-0 flex flex-col bg-white" {...marca}>
      <div
        ref={caja}
        className="relative flex-1 cursor-grab touch-pan-y select-none active:cursor-grabbing"
        onPointerDown={bajar}
        onPointerMove={mover}
        onPointerUp={soltar}
        onPointerCancel={soltar}
        onTouchStart={(e) => e.stopPropagation()}
        onTouchMove={(e) => e.stopPropagation()}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={ruta(carpeta, mostrado)}
          alt={alt}
          draggable={false}
          className="pointer-events-none absolute inset-0 size-full object-contain"
        />
      </div>
      <div className="relative z-[1] flex items-center justify-center gap-2 pb-3 text-[14px] font-semibold whitespace-nowrap text-[#0b2545]">
        <span className="mr-1 flex items-center gap-1.5 text-[#475467]">
          <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M4 12a8 8 0 0 1 14-5.3M20 12a8 8 0 0 1-14 5.3" strokeLinecap="round" />
            <path d="M18 3v4h-4M6 21v-4h4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          {texto}
        </span>
        <button type="button" onClick={() => ver(0)} className="cursor-pointer rounded-full bg-white px-3 py-1.5 ring-1 ring-[#d0d5dd]">
          {textoFrente}
        </button>
        <button type="button" onClick={() => ver(Math.round(cuadros / 2))} className="cursor-pointer rounded-full bg-white px-3 py-1.5 ring-1 ring-[#d0d5dd]">
          {textoAtras}
        </button>
      </div>
    </div>
  );
}
