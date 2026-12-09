"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState } from "react";
import type { Escena, Vista } from "./escena-compuerta";

// Debajo de «Funciona aunque nunca haya puesto algo así» (E, Mapa 76): «Gírela usted» en 3D. El dueño eligió la
// propuesta E-F1 el 8-dic-2026, la pidió como el juego de la tormenta del CRM y la aprobó tras 4 vueltas. La persona
// desliza la llave. Primero gira el gato (la compuerta se abre hasta el marco y deja de colarse por los lados) y luego
// los 5 tornillos de abajo (la orilla de abajo baja contra el piso). Al quedar lista, la cámara sale a la calle y se ve
// el agua detenida. La escena (three) se carga solo cuando la parte se acerca a la pantalla. Textos fijos en el código
// (sin claves nuevas en el administrador).

const AMARILLO = "#ffc83d";

/** La llave de la caja, de pie y sencilla: boca abierta arriba, mango y boca de estrella abajo. */
export function IconoLlave({ className = "" }: { className?: string }) {
  const id = useId();
  const hex = Array.from({ length: 6 }, (_, i) => {
    const t = (i / 6) * Math.PI * 2 + Math.PI / 6;
    return `${(12 + Math.cos(t) * 2.7).toFixed(2)},${(25.5 + Math.sin(t) * 2.7).toFixed(2)}`;
  }).join(" ");
  return (
    <svg viewBox="0 0 24 32" className={className} aria-hidden="true">
      <mask id={id}>
        <rect width="24" height="32" fill="#fff" />
        <polygon points={hex} fill="#000" />
        <circle cx="12" cy="6" r="2.1" fill="#000" />
        <rect x="10.1" y="-3" width="3.8" height="9" fill="#000" transform="rotate(15 12 6)" />
      </mask>
      <g mask={`url(#${id})`} fill="currentColor">
        <circle cx="12" cy="6" r="4.6" />
        <path d="M10.7 9 H13.3 L13.8 21.5 H10.2 Z" />
        <circle cx="12" cy="25.5" r="5.4" />
      </g>
    </svg>
  );
}

function Flechas({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 16" className={className} fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 3l5 5-5 5" opacity="0.4" />
      <path d="M16 3l5 5-5 5" opacity="0.7" />
      <path d="M28 3l5 5-5 5" />
    </svg>
  );
}

function Palomita({ className = "size-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  );
}

const PASOS = [
  { corto: "El gato", aviso: "Paso 1 de 2", accion: "Apriete el gato", titulo: "Gire la llave en el gato", texto: "La compuerta ya está en la entrada pero le queda un hueco a cada lado y el agua se cuela." },
  { corto: "Los tornillos", aviso: "Paso 2 de 2", accion: "Apriete los 5 tornillos", titulo: "Ahora los tornillos de abajo", texto: "Cada uno baja la orilla de abajo contra el piso para que el agua tampoco pase por debajo." },
  { corto: "Lista", aviso: "Listo", accion: "Ya no pasa el agua", titulo: "Lista", texto: "El hule aprieta contra el marco y contra el piso y el agua ya no pasa. La colocó usted con la llave que viene en la caja." },
];

export function GirelaE() {
  const caja = useRef<HTMLDivElement>(null);
  const lienzo = useRef<HTMLCanvasElement>(null);
  const escena = useRef<Escena | null>(null);
  const medirRef = useRef<() => void>(() => {});
  const [v, setV] = useState(0);
  const [tocada, setTocada] = useState(false);
  const [vista, setVista] = useState<Vista>("dentro");
  const [sin3d, setSin3d] = useState(false);
  const p = v / 1000;
  const paso = p >= 1 ? 2 : p >= 0.5 ? 1 : 0;
  const lista = p >= 1;
  const avanceRef = useRef(0);

  // Carga la escena solo cuando la parte se acerca a la pantalla, y la pausa cuando sale.
  useEffect(() => {
    const el = caja.current;
    const cv = lienzo.current;
    if (!el || !cv) return;
    let vivo = true;
    let ro: ResizeObserver | null = null;
    let cargando = false;
    const quieta = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cargar = async () => {
      if (cargando || escena.current) return;
      cargando = true;
      // Sin WebGL (teléfono o navegador que no puede con el 3D) va la foto, nunca un aviso de falla (revisión de ventas,
      // 9-dic-2026).
      const prueba = document.createElement("canvas");
      if (!prueba.getContext("webgl2") && !prueba.getContext("webgl")) {
        if (vivo) setSin3d(true);
        return;
      }
      try {
        const { crearEscena } = await import("./escena-compuerta");
        if (!vivo) return;
        const e = crearEscena(cv, { quieta });
        escena.current = e;
        const medir = () => {
          const r = el.getBoundingClientRect();
          const abajo = el.querySelector<HTMLElement>("[data-abajo]")?.offsetHeight ?? 0;
          const arriba = el.querySelector<HTMLElement>("[data-arriba]")?.offsetHeight ?? 0;
          e.resize(Math.round(r.width), Math.round(r.height), abajo, arriba);
        };
        medirRef.current = medir;
        medir();
        ro = new ResizeObserver(medir);
        ro.observe(el);
        e.setAvance(avanceRef.current);
        e.setActiva(true);
      } catch {
        if (vivo) setSin3d(true);
      }
    };
    const io = new IntersectionObserver(
      ([en]) => {
        if (en.isIntersecting) {
          void cargar();
          escena.current?.setActiva(true);
        } else escena.current?.setActiva(false);
      },
      { rootMargin: "200px 0px" },
    );
    io.observe(el);
    return () => {
      vivo = false;
      io.disconnect();
      ro?.disconnect();
      escena.current?.dispose();
      escena.current = null;
    };
  }, []);

  useEffect(() => {
    avanceRef.current = p;
    escena.current?.setAvance(p);
  }, [p]);

  useEffect(() => {
    escena.current?.setVista(vista);
  }, [vista]);

  // Las barras de encima cambian de alto entre pasos: vuelve a centrar la compuerta en lo que queda libre.
  useEffect(() => {
    medirRef.current();
  }, [paso, lista]);

  // Al quedar lista, sale a la calle a ver el agua detenida (una vez, solo si la persona no eligió otra vista).
  const yaSalio = useRef(false);
  useEffect(() => {
    if (p >= 1 && !yaSalio.current) {
      yaSalio.current = true;
      const t = setTimeout(() => setVista("fuera"), 700);
      return () => clearTimeout(t);
    }
    if (p < 1) {
      yaSalio.current = false;
      const t = setTimeout(() => setVista("dentro"), 0);
      return () => clearTimeout(t);
    }
  }, [p]);

  const instruccion =
    p >= 1 ? "Ya quedó" : !tocada ? "Arrastre la llave hacia la derecha" : paso === 0 ? "Siga arrastrando para apretar el gato" : "Siga arrastrando para apretar los tornillos";

  if (sin3d)
    return (
      <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)] lg:items-center lg:gap-12">
        <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-[#d9e0e6] ring-1 ring-white/15 sm:aspect-[4/3]">
          <Image
            src="/media/arcads/aprobadas/g18b-d1-con-diluvium-real.webp"
            alt="Con la compuerta Diluvium, el agua se queda afuera y el piso de adentro sigue seco"
            fill
            sizes="(min-width: 1024px) 720px, calc(100vw - 32px)"
            className="object-cover"
          />
        </div>
        <div>
          <p className="m-0 font-titulo text-[26px] leading-tight font-extrabold text-white md:text-[34px]">Se coloca con la llave de la caja</p>
          <p className="m-0 mt-2 text-[19px] leading-[1.45] text-white/85 md:text-[21px]">
            Primero apriete el gato para que la compuerta llegue al marco. Luego apriete los 5 tornillos de abajo contra el piso y el
            agua ya no pasa.
          </p>
        </div>
      </div>
    );

  return (
    <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)] lg:items-center lg:gap-12">
      {/* El juego completo (modelo y llave) cabe en la pantalla del celular: la llave va sobre el modelo, abajo. */}
      <div
        ref={caja}
        className="relative mx-auto aspect-[4/5] max-h-[calc(100svh-96px)] w-full overflow-hidden rounded-2xl bg-[#d9e0e6] ring-1 ring-white/15 sm:aspect-[4/3]"
      >
        <canvas ref={lienzo} className="block size-full" aria-label="La compuerta en 3D dentro de una entrada, vista desde adentro de la casa" role="img" />

        {/* Arriba, en qué paso va. */}
        <div data-arriba className="pointer-events-none absolute inset-x-0 top-0 flex items-start justify-between gap-2 p-3">
          <p aria-live="polite" className="m-0 rounded-xl bg-[#0b2545]/88 px-3.5 py-2 text-white shadow-lg backdrop-blur-sm">
            <span className="block text-[13px] font-semibold tracking-wide text-[#ffc83d] uppercase">{PASOS[paso].aviso}</span>
            <span className="block font-titulo text-[18px] leading-tight font-bold md:text-[20px]">{PASOS[paso].accion}</span>
          </p>
          {p >= 1 && (
            <button
              type="button"
              onClick={() => setVista(vista === "fuera" ? "dentro" : "fuera")}
              className="pointer-events-auto min-h-11 shrink-0 cursor-pointer rounded-full bg-white/95 px-4 font-titulo text-[15px] font-bold text-[#0b2545] shadow-lg"
            >
              {vista === "fuera" ? "Verla desde adentro" : "Verla desde la calle"}
            </button>
          )}
        </div>

        {/* Abajo, la llave que se desliza. */}
        <div data-abajo className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0b2545] via-[#0b2545]/90 to-[#0b2545]/0 px-4 pt-8 pb-4">
          <p className="m-0 flex items-center gap-2 font-titulo text-[17px] font-bold text-white md:text-[19px]">
            {p >= 1 ? (
              <Palomita className="size-5 text-[#ffc83d]" />
            ) : (
              <IconoLlave className="h-5 w-4 text-[#ffc83d]" />
            )}
            {instruccion}
          </p>
          <div className="relative mt-3 h-[60px]">
            <div className="absolute inset-x-0 top-1/2 h-[52px] -translate-y-1/2 rounded-full bg-white/14 ring-1 ring-white/20" />
            <div
              className="absolute top-1/2 left-0 h-[52px] -translate-y-1/2 rounded-full"
              style={{ width: `calc(52px + ${p} * (100% - 52px))`, background: AMARILLO, opacity: 0.9 }}
            />
            {/* Marca de la mitad: ahí termina el gato y empiezan los tornillos. */}
            <div className="absolute top-1/2 left-1/2 h-6 w-[2px] -translate-x-1/2 -translate-y-1/2 rounded bg-white/50" />
            {p < 1 && (
              <Flechas className={`absolute top-1/2 right-4 h-4 w-10 -translate-y-1/2 text-white/80 ${tocada ? "opacity-40" : "motion-safe:animate-pulse"}`} />
            )}
            <div
              className={`pointer-events-none absolute top-1/2 grid size-[52px] -translate-y-1/2 place-items-center rounded-full bg-white text-[#0b2545] shadow-[0_4px_12px_rgba(0,0,0,0.35)] ring-4 ring-[#ffc83d] ${tocada ? "" : "llave-empuja"}`}
              style={{ left: `calc(${p} * (100% - 52px))` }}
            >
              <IconoLlave className="h-[30px] w-[23px]" />
            </div>
            <input
              type="range"
              min={0}
              max={1000}
              value={v}
              onChange={(e) => {
                setV(Number(e.target.value));
                setTocada(true);
              }}
              aria-label="Girar la llave"
              aria-valuetext={PASOS[paso].accion}
              className="absolute inset-0 m-0 h-full w-full cursor-grab touch-none opacity-0 active:cursor-grabbing"
            />
          </div>
        </div>
      </div>

      <div>
        <ol className="m-0 grid list-none grid-cols-3 gap-2 p-0">
          {PASOS.map((s, i) => {
            const hecho = i < paso || p >= 1;
            const ahora = i === paso && p < 1;
            return (
              <li key={s.corto} className="flex flex-col gap-2">
                <span className={`h-2 rounded-full ${hecho ? "bg-[#ffc83d]" : ahora ? "bg-[#ffc83d]/60" : "bg-white/20"}`} />
                <span className={`flex items-center gap-1 text-[15px] font-semibold ${hecho || ahora ? "text-white" : "text-white/55"}`}>
                  {hecho && i < 2 && <Palomita className="size-4 text-[#ffc83d]" />}
                  {s.corto}
                </span>
              </li>
            );
          })}
        </ol>
        <div className="mt-5">
          <p className="m-0 flex items-center gap-3 font-titulo text-[26px] leading-tight font-extrabold text-white md:text-[34px]">
            {p >= 1 && (
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[#1e9e5a]">
                <Palomita className="size-6 text-white" />
              </span>
            )}
            {PASOS[paso].titulo}
          </p>
          <p className="m-0 mt-2 text-[19px] leading-[1.45] text-white/85 md:text-[21px]">{PASOS[paso].texto}</p>
        </div>
        {p >= 1 && (
          <button type="button" onClick={() => { setV(0); setTocada(false); }} className="mt-4 min-h-11 cursor-pointer text-[17px] font-semibold text-white/80 underline underline-offset-4">
            Hacerlo otra vez
          </button>
        )}
      </div>
      <style>{`
        @keyframes llave-empuja { 0%, 55%, 100% { transform: translateX(0); } 25% { transform: translateX(26px); } }
        @media (prefers-reduced-motion: no-preference) { .llave-empuja { animation: llave-empuja 1.8s ease-in-out infinite; } }
      `}</style>
    </div>
  );
}
