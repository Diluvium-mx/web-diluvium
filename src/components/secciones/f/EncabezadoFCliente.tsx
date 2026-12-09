"use client";

// Encabezado de F (4-dic-2026), el de Bebbia: blanco y fijo, logo, enlaces al centro, carrito y pastilla «Comprar»; la
// franja de la promoción debajo. El carrito es el mismo de todas las versiones (su panel y su aviso al agregar).

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { alAbrirCarrito, useCarrito } from "@/components/carrito/estado";
import { IconoBolsa } from "@/components/comunes/Iconos";
import { AvisoAgregadoD, PanelCarritoD } from "../d/CarritoD";
import { IconoTache } from "../landing/piezas";

type Enlace = { id: string; texto: string; url: string };

export function EncabezadoFCliente({
  logo,
  logoMarca,
  enlaces,
  boton,
  oferta,
  textos,
}: {
  logo: string;
  logoMarca?: Record<string, string>;
  enlaces: Enlace[];
  boton: { texto: string; url: string };
  oferta: {
    etiqueta: string;
    texto: string;
    antes: string;
    boton: string;
    url: string;
  };
  textos: { menu: string; cerrar: string; carrito: string };
}) {
  const [carrito, setCarrito] = useState<{ anadido: boolean } | null>(null);
  const menu = useRef<HTMLDialogElement>(null);
  const { piezas } = useCarrito();
  const cerrarCarrito = useCallback(() => setCarrito(null), []);
  useEffect(() => alAbrirCarrito(({ anadido }) => setCarrito({ anadido })), []);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[#e6edf7] bg-white/95 backdrop-blur">
        <div className="marco-version flex h-[68px] items-center gap-3 md:h-[76px]">
          {/* Enlace normal y no <Link>: EnlacesVersion le pone la dirección de la versión. */}
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
          <a
            href="/"
            className="mr-auto flex shrink-0 items-center lg:mr-0"
            aria-label="Diluvium, inicio"
          >
            {logo && (
              <Image
                src={logo}
                alt="Diluvium"
                width={300}
                height={80}
                priority
                className="h-9 w-auto md:h-10"
                {...logoMarca}
              />
            )}
          </a>
          <nav
            aria-label="Partes de la página"
            className="mx-auto hidden lg:block"
          >
            <ul className="m-0 flex list-none gap-1 p-0">
              {enlaces.map((e) => (
                <li key={e.id}>
                  <a
                    href={e.url}
                    className="rounded-full px-2 py-2 font-titulo text-[16px] font-semibold whitespace-nowrap text-[#0b2545] no-underline hover:bg-[#eef5ff] xl:px-3.5"
                  >
                    {e.texto}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <button
            type="button"
            onClick={() => setCarrito({ anadido: false })}
            className="relative flex size-12 cursor-pointer items-center justify-center rounded-full text-[#0b2545] hover:bg-[#eef5ff]"
            aria-label={textos.carrito.replace("{n}", String(piezas))}
          >
            <IconoBolsa className="size-6" />
            {piezas > 0 && (
              <span className="absolute top-1 right-1 flex min-w-5 items-center justify-center rounded-full bg-[#155eeb] px-1 text-[12px] leading-5 font-bold text-white">
                {piezas}
              </span>
            )}
          </button>
          {boton.texto && (
            <a
              href={boton.url}
              data-evento="boton_portada"
              className="inline-flex min-h-11 items-center rounded-full bg-[#155eeb] px-4 font-titulo text-[15px] font-bold whitespace-nowrap text-white no-underline hover:bg-[#0f4fd0] md:min-h-12 md:px-6 md:text-[16px]"
            >
              {boton.texto}
            </a>
          )}
          {enlaces.length > 0 && (
            <button
              type="button"
              onClick={() => menu.current?.showModal()}
              className="flex size-12 cursor-pointer items-center justify-center rounded-full text-[#0b2545] hover:bg-[#eef5ff] lg:hidden"
              aria-label={textos.menu}
            >
              <svg
                viewBox="0 0 24 24"
                className="size-7"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                aria-hidden="true"
                focusable="false"
              >
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            </button>
          )}
        </div>
        {(oferta.texto || oferta.etiqueta) && (
          <div className="bg-[#155eeb] text-white">
            <div className="marco-version flex min-h-11 flex-wrap items-center justify-center gap-x-3 gap-y-1 py-1.5 text-center text-[15px] leading-tight md:text-[16px]">
              {oferta.etiqueta && (
                <span className="rounded-full bg-white px-2.5 py-0.5 text-[13px] font-bold text-[#155eeb] md:text-[14px]">
                  {oferta.etiqueta}
                </span>
              )}
              <span className="font-semibold">
                {oferta.texto}
                {oferta.antes && (
                  <s className="ml-1.5 font-normal text-white/75">
                    {oferta.antes}
                  </s>
                )}
              </span>
              {oferta.boton && (
                <a
                  href={oferta.url}
                  className="hidden rounded-full bg-[#0b2545] px-3.5 py-1 text-[14px] font-bold text-white no-underline hover:bg-[#13345e] sm:inline-block"
                >
                  {oferta.boton}
                </a>
              )}
            </div>
          </div>
        )}
      </header>

      <dialog
        ref={menu}
        className="m-0 ml-auto h-dvh max-h-none w-[min(88vw,380px)] max-w-none bg-white p-0 backdrop:bg-[#0b2545]/50"
        onClick={(e) => e.target === e.currentTarget && menu.current?.close()}
      >
        <div className="flex items-center justify-between border-b border-[#e6edf7] px-5 py-3">
          <span className="font-titulo text-[20px] font-black text-[#0b2545]">
            {textos.menu}
          </span>
          <button
            type="button"
            onClick={() => menu.current?.close()}
            className="flex size-12 cursor-pointer items-center justify-center rounded-full text-[#0b2545] hover:bg-[#eef5ff]"
            aria-label={textos.cerrar}
          >
            <IconoTache className="size-6" />
          </button>
        </div>
        <ul className="m-0 list-none p-3">
          {enlaces.map((e) => (
            <li key={e.id}>
              <a
                href={e.url}
                onClick={() => menu.current?.close()}
                className="flex min-h-14 items-center rounded-2xl px-4 font-titulo text-[20px] font-bold text-[#0b2545] no-underline hover:bg-[#eef5ff]"
              >
                {e.texto}
              </a>
            </li>
          ))}
        </ul>
        {/* Sin texto (la ficha, donde la compra ya está en la página) no sale el botón vacío. */}
        {boton.texto && (
          <div className="px-5">
            <a
              href={boton.url}
              onClick={() => menu.current?.close()}
              className="flex min-h-14 items-center justify-center rounded-full bg-[#155eeb] font-titulo text-[18px] font-bold text-white no-underline"
            >
              {boton.texto}
            </a>
          </div>
        )}
      </dialog>

      {carrito &&
        createPortal(
          carrito.anadido ? (
            <AvisoAgregadoD
              cerrar={cerrarCarrito}
              verCarrito={() => setCarrito({ anadido: false })}
            />
          ) : (
            <PanelCarritoD cerrar={cerrarCarrito} />
          ),
          document.body,
        )}
    </>
  );
}
