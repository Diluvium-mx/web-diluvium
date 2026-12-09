"use client";

// Encabezado de D (25-nov-2026): arriba una franja azul marino con los avisos (envío gratis, meses sin intereses,
// garantía), cada uno con su ícono, que corre despacio como en Andafacil (se queda quieta si el teléfono pide menos
// movimiento y se detiene al pasar el dedo o el ratón). Abajo, blanco: el logo, en la computadora los enlaces
// principales, el botón de WhatsApp, el carrito y «Menú» escrito.
// El panel del menú (dueño, 7-dic-2026) tiene el mismo diseño que el de E (EncabezadoECliente): arriba el empleado
// integrado al recuadro azul con el botón de WhatsApp, los productos en cuadros con foto, «Repuestos y accesorios» con
// sus fotos chicas y las páginas en cuatro cuadros con ícono. Los títulos chicos van en azul marino y no en café (en D
// no hay letras cafés, dueño 7-dic-2026).

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { alAbrirCarrito, useCarrito } from "@/components/carrito/estado";
import { IconoBolsa } from "@/components/comunes/Iconos";
import { AvisoAgregadoD, PanelCarritoD } from "./CarritoD";
import { IconoTache, IconoWhatsapp } from "../landing/piezas";
import { IconoD } from "./comun";
import { LETRAS_D } from "./letras";

type Enlace = { id: string; texto: string; url: string; grupo: string; foto?: string; icono?: string };

// Íconos de las páginas en el menú, los mismos que en E.
const TRAZOS: Record<string, ReactNode> = {
  casa: <path d="M3 11l9-7 9 7M5 10v10h5v-6h4v6h5V10" />,
  telefono: <path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z" />,
  personas: (
    <>
      <circle cx="9" cy="8" r="3.2" />
      <path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6M16 5a3 3 0 010 6M18 14c2 .6 3 2.6 3 6" />
    </>
  ),
  blog: <path d="M6 3h9l4 4v14H6zM14 3v5h5M9 12h7M9 16h7" />,
};

function IconoPagina({ nombre }: { nombre?: string }) {
  return (
    <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      {TRAZOS[nombre ?? ""] ?? TRAZOS.casa}
    </svg>
  );
}

const ANIMACION = "@keyframes cinta-d{from{transform:translateX(0)}to{transform:translateX(-50%)}}";

export function EncabezadoDCliente({
  logo,
  logoMarca,
  avisos,
  enlaces,
  whatsapp,
  ayuda,
  textos,
}: {
  logo: string;
  logoMarca?: Record<string, string>;
  avisos: { id: string; icono: string; texto: string }[];
  enlaces: Enlace[];
  whatsapp: string;
  ayuda: { titulo: string; boton: string; foto: string; alt: string; enlace: string };
  textos: { menu: string; cerrar: string; whatsapp: string; whatsappMenu: string; productos: string; ayuda: string; carrito: string };
}) {
  const [carrito, setCarrito] = useState<{ anadido: boolean } | null>(null);
  const menu = useRef<HTMLDialogElement>(null);
  const { piezas } = useCarrito();
  const cerrarCarrito = useCallback(() => setCarrito(null), []);
  useEffect(() => alAbrirCarrito(({ anadido }) => setCarrito({ anadido })), []);
  const principales = enlaces.filter((e) => e.grupo === "principal" || !e.grupo);
  const productos = enlaces.filter((e) => e.grupo === "productos");
  const repuestos = enlaces.find((e) => e.grupo === "repuestos");
  const fotosRepuesto = enlaces.filter((e) => e.grupo === "repuesto" && e.foto);
  // En el menú no se repite lo que ya está en los productos o en «Repuestos y accesorios» (p. ej. «Productos»).
  const paginasMenu = principales.filter((e) => !productos.some((p) => p.url === e.url) && e.url !== repuestos?.url);
  const cerrar = () => menu.current?.close();
  const etiqueta = "m-0 font-titulo text-[15px] font-bold tracking-[0.06em] text-[#0b2545] uppercase";
  const tira = (copia: boolean) => (
    <ul className="m-0 flex shrink-0 list-none items-center gap-10 p-0 pr-10" aria-hidden={copia || undefined}>
      {avisos.map((a) => (
        <li key={a.id} data-pieza={copia ? undefined : a.id} className="flex items-center gap-2 text-[16px] font-semibold whitespace-nowrap">
          <IconoD nombre={a.icono} className="size-5 text-[#ffc83d]" />
          {a.texto}
        </li>
      ))}
    </ul>
  );

  return (
    <>
      {avisos.length > 0 && (
        <div className="overflow-hidden bg-[#0b2545] text-white motion-reduce:overflow-x-auto">
          <style>{ANIMACION}</style>
          <div className="group flex h-11 w-max items-center motion-safe:animate-[cinta-d_38s_linear_infinite] hover:[animation-play-state:paused] lg:mx-auto lg:w-auto lg:justify-center lg:motion-safe:animate-none">
            {tira(false)}
            <span className="contents lg:hidden">{tira(true)}</span>
          </div>
        </div>
      )}
      <header data-seccion="d-encabezado" className="sticky top-0 z-40 border-b border-[#dde2e8] bg-white text-[#0b2545] shadow-[0_4px_16px_-12px_rgba(11,37,69,0.5)]">
        {/* El logo siempre al centro (dueño, 1-dic-2026): a la izquierda el menú (y en computadora los enlaces
            principales), a la derecha WhatsApp y el carrito. */}
        <div className="marco-version grid h-[68px] grid-cols-[1fr_auto_1fr] items-center gap-2">
          <div className="flex items-center gap-3 justify-self-start">
            <button
              type="button"
              onClick={() => menu.current?.showModal()}
              aria-haspopup="dialog"
              className="flex h-12 cursor-pointer items-center gap-2 rounded-xl bg-[#0b2545] px-3.5 font-titulo text-[17px] font-semibold text-white hover:bg-[#13345e]"
            >
              <span className="flex flex-col gap-[4px]" aria-hidden="true">
                <span className="h-[2.5px] w-5 rounded bg-current" />
                <span className="h-[2.5px] w-5 rounded bg-current" />
                <span className="h-[2.5px] w-5 rounded bg-current" />
              </span>
              {textos.menu}
            </button>
            <nav aria-label="Principal" className="hidden lg:block">
              <ul className="m-0 flex list-none gap-1 p-0">
                {principales.map((e) => (
                  <li key={e.id}>
                    <a href={e.url} className="inline-flex min-h-11 items-center rounded-lg px-3 text-[17px] font-semibold hover:bg-[#f4f6f8]">
                      {e.texto}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
          {/* Enlace normal y no <Link>: EnlacesVersion le pone la dirección de la versión. */}
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
          <a href="/" className="flex items-center justify-self-center" aria-label="Diluvium, ir al inicio">
            {logo && <Image src={logo} alt="Diluvium" width={1572} height={413} preload sizes="150px" className="h-auto w-[128px] md:w-[150px]" {...logoMarca} />}
          </a>
          <div className="flex items-center justify-end gap-1 md:gap-2">
            {whatsapp && (
              <a
                href={whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                data-evento="toca_whatsapp"
                aria-label={textos.whatsapp}
                className="flex size-11 items-center justify-center rounded-full bg-[#15803d] text-white hover:bg-[#116932] md:h-12 md:w-auto md:gap-2 md:rounded-xl md:px-4 md:font-titulo md:text-[16px] md:font-semibold"
              >
                <IconoWhatsapp className="size-6 md:size-5" />
                <span className="hidden md:inline">{textos.whatsapp}</span>
              </a>
            )}
            <button type="button" onClick={() => setCarrito({ anadido: false })} aria-label={textos.carrito.replace("{n}", String(piezas))} className="relative flex size-12 cursor-pointer items-center justify-center rounded-full hover:bg-[#f4f6f8]">
              <IconoBolsa className="size-7" />
              {piezas > 0 && <span className="absolute top-1 right-1 flex size-5 items-center justify-center rounded-full bg-boton text-[12px] font-bold text-white">{piezas}</span>}
            </button>
          </div>
        </div>

        <dialog ref={menu} aria-label={textos.menu} className="version m-0 h-dvh max-h-none w-full max-w-none bg-white p-0 text-[#0b2545] backdrop:bg-transparent lg:mr-auto lg:max-w-[480px] lg:shadow-2xl">
          <div className="flex h-[68px] items-center justify-between border-b border-[#dde2e8] bg-[#0b2545] px-4 text-white">
            <p className="m-0 font-titulo text-[20px] font-semibold">{textos.menu}</p>
            <button type="button" onClick={cerrar} className="flex h-12 cursor-pointer items-center gap-2 rounded-xl px-3 text-[17px] font-semibold hover:bg-white/10">
              <IconoTache className="size-7" />
              {textos.cerrar}
            </button>
          </div>
          <nav className="px-4 pt-4 pb-10">
            {whatsapp && (
              // Dueño, 8-dic-2026: el empleado más grande y el botón verde con aire. El empleado sale del fondo del
              // recuadro, sin círculo, y la franja verde de abajo hace de mostrador: a todo lo ancho, con el ícono
              // alineado al texto y en un renglón en el celular.
              <a
                href={ayuda.enlace || whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                data-evento="toca_whatsapp"
                className="group block overflow-hidden rounded-2xl bg-[radial-gradient(circle_at_22%_100%,#2c5a8f_0%,#13345e_42%,#0b2545_78%)] text-white"
              >
                <span className="flex items-end">
                  {ayuda.foto && (
                    <Image src={ayuda.foto} loading="eager" alt={ayuda.alt} width={912} height={735} sizes="210px" className="-ml-1 h-auto w-[54%] max-w-[210px] shrink-0 [filter:drop-shadow(0_6px_10px_rgba(0,0,0,0.35))]" />
                  )}
                  {ayuda.titulo && (
                    <span className={`min-w-0 flex-1 self-center py-5 pr-4 font-titulo text-[21px] leading-tight font-bold text-balance ${ayuda.foto ? "pl-2" : "pl-5"}`}>{ayuda.titulo}</span>
                  )}
                </span>
                <span className="flex min-h-[54px] items-center justify-center gap-2 bg-[#15803d] px-3 py-3 text-[16px] leading-snug font-semibold text-balance transition-colors group-hover:bg-[#116932] min-[360px]:gap-2.5 min-[360px]:px-5 min-[360px]:text-[17px]">
                  <IconoWhatsapp className="size-6 shrink-0" />
                  <span>{ayuda.boton}</span>
                </span>
              </a>
            )}
            {productos.length > 0 && (
              <>
                <p className={`${etiqueta} mt-6`}>{textos.productos}</p>
                <ul className="m-0 mt-2 grid list-none grid-cols-2 gap-2 p-0">
                  {productos.map((e) => (
                    <li key={e.id}>
                      <a href={e.url} onClick={cerrar} className="flex h-full min-h-16 items-center gap-2.5 rounded-xl border border-[#dde2e8] p-2 text-[16px] leading-tight font-semibold hover:border-[#0b2545] max-[359px]:gap-1.5 max-[359px]:p-1.5">
                        {e.foto && (
                          <span className="relative size-12 shrink-0 overflow-hidden rounded-lg bg-white max-[359px]:size-9">
                            <Image src={e.foto} alt="" loading="eager" fill sizes="48px" className="object-cover" />
                          </span>
                        )}
                        {e.texto}
                      </a>
                    </li>
                  ))}
                </ul>
              </>
            )}
            {repuestos && (
              <a href={repuestos.url} onClick={cerrar} className="mt-2 flex min-h-14 items-center justify-between gap-3 rounded-xl border border-[#dde2e8] px-3 text-[16px] font-semibold hover:border-[#0b2545]">
                {repuestos.texto}
                <span className="flex items-center gap-2">
                  <span className="flex -space-x-2" aria-hidden="true">
                    {fotosRepuesto.map((r) => (
                      <span key={r.id} className="relative size-10 overflow-hidden rounded-full border-2 border-white bg-white shadow-[0_0_0_1px_#dde2e8]">
                        <Image src={r.foto!} alt="" loading="eager" fill sizes="40px" className="object-cover" />
                      </span>
                    ))}
                  </span>
                  <span aria-hidden="true" className="text-[24px] text-[#0b2545]">
                    ›
                  </span>
                </span>
              </a>
            )}
            {paginasMenu.length > 0 && (
              <>
                <p className={`${etiqueta} mt-6`}>{textos.ayuda}</p>
                <ul className="m-0 mt-2 grid list-none grid-cols-4 gap-2 p-0">
                  {paginasMenu.map((e) => (
                    <li key={e.id}>
                      <a href={e.url} onClick={cerrar} className="flex flex-col items-center gap-1.5 rounded-xl bg-[#f4f6f8] px-1 py-3 text-[14px] font-semibold hover:bg-[#e6eaef]">
                        <IconoPagina nombre={e.icono} />
                        {e.texto}
                      </a>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </nav>
        </dialog>
        {/* En <body> y no dentro del encabezado: así queda encima de la barra de compra y de todo lo fijo de la página. */}
        {/* Con las letras de D: al salir a <body> ya no queda dentro de su contenedor (DisenoD.tsx). */}
        {carrito &&
          createPortal(
            <div className={`contents ${LETRAS_D}`}>{carrito.anadido ? <AvisoAgregadoD cerrar={cerrarCarrito} verCarrito={() => setCarrito({ anadido: false })} /> : <PanelCarritoD cerrar={cerrarCarrito} />}</div>,
            document.body,
          )}
      </header>
    </>
  );
}
