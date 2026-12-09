"use client";

// Entrada de la portada G: «¿Hasta dónde llega el agua en su calle?». El cliente sube una regla de nivel (como las que
// miden los ríos) y el agua sube en la foto real de una entrada con la compuerta. Abajo le dice qué le sirve: hasta
// 30 cm la Mini o la compuerta, hasta 50 cm la compuerta, y más arriba que nos escriba.
//
// Único movimiento solo de la página: al cargar, el agua sube una vez hasta 35 cm para que se entienda que se mueve.
// Si la persona pidió menos movimiento, aparece ya en 35 cm.

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type PointerEvent, type ReactNode } from "react";
import { conMensaje } from "@/components/secciones/landing/datos";
import { CLASE_BOTON, CLASE_ENLACE, IconoWhatsapp } from "@/components/secciones/landing/piezas";
import { ALTO_COMPUERTA, ALTO_MINI, FICHA_G, WHATSAPP, type Fondo } from "./config";
import { Adornos, claseSeccion, disenoDe } from "./fondosG";

/** Medidas de la foto (g20b, 1024 × 768), en fracción del alto: el piso de la entrada y la orilla de arriba de la
 *  compuerta, que mide 60 cm de alto (aguanta 50 cm de agua). */
const PISO = 0.83;
const ORILLA_60 = 0.5;
const POR_CM = (PISO - ORILLA_60) / 60;
const MAXIMO = 80;
const INICIAL = 35;

const ATAJOS = [
  { cm: 10, texto: "Al tobillo" },
  { cm: 40, texto: "Abajo de la rodilla" },
  { cm: 65, texto: "Arriba de la rodilla" },
];

/** Altura en la foto (desde arriba, en %) de un nivel de agua en cm. */
const arriba = (cm: number) => (PISO - cm * POR_CM) * 100;

function Resultado({ cm }: { cm: number }) {
  if (cm === 0) {
    return (
      <p className="m-0 text-[18px] leading-7 text-texto-suave">Suba la regla hasta donde llegó el agua la última vez.</p>
    );
  }
  if (cm > ALTO_COMPUERTA) {
    return (
      <>
        <p className="m-0 font-titulo text-[24px] leading-tight font-bold text-tinta">
          Con {cm} cm, el agua pasaría por encima.
        </p>
        <p className="m-0 mt-2 text-[17px] leading-7 text-texto-suave">
          La compuerta aguanta hasta {ALTO_COMPUERTA} cm. Escríbanos y vemos juntos qué le conviene.
        </p>
        <a
          href={conMensaje(WHATSAPP, `Hola, en mi calle el agua llega a unos ${cm} cm, ¿qué me recomiendan para que no se meta a mi casa?`)}
          target="_blank"
          rel="noopener"
          data-evento="toca_whatsapp"
          className={`${CLASE_BOTON} mt-5 w-full bg-verde! shadow-none hover:bg-[#23911f]! sm:w-auto`}
        >
          <IconoWhatsapp className="size-6" />
          Escribir por WhatsApp
        </a>
      </>
    );
  }
  const mini = cm <= ALTO_MINI;
  return (
    <>
      <p className="m-0 font-titulo text-[24px] leading-tight font-bold text-tinta">Con {cm} cm, la compuerta lo detiene.</p>
      <p className="m-0 mt-2 text-[17px] leading-7 text-texto-suave">
        {mini
          ? `Aguanta hasta ${ALTO_COMPUERTA} cm de agua. Si nunca le sube más de ${ALTO_MINI} cm, también le sirve la Mini Compuerta.`
          : `Aguanta hasta ${ALTO_COMPUERTA} cm de agua. Le quedan ${ALTO_COMPUERTA - cm} cm de sobra.`}
      </p>
      <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2">
        <Link href={FICHA_G} className={`${CLASE_BOTON} w-full sm:w-auto`}>
          Ver la compuerta
        </Link>
        {mini && (
          <Link href="/products/mini-compuerta" className={`${CLASE_ENLACE} text-marino`}>
            Ver la Mini Compuerta
          </Link>
        )}
      </div>
    </>
  );
}

export function NivelAgua({ titulo, bajada, fondo = "hoy" }: { titulo: ReactNode; bajada: string; fondo?: Fondo }) {
  const { oscuro } = disenoDe(fondo, "entrada");
  const [cm, setCm] = useState(0);
  const tocado = useRef(false);
  const regla = useRef<HTMLDivElement>(null);
  const arrastrando = useRef(false);

  // El agua sube una sola vez al cargar, hasta que la persona toca la regla.
  useEffect(() => {
    const quieto = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let cuadro = 0;
    const espera = window.setTimeout(() => {
      if (quieto) {
        if (!tocado.current) setCm(INICIAL);
        return;
      }
      const inicio = performance.now();
      const paso = (ahora: number) => {
        if (tocado.current) return;
        const t = Math.min(1, (ahora - inicio) / 1600);
        const suave = 1 - Math.pow(1 - t, 3);
        setCm(Math.round(INICIAL * suave));
        if (t < 1) cuadro = requestAnimationFrame(paso);
      };
      cuadro = requestAnimationFrame(paso);
    }, quieto ? 0 : 500);
    return () => {
      window.clearTimeout(espera);
      cancelAnimationFrame(cuadro);
    };
  }, []);

  const poner = useCallback((valor: number) => {
    tocado.current = true;
    setCm(Math.max(0, Math.min(MAXIMO, Math.round(valor))));
  }, []);

  const desdePuntero = (e: PointerEvent<HTMLDivElement>) => {
    const caja = regla.current?.getBoundingClientRect();
    if (!caja) return;
    const fraccion = (e.clientY - caja.top) / caja.height;
    poner((PISO - fraccion) / POR_CM);
  };

  const teclas = (e: KeyboardEvent<HTMLDivElement>) => {
    const cambios: Record<string, number> = { ArrowUp: 1, ArrowRight: 1, ArrowDown: -1, ArrowLeft: -1, PageUp: 10, PageDown: -10 };
    if (e.key in cambios) poner(cm + cambios[e.key]);
    else if (e.key === "Home") poner(0);
    else if (e.key === "End") poner(MAXIMO);
    else return;
    e.preventDefault();
  };

  const encima = cm > ALTO_COMPUERTA;
  const nivel = arriba(cm);
  const marcas = Array.from({ length: MAXIMO / 5 + 1 }, (_, i) => i * 5);

  return (
    <section aria-labelledby="g-entrada-titulo" className={`${claseSeccion(fondo, "entrada")} pt-6 pb-10 lg:pt-14 lg:pb-16`}>
      <Adornos fondo={fondo} parte="entrada" />
      <div className="marco-version grid items-center gap-x-14 gap-y-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div className="lg:col-start-1 lg:row-start-1 lg:self-end">
          <h1 id="g-entrada-titulo" className={`m-0 font-titulo text-[34px] leading-[1.08] font-extrabold tracking-[-0.01em] sm:text-[44px] lg:text-[54px] ${oscuro ? "text-white" : "text-marino-hondo"}`}>
            {titulo}
          </h1>
          <p className={`m-0 mt-3 max-w-[34ch] text-[18px] leading-7 lg:text-[20px] lg:leading-8 ${oscuro ? "text-white/85" : "text-texto-suave"}`}>{bajada}</p>
        </div>

        {/* Foto y regla. Van en la columna derecha en computadora y ocupan las dos filas. */}
        <div className="-mx-4 sm:mx-0 lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <div className="relative flex overflow-hidden bg-white sm:rounded-2xl sm:shadow-[0_24px_60px_-30px_rgba(8,62,114,0.55)]">
            <div className="relative aspect-[4/5] min-w-0 flex-1 sm:aspect-[4/3]">
              <Image
                src="/media/arcads/aprobadas/g20b-b1-portada79-despues-compuerta.webp"
                alt="Entrada de una casa con la compuerta colocada en la puerta"
                fill
                priority
                sizes="(min-width: 1024px) 680px, 100vw"
                className="object-cover object-[72%_50%] sm:object-center"
              />
              {/* El agua. */}
              <div
                aria-hidden="true"
                className="g-agua absolute inset-x-0 bottom-0"
                style={{ top: `${nivel}%`, opacity: cm === 0 ? 0 : 1 }}
              />
              {/* Hasta dónde aguanta. */}
              <div aria-hidden="true" className="absolute inset-x-0 border-t-2 border-dashed border-white/90" style={{ top: `${arriba(ALTO_COMPUERTA)}%` }}>
                <span className="absolute top-1 left-2 rounded-md bg-marino-hondo/85 px-2 py-0.5 text-[13px] font-semibold text-white sm:text-[14px]">
                  La compuerta aguanta hasta aquí
                </span>
              </div>
            </div>

            {/* Regla de nivel. Se arrastra con el dedo o el ratón, o con las flechas del teclado. */}
            <div
              ref={regla}
              role="slider"
              tabIndex={0}
              aria-label="Altura del agua en su calle"
              aria-valuemin={0}
              aria-valuemax={MAXIMO}
              aria-valuenow={cm}
              aria-valuetext={`${cm} centímetros`}
              aria-orientation="vertical"
              onKeyDown={teclas}
              onPointerDown={(e) => {
                arrastrando.current = true;
                e.currentTarget.setPointerCapture(e.pointerId);
                desdePuntero(e);
              }}
              onPointerMove={(e) => arrastrando.current && desdePuntero(e)}
              onPointerUp={() => (arrastrando.current = false)}
              onPointerCancel={() => (arrastrando.current = false)}
              className="relative w-[64px] shrink-0 cursor-ns-resize touch-none border-l border-linea bg-white select-none sm:w-[76px]"
            >
              <div aria-hidden="true" className="absolute inset-x-0 bottom-0 bg-niebla" style={{ top: `${PISO * 100}%` }} />
              {marcas.map((m) => (
                <div key={m} aria-hidden="true" className="absolute right-0 left-0 flex items-center" style={{ top: `${arriba(m)}%` }}>
                  <span className={`block h-[2px] bg-marino ${m % 10 === 0 ? "w-5" : "w-2.5"}`} />
                  {m % 10 === 0 && (
                    <span className="ml-1.5 -translate-y-px text-[12px] leading-none font-bold text-marino tabular-nums sm:text-[13px]">{m}</span>
                  )}
                </div>
              ))}
              {/* Agarradera con la medida. */}
              <div aria-hidden="true" className="absolute inset-x-1 -translate-y-1/2" style={{ top: `${nivel}%` }}>
                <div
                  className={`flex h-9 items-center justify-center rounded-lg text-[15px] font-bold text-white tabular-nums shadow-[0_6px_14px_-6px_rgba(12,30,51,0.7)] ${encima ? "bg-tinta" : "bg-boton"}`}
                >
                  {cm} cm
                </div>
              </div>
            </div>
          </div>

          <div className="mt-3 grid grid-cols-3 gap-2 px-4 sm:flex sm:flex-wrap sm:px-0" role="group" aria-label="Alturas comunes">
            {ATAJOS.map((a) => (
              <button
                key={a.cm}
                type="button"
                onClick={() => poner(a.cm)}
                aria-pressed={cm === a.cm}
                className="flex min-h-14 cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-marino/25 bg-white px-2 py-1.5 text-center leading-tight text-marino transition-colors hover:border-marino aria-pressed:border-marino aria-pressed:bg-marino aria-pressed:text-white sm:min-h-11 sm:flex-row sm:gap-1.5 sm:rounded-full sm:px-4"
              >
                <span className="text-[14px] font-semibold sm:text-[15px]">{a.texto}</span>
                <span className="text-[14px] font-bold tabular-nums sm:text-[15px]">{a.cm} cm</span>
              </button>
            ))}
          </div>
        </div>

        <div className="lg:col-start-1 lg:row-start-2 lg:self-start" aria-live="polite">
          <div className={`rounded-2xl border-l-[6px] bg-white p-5 sm:p-6 ${oscuro ? "border-boton" : "border-marino"}`}>
            <Resultado cm={cm} />
          </div>
        </div>
      </div>
    </section>
  );
}
