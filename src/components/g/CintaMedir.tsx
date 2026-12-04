"use client";

// Cuadro de compra de la ficha G. El tamaño se elige con una cinta de medir: el cliente escribe o arrastra el ancho de
// su puerta y la cinta marca su tamaño. Los tramos de la cinta también son botones (se puede tocar el tamaño directo).
// La opción sencilla («botones», config.ts) quita la cinta y deja solo los botones de tamaño.
//
// Si la puerta es más angosta que el tamaño más chico o más ancha que el más grande, lo dice y manda a WhatsApp o a la
// compuerta hecha a la medida. El precio sale del catálogo; el de verdad lo vuelve a calcular el servidor al pagar.

import Link from "next/link";
import { useId, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { conMensaje, type Tamano } from "@/components/secciones/landing/datos";
import { agregarElegido, elegir, useElegido } from "@/components/secciones/landing/eleccion";
import { CLASE_BOTON, CLASE_ENLACE, IconoWhatsapp } from "@/components/secciones/landing/piezas";
import { WHATSAPP, type Selector } from "./config";

type Tramo = Tamano & { de: number; a: number };

/** Lo que muestra la cinta, en cm. */
const INICIO = 60;
const FIN = 130;
const posicion = (cm: number) => ((cm - INICIO) / (FIN - INICIO)) * 100;

function tramos(tamanos: Tamano[]): Tramo[] {
  return tamanos.flatMap((t) => {
    const m = t.medidas.match(/(\d+)\D+(\d+)/);
    return m ? [{ ...t, de: Number(m[1]), a: Number(m[2]) }] : [];
  });
}

/** Tamaño para un ancho. Los tramos van seguidos (69–78, 79–90…): cuenta desde dónde empieza cada uno. */
function tramoPara(lista: Tramo[], cm: number): Tramo | null {
  if (cm < lista[0].de || cm > lista[lista.length - 1].a + 0.99) return null;
  return [...lista].reverse().find((t) => cm >= t.de) ?? null;
}

export function CintaMedir({ tamanos, selector, mensajeWhatsapp }: { tamanos: Tamano[]; selector: Selector; mensajeWhatsapp: string }) {
  const lista = tramos(tamanos);
  const elegido = useElegido();
  const [cm, setCm] = useState<number | null>(null);
  const [escrito, setEscrito] = useState("");
  const [aviso, setAviso] = useState("");
  const cinta = useRef<HTMLDivElement>(null);
  const campo = useRef<HTMLInputElement>(null);
  const arrastrando = useRef(false);
  const idCampo = useId();
  const idAyuda = useId();

  const tramo = lista.find((t) => t.id === elegido) ?? null;
  const menor = lista[0]?.de ?? 0;
  const mayor = lista[lista.length - 1]?.a ?? 0;
  const fuera = cm !== null && (cm < menor || cm > mayor + 0.99);

  const ponerCm = (valor: number, desdeCampo = false) => {
    const redondo = Math.round(valor * 2) / 2;
    setAviso("");
    setCm(redondo);
    if (!desdeCampo) setEscrito(String(redondo));
    const t = tramoPara(lista, redondo);
    if (t) elegir(t.id);
  };

  const desdePuntero = (e: PointerEvent<HTMLDivElement>) => {
    const caja = cinta.current?.getBoundingClientRect();
    if (!caja) return;
    const f = Math.max(0, Math.min(1, (e.clientX - caja.left) / caja.width));
    ponerCm(Math.round(INICIO + f * (FIN - INICIO)));
  };

  const teclas = (e: KeyboardEvent<HTMLDivElement>) => {
    const base = cm ?? 85;
    const cambios: Record<string, number> = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1, PageUp: 10, PageDown: -10 };
    if (!(e.key in cambios)) return;
    e.preventDefault();
    ponerCm(Math.max(INICIO, Math.min(FIN, base + cambios[e.key])));
  };

  const comprar = () => {
    if (!tramo) {
      setAviso("Escriba el ancho de su puerta o toque su tamaño.");
      campo.current?.focus();
      return;
    }
    setAviso(agregarElegido(tramo.id) ?? "");
  };

  const marcas = Array.from({ length: FIN - INICIO + 1 }, (_, i) => INICIO + i);
  const enlaceWhatsapp = conMensaje(
    WHATSAPP,
    cm !== null ? `Hola, mi puerta mide ${cm} cm de ancho, ¿qué tamaño de compuerta me queda?` : mensajeWhatsapp,
  );

  return (
    <div>
      {selector === "cinta" && (
        <div>
          <label htmlFor={idCampo} className="block font-titulo text-[20px] leading-tight font-bold text-tinta">
            ¿Cuánto mide su puerta de ancho?
          </label>
          <p id={idAyuda} className="m-0 mt-1 text-[16px] leading-6 text-texto-suave">
            Mida por dentro del marco, de un lado al otro, donde va a ir la compuerta.
          </p>
          <div className="mt-3 flex items-center gap-3">
            <div className="relative w-[150px]">
              <input
                ref={campo}
                id={idCampo}
                aria-describedby={idAyuda}
                type="number"
                inputMode="decimal"
                min={30}
                max={300}
                step={0.5}
                placeholder="Ej. 87"
                value={escrito}
                onChange={(e) => {
                  setEscrito(e.target.value);
                  const n = Number(e.target.value);
                  if (e.target.value && Number.isFinite(n) && n > 0) ponerCm(n, true);
                  else setCm(null);
                }}
                className="h-14 w-full rounded-xl border-2 border-linea bg-white pr-12 pl-4 font-titulo text-[24px] font-bold text-tinta tabular-nums placeholder:font-normal placeholder:text-texto-suave/60 focus:border-marino"
              />
              <span aria-hidden="true" className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-[18px] font-semibold text-texto-suave">
                cm
              </span>
            </div>
            <p className="m-0 text-[15px] leading-5 text-texto-suave">o arrastre la cinta</p>
          </div>

          {/* La cinta. */}
          <div className="relative mt-5 select-none">
            {/* Tramos de tamaño encima de la cinta. */}
            <div role="radiogroup" aria-label="Tamaño" id="tamanos" className="relative h-14">
              {lista.map((t) => {
                const activo = t.id === elegido;
                return (
                  <button
                    key={t.id}
                    type="button"
                    role="radio"
                    aria-checked={activo}
                    aria-label={`${t.nombre}, de ${t.de} a ${t.a} cm`}
                    onClick={() => {
                      elegir(t.id);
                      setAviso("");
                      setCm(null);
                      setEscrito("");
                    }}
                    className={`absolute top-0 bottom-1 flex cursor-pointer flex-col items-center justify-center overflow-hidden rounded-t-lg border-x border-white px-0.5 text-center leading-none transition-colors ${
                      activo ? "bg-marino text-white" : "bg-niebla text-marino hover:bg-linea"
                    }`}
                    style={{ left: `${posicion(t.de)}%`, width: `${posicion(t.a + 1) - posicion(t.de)}%` }}
                  >
                    <span className="text-[12px] font-bold sm:text-[13px]">{t.nombre.replace("Extra ", "X")}</span>
                  </button>
                );
              })}
            </div>
            <div
              ref={cinta}
              role="slider"
              tabIndex={0}
              aria-label="Ancho de su puerta en la cinta"
              aria-valuemin={INICIO}
              aria-valuemax={FIN}
              aria-valuenow={cm ?? undefined}
              aria-valuetext={cm !== null ? `${cm} centímetros` : "Sin medida"}
              onKeyDown={teclas}
              onPointerDown={(e) => {
                arrastrando.current = true;
                e.currentTarget.setPointerCapture(e.pointerId);
                desdePuntero(e);
              }}
              onPointerMove={(e) => arrastrando.current && desdePuntero(e)}
              onPointerUp={() => (arrastrando.current = false)}
              onPointerCancel={() => (arrastrando.current = false)}
              className="g-cinta relative h-16 cursor-ew-resize touch-none rounded-sm"
            >
              <svg aria-hidden="true" className="absolute inset-0 size-full" preserveAspectRatio="none" viewBox={`0 0 ${FIN - INICIO} 64`}>
                {marcas.map((m) => {
                  const x = m - INICIO;
                  const largo = m % 10 === 0 ? 30 : m % 5 === 0 ? 20 : 11;
                  return <line key={m} x1={x} x2={x} y1={0} y2={largo} stroke="#0c1e33" strokeWidth={m % 10 === 0 ? 0.28 : 0.16} vectorEffect="non-scaling-stroke" />;
                })}
              </svg>
              {marcas
                .filter((m) => m % 10 === 0)
                .map((m) => (
                  <span
                    key={m}
                    aria-hidden="true"
                    className="absolute bottom-1.5 -translate-x-1/2 text-[12px] font-bold text-tinta tabular-nums sm:text-[13px]"
                    style={{ left: `${posicion(m)}%` }}
                  >
                    {m}
                  </span>
                ))}
              {cm !== null && cm >= INICIO && cm <= FIN && (
                <div aria-hidden="true" className="pointer-events-none absolute -top-2 -bottom-2 w-[3px] -translate-x-1/2 rounded-full bg-marino-hondo" style={{ left: `${posicion(cm)}%` }}>
                  <span className="absolute -bottom-7 left-1/2 -translate-x-1/2 rounded-md bg-marino-hondo px-1.5 py-0.5 text-[13px] font-bold whitespace-nowrap text-white tabular-nums">
                    {cm} cm
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {selector === "botones" && (
        <fieldset className="m-0 border-0 p-0">
          <legend className="font-titulo text-[20px] leading-tight font-bold text-tinta">Elija el ancho de su puerta</legend>
          <div role="radiogroup" aria-label="Tamaño" id="tamanos" className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
            {lista.map((t) => {
              const activo = t.id === elegido;
              return (
                <button
                  key={t.id}
                  type="button"
                  role="radio"
                  aria-checked={activo}
                  onClick={() => {
                    elegir(t.id);
                    setAviso("");
                  }}
                  className={`flex min-h-16 cursor-pointer flex-col items-start justify-center rounded-xl border-2 px-3 py-2 text-left transition-colors ${
                    activo ? "border-marino bg-marino text-white" : "border-linea bg-white text-tinta hover:border-marino"
                  }`}
                >
                  <span className="text-[16px] font-bold">{t.nombre}</span>
                  <span className={`text-[15px] ${activo ? "text-white/85" : "text-texto-suave"}`}>
                    {t.de} a {t.a} cm
                  </span>
                </button>
              );
            })}
          </div>
        </fieldset>
      )}

      {/* Lo que resultó. */}
      <div aria-live="polite" className={`min-h-[52px] ${selector === "cinta" ? "mt-9" : "mt-4"}`}>
        {fuera && cm !== null && cm < menor && (
          <p className="m-0 text-[17px] leading-6 text-tinta">
            Su puerta es más angosta que nuestro tamaño más chico, de {menor} cm.{" "}
            <a href={enlaceWhatsapp} target="_blank" rel="noopener" data-evento="toca_whatsapp" className="font-semibold text-marino underline underline-offset-4">
              Escríbanos y le decimos qué hacer.
            </a>
          </p>
        )}
        {fuera && cm !== null && cm > mayor && (
          <p className="m-0 text-[17px] leading-6 text-tinta">
            Para puertas de más de {mayor} cm se la hacemos a la medida.{" "}
            <Link href="/products/compuerta-anti-inundaciones-hecha-a-la-medida" className="font-semibold text-marino underline underline-offset-4">
              Ver la compuerta hecha a la medida
            </Link>
          </p>
        )}
        {!fuera && tramo && (
          <p className="m-0 text-[17px] leading-6 text-tinta">
            Su tamaño es <strong className="font-bold">{tramo.nombre}</strong>, para puertas de {tramo.de} a {tramo.a} cm.
            {tramo.existencias === 0 && <span className="mt-1 block font-semibold text-[#b42318]">Este tamaño está agotado por ahora.</span>}
          </p>
        )}
      </div>

      <button
        type="button"
        onClick={comprar}
        disabled={tramo?.existencias === 0}
        data-evento="agrega_carrito"
        id="g-comprar"
        className={`${CLASE_BOTON} mt-3 w-full text-[19px] font-bold`}
      >
        Agregar al carrito
      </button>
      {aviso && (
        <p role="alert" className="m-0 mt-2 text-[16px] font-semibold text-[#b42318]">
          {aviso}
        </p>
      )}
      <a href={enlaceWhatsapp} target="_blank" rel="noopener" data-evento="toca_whatsapp" className={`${CLASE_ENLACE} mt-2 text-[#1d7f1b]`}>
        <IconoWhatsapp className="size-6" />
        ¿Dudas? Escríbanos por WhatsApp
      </a>
    </div>
  );
}
