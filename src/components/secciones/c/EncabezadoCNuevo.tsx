"use client";

// Encabezado y menú de C (elegido por el dueño el 8-dic-2026): la barra blanca de la opción 1 con el logo al centro, el
// menú y WhatsApp solo con su ícono (sin recuadro ni círculo verde) y el carrito; el menú en el orden de la opción 3
// (páginas, productos con foto, repuestos, a quién preguntar y teléfono) con los colores de la opción 1. Como en E, la
// oferta va arriba y WhatsApp y el carrito siempre a la vista. Las otras opciones están en _para-borrar/2026-12-08.

import Image from "next/image";
import { Fragment, useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { alAbrirCarrito, useCarrito } from "@/components/carrito/estado";
import { IconoBolsa } from "@/components/comunes/Iconos";
import { CarritoC } from "./CarritoC";
import { IconoTache, IconoWhatsapp } from "../landing/piezas";
import { IconoTelefono } from "./comun";

export type EnlaceC = { id: string; texto: string; url: string; grupo: string; foto?: string; icono?: string };

type Props = {
  logo: string;
  logoMarca?: Record<string, string>;
  oferta: string;
  enlaces: EnlaceC[];
  whatsapp: string;
  telefono: string;
  textoTelefono: string;
  ayuda: { texto: string; boton: string; foto: string };
  textos: { menu: string; cerrar: string; whatsapp: string; productos: string; carrito: string };
  /** Solo para revisar en capturas: el menú ya abierto. */
  abierto?: boolean;
};

const TRAZOS: Record<string, ReactNode> = {
  casa: <path d="M3 11l9-7 9 7M5 10v10h5v-6h4v6h5V10" />,
  tienda: <path d="M4 9h16l-1.5 11h-13zM8 9V7a4 4 0 018 0v2" />,
  telefono: <path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z" />,
  personas: (
    <>
      <circle cx="9" cy="8" r="3.2" />
      <path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6M16 5a3 3 0 010 6M18 14c2 .6 3 2.6 3 6" />
    </>
  ),
  blog: <path d="M6 3h9l4 4v14H6zM14 3v5h5M9 12h7M9 16h7" />,
  envio: <path d="M3 6h11v9H3zM14 9h4l3 3v3h-7M7 18a1.5 1.5 0 100-3 1.5 1.5 0 000 3zM17 18a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" />,
};

function Icono({ nombre, className = "size-6" }: { nombre?: string; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      {TRAZOS[nombre ?? ""] ?? TRAZOS.casa}
    </svg>
  );
}

const RENGLON = "flex min-h-16 items-center gap-3.5 rounded-2xl bg-[#f1f6fc] px-3 font-titulo text-[21px] font-bold text-[#0d3466] hover:bg-[#e3eef9]";
const CIRCULO = "flex size-11 shrink-0 items-center justify-center rounded-full bg-white text-[#1663a8]";

function Flechita({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={`size-6 shrink-0 ${className}`} fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d="M9 5l7 7-7 7" />
    </svg>
  );
}

/** Las tres rayas del menú, grandes y gruesas para que se vean sin recuadro. */
function Rayitas() {
  return (
    <span className="flex flex-col gap-[5px]" aria-hidden="true">
      <span className="h-[3px] w-[26px] rounded bg-current" />
      <span className="h-[3px] w-[26px] rounded bg-current" />
      <span className="h-[3px] w-[26px] rounded bg-current" />
    </span>
  );
}

export function EncabezadoCNuevo(p: Props) {
  const [carrito, setCarrito] = useState<{ anadido: boolean } | null>(null);
  const menu = useRef<HTMLDialogElement>(null);
  const { piezas } = useCarrito();
  const cerrarCarrito = useCallback(() => setCarrito(null), []);
  useEffect(() => alAbrirCarrito(({ anadido }) => setCarrito({ anadido })), []);
  useEffect(() => {
    if (p.abierto) menu.current?.showModal();
  }, [p.abierto]);

  const productos = p.enlaces.filter((e) => e.grupo === "productos");
  const repuestos = p.enlaces.find((e) => e.grupo === "repuestos");
  const fotosRepuesto = p.enlaces.filter((e) => e.grupo === "repuesto" && e.foto);
  const paginas = p.enlaces.filter((e) => (e.grupo === "principal" || !e.grupo) && !productos.some((x) => x.url === e.url) && e.url !== repuestos?.url);
  const cerrar = () => menu.current?.close();
  const icono = "flex size-12 shrink-0 cursor-pointer items-center justify-center rounded-full";

  return (
    <>
      {p.oferta && (
        <p className="m-0 flex min-h-9 items-center justify-center gap-2 bg-[#0d3466] px-4 py-1.5 text-center text-[15px] leading-tight font-semibold text-white md:text-[16px]">
          <Icono nombre="envio" className="size-5 shrink-0 text-[#f8a01d]" />
          {p.oferta}
        </p>
      )}
      <header data-seccion="c-encabezado" className="sticky top-0 z-40 border-b border-[#d5e3f1] bg-white text-[#0d3466] shadow-[0_6px_18px_-14px_rgba(13,52,102,0.55)]">
        <div className="marco-version grid h-[66px] grid-cols-[1fr_auto_1fr] items-center gap-2">
          <button type="button" onClick={() => menu.current?.showModal()} aria-haspopup="dialog" aria-label={p.textos.menu} className={`${icono} -ml-2.5 justify-self-start hover:bg-[#eef4fb]`}>
            <Rayitas />
          </button>
          {p.logo && (
            // Enlace normal y no <Link>: EnlacesVersion le pone la dirección de la versión.
            // eslint-disable-next-line @next/next/no-html-link-for-pages
            <a href="/" className="flex shrink-0 items-center justify-self-center" aria-label="Diluvium, ir al inicio">
              <Image src={p.logo} alt="Diluvium" width={1572} height={413} preload sizes="150px" className="h-auto w-[124px] min-[390px]:w-[134px] md:w-[150px]" {...p.logoMarca} />
            </a>
          )}
          <div className="-mr-2.5 flex items-center justify-self-end">
            {p.whatsapp && (
              <a href={p.whatsapp} target="_blank" rel="noopener noreferrer" data-evento="toca_whatsapp" aria-label={`${p.textos.whatsapp}, escríbanos`} className={`${icono} text-[#15803d] hover:bg-[#e9f7ee]`}>
                <IconoWhatsapp className="size-[30px]" />
              </a>
            )}
            <button type="button" onClick={() => setCarrito({ anadido: false })} aria-label={p.textos.carrito.replace("{n}", String(piezas))} className={`${icono} relative hover:bg-[#eef4fb]`}>
              <IconoBolsa className="size-7" />
              {piezas > 0 && <span className="absolute top-1 right-0.5 flex size-5 items-center justify-center rounded-full bg-boton text-[12px] font-bold text-white">{piezas}</span>}
            </button>
          </div>
        </div>

        <dialog ref={menu} aria-label={p.textos.menu} className="version m-0 h-dvh max-h-none w-full max-w-none bg-white p-0 text-[#0d3466] backdrop:bg-[#06182f]/60 lg:mr-auto lg:max-w-[460px] lg:shadow-2xl">
          <div className="flex h-full flex-col">
            <div className="flex h-[66px] shrink-0 items-center justify-between bg-[#0d3466] px-4 text-white">
              <p className="m-0 font-titulo text-[22px] font-bold">{p.textos.menu}</p>
              <button type="button" autoFocus onClick={cerrar} className="flex h-12 cursor-pointer items-center gap-2 rounded-xl px-3 text-[17px] font-bold hover:bg-white/10">
                <IconoTache className="size-7" />
                {p.textos.cerrar}
              </button>
            </div>
            <div className="flex-1 overflow-y-auto px-4 pt-4 pb-10">
              {/* Dueño, 9-dic-2026 (Mapa 584 y 588): «Productos» es un renglón más, igual que los otros y justo debajo de
                  «Inicio»; al tocarlo se abren o cierran las fotos de los productos (salen abiertas). */}
              <ul className="m-0 grid list-none gap-2 p-0">
                {paginas.map((e, i) => (
                  <Fragment key={e.id}>
                    <li>
                      <a href={e.url} onClick={cerrar} className={RENGLON}>
                        <span className={CIRCULO}>
                          <Icono nombre={e.icono} />
                        </span>
                        <span className="flex-1">{e.texto}</span>
                        <Flechita className="text-[#1663a8]" />
                      </a>
                    </li>
                    {i === 0 && (productos.length > 0 || repuestos) && (
                      <li>
                        {/* Cerrado al abrir el menú (dueño, 11-dic-2026, Mapa 1236): los productos salen solo al tocar «Productos». */}
                        <details className="group/productos">
                          <summary className={`${RENGLON} cursor-pointer list-none [&::-webkit-details-marker]:hidden`}>
                            <span className={CIRCULO}>
                              <Icono nombre="tienda" />
                            </span>
                            <span className="flex-1">{p.textos.productos}</span>
                            <Flechita className="rotate-90 text-[#1663a8] transition-transform group-open/productos:-rotate-90" />
                          </summary>
                          <div className="mt-2 rounded-2xl bg-[#f1f6fc] p-2.5">
                            {productos.length > 0 && (
                              <ul className="m-0 grid list-none grid-cols-2 gap-2.5 p-0">
                                {productos.map((e) => (
                                  <li key={e.id}>
                                    <a href={e.url} onClick={cerrar} className="flex h-full flex-col overflow-hidden rounded-xl border border-[#d5e3f1] bg-white text-[#0d3466] hover:border-[#0d3466]">
                                      {e.foto && (
                                        <span className="relative block aspect-[4/3] bg-[#eef4fb]">
                                          <Image src={e.foto} alt="" loading="eager" fill quality={85} sizes="(min-width: 1024px) 420px, 90vw" className="object-cover" />
                                        </span>
                                      )}
                                      <span className="flex flex-1 items-center justify-between gap-1 px-3 py-2.5 text-[16px] leading-tight font-bold">
                                        {e.texto}
                                        <Flechita className="size-5 text-[#1663a8]" />
                                      </span>
                                    </a>
                                  </li>
                                ))}
                              </ul>
                            )}
                            {repuestos && (
                              <a href={repuestos.url} onClick={cerrar} className="mt-2.5 flex min-h-16 items-center justify-between gap-3 rounded-xl border border-[#d5e3f1] bg-white px-4 text-[17px] font-semibold hover:border-[#0d3466]">
                                {repuestos.texto}
                                <span className="flex items-center gap-2">
                                  <span className="flex -space-x-2" aria-hidden="true">
                                    {fotosRepuesto.map((r) => (
                                      <span key={r.id} className="relative size-10 overflow-hidden rounded-full border-2 border-white bg-white">
                                        <Image src={r.foto!} alt="" loading="eager" fill sizes="120px" className="object-cover" />
                                      </span>
                                    ))}
                                  </span>
                                  <Flechita className="text-[#1663a8]" />
                                </span>
                              </a>
                            )}
                          </div>
                        </details>
                      </li>
                    )}
                  </Fragment>
                ))}
              </ul>
              {p.whatsapp && (
                <a href={p.whatsapp} target="_blank" rel="noopener noreferrer" data-evento="toca_whatsapp" className="mt-6 flex items-center gap-3 rounded-2xl bg-[#15803d] p-2 pr-4 text-white hover:bg-[#116932]">
                  {p.ayuda.foto && (
                    <span className="relative size-14 shrink-0 overflow-hidden rounded-full bg-[#dff3e6]">
                      {/* Dueño, 9-dic-2026 (Mapa 583): se veía de mala calidad. Se pide al triple de su tamaño y sin
                          comprimir de más, y se acerca a la cara. */}
                      <Image src={p.ayuda.foto} alt="" fill quality={90} sizes="168px" className="scale-[1.6] object-cover object-[50%_8%] [transform-origin:50%_0%]" />
                    </span>
                  )}
                  <span className="min-w-0 flex-1">
                    <span className="block text-[17px] leading-tight font-bold">{p.ayuda.boton}</span>
                    {p.ayuda.texto && <span className="block text-[15px] leading-tight text-white/85">{p.ayuda.texto}</span>}
                  </span>
                  <IconoWhatsapp className="size-7 shrink-0" />
                </a>
              )}
              {p.telefono && (
                <a href={p.telefono} data-evento="toca_telefono" className="mt-3 flex min-h-14 items-center justify-center gap-2 rounded-2xl border-2 border-[#0d3466] text-[17px] font-bold text-[#0d3466] hover:bg-[#eef4fb]">
                  <IconoTelefono />
                  {p.textoTelefono}
                </a>
              )}
            </div>
          </div>
        </dialog>
        {carrito && createPortal(<CarritoC cerrar={cerrarCarrito} anadido={carrito.anadido} whatsapp={p.whatsapp} />, document.body)}
      </header>
    </>
  );
}
