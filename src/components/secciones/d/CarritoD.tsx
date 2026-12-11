"use client";

// Carrito de D (dueño, 28-nov-2026; el de B, la hoja chica, queda solo para B):
//   - Al agregar (propuesta KD2): baja un aviso desde arriba con la foto, «Agregado al carrito» y dos botones, «Ver
//     carrito» y «Pagar». Se va solo a los 6 s (o con la ×); la persona sigue en la página.
//   - El carrito completo (propuesta KD1), al tocar «Ver carrito» o la bolsa de arriba: un panel que entra desde la
//     derecha, con cuánto falta para el envío gratis y su barra, los productos y el total con «Finalizar compra».
// El precio de verdad lo vuelve a calcular el servidor al pagar (/checkout).

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { enlaceArticulo } from "@/components/carrito/catalogo";
import { avisoExistencias, cambiar, quitar, ultimoAgregado, useCarrito, type LineaCompleta } from "@/components/carrito/estado";
import { useAparecer } from "@/components/encabezado/useAparecer";
import { pesos } from "../landing/datos";
import { IconoTache } from "../landing/piezas";
import { BOTON_D } from "./comun";

const NAVY = "#0b2545";
const ENVIO_GRATIS_DESDE = 499;

function Palomita({ className = "size-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  );
}

function Foto({ a, tam }: { a: LineaCompleta["articulo"]; tam: string }) {
  return <span className={`relative block shrink-0 overflow-hidden rounded-lg bg-[#f4f6f8] ${tam}`}>{a.imagen && <Image src={a.imagen.src} alt={a.imagen.alt} fill sizes="80px" className="object-cover" />}</span>;
}

/** KD2: el aviso de arriba tras agregar. */
export function AvisoAgregadoD({ cerrar, verCarrito }: { cerrar: () => void; verCarrito: () => void }) {
  const visible = useAparecer();
  const { lineas } = useCarrito();
  const router = useRouter();
  const id = ultimoAgregado();
  const linea = lineas.find((l) => l.articulo.id === id) ?? lineas[0];
  // Se va solo a los 6 s; si el dedo o el ratón está encima, espera.
  const [encima, setEncima] = useState(false);
  useEffect(() => {
    if (encima) return;
    const t = setTimeout(cerrar, 6000);
    return () => clearTimeout(t);
  }, [cerrar, encima]);
  if (!linea) return null;
  const a = linea.articulo;
  return (
    <div
      role="status"
      aria-live="polite"
      onPointerEnter={() => setEncima(true)}
      onPointerLeave={() => setEncima(false)}
      className={`version fixed inset-x-3 top-3 z-50 mx-auto max-w-[460px] rounded-xl border border-[#dde2e8] bg-white p-3 text-[#1f2a37] shadow-[0_18px_40px_-12px_rgba(11,37,69,0.45)] transition-[transform,opacity] duration-300 ${visible ? "translate-y-0 opacity-100" : "-translate-y-6 opacity-0"}`}
    >
      <div className="flex items-center gap-2">
        <p className="m-0 flex flex-1 items-center gap-2 text-[16px] font-bold text-[#15803d]">
          <Palomita /> Agregado al carrito
        </p>
        <button type="button" onClick={cerrar} aria-label="Cerrar el aviso" className="flex size-10 cursor-pointer items-center justify-center rounded-full hover:bg-[#f4f6f8]">
          <IconoTache className="size-5" />
        </button>
      </div>
      <div className="mt-1 flex items-center gap-3">
        <Foto a={a} tam="size-16" />
        <span className="min-w-0">
          <span className="block font-titulo text-[16px] leading-tight font-semibold" style={{ color: NAVY }}>
            {a.titulo}
          </span>
          {a.opcion && <span className="block text-[14px] text-[#4a5568]">{a.opcion}</span>}
          <span className="block text-[16px] font-bold" style={{ color: NAVY }}>
            {pesos(a.precio)}
          </span>
        </span>
      </div>
      <div className="mt-3 grid grid-cols-2 gap-2">
        <button type="button" onClick={verCarrito} className="flex min-h-12 cursor-pointer items-center justify-center rounded-lg border-2 text-[16px] font-semibold" style={{ borderColor: NAVY, color: NAVY }}>
          Ver carrito
        </button>
        <button
          type="button"
          data-evento="va_a_pagar"
          onClick={() => {
            cerrar();
            router.push("/checkout");
          }}
          className="flex min-h-12 cursor-pointer items-center justify-center rounded-lg bg-boton text-[16px] font-semibold text-white hover:bg-boton-encima"
        >
          Pagar
        </button>
      </div>
    </div>
  );
}

function LineaD({ linea, cerrar }: { linea: LineaCompleta; cerrar: () => void }) {
  const { articulo: a, cantidad } = linea;
  const [aviso, setAviso] = useState<string | null>(null);
  const poner = (n: number) => {
    const { tope } = cambiar(a.id, n);
    setAviso(tope === null ? null : avisoExistencias(tope));
  };
  const boton = "flex size-10 cursor-pointer items-center justify-center text-[20px] font-bold";
  return (
    <li className="py-4">
      <div className="flex gap-3">
        <a href={enlaceArticulo(a)} onClick={cerrar} tabIndex={-1}>
          <Foto a={a} tam="size-[72px]" />
        </a>
        <div className="min-w-0 flex-1">
          <a href={enlaceArticulo(a)} onClick={cerrar} className="block font-titulo text-[16px] leading-tight font-semibold" style={{ color: NAVY }}>
            {a.titulo}
          </a>
          {a.opcion && <p className="m-0 text-[14px] text-[#4a5568]">{a.opcion}</p>}
          <div className="mt-2 flex items-center justify-between gap-2">
            <span className="inline-flex items-center rounded-lg border-2 border-[#c9d1db]" style={{ color: NAVY }}>
              <button type="button" onClick={() => poner(cantidad - 1)} aria-label={`Una pieza menos de ${a.titulo}`} className={boton}>
                −
              </button>
              <span className="w-7 text-center text-[17px] font-bold tabular-nums" aria-live="polite">
                {cantidad}
              </span>
              <button type="button" onClick={() => poner(cantidad + 1)} aria-label={`Una pieza más de ${a.titulo}`} className={boton}>
                +
              </button>
            </span>
            <span className="text-right">
              {a.precioAntes && <s className="block text-[13px] text-[#4a5568]">{pesos(a.precioAntes * cantidad)}</s>}
              <strong className="text-[17px]" style={{ color: NAVY }}>
                {pesos(a.precio * cantidad)}
              </strong>
            </span>
          </div>
          <button type="button" onClick={() => quitar(a.id)} className="mt-1 min-h-9 cursor-pointer text-[14px] font-semibold text-[#4a5568] underline underline-offset-2">
            Quitar
          </button>
          {aviso && <p className="m-0 mt-1 text-[14px] font-semibold text-[#b42318]">{aviso}</p>}
        </div>
      </div>
    </li>
  );
}

/** KD1: el carrito completo, desde la derecha. */
/** textoVacio: el botón del carrito vacío (B «Proteger ahora»; C pasa el suyo, «Evite inundaciones»). */
export function PanelCarritoD({ cerrar, textoVacio = "Proteger ahora" }: { cerrar: () => void; textoVacio?: string }) {
  const visible = useAparecer();
  const { lineas, piezas, total } = useCarrito();
  const router = useRouter();
  const equis = useRef<HTMLButtonElement>(null);
  const vacio = lineas.length === 0;
  const falta = Math.max(0, ENVIO_GRATIS_DESDE - total);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    equis.current?.focus({ preventScroll: true });
    const tecla = (e: KeyboardEvent) => e.key === "Escape" && cerrar();
    window.addEventListener("keydown", tecla);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", tecla);
    };
  }, [cerrar]);

  return (
    <div role="dialog" aria-modal="true" aria-label="Su carrito" className="version fixed inset-0 z-50">
      <button type="button" tabIndex={-1} aria-label="Cerrar" onClick={cerrar} className={`absolute inset-0 bg-[#0b2545]/55 transition-opacity duration-300 ${visible ? "opacity-100" : "opacity-0"}`} />
      <div
        className={`absolute inset-y-0 right-0 flex w-[88%] max-w-[440px] flex-col bg-white pb-[env(safe-area-inset-bottom)] text-[#1f2a37] shadow-[-12px_0_40px_-12px_rgba(11,37,69,0.5)] transition-transform duration-300 ease-[cubic-bezier(0.2,0.7,0.1,1)] will-change-transform ${visible ? "translate-x-0" : "translate-x-full"}`}
      >
        <div className="flex items-center gap-2 py-2 pr-2 pl-4 text-white" style={{ background: NAVY }}>
          <p className="m-0 flex-1 font-titulo text-[20px] font-semibold">Su carrito{piezas > 0 ? ` (${piezas})` : ""}</p>
          <button ref={equis} type="button" onClick={cerrar} aria-label="Cerrar el carrito" className="flex size-11 cursor-pointer items-center justify-center rounded-full hover:bg-white/10">
            <IconoTache className="size-6" />
          </button>
        </div>
        {!vacio && (
          <div className="bg-[#e3f5e8] px-4 py-2.5 text-[15px] font-semibold text-[#15803d]">
            {falta === 0 ? "¡Su envío es gratis!" : `Le faltan ${pesos(falta)} para el envío gratis`}
            <span className="mt-1.5 block h-2 overflow-hidden rounded-full bg-[#15803d]/20">
              <span className="block h-full rounded-full bg-[#15803d]" style={{ width: `${Math.min(100, (total / ENVIO_GRATIS_DESDE) * 100)}%` }} />
            </span>
          </div>
        )}
        {vacio ? (
          <div className="grid gap-4 p-5 text-center">
            <p className="m-0 text-[17px]">Su carrito está vacío.</p>
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- EnlacesVersion le pone la dirección de la versión */}
            <a href="/products/compuerta-anti-inundaciones" onClick={cerrar} className={BOTON_D}>
              {textoVacio}
            </a>
          </div>
        ) : (
          <>
            <ul className="m-0 min-h-0 flex-1 list-none divide-y divide-[#dde2e8] overflow-y-auto overscroll-contain px-4">
              {lineas.map((l) => (
                <LineaD key={l.articulo.id} linea={l} cerrar={cerrar} />
              ))}
            </ul>
            <div className="border-t border-[#dde2e8] p-4">
              <p className="m-0 flex items-baseline justify-between">
                <span className="text-[16px]">Subtotal</span>
                <strong className="font-titulo text-[26px]" style={{ color: NAVY }}>
                  {pesos(total)}
                </strong>
              </p>
              <p className="m-0 text-[13px] text-[#4a5568]">IVA incluido. Hasta 6 meses sin intereses en las compuertas estándar.</p>
              <button
                type="button"
                name="checkout"
                data-evento="va_a_pagar"
                onClick={() => {
                  cerrar();
                  router.push("/checkout");
                }}
                className={`${BOTON_D} mt-3 sm:w-full`}
              >
                Finalizar compra
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
