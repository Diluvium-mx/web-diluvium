"use client";

// Ciclo de una entrada (dueño, 11-dic-2026, por Coordinación; categorías de la portada, A1-I7). Pieza compartida de A,
// B y C: en un mismo cuadro pasan, una tras otra y con un fundido, tres imágenes de la misma entrada:
//   1. la entrada sin compuerta,
//   2. la misma entrada con su compuerta (estándar, hecha a la medida o Mini),
//   3. un video («video automático», VideoGaleria, sin sonido).
// Cada foto se acerca o se aleja despacio mientras se ve (una se acerca, la siguiente se aleja). Con «menos
// movimiento» no hay acercamiento, solo el fundido. El cuadro tiene medida fija (lo da quien lo usa con «className»),
// así que en el celular nada brinca ni se mueve de lugar. Solo corre mientras está en la pantalla.
// Cada versión le pasa su forma («className»: redondez, borde, sombra, proporción) y el fondo mientras carga
// («fondo»). Lo que va encima (título y botón) se pasa como «children» y queda por encima de las imágenes.

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { VideoGaleria } from "../landing/VideoGaleria";

export type VisualEntrada =
  | { tipo: "foto"; src: string; alt: string; estilo?: CSSProperties; marca?: Record<string, string> }
  | { tipo: "video"; src: string; poster: string; alt: string; estilo?: CSSProperties; marca?: Record<string, string> };

export function CicloEntradaCD({
  visuales,
  className = "",
  fondo = "bg-[#0b2545]",
  tamanos = "100vw",
  tiempoFoto = 3800,
  tiempoVideo = 7000,
  acercamiento = 1.1,
  retraso = 0,
  children,
}: {
  /** Las imágenes en el orden en que pasan (sin compuerta, con compuerta, video). Las vacías se saltan. */
  visuales: VisualEntrada[];
  /** Forma del cuadro de cada versión: proporción, redondez, borde, sombra. Debe llevar su medida (p. ej. aspect-square). */
  className?: string;
  /** Color de fondo mientras carga la imagen. */
  fondo?: string;
  /** Ancho con que se ven las fotos (atributo sizes). */
  tamanos?: string;
  /** Cuánto se ve cada foto (ms). */
  tiempoFoto?: number;
  /** Cuánto se ve el video (ms). */
  tiempoVideo?: number;
  /** Cuánto se acerca la foto (1.1 = 10 % más grande). */
  acercamiento?: number;
  /** Espera antes del primer cambio (ms), para que varias tarjetas juntas no cambien al mismo tiempo. */
  retraso?: number;
  /** Lo que va encima de las imágenes (título, botón). */
  children?: ReactNode;
}) {
  const lista = visuales.filter((v) => v.src);
  const caja = useRef<HTMLDivElement>(null);
  const capas = useRef<(HTMLDivElement | null)[]>([]);
  const marcos = useRef<(HTMLDivElement | null)[]>([]);
  const [actual, setActual] = useState(0);
  const [paso, setPaso] = useState(0);
  const [visible, setVisible] = useState(false);
  const empezo = useRef(false);
  const cuantas = lista.length;
  // Editor de entradas (/editor/entradas, dueño 11-dic-2026): la página dentro del editor recibe qué pieza está
  // acomodando el dueño («data-editar» de esa foto o video) y la deja fija, sin pasar a la siguiente ni acercarse.
  // Solo dentro de un marco (iframe) de la misma página; la página publicada nunca está así.
  const [fija, setFija] = useState<number | null>(null);
  const marcas = lista.map((v) => v.marca?.["data-editar"] ?? "").join("\n");
  useEffect(() => {
    if (window.self === window.top) return;
    const lasMarcas = marcas.split("\n");
    const alRecibir = (e: MessageEvent) => {
      if (e.origin !== window.location.origin || (e.data as { tipo?: string } | null)?.tipo !== "fijar-entrada") return;
      const k = lasMarcas.indexOf(String((e.data as { marca?: unknown }).marca ?? ""));
      setFija(k >= 0 ? k : null);
      if (k >= 0) setActual(k);
    };
    window.addEventListener("message", alRecibir);
    return () => window.removeEventListener("message", alRecibir);
  }, [marcas]);
  const tipoActual = lista[actual]?.tipo;

  // Solo corre mientras al menos un tercio del cuadro está en la pantalla.
  useEffect(() => {
    const e = caja.current;
    if (!e) return;
    const vigia = new IntersectionObserver(([d]) => setVisible(d.isIntersecting), { threshold: 0.35 });
    vigia.observe(e);
    return () => vigia.disconnect();
  }, []);

  // Pasa a la siguiente cuando se cumple el tiempo de la que se ve.
  useEffect(() => {
    if (!visible || cuantas < 2 || fija !== null) return;
    const espera = (tipoActual === "video" ? tiempoVideo : tiempoFoto) + (empezo.current ? 0 : retraso);
    const t = window.setTimeout(() => {
      empezo.current = true;
      setActual((i) => (i + 1) % cuantas);
      setPaso((p) => p + 1);
    }, espera);
    return () => window.clearTimeout(t);
  }, [visible, actual, cuantas, tipoActual, tiempoFoto, tiempoVideo, retraso, fija]);

  // Un video se ve una sola vez (dueño 11-dic-2026): si dura menos que su tiempo, al terminar pasa a la siguiente
  // pieza en vez de volver a empezar. Si dura más, lo corta el tiempo de arriba, como antes.
  useEffect(() => {
    if (!visible || cuantas < 2 || fija !== null || tipoActual !== "video") return;
    const v = marcos.current[actual]?.querySelector("video");
    if (!v) return;
    v.loop = false;
    const alTerminar = () => {
      empezo.current = true;
      setActual((i) => (i + 1) % cuantas);
      setPaso((p) => p + 1);
    };
    v.addEventListener("ended", alTerminar);
    return () => v.removeEventListener("ended", alTerminar);
  }, [visible, actual, cuantas, tipoActual, fija]);

  // El acercamiento de la foto que entra: una se acerca y la siguiente se aleja. Sigue durante el fundido de salida.
  useEffect(() => {
    const capa = capas.current[actual];
    if (!capa || tipoActual !== "foto" || !visible) return;
    if (fija !== null) {
      capa.style.transform = "";
      return;
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const acerca = paso % 2 === 0;
    const desde = `scale(${acerca ? 1 : acercamiento})`;
    const hasta = `scale(${acerca ? acercamiento : 1})`;
    // Un poco más largo que lo que se ve, para que no se detenga mientras se desvanece.
    const animacion = capa.animate([{ transform: desde }, { transform: hasta }], { duration: tiempoFoto + 1200, easing: "linear", fill: "forwards" });
    return () => {
      // Se queda donde llegó hasta que vuelva a tocarle (no brinca durante el fundido).
      animacion.commitStyles?.();
      animacion.cancel();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- se reinicia solo al cambiar de imagen o de paso
  }, [actual, paso, visible, fija]);

  if (!lista.length) return null;
  return (
    <div ref={caja} className={`relative isolate overflow-hidden ${fondo} ${className}`}>
      {lista.map((v, k) => (
        <div
          key={`${v.tipo}-${v.src}-${k}`}
          ref={(el) => {
            marcos.current[k] = el;
          }}
          aria-hidden={k !== actual || undefined}
          className={`absolute inset-0 transition-opacity duration-[900ms] ease-in-out ${k === actual ? "z-[1] opacity-100" : "z-0 opacity-0"}`}
        >
          {v.tipo === "foto" ? (
            <div
              ref={(el) => {
                capas.current[k] = el;
              }}
              className="absolute inset-0 will-change-transform"
            >
              <Image src={v.src} alt={v.alt} fill sizes={tamanos} className="object-cover" style={v.estilo} {...v.marca} />
            </div>
          ) : (
            <VideoGaleria src={v.src} poster={v.poster} alt={v.alt} activo={visible && k === actual} estilo={v.estilo} marca={v.marca} sinSonido decorativo />
          )}
        </div>
      ))}
      {children && <div className="pointer-events-none absolute inset-0 z-[2] [&_a]:pointer-events-auto [&_button]:pointer-events-auto">{children}</div>}
    </div>
  );
}
