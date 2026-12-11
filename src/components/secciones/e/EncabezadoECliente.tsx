"use client";

// Encabezado de E (1-dic-2026), como pide la investigación (docs/investigacion-portada-y-producto.md › Barra de arriba):
// - arriba, una barra delgada y quieta con la oferta («Envío gratis a todo México y hasta 6 meses sin intereses»);
// - abajo, blanco y fijo: el menú a la izquierda, el logo al centro (lleva a inicio) y a la derecha WhatsApp y el
//   carrito, los dos también en el celular (NN/g: no se esconde lo importante). Sin botón «Comprar».
// El carrito es el de D (el aviso al agregar y el panel desde la derecha). El menú (dueño, 5-dic-2026, propuesta D
// «ayuda primero» de /editor/propuestas/menu-e) cabe en una pantalla: arriba el empleado integrado al recuadro azul con
// el botón de WhatsApp, los productos en cuadros con foto, «Repuestos y accesorios» con sus fotos chicas y las páginas
// en cuatro cuadros con ícono.

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { alAbrirCarrito, useCarrito } from "@/components/carrito/estado";
import { IconoBolsa } from "@/components/comunes/Iconos";
import { AvisoAgregadoD, PanelCarritoD } from "../d/CarritoD";
import { IconoTache, IconoWhatsapp } from "../landing/piezas";
import { IconoD } from "../d/comun";

type Enlace = { id: string; texto: string; url: string; grupo: string; foto?: string; icono?: string };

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

function IconoWhatsappContorno({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d="M3.4 20.6l1.35-4.3A8.6 8.6 0 1 1 7.9 19.5z" />
      <path d="M9 8.3c.2-.5.6-.7.9-.7h.5c.2 0 .4.1.5.4l.7 1.6c.1.2 0 .5-.1.6l-.5.6c-.1.2-.1.4 0 .6.6 1 1.4 1.8 2.4 2.4.2.1.4.1.6 0l.6-.5c.2-.1.4-.2.6-.1l1.6.7c.3.1.4.3.4.5v.5c0 .3-.2.7-.6.9-.6.3-1.6.5-3-.1a9.6 9.6 0 0 1-4.6-4.6c-.6-1.4-.4-2.4-.1-3z" />
    </svg>
  );
}

function IconoPagina({ nombre }: { nombre?: string }) {
  return (
    <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      {TRAZOS[nombre ?? ""] ?? TRAZOS.casa}
    </svg>
  );
}

export function EncabezadoECliente({
  logo,
  logoMarca,
  oferta,
  enlaces,
  whatsapp,
  ayuda,
  textos,
}: {
  logo: string;
  logoMarca?: Record<string, string>;
  oferta: string;
  enlaces: Enlace[];
  whatsapp: string;
  ayuda: { titulo: string; boton: string; foto: string; alt: string; enlace?: string };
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
  const paginasMenu = principales.filter((e) => !productos.some((p) => p.url === e.url) && e.url !== repuestos?.url);
  const cerrar = () => menu.current?.close();
  const etiqueta = "m-0 font-titulo text-[15px] font-bold tracking-[0.06em] text-[#9a6700] uppercase";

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
            {/* Dueño, 8-dic-2026: el menú ya no es el botón azul de D. Comparte el fondo blanco del encabezado; solo
                las tres rayas azules escalonadas y la palabra «Menú», con un fondo suave al pasar el dedo. */}
            <button
              type="button"
              onClick={() => menu.current?.showModal()}
              aria-haspopup="dialog"
              className="group -ml-2 flex h-12 cursor-pointer items-center gap-2.5 rounded-full px-2 font-titulo text-[16px] font-bold text-[#0b2545] hover:bg-[#eef4fb] md:text-[17px]"
            >
              <span className="flex flex-col items-start gap-[5px]" aria-hidden="true">
                <span className="h-[2.5px] w-6 rounded bg-[#1d6fbf]" />
                <span className="h-[2.5px] w-[18px] rounded bg-[#1d6fbf] transition-[width] group-hover:w-6" />
                <span className="h-[2.5px] w-3 rounded bg-[#1d6fbf] transition-[width] group-hover:w-6" />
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
                className="flex size-12 items-center justify-center rounded-full text-[#15803d] hover:bg-[#ecf7f0] md:w-auto md:gap-1.5 md:px-3 md:font-titulo md:text-[16px] md:font-semibold"
              >
                {/* Dueño, 8-dic-2026: solo el ícono de WhatsApp con un contorno delgado, sin el círculo verde. */}
                <IconoWhatsappContorno className="size-7" />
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
            {whatsapp && (
              // Dueño, 8-dic-2026: el empleado más grande y el botón verde con aire. Arriba, el empleado (58 % del ancho)
              // y la pregunta; abajo, el botón verde a todo lo ancho, en un solo renglón, como el mostrador donde se
              // recarga. Así el texto nunca queda pegado a las orillas, ni en 320 px.
              <a
                href={ayuda.enlace || whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                data-evento="toca_whatsapp"
                className="group block overflow-hidden rounded-2xl bg-[radial-gradient(circle_at_22%_100%,#2c5a8f_0%,#13345e_42%,#0b2545_78%)] text-white"
              >
                <span className={`grid items-end ${ayuda.foto ? "grid-cols-[58%_minmax(0,1fr)]" : ""}`}>
                  {ayuda.foto && (
                    // El empleado sale del fondo del recuadro, sin círculo, con los brazos sobre el botón.
                    <Image src={ayuda.foto} loading="eager" alt={ayuda.alt} width={1217} height={941} sizes="(min-width: 1024px) 260px, 58vw" className="mt-3 block h-auto w-full [filter:drop-shadow(0_6px_10px_rgba(0,0,0,0.35))]" />
                  )}
                  {ayuda.titulo && <span className="self-center py-4 pr-4 pl-3 font-titulo text-[20px] leading-[1.15] font-bold text-balance min-[360px]:text-[22px]">{ayuda.titulo}</span>}
                </span>
                {/* El ícono va dentro del renglón: si el texto no cabe en uno, se parte en dos renglones parejos y centrados
                    con el ícono pegado a la primera palabra. */}
                <span className="mx-3 mb-3 flex min-h-14 items-center justify-center rounded-xl bg-[#15803d] px-4 py-3 text-[16px] leading-[1.3] font-semibold group-hover:bg-[#116932] min-[360px]:text-[17px]">
                  <span className="text-center text-balance">
                    <IconoWhatsapp className="mr-2 inline-block size-6 align-[-6px]" />
                    {ayuda.boton}
                  </span>
                </span>
              </a>
            )}
            {productos.length > 0 && (
              <>
                <p className={`${etiqueta} mt-6`}>{textos.productos}</p>
                {/* En pantallas de menos de 360 px los nombres no caben junto a la foto: un producto por renglón. */}
                <ul className="m-0 mt-2 grid list-none grid-cols-1 gap-2 p-0 min-[360px]:grid-cols-2">
                  {productos.map((e) => (
                    <li key={e.id}>
                      <a href={e.url} onClick={cerrar} className="flex h-full min-h-16 items-center gap-2.5 rounded-xl border border-[#dde2e8] p-2 text-[16px] leading-tight font-semibold hover:border-[#0b2545]">
                        {e.foto && (
                          <span className="relative size-12 shrink-0 overflow-hidden rounded-lg bg-white">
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
                  <span aria-hidden="true" className="text-[24px] text-[#9a6700]">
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
        {/* En <body>: así queda encima de la barra de compra y de todo lo fijo de la página. */}
        {carrito && createPortal(carrito.anadido ? <AvisoAgregadoD cerrar={cerrarCarrito} verCarrito={() => setCarrito({ anadido: false })} /> : <PanelCarritoD cerrar={cerrarCarrito} textoVacio="Evite inundaciones" />, document.body)}
      </header>
    </>
  );
}
