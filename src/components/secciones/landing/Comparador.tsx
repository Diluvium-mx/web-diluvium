"use client";

// F1: foto de antes y después que se desliza. Se arrastra desde cualquier punto de la foto (mouse o dedo), se puede
// tocar para saltar ahí y se mueve con las flechas del teclado (Inicio/Fin a los extremos). Al primer movimiento se
// esconde la pista «Deslice».
//
// Fluido en el celular (14-nov-2026): al arrastrar no se vuelve a dibujar nada con React. La posición vive en una
// referencia y, una vez por cuadro (requestAnimationFrame), solo se mueven tres capas con `transform`, que el
// teléfono hace en la tarjeta gráfica sin repintar las fotos:
//   - la foto de «después» va en una caja que se corre a la derecha (y la foto adentro se corre de regreso), así se ve
//     solo la parte derecha sin recortar con clip-path;
//   - la línea y el botón van en un riel del mismo ancho que se corre igual.
// El tamaño de la caja se lee una vez al poner el dedo, no en cada movimiento.
//
// Invitación a deslizar (20-nov-2026, dueño): al quedar a la vista, la línea se mueve sola de un lado a otro, con una
// manita que la acompaña, para que se entienda que se arrastra. Sin «repetirCada» (portada): dos veces como máximo
// (la segunda, 3.5 s después) y nunca más en cuanto la persona la toca. Con «repetirCada» (producto: 6 s, dueño
// 21-nov-2026) se repite siempre mientras está a la vista: si la persona la mueve, la línea se queda donde la dejó y,
// pasados 6 s sin tocarla, vuelve sola (sale desde donde quedó, recorre y termina en el centro) y sigue repitiéndose.
// No se mueve si el teléfono pide menos movimiento.
//
// «arrastre»:
//   - "foto" (portada): se arrastra desde cualquier punto de la foto (deja bajar la página con el dedo: pan-y);
//   - "linea" (galería de la ficha): solo desde el botón o una franja de 64 px junto a la línea. El resto de la foto
//     deja deslizar la galería. Si los dos gestos comparten la foto, en iPhone el teléfono empieza a correr la galería,
//     la cancela y la regresa de golpe: se siente trabado (14-nov-2026).

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";

type Lado = { src: string; alt: string; etiqueta: string; estilo?: CSSProperties; marca?: Record<string, string> };

/** «forma»: proporción de la caja (la de la portada si no se dice; en la galería de la ficha, «size-full»). */
export function Comparador({
  antes,
  despues,
  sizes,
  forma = "aspect-[4/3] md:aspect-[16/9] lg:aspect-square rounded-2xl md:rounded-3xl",
  arrastre = "foto",
  desvanecerEtiquetas = false,
  repetirCada,
  pista,
}: {
  antes: Lado;
  despues: Lado;
  sizes: string;
  forma?: string;
  arrastre?: "foto" | "linea";
  /** Producto (21-nov-2026, dueño): al mover la línea, la etiqueta del lado que se achica se desvanece; con la línea
   *  hasta un lado solo queda la etiqueta de la foto que se ve completa. */
  desvanecerEtiquetas?: boolean;
  /** Cada cuántos ms se repite la invitación a deslizar (sin límite) mientras nadie toque la foto. */
  repetirCada?: number;
  /** Texto de la pista de arriba (editable); si no, «← Deslice →» o «← Arrastre la línea →» (de usted, dueño). */
  pista?: string;
}) {
  // Solo para lectores de pantalla y la pista: se actualiza al soltar o con el teclado, no en cada movimiento.
  const [valor, setValor] = useState(50);
  const [movido, setMovido] = useState(false);
  const caja = useRef<HTMLDivElement>(null);
  const capa = useRef<HTMLDivElement>(null);
  const foto = useRef<HTMLDivElement>(null);
  const riel = useRef<HTMLDivElement>(null);
  const etiquetaAntes = useRef<HTMLSpanElement>(null);
  const etiquetaDespues = useRef<HTMLSpanElement>(null);
  const pos = useRef(50);
  const cuadro = useRef(0);
  const medida = useRef<{ izquierda: number; ancho: number } | null>(null);
  const tocado = useRef(false);
  // Los maneja el efecto de la invitación: parar al tocar y volver a contar los 6 s al soltar.
  const alTocar = useRef(() => {});
  const alSoltar = useRef(() => {});
  const [mano, setMano] = useState(false);

  const pintar = useCallback(() => {
    cuadro.current = 0;
    const p = pos.current;
    if (capa.current) capa.current.style.transform = `translate3d(${p}%,0,0)`;
    if (foto.current) foto.current.style.transform = `translate3d(${-p}%,0,0)`;
    if (riel.current) riel.current.style.transform = `translate3d(${p}%,0,0)`;
    if (desvanecerEtiquetas && caja.current) {
      // Cada etiqueta se ve completa hasta que la línea está a punto de tocarla (6 px antes) y se desvanece mientras
      // la línea le pasa encima (28 px). Así se lee completa todo el tiempo que no está tapada (dueño, 21-nov-2026).
      const x = (p / 100) * caja.current.clientWidth;
      const nivel = (v: number) => String(Math.min(1, Math.max(0, v / 34)));
      const a = etiquetaAntes.current;
      const d = etiquetaDespues.current;
      if (a) a.style.opacity = nivel(x - (a.offsetLeft + a.offsetWidth - 28));
      if (d) d.style.opacity = nivel(d.offsetLeft + 28 - x);
    }
  }, [desvanecerEtiquetas]);

  const colocar = useCallback(
    (p: number) => {
      pos.current = Math.min(100, Math.max(0, p));
      if (!cuadro.current) cuadro.current = requestAnimationFrame(pintar);
    },
    [pintar],
  );

  useEffect(() => () => cancelAnimationFrame(cuadro.current), []);

  // La línea se mueve sola al quedar a la vista: (donde esté) → 22 → 78 → 50 %, con entrada y salida suaves.
  useEffect(() => {
    const el = caja.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    const suave = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
    let animacion = 0;
    let espera: ReturnType<typeof setTimeout> | undefined;
    let veces = 0;
    let corriendo = false;
    let visible = false;
    let tocando = false;

    const programar = (ms: number) => {
      clearTimeout(espera);
      espera = setTimeout(demostrar, ms);
    };

    function demostrar() {
      if (corriendo || tocando || !visible) return;
      if (!repetirCada && (tocado.current || veces >= 2)) return;
      corriendo = true;
      veces++;
      setMano(true);
      const desde = pos.current;
      const tramos: [number, number, number][] = [
        [desde, 22, 450 + Math.abs(desde - 22) * 6],
        [22, 78, 950],
        [78, 50, 600],
      ];
      const total = tramos.reduce((a, t) => a + t[2], 0);
      const inicio = performance.now();
      const paso = (ahora: number) => {
        if (tocando) return;
        let t = ahora - inicio;
        if (t >= total) {
          corriendo = false;
          colocar(50);
          setValor(50);
          setMano(false);
          programar(repetirCada ?? 3500);
          return;
        }
        for (const [a, b, dura] of tramos) {
          if (t <= dura) {
            colocar(a + (b - a) * suave(t / dura));
            break;
          }
          t -= dura;
        }
        animacion = requestAnimationFrame(paso);
      };
      animacion = requestAnimationFrame(paso);
    }

    // La persona toma la línea: se detiene ahí mismo y se queda donde la deje.
    alTocar.current = () => {
      tocando = true;
      clearTimeout(espera);
      cancelAnimationFrame(animacion);
      corriendo = false;
      setMano(false);
    };
    // La suelta: 6 s después (si nadie la vuelve a tocar) vuelve sola y sigue repitiéndose.
    alSoltar.current = () => {
      tocando = false;
      if (repetirCada) programar(repetirCada);
    };

    const observador = new IntersectionObserver(
      ([entrada]) => {
        visible = entrada.isIntersecting;
        // Al quedar a la vista: la primera vez a los 0.7 s; si se repite, vuelve a empezar al regresar a la foto.
        if (visible && !tocando && (veces === 0 || repetirCada)) programar(veces === 0 ? 700 : 1200);
      },
      { threshold: 0.6 },
    );
    observador.observe(el);
    return () => {
      observador.disconnect();
      cancelAnimationFrame(animacion);
      clearTimeout(espera);
    };
  }, [colocar, repetirCada]);

  function mover(clientX: number) {
    const m = medida.current;
    if (!m || m.ancho === 0) return;
    colocar(((clientX - m.izquierda) / m.ancho) * 100);
  }

  function soltar() {
    medida.current = null;
    setValor(Math.round(pos.current));
    alSoltar.current();
  }

  // Poner el dedo: se mide la caja una vez y se sigue al dedo aunque salga de la franja.
  const tocar = (e: React.PointerEvent<HTMLElement>) => {
    const r = caja.current?.getBoundingClientRect();
    if (!r) return;
    medida.current = { izquierda: r.left, ancho: r.width };
    tocado.current = true;
    alTocar.current();
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Sin captura: se sigue al dedo mientras esté encima.
    }
    if (arrastre === "foto") mover(e.clientX);
    if (!movido) setMovido(true);
  };
  const manejadores = {
    onPointerDown: tocar,
    onPointerMove: (e: React.PointerEvent<HTMLElement>) => medida.current && mover(e.clientX),
    onPointerUp: soltar,
    onPointerCancel: soltar,
    onLostPointerCapture: () => medida.current && soltar(),
  };
  const enFoto = arrastre === "foto";

  function teclado(nuevo: number) {
    tocado.current = true;
    alTocar.current();
    colocar(nuevo);
    setValor(Math.round(pos.current));
    setMovido(true);
    alSoltar.current();
  }

  return (
    <div
      ref={caja}
      className={`relative overflow-hidden bg-niebla select-none [-webkit-touch-callout:none] ${enFoto ? "touch-pan-y" : ""} ${forma}`}
      {...(enFoto ? manejadores : {})}
    >
      <Image src={antes.src} alt={antes.alt} fill sizes={sizes} loading="eager" fetchPriority="high" className="object-cover" style={antes.estilo} {...antes.marca} draggable={false} />
      <div ref={capa} className="absolute inset-0 overflow-hidden will-change-transform" style={{ transform: "translate3d(50%,0,0)" }}>
        <div ref={foto} className="absolute inset-0 will-change-transform" style={{ transform: "translate3d(-50%,0,0)" }}>
          <Image src={despues.src} alt={despues.alt} fill sizes={sizes} loading="eager" fetchPriority="high" className="object-cover" style={despues.estilo} {...despues.marca} draggable={false} />
        </div>
      </div>

      {antes.etiqueta && (
        <span ref={etiquetaAntes} className="pointer-events-none absolute bottom-3 left-3 rounded-md bg-tinta/80 px-2.5 py-1 text-[13px] font-semibold text-white md:bottom-4 md:left-4 md:text-sm">
          {antes.etiqueta}
        </span>
      )}
      {despues.etiqueta && (
        <span ref={etiquetaDespues} className="pointer-events-none absolute right-3 bottom-3 rounded-md bg-marino px-2.5 py-1 text-[13px] font-semibold text-white md:right-4 md:bottom-4 md:text-sm">
          {despues.etiqueta}
        </span>
      )}

      {/* Riel del ancho de la caja: la línea y el botón quedan en su orilla izquierda y el riel se corre. */}
      <div ref={riel} className="pointer-events-none absolute inset-0 will-change-transform" style={{ transform: "translate3d(50%,0,0)" }}>
        <div className="absolute inset-y-0 left-0 w-[3px] -translate-x-1/2 bg-white shadow-[0_0_0_1px_rgba(12,30,51,0.15)]" />
        {/* Manita de la invitación a deslizar: va debajo del botón y se mueve con la línea. */}
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute top-1/2 left-0 mt-7 -translate-x-[30%] text-white drop-shadow-[0_2px_6px_rgba(12,30,51,0.6)] transition-opacity duration-300 ${
            mano ? "opacity-100" : "opacity-0"
          }`}
        >
          <svg viewBox="0 0 24 24" className="size-11" fill="currentColor" focusable="false">
            <path d="M10 3.2a1.6 1.6 0 0 1 1.6 1.6v6.1l.6-.1a1.6 1.6 0 0 1 1.9 1.1l.1.4.5-.1a1.6 1.6 0 0 1 1.9 1.2l.1.4.4-.1a1.6 1.6 0 0 1 1.9 1.5V18a5 5 0 0 1-5 5h-1.6a5 5 0 0 1-4.2-2.3L4.6 16a1.6 1.6 0 0 1 2.4-2l1.4 1.2V4.8A1.6 1.6 0 0 1 10 3.2z" stroke="#0c1e33" strokeWidth="0.9" strokeLinejoin="round" />
          </svg>
        </span>
        {!enFoto && (
          // Franja para agarrar la línea con el dedo (64 px): aquí el teléfono no corre la galería ni la página.
          <div aria-hidden="true" className="pointer-events-auto absolute inset-y-0 left-0 w-16 -translate-x-1/2 cursor-grab touch-none active:cursor-grabbing" {...manejadores} />
        )}
        <div
          role="slider"
          tabIndex={0}
          aria-label="Comparar antes y después"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={valor}
          aria-valuetext={`${valor} % de la foto de antes a la vista`}
          aria-orientation="horizontal"
          className={`pointer-events-auto absolute top-1/2 left-0 flex size-12 -translate-x-1/2 -translate-y-1/2 cursor-grab items-center justify-center rounded-full bg-white text-marino shadow-[0_6px_18px_-6px_rgba(12,30,51,0.6)] active:cursor-grabbing ${enFoto ? "" : "touch-none"}`}
          {...(enFoto ? {} : manejadores)}
          onKeyDown={(e) => {
            const paso = e.shiftKey ? 10 : 4;
            if (e.key === "ArrowLeft" || e.key === "ArrowDown") teclado(pos.current - paso);
            else if (e.key === "ArrowRight" || e.key === "ArrowUp") teclado(pos.current + paso);
            else if (e.key === "Home") teclado(0);
            else if (e.key === "End") teclado(100);
            else return;
            e.preventDefault();
          }}
        >
          <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
            <path d="M9 7l-5 5 5 5M15 7l5 5-5 5" />
          </svg>
        </div>
      </div>

      <span
        aria-hidden="true"
        className={`pointer-events-none absolute top-3 left-1/2 -translate-x-1/2 rounded-md bg-white/90 px-2.5 py-1 text-[13px] font-semibold text-marino transition-opacity duration-300 md:top-4 ${
          movido ? "opacity-0" : "opacity-100"
        }`}
      >
        {pista || (enFoto ? "← Deslice →" : "← Arrastre la línea →")}
      </span>
    </div>
  );
}
