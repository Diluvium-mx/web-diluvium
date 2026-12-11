"use client";

// Carrito de C (dueño, 28-nov-2026: propuesta KC1; el de B, la hoja chica, queda solo para B). Una hoja grande que sube
// desde abajo y tapa casi toda la pantalla, para 40 a 60 años: «Su carrito» con el ícono del carrito, cada producto con
// su foto y letra grande, los botones de menos y más de 48 px, el total enorme, «Pagar» naranja de 60 px y debajo
// WhatsApp por si tiene dudas. Se cierra con la × (o tocando fuera, o con Esc). Tras agregar, una palomita verde
// confirma «Se agregó a su carrito». El precio de verdad lo vuelve a calcular el servidor al pagar (/checkout).

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { enlaceArticulo } from "@/components/carrito/catalogo";
import { avisoExistencias, cambiar, quitar, useCarrito, type LineaCompleta } from "@/components/carrito/estado";
import { IconoBolsa } from "@/components/comunes/Iconos";
import { useAparecer } from "@/components/encabezado/useAparecer";
import { conMensaje, pesos } from "../landing/datos";
import { IconoTache, IconoWhatsapp } from "../landing/piezas";
import { BOTON_C, BOTON_WHATSAPP_C, PalomitaC } from "./comun";

const ENVIO_GRATIS_DESDE = 499;

function LineaC({ linea, cerrar }: { linea: LineaCompleta; cerrar: () => void }) {
  const { articulo: a, cantidad } = linea;
  const [aviso, setAviso] = useState<string | null>(null);
  const poner = (n: number) => {
    const { tope } = cambiar(a.id, n);
    setAviso(tope === null ? null : avisoExistencias(tope));
  };
  const boton = "flex size-12 cursor-pointer items-center justify-center rounded-full border-2 border-(--c-linea-fuerte) bg-white text-[24px] font-bold text-(--c-tinta)";
  return (
    <li className="py-4">
      <div className="flex items-center gap-4">
        {/* Enlace normal: EnlacesVersion le pone la dirección de la versión. */}
        <a href={enlaceArticulo(a)} onClick={cerrar} tabIndex={-1} className="relative size-20 shrink-0 overflow-hidden rounded-2xl bg-(--c-fondo)">
          {a.imagen && <Image src={a.imagen.src} alt={a.imagen.alt} fill sizes="80px" className="object-cover" />}
        </a>
        <div className="min-w-0 flex-1">
          <a href={enlaceArticulo(a)} onClick={cerrar} className="block font-titulo text-[20px] leading-tight font-medium text-(--c-titulo)">
            {a.titulo}
          </a>
          {a.opcion && <p className="m-0 mt-0.5 text-[17px] text-(--c-suave)">{a.opcion}</p>}
          <p className="m-0 mt-0.5 font-titulo text-[20px] font-semibold text-(--c-titulo)">{pesos(a.precio * cantidad)}</p>
        </div>
      </div>
      <div className="mt-3 flex items-center justify-between">
        <span className="inline-flex items-center gap-3">
          <button type="button" onClick={() => poner(cantidad - 1)} aria-label={`Una pieza menos de ${a.titulo}`} className={boton}>
            −
          </button>
          <span className="w-8 text-center text-[22px] font-bold tabular-nums" aria-live="polite">
            {cantidad}
          </span>
          <button type="button" onClick={() => poner(cantidad + 1)} aria-label={`Una pieza más de ${a.titulo}`} className={boton}>
            +
          </button>
        </span>
        <button type="button" onClick={() => quitar(a.id)} className="min-h-12 cursor-pointer px-2 text-[17px] font-semibold text-[#b42318] underline underline-offset-4">
          Quitar
        </button>
      </div>
      {aviso && <p className="m-0 mt-2 text-[16px] font-semibold text-[#b42318]">{aviso}</p>}
    </li>
  );
}

export function CarritoC({ cerrar, anadido = false, whatsapp }: { cerrar: () => void; anadido?: boolean; whatsapp?: string }) {
  const visible = useAparecer();
  const { lineas, piezas, total } = useCarrito();
  const router = useRouter();
  const equis = useRef<HTMLButtonElement>(null);
  const vacio = lineas.length === 0;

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
      <button type="button" tabIndex={-1} aria-label="Cerrar" onClick={cerrar} className={`absolute inset-0 bg-(--c-tinta)/60 transition-opacity duration-300 ${visible ? "opacity-100" : "opacity-0"}`} />
      <div
        className={`absolute inset-x-0 bottom-0 mx-auto flex max-h-[92dvh] w-full max-w-[560px] flex-col rounded-t-[30px] bg-white pb-[env(safe-area-inset-bottom)] text-(--c-tinta) shadow-[0_-12px_40px_-12px_rgba(6,24,47,0.5)] transition-transform duration-300 ease-[cubic-bezier(0.2,0.7,0.1,1)] will-change-transform ${visible ? "translate-y-0" : "translate-y-full"}`}
      >
        <div className="flex items-center gap-3 pt-3 pr-3 pb-1 pl-5">
          <IconoBolsa className="size-8 shrink-0 text-(--c-titulo)" />
          <p className="m-0 flex-1 font-titulo text-[26px] font-medium text-(--c-titulo)">
            Su carrito{piezas > 0 ? ` (${piezas})` : ""}
          </p>
          <button ref={equis} type="button" onClick={cerrar} aria-label="Cerrar el carrito" className="flex size-12 cursor-pointer items-center justify-center rounded-full hover:bg-(--c-fondo)">
            <IconoTache className="size-7" />
          </button>
        </div>
        {anadido && !vacio && (
          <p className="m-0 mx-5 mt-1 flex items-center gap-2 rounded-2xl bg-[#e3f5e8] px-4 py-2.5 text-[18px] font-semibold text-[#14532d]">
            <PalomitaC className="size-7" />
            Se agregó a su carrito
          </p>
        )}

        {vacio ? (
          <div className="grid gap-4 px-5 pt-5 pb-7 text-center">
            <p className="m-0 text-[19px]">Su carrito está vacío.</p>
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- EnlacesVersion le pone la dirección de la versión */}
            <a href="/products/compuerta-anti-inundaciones" onClick={cerrar} className={BOTON_C}>
              Proteja su entrada
            </a>
          </div>
        ) : (
          <>
            <ul className="m-0 min-h-0 flex-1 list-none divide-y divide-(--c-linea) overflow-y-auto overscroll-contain px-5">
              {lineas.map((l) => (
                <LineaC key={l.articulo.id} linea={l} cerrar={cerrar} />
              ))}
            </ul>
            <div className="border-t-2 border-(--c-linea) px-5 pt-4 pb-5">
              <p className="m-0 flex items-baseline justify-between">
                <span className="text-[21px]">Total</span>
                <strong className="font-titulo text-[34px] font-semibold text-(--c-titulo)">{pesos(total)}</strong>
              </p>
              <p className="m-0 mt-1 text-[17px] font-semibold text-[#14532d]">
                {total >= ENVIO_GRATIS_DESDE ? "Envío gratis." : `Envío gratis desde ${pesos(ENVIO_GRATIS_DESDE)}.`} IVA incluido.
              </p>
              <button
                type="button"
                name="checkout"
                data-evento="va_a_pagar"
                onClick={() => {
                  cerrar();
                  router.push("/checkout");
                }}
                className={`${BOTON_C} mt-4 sm:w-full`}
              >
                Pagar
              </button>
              {whatsapp && (
                <a href={conMensaje(whatsapp, "Hola, tengo una duda sobre mi carrito antes de pagar, ¿me pueden ayudar?")} target="_blank" rel="noopener noreferrer" data-evento="toca_whatsapp" className={`${BOTON_WHATSAPP_C} mt-3 sm:w-full`}>
                  <IconoWhatsapp className="size-6" />
                  ¿Dudas? Le ayudamos por WhatsApp
                </a>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
