"use client";

// La compra de la ficha de C (dueño, 7-dic-2026: revisión de portada y ficha, C1-P2; docs/revision-portada-y-ficha.md).
// Desde que abre la página se ven el precio grande con el de antes tachado y el porcentaje, los meses sin intereses con
// el pago de cada mes, el envío y la fecha de llegada (lo manda la ficha en «entrega»). Abajo, «Elija su tamaño» con
// «¿Cómo medir?» al lado (la ventana con el video «Dónde medir», la de B), los botones de tamaño y «Añadir al carrito»
// siempre a la vista: si lo toca sin tamaño, los tamaños se marcan y le pide elegir uno. Al elegir, el precio de arriba
// cambia al de ese tamaño. Con «barra», en el celular sale una barra fija con el precio, «Elegir mi tamaño» y WhatsApp
// cuando el botón principal ya quedó arriba (la persona bajó más allá de él).

import { useEffect, useRef, useState, type ReactNode } from "react";
import { abrirCarrito, agregar, avisoExistencias } from "@/components/carrito/estado";
import { ComoMedir } from "../landing/ComoMedir";
import type { TextosComoMedir } from "../landing/textos";
import { IconoWhatsapp } from "../landing/piezas";
import { BOTON_C } from "./comun";
import type { TamanoC } from "./ElegirTamanoC";

export type TextosCompraC = {
  desde: string;
  /** «6 meses sin intereses de {mensual}»; vacío lo quita (productos sin meses). */
  meses: string;
  pregunta: string;
  comoMedir: string;
  elegida: string;
  anadir: string;
  agotado: string;
  falta: string;
  masAncha: string;
  masAngosta: string;
  masAngostaEnlace: string;
  barraElegir: string;
  barraWhatsapp: string;
  comoMedirVentana: TextosComoMedir;
};

const pesos = (n: number) => `$${n.toLocaleString("en-US", { maximumFractionDigits: 0 })}`;
/** El pago de cada mes: «$916.67» (con centavos solo si no es exacto). */
const mensualidad = (precio: number, meses = 6) => {
  const m = precio / meses;
  return Number.isInteger(m) ? pesos(m) : `$${m.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
};
const rango = (m: string) => {
  const r = m.match(/(\d+)\D+(\d+)/);
  return r ? ([Number(r[1]), Number(r[2])] as const) : null;
};

function Palomita() {
  return (
    <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  );
}

export function CompraC({
  tamanos,
  textos,
  enlaceMasAncha,
  enlaceAngosta,
  whatsapp,
  barra = false,
  entrega,
  despues,
}: {
  tamanos: TamanoC[];
  textos: TextosCompraC;
  /** WhatsApp para entradas más anchas que el tamaño más grande. */
  enlaceMasAncha?: string;
  /** WhatsApp para entradas más angostas que el tamaño más chico. */
  enlaceAngosta?: string;
  /** WhatsApp de la barra fija (con su mensaje ya escrito). */
  whatsapp?: string;
  barra?: boolean;
  /** Lo que va debajo del precio: el envío y la fecha de llegada. */
  entrega?: ReactNode;
  /** Lo que va debajo del botón: WhatsApp, garantía y pago seguro. */
  despues?: ReactNode;
}) {
  const [elegido, setElegido] = useState<number | undefined>(tamanos.length === 1 ? tamanos[0].id : undefined);
  const [falta, setFalta] = useState(false);
  const [aviso, setAviso] = useState("");
  const [verBarra, setVerBarra] = useState(false);
  const caja = useRef<HTMLDivElement>(null);
  const boton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!barra) return;
    let pendiente = 0;
    const revisar = () => {
      pendiente = 0;
      const r = boton.current?.getBoundingClientRect();
      if (r) setVerBarra(r.bottom < 0);
    };
    const alMover = () => {
      if (!pendiente) pendiente = requestAnimationFrame(revisar);
    };
    revisar();
    window.addEventListener("scroll", alMover, { passive: true });
    window.addEventListener("resize", alMover);
    return () => {
      cancelAnimationFrame(pendiente);
      window.removeEventListener("scroll", alMover);
      window.removeEventListener("resize", alMover);
    };
  }, [barra]);

  if (!tamanos.length) return null;
  const t = tamanos.find((x) => x.id === elegido);
  const base = tamanos.reduce((m, x) => (x.precio < m.precio ? x : m), tamanos[0]);
  const visto = t ?? base;
  const variosPrecios = new Set(tamanos.map((x) => x.precio)).size > 1;
  const conMedidas = tamanos.length > 1 && tamanos.every((x) => rango(x.medidas));
  const antes = visto.precioAntes && visto.precioAntes > visto.precio ? visto.precioAntes : null;

  const irATamanos = () => caja.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  const elegir = (id: number) => {
    setElegido(id);
    setFalta(false);
    setAviso("");
  };
  const anadir = () => {
    if (!t) {
      setFalta(true);
      irATamanos();
      return;
    }
    if (t.existencias === 0) return;
    const r = agregar(t.id, 1);
    setAviso(r.tope !== null ? avisoExistencias(r.tope) : "");
    abrirCarrito({ anadido: true });
  };

  return (
    <div className="text-(--c-tinta)">
      <div className="mt-4">
        {!t && variosPrecios && <p className="m-0 text-[17px] font-semibold text-(--c-suave)">{textos.desde}</p>}
        <p className="m-0 flex flex-wrap items-center gap-x-3 gap-y-1.5" aria-live="polite">
          <span className="font-titulo text-[42px] leading-none font-semibold text-(--c-titulo)">{pesos(visto.precio)}</span>
          {antes && <s className="text-[21px] text-(--c-suave)">{pesos(antes)}</s>}
          {antes && <span className="rounded-full bg-[#e3f5e8] px-3 py-1 text-[17px] font-bold text-[#14632f]">-{Math.round(((antes - visto.precio) / antes) * 100)}%</span>}
        </p>
        {textos.meses && <p className="m-0 mt-2.5 text-[18px] leading-snug font-semibold text-[#14632f]">{textos.meses.replace("{mensual}", mensualidad(visto.precio))}</p>}
      </div>
      {entrega}

      <div id="comprar" className="mt-4 scroll-mt-28 rounded-3xl bg-(--c-fondo) p-4 md:mt-5 md:p-5">
        {tamanos.length > 1 && (
          <div ref={caja} id="tamanos" className="scroll-mt-32">
            <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
              <p className="m-0 font-titulo text-[21px] leading-snug font-medium">{textos.pregunta}</p>
              {conMedidas && textos.comoMedir && (
                <ComoMedir
                  texto={textos.comoMedir}
                  tamanos={tamanos.map((x) => ({ nombre: x.nombre, medidas: x.medidas }))}
                  textos={textos.comoMedirVentana}
                  iconoVideo
                  className="inline-flex min-h-11 cursor-pointer items-center text-[17px] font-semibold text-(--c-tinta) underline decoration-boton decoration-[3px] underline-offset-4"
                />
              )}
            </div>
            {falta && (
              <p role="alert" className="m-0 mt-2 rounded-xl bg-[#fff1e0] px-3.5 py-2.5 text-[18px] font-bold text-[#9a4a00]">
                {textos.falta}
              </p>
            )}
            <div className={`mt-3 grid grid-cols-2 gap-2.5 rounded-2xl transition-shadow ${falta ? "p-1.5 ring-4 ring-boton" : ""}`} role="group" aria-label={textos.pregunta}>
              {tamanos.map((x, k) => {
                const si = x.id === elegido;
                const agotado = x.existencias === 0;
                // El último suelto va al centro (el cuadro de WhatsApp va abajo, a lo ancho).
                const solo = k === tamanos.length - 1 && tamanos.length % 2 === 1;
                return (
                  <button
                    key={x.id}
                    type="button"
                    disabled={agotado}
                    aria-pressed={si}
                    onClick={() => elegir(x.id)}
                    data-evento="elige_tamano"
                    className={`relative flex min-h-[62px] cursor-pointer md:min-h-[72px] flex-col items-center justify-center rounded-xl border-2 px-2 py-2 text-center transition-colors disabled:cursor-not-allowed disabled:opacity-45 ${solo ? "col-span-2 mx-auto w-[calc(50%-5px)]" : ""} ${si ? "border-boton bg-[#fff6e8]" : "border-(--c-linea-media) bg-white hover:border-(--c-linea-fuerte)"}`}
                  >
                    {si && (
                      <span className="absolute -top-2 -right-2 flex size-6 items-center justify-center rounded-full bg-boton text-white" aria-hidden="true">
                        <Palomita />
                      </span>
                    )}
                    <span className="font-titulo text-[20px] leading-tight font-bold">{conMedidas ? x.medidas : x.nombre}</span>
                    {conMedidas && <span className="text-[15px] leading-tight text-(--c-suave)">{x.nombre}</span>}
                    {agotado && <span className="text-[15px] font-semibold">{textos.agotado}</span>}
                  </button>
                );
              })}
              {conMedidas && enlaceMasAncha && textos.masAncha && (
                <a
                  href={enlaceMasAncha}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-evento="toca_whatsapp"
                  className="col-span-2 flex items-center gap-3 rounded-xl border-2 border-dashed border-[#1a7f37] bg-white px-3 py-2.5 text-left text-[#14632f]"
                >
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#e3f5e8]">
                    <IconoWhatsapp className="size-7" />
                  </span>
                  <span className="text-[16.5px] leading-snug font-semibold">{textos.masAncha}</span>
                </a>
              )}
            </div>
            {conMedidas && enlaceAngosta && textos.masAngosta && (
              <p className="m-0 mt-3 text-[16px] text-(--c-suave)">
                {textos.masAngosta.replace("{desde}", String(rango(tamanos[0].medidas)?.[0] ?? ""))}{" "}
                <a href={enlaceAngosta} target="_blank" rel="noopener noreferrer" data-evento="toca_whatsapp" className="font-semibold text-(--c-tinta) underline underline-offset-2">
                  {textos.masAngostaEnlace}
                </a>
              </p>
            )}
          </div>
        )}
        {t && tamanos.length > 1 && (
          <p className="m-0 mt-4 text-[17px] text-[#14532d]" role="status">
            {textos.elegida} <strong>{t.nombre}</strong>
            {t.medidas ? ` de ${t.medidas}` : ""}
          </p>
        )}
        <button ref={boton} type="button" onClick={anadir} disabled={t?.existencias === 0} data-evento="anadir_carrito" className={`${BOTON_C} mt-4 sm:w-full`}>
          {textos.anadir}
        </button>
        {aviso && <p className="m-0 mt-2 text-[16px] font-semibold text-[#b42318]">{aviso}</p>}
      </div>
      {despues}

      {barra && (
        <div
          aria-hidden={!verBarra}
          inert={!verBarra}
          className={`fixed inset-x-0 bottom-0 z-40 border-t border-(--c-linea) bg-white pb-[env(safe-area-inset-bottom)] shadow-[0_-6px_18px_-12px_rgba(15,39,71,0.45)] transition-[transform,visibility] duration-300 will-change-transform lg:hidden ${verBarra ? "visible translate-y-0" : "invisible translate-y-full"}`}
        >
          <div className="marco-version flex items-center gap-2.5 py-2.5">
            <p className="m-0 flex flex-col leading-tight text-(--c-tinta)">
              {!t && variosPrecios && <span className="text-[14px] text-(--c-suave)">{textos.desde}</span>}
              <span className="font-titulo text-[24px] leading-[1.1] font-bold">{pesos(visto.precio)}</span>
              {antes && <s className="text-[14px] text-(--c-suave)">{pesos(antes)}</s>}
            </p>
            <button
              type="button"
              onClick={t ? anadir : irATamanos}
              disabled={t?.existencias === 0}
              data-evento={t ? "anadir_carrito" : "boton_barra"}
              className="inline-flex min-h-[52px] flex-1 cursor-pointer items-center justify-center rounded-2xl bg-boton px-3 text-center font-titulo text-[18px] leading-tight font-medium whitespace-nowrap text-white transition-colors hover:bg-boton-encima active:translate-y-px disabled:cursor-not-allowed disabled:opacity-50"
            >
              {t ? textos.anadir : textos.barraElegir}
            </button>
            {whatsapp && (
              <a
                href={whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                data-evento="toca_whatsapp"
                aria-label={textos.barraWhatsapp}
                className="flex size-[52px] shrink-0 items-center justify-center rounded-2xl bg-[#1a7f37] text-white"
              >
                <IconoWhatsapp className="size-7" />
              </a>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
