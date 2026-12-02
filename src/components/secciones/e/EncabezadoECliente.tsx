"use client";

// Encabezado de E (1-dic-2026), como pide la investigación (docs/investigacion-portada-y-producto.md › Barra de arriba):
// - arriba, una barra delgada y quieta con la oferta («Envío gratis a todo México y hasta 6 meses sin intereses»);
// - abajo, blanco y fijo: el menú a la izquierda, el logo al centro (lleva a inicio) y a la derecha WhatsApp y el
//   carrito, los dos también en el celular (NN/g: no se esconde lo importante). Sin botón «Comprar».
// El menú y el carrito son los de D (el panel con todos los productos y las páginas en letra grande, el aviso al agregar y
// el panel desde la derecha).

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { alAbrirCarrito, useCarrito } from "@/components/carrito/estado";
import { IconoBolsa } from "@/components/comunes/Iconos";
import { AvisoAgregadoD, PanelCarritoD } from "../d/CarritoD";
import { IconoTache, IconoWhatsapp } from "../landing/piezas";
import { BOTON_D_WHATSAPP, IconoD } from "../d/comun";

type Enlace = { id: string; texto: string; url: string; grupo: string };

export function EncabezadoECliente({
  logo,
  logoMarca,
  oferta,
  enlaces,
  whatsapp,
  textos,
}: {
  logo: string;
  logoMarca?: Record<string, string>;
  oferta: string;
  enlaces: Enlace[];
  whatsapp: string;
  textos: { menu: string; cerrar: string; whatsapp: string; whatsappMenu: string; productos: string; ayuda: string; carrito: string };
}) {
  const [carrito, setCarrito] = useState<{ anadido: boolean } | null>(null);
  const menu = useRef<HTMLDialogElement>(null);
  const { piezas } = useCarrito();
  const cerrarCarrito = useCallback(() => setCarrito(null), []);
  useEffect(() => alAbrirCarrito(({ anadido }) => setCarrito({ anadido })), []);
  const principales = enlaces.filter((e) => e.grupo !== "productos");
  const productos = enlaces.filter((e) => e.grupo === "productos");
  const paginasMenu = principales.filter((e) => !productos.some((p) => p.url === e.url));
  const fila = "flex min-h-14 items-center justify-between border-b border-[#eef1f4] text-[20px] font-semibold hover:text-[#13345e]";

  return (
    <>
      {oferta && (
        <p className="m-0 flex min-h-9 items-center justify-center gap-2 bg-[#0b2545] px-4 py-1.5 text-center text-[14.5px] leading-tight font-semibold text-white md:text-[16px]">
          <IconoD nombre="envio" className="size-5 text-[#ffc83d]" />
          {oferta}
        </p>
      )}
      <header data-seccion="e-encabezado" className="sticky top-0 z-40 border-b border-[#dde2e8] bg-white text-[#0b2545] shadow-[0_4px_16px_-12px_rgba(11,37,69,0.5)]">
        <div className="marco-version grid h-[64px] grid-cols-[1fr_auto_1fr] items-center gap-2 md:h-[68px]">
          <div className="flex items-center gap-3 justify-self-start">
            <button
              type="button"
              onClick={() => menu.current?.showModal()}
              aria-haspopup="dialog"
              className="flex h-12 cursor-pointer items-center gap-2 rounded-xl bg-[#0b2545] px-3 font-titulo text-[16px] font-semibold text-white hover:bg-[#13345e] md:px-3.5 md:text-[17px]"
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
            {logo && <Image src={logo} alt="Diluvium" width={1572} height={413} preload sizes="150px" className="h-auto w-[112px] min-[390px]:w-[124px] md:w-[150px]" {...logoMarca} />}
          </a>
          <div className="flex items-center justify-end gap-1.5">
            {whatsapp && (
              <a
                href={whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                data-evento="toca_whatsapp"
                aria-label={textos.whatsappMenu}
                className="flex size-12 items-center justify-center rounded-full bg-[#15803d] text-white hover:bg-[#116932] md:w-auto md:gap-2 md:rounded-xl md:px-4 md:font-titulo md:text-[16px] md:font-semibold"
              >
                <IconoWhatsapp className="size-6 md:size-5" />
                <span className="hidden md:inline">{textos.whatsapp}</span>
              </a>
            )}
            <button type="button" onClick={() => setCarrito({ anadido: false })} aria-label={textos.carrito.replace("{n}", String(piezas))} className="relative flex size-12 cursor-pointer items-center justify-center rounded-full hover:bg-[#f4f6f8]">
              <IconoBolsa className="size-7" />
              {piezas > 0 && <span className="absolute top-1 right-0.5 flex size-5 items-center justify-center rounded-full bg-boton text-[12px] font-bold text-white">{piezas}</span>}
            </button>
          </div>
        </div>

        <dialog ref={menu} aria-label={textos.menu} className="version m-0 h-dvh max-h-none w-full max-w-none bg-white p-0 text-[#0b2545] backdrop:bg-transparent lg:mr-auto lg:max-w-[480px] lg:shadow-2xl">
          <div className="flex h-[64px] items-center justify-between border-b border-[#dde2e8] bg-[#0b2545] px-4 text-white">
            <p className="m-0 font-titulo text-[20px] font-semibold">{textos.menu}</p>
            <button type="button" onClick={() => menu.current?.close()} className="flex h-12 cursor-pointer items-center gap-2 rounded-xl px-3 text-[17px] font-semibold hover:bg-white/10">
              <IconoTache className="size-7" />
              {textos.cerrar}
            </button>
          </div>
          <nav className="px-4 pt-4 pb-10">
            {[
              { titulo: textos.productos, lista: productos },
              { titulo: textos.ayuda, lista: paginasMenu },
            ]
              .filter((g) => g.lista.length)
              .map((g, i) => (
                <div key={g.titulo} className={i ? "mt-6" : ""}>
                  <p className="m-0 font-titulo text-[15px] font-bold tracking-[0.06em] text-[#9a6700] uppercase">{g.titulo}</p>
                  <ul className="m-0 mt-1 grid list-none p-0">
                    {g.lista.map((e) => (
                      <li key={e.id}>
                        <a href={e.url} onClick={() => menu.current?.close()} className={fila}>
                          {e.texto}
                          <span aria-hidden="true" className="text-[24px] text-[#9a6700]">
                            ›
                          </span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            {whatsapp && (
              <a href={whatsapp} target="_blank" rel="noopener noreferrer" data-evento="toca_whatsapp" className={`${BOTON_D_WHATSAPP} mt-8 sm:w-full`}>
                <IconoWhatsapp className="size-6" />
                {textos.whatsappMenu}
              </a>
            )}
          </nav>
        </dialog>
        {/* En <body>: así queda encima de la barra de compra y de todo lo fijo de la página. */}
        {carrito && createPortal(carrito.anadido ? <AvisoAgregadoD cerrar={cerrarCarrito} verCarrito={() => setCarrito({ anadido: false })} /> : <PanelCarritoD cerrar={cerrarCarrito} />, document.body)}
      </header>
    </>
  );
}
