"use client";

// El recuadro de compra de la ficha, pieza compartida de A, B y C (dueño, 10-dic-2026: el de C, C1-P1 Mapa 29 a 48,
// queda como el de las tres fichas; cada versión le pasa sus colores con «clases», y sin «clases» se ve como en C).
// Cambios del 10-dic-2026:
// - «Más de 120 cm» ya no lleva a otra página: al tocarlo se abre ahí mismo, con movimiento, la misma respuesta que sale
//   si escribe más de 120 en la medida («Su entrada necesita una compuerta hecha a su medida» con su botón);
// - íconos nuevos y más claros para la garantía, el pago y la devolución (IconoCompra);
// - debajo, los logos de los pagos que se aceptan hoy (pago/Iconos).
// Viene de CompraE (investigación, producto › 4 a 6 y 14), que junta lo mejor que ya existía:
// Dueño, 8-dic-2026 («más orden» en el recuadro): dos pasos numerados, «1 ¿Cuánto mide su entrada?» (el recuadro de la medida y
// «¿Cómo medir?») y «2 Elija su tamaño» (los tamaños en lista, uno por renglón, distinta de los cuadros de C y D). El
// tamaño elegido queda marcado en la lista; ya no se repite abajo con «Eligió la…».
// - «Elija su tamaño» con «¿Cómo medir?» al lado (la ventana con el video de B, ComoMedir);
// - el recuadro de la medida de B (CompraFicha): escribe cuánto mide su entrada y se elige solo el tamaño que le queda,
//   o le ofrece la hecha a la medida, la Mini o WhatsApp, con las mismas animaciones (versiones.css › .medida-*);
// - los botones grandes de los tamaños de D (BotonesTamanoD), con su medida, y «Más de 120 cm» a la medida;
// - el botón de comprar a todo lo ancho y, junto a él, la garantía, el pago seguro y la devolución en una línea cada uno;
//   debajo, «¿Dudas? Escríbanos por WhatsApp»;
// - la barra fija de compra de D: en el celular y la tableta aparece cuando el botón principal sale de la pantalla.
// Usa el mismo carrito de B, C y D.

import Image from "next/image";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { conMensaje, type Tamano } from "../landing/datos";
import { ComoMedir } from "../landing/ComoMedir";
import { IconoWhatsapp } from "../landing/piezas";
import type { TextosCompra, TextosComoMedir } from "../landing/textos";
import { anadirAlCarrito, hastaCm, pesosD } from "../d/ElegirTamanoD";
import { BOTON_D, IconoD } from "../d/comun";
import { LogoAmex, LogoMastercard, LogoMercadoPago, LogoOxxo, LogoPaypal, LogoVisa } from "@/components/pago/Iconos";

/** Avisa a la medición de algo que no es un clic (escribir la medida). */
function medir(nombre: string) {
  document.dispatchEvent(new CustomEvent("dlv-evento", { detail: nombre }));
}

const RANGO = /(\d+)\s*–\s*(\d+)/;

/** El tamaño que le queda a una entrada de «cm» de ancho (el mismo cálculo del recuadro de B). */
function tamanoPara(cm: number, tamanos: Tamano[]): { tamano: Tamano } | { fuera: "chica" | "grande" } | null {
  const conRango = tamanos
    .map((t) => {
      const m = t.medidas.match(RANGO);
      return m ? { t, desde: Number(m[1]), hasta: Number(m[2]) } : null;
    })
    .filter((x): x is NonNullable<typeof x> => x !== null)
    .sort((a, b) => a.desde - b.desde);
  if (!conRango.length || !Number.isFinite(cm) || cm <= 0) return null;
  if (cm < conRango[0].desde) return { fuera: "chica" };
  if (cm > conRango[conRango.length - 1].hasta + 0.99) return { fuera: "grande" };
  for (let i = 0; i < conRango.length; i++) {
    const siguiente = conRango[i + 1];
    if (!siguiente || cm < siguiente.desde) return { tamano: conRango[i].t };
  }
  return null;
}

function Sello({ color, icono, frase, foto, contenida, children }: { color: string; icono: ReactNode; frase: string; foto: string; contenida: boolean; children: ReactNode }) {
  return (
    <div className="mt-2.5 overflow-hidden rounded-xl bg-white">
      <p className={`m-0 flex items-center gap-2 px-3 py-2 font-titulo text-[17px] leading-snug font-semibold text-white ${color}`}>
        <span className="shrink-0" aria-hidden="true">
          {icono}
        </span>
        {frase}
      </p>
      <div className="flex items-center gap-3 p-3">
        {foto && (
          <div className="relative h-[70px] w-[90px] shrink-0 overflow-hidden rounded-md">
            <Image src={foto} alt="" fill sizes="90px" className={`medida-foto ${contenida ? "object-contain" : "object-cover"}`} />
          </div>
        )}
        <div className="min-w-0 flex-1 text-[16px] leading-snug text-[#1f2a37]">{children}</div>
      </div>
    </div>
  );
}

const Palomita = () => (
  <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" focusable="false">
    <path d="M5 12.5l4.5 4.5L19 7.5" className="medida-palomita" />
  </svg>
);
const Ancho = () => (
  <svg viewBox="0 0 30 24" className="h-5 w-[26px]" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" focusable="false">
    <path d="M6 12h18" />
    <path d="M10 7l-5 5 5 5" className="medida-ancho-izq" />
    <path d="M20 7l5 5-5 5" className="medida-ancho-der" />
  </svg>
);
const Angosto = () => (
  <svg viewBox="0 0 34 24" className="h-5 w-7" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" focusable="false">
    <g className="medida-angosto-izq">
      <path d="M2 12h10" />
      <path d="M8.5 8l4 4-4 4" />
    </g>
    <g className="medida-angosto-der">
      <path d="M32 12H22" />
      <path d="M25.5 8l-4 4 4 4" />
    </g>
  </svg>
);

function TituloPaso({ numero, children, extra, clase = CLASES_C.numero }: { numero?: number; children: ReactNode; extra?: ReactNode; clase?: string }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
      <p className="m-0 flex items-center gap-2.5 font-titulo text-[20px] leading-tight font-bold">
        {numero && <span className={`flex size-8 shrink-0 items-center justify-center rounded-full text-[16px] font-extrabold ${clase}`}>{numero}</span>}
        {children}
      </p>
      {extra}
    </div>
  );
}

const BOTON_AZUL = "mt-2 flex min-h-12 w-full items-center justify-center rounded-xl bg-[#0b2545] px-4 text-center font-titulo text-[17px] font-semibold text-white hover:bg-[#13345e]";

/** Los colores del recuadro. Sin nada, los de C; A y B pasan los suyos. */
export type ClasesCompra = {
  /** Botón de comprar (y el de la barra fija). */
  boton: string;
  /** Botón de la hecha a la medida y de la Mini. */
  botonSecundario: string;
  /** Círculo con el número del paso. */
  numero: string;
  /** Renglón del tamaño elegido y su punto. */
  elegido: string;
  punto: string;
  /** «¿Cómo medir?». */
  enlace: string;
  /** Círculo del ícono de la garantía y el pago. */
  icono: string;
};

export const CLASES_C: ClasesCompra = {
  boton: BOTON_D,
  botonSecundario: BOTON_AZUL,
  numero: "bg-[#0b2545] text-[#ffc83d]",
  elegido: "bg-[#0b2545] text-white",
  punto: "border-[#ffc83d] bg-[#ffc83d]",
  enlace: "text-[#0b2545] decoration-[#ffc83d]",
  icono: "bg-[#e8f5ec] text-[#15803d]",
};

/** Íconos de la garantía, el pago y la devolución (dueño, 10-dic-2026: más claros). Los demás, de D. */
export function IconoCompra({ nombre, className = "size-5" }: { nombre: string; className?: string }) {
  const comun = { viewBox: "0 0 24 24", className, fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true, focusable: false };
  if (nombre === "garantia")
    return (
      <svg {...comun}>
        <path d="M12 2.8 4.5 5.6v5.6c0 4.6 3.1 8.6 7.5 10 4.4-1.4 7.5-5.4 7.5-10V5.6L12 2.8z" />
        <path d="m8.6 12.1 2.4 2.4 4.5-4.6" strokeWidth="2.4" />
      </svg>
    );
  if (nombre === "pago")
    return (
      <svg {...comun}>
        <rect x="2.5" y="5" width="19" height="14" rx="2.4" />
        <path d="M2.5 9.5h19" strokeWidth="2.6" />
        <path d="M6 15h4" />
      </svg>
    );
  if (nombre === "devolucion")
    return (
      <svg {...comun}>
        <path d="M4 9.5h11a5 5 0 0 1 0 10H9" />
        <path d="m8 5.5-4 4 4 4" />
      </svg>
    );
  return <IconoD nombre={nombre} className={className} />;
}

/** Los pagos que se aceptan hoy (dueño, 10-dic-2026). OXXO va junto a Mercado Pago, porque se paga dentro de él. */
function LogosPago({ centrado = false }: { centrado?: boolean }) {
  return (
    <ul className={`m-0 mt-3 flex list-none flex-wrap items-center gap-1.5 p-0 sm:gap-2 ${centrado ? "justify-center" : ""}`} aria-label="Formas de pago">
      {[LogoVisa, LogoMastercard, LogoAmex, LogoMercadoPago, LogoOxxo].map((Logo, i) => (
        <li key={i} className="flex">
          <Logo className="h-[26px] w-[40px] shrink-0 rounded-[4px] ring-1 ring-[#dde2e8] sm:h-7 sm:w-[44px]" />
        </li>
      ))}
      <li className="flex h-[26px] items-center rounded-[4px] bg-white px-1.5 ring-1 ring-[#dde2e8] sm:h-7 sm:px-2">
        <LogoPaypal className="text-[13px] sm:text-[14px]" />
      </li>
    </ul>
  );
}

export type TextosCompraCD = {
  tamano: string;
  comoMedir: string;
  /** «¿Cuánto mide su entrada?»: vacío, sin el recuadro de la medida. */
  medida: string;
  masAncha: string;
  masAnchaTexto: string;
  elegiste: string;
  anadir: string;
  agotado: string;
  falta: string;
  whatsapp: string;
  politica: string;
  barraElegir: string;
  barraDesde: string;
  barraAntes: string;
  medidaResultado: TextosCompra;
  comoMedirVentana: TextosComoMedir;
};

export function CompraCD({
  tamanos,
  textos,
  enlaceMasAncha,
  whatsapp,
  garantias,
  enlacePolitica,
  fotos,
  mini,
  clases,
  pagos = true,
  masAnchaWhatsapp = false,
  tamanoDesdeEnlace = false,
  sinBotonMasAncha = false,
  centrado = false,
}: {
  tamanos: Tamano[];
  textos: TextosCompraCD;
  /** Colores de la versión (sin nada, los de C). */
  clases?: Partial<ClasesCompra>;
  /** Los logos de los pagos debajo de la garantía. */
  pagos?: boolean;
  enlaceMasAncha?: string;
  /** El botón de «Más de … cm» lleva a WhatsApp: con su ícono y en otra pestaña (A, 10-dic-2026). Sin nada, como en C. */
  masAnchaWhatsapp?: boolean;
  /** Con ?variant=… en la dirección, ese tamaño llega elegido (la tabla del paso 2 de la portada de C, 10-dic-2026). Sin
      nada, como antes. */
  tamanoDesdeEnlace?: boolean;
  /** Sin el botón «Más de … cm» debajo de los tamaños; quien mide más lo sigue viendo en «¿Cuánto mide su entrada?»
      (A, dueño 11-dic-2026, Mapa 603). Sin nada, como antes. */
  sinBotonMasAncha?: boolean;
  /** La garantía, el pago seguro y los logos de pago centrados (A, dueño 11-dic-2026, Mapa 604-609, 29 y 35). */
  centrado?: boolean;
  /** Enlace de WhatsApp con su mensaje ya escrito (vacío: sin el botón). */
  whatsapp: string;
  /** Lo que va junto al botón: garantía, pago seguro, devolución (ícono y texto). */
  garantias: { id: string; icono: string; texto: string }[];
  enlacePolitica?: string;
  fotos: { tamano: string; tamanoRecorte: boolean; medida: string; mini: string };
  mini: { desde: number; enlace: string } | null;
}) {
  const [elegido, setElegido] = useState<number | undefined>(tamanos.length === 1 ? tamanos[0].id : undefined);
  const [aviso, setAviso] = useState("");
  const [medida, setMedida] = useState("");
  const [medido, setMedido] = useState(false);
  const caja = useRef<HTMLDivElement>(null);
  const boton = useRef<HTMLButtonElement>(null);
  const [verBarra, setVerBarra] = useState(false);
  const [verMasAncha, setVerMasAncha] = useState(false);
  const id = useId();
  const c = { ...CLASES_C, ...clases };

  // Con tamanoDesdeEnlace, el tamaño de ?variant=… llega elegido. Se lee la dirección una vez al abrir.
  useEffect(() => {
    if (!tamanoDesdeEnlace) return;
    const v = Number(new URLSearchParams(window.location.search).get("variant"));
    const x = tamanos.find((y) => y.id === v);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- se lee la dirección una vez al abrir
    if (x && x.existencias !== 0) setElegido(x.id);
  }, [tamanoDesdeEnlace, tamanos]);

  // La barra fija aparece cuando el botón principal ya salió de la pantalla por arriba (la persona bajó más allá de él;
  // investigación, producto › 14). Al abrir la página no sale: arriba ya se ven el precio y los tamaños.
  useEffect(() => {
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
  }, []);

  const t = tamanos.find((x) => x.id === elegido);
  const base = tamanos.reduce((m, x) => (x.precio < m.precio ? x : m), tamanos[0]);
  const conMedidas = tamanos.length > 1 && tamanos.every((x) => RANGO.test(x.medidas));
  const variosPrecios = new Set(tamanos.map((x) => x.precio)).size > 1;
  const visto = t ?? base;
  const hasta = hastaCm(tamanos);
  const pasoMedida = !!textos.medida && conMedidas;
  const comoMedir =
    textos.comoMedir && conMedidas ? (
      <ComoMedir
        texto={textos.comoMedir}
        tamanos={tamanos.map((x) => ({ nombre: x.nombre, medidas: x.medidas }))}
        textos={textos.comoMedirVentana}
        className={`min-h-11 cursor-pointer text-[17px] font-semibold underline decoration-[3px] underline-offset-4 ${c.enlace}`}
      />
    ) : null;

  const cm = Number(medida.replace(",", "."));
  const cmEscrito = medida.replace(",", ".");
  const resultado = medida.replace(/\D/g, "").length >= 2 ? tamanoPara(cm, tamanos) : null;
  const claveResultado = !resultado ? "nada" : "tamano" in resultado ? `tamano-${resultado.tamano.id}` : `${resultado.fuera}-${mini && cm >= mini.desde ? "mini" : "no"}`;
  const tm = textos.medidaResultado;

  const alMedir = (valor: string) => {
    setMedida(valor);
    const r = valor.replace(/\D/g, "").length >= 2 ? tamanoPara(Number(valor.replace(",", ".")), tamanos) : null;
    if (r && "tamano" in r && r.tamano.existencias !== 0 && r.tamano.id !== elegido) {
      setElegido(r.tamano.id);
      setAviso("");
      medir("elige_tamano");
    }
    if (!medido && valor.length >= 2) {
      setMedido(true);
      medir("usa_medida");
    }
  };

  const anadir = () => {
    if (!t) {
      setAviso(textos.falta);
      caja.current?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    if (t.existencias === 0) return;
    setAviso(anadirAlCarrito(t));
  };

  if (!tamanos.length) return null;
  return (
    <div className="text-[#0b2545]">
      {tamanos.length > 1 && (
        <div ref={caja} id="tamanos" className="scroll-mt-28">
          {pasoMedida ? (
            <TituloPaso numero={1} clase={c.numero}>
              {textos.medida}
            </TituloPaso>
          ) : (
            <TituloPaso extra={comoMedir}>{textos.tamano}</TituloPaso>
          )}
          {textos.medida && conMedidas && (
            <div className="mt-2.5 rounded-xl bg-[#f4f6f8] px-3.5 py-3">
              {/* La pregunta ya es el título del paso 1: aquí solo para lectores de pantalla. */}
              <label htmlFor={`${id}-medida`} className="sr-only">
                {textos.medida}
              </label>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <div className="relative w-36">
                <input
                  id={`${id}-medida`}
                  type="text"
                  inputMode="decimal"
                  autoComplete="off"
                  placeholder={tm.placeholder}
                  value={medida}
                  onChange={(e) => alMedir(e.target.value.replace(/[^\d.,]/g, "").slice(0, 5))}
                  aria-describedby={`${id}-resultado`}
                  className="h-12 w-full rounded-lg border-2 border-[#c9d1db] bg-white pr-11 pl-3 text-[18px] font-semibold text-[#0b2545] placeholder:font-normal placeholder:text-[#6b7686] focus:border-[#0b2545] focus:outline-none"
                />
                <span className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-[16px] text-[#4a5568]">cm</span>
              </div>
              {comoMedir}
              </div>
              <div id={`${id}-resultado`} aria-live="polite" className={`medida-crece grid ${resultado ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                <div className="min-h-0 overflow-hidden">
                  <div key={claveResultado} className="medida-entra">
                    {resultado && "tamano" in resultado && (
                      <Sello color="bg-[#1a7f37]" icono={<Palomita />} frase={tm.teQueda.replace("{cm}", cmEscrito).replace("{tamano}", resultado.tamano.nombre)} foto={fotos.tamano} contenida={fotos.tamanoRecorte}>
                        <p className="m-0 font-titulo text-[20px] leading-tight font-bold text-[#0b2545]">{resultado.tamano.nombre}</p>
                        <p className="m-0">{tm.teQuedaDetalle.replace("{medidas}", resultado.tamano.medidas.replace("–", " a "))}</p>
                      </Sello>
                    )}
                    {resultado && "fuera" in resultado && resultado.fuera === "grande" && (
                      <>
                        <Sello color="bg-[#0b2545]" icono={<Ancho />} frase={tm.masAncha} foto={fotos.medida} contenida={false}>
                          <p className="m-0">{tm.masAnchaDetalle}</p>
                        </Sello>
                        {enlaceMasAncha && (
                          <a
                            href={enlaceMasAncha}
                            {...(masAnchaWhatsapp && /^https?:/.test(enlaceMasAncha) ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                            className={`${c.botonSecundario} ${masAnchaWhatsapp ? "gap-2" : ""}`}
                          >
                            {masAnchaWhatsapp && <IconoWhatsapp className="size-5 shrink-0" />}
                            {tm.masAnchaEnlace}
                          </a>
                        )}
                      </>
                    )}
                    {resultado && "fuera" in resultado && resultado.fuera === "chica" && mini && cm >= mini.desde && (
                      <>
                        <Sello color="bg-[#9a6700]" icono={<Angosto />} frase={tm.mini} foto={fotos.mini} contenida={false}>
                          <p className="m-0">{tm.miniDetalle}</p>
                        </Sello>
                        <a href={mini.enlace} className={c.botonSecundario}>
                          {tm.miniEnlace}
                        </a>
                      </>
                    )}
                    {resultado && "fuera" in resultado && resultado.fuera === "chica" && !(mini && cm >= mini.desde) && (
                      <div className="mt-2.5 rounded-xl border-2 border-[#0b2545] bg-white p-3">
                        <p className="m-0 font-titulo text-[18px] leading-snug font-semibold">{tm.masAngosta.replace("{cm}", cmEscrito)}</p>
                        <p className="m-0 mt-1 text-[16px] leading-snug text-[#1f2a37]">{tm.masAngostaDetalle}</p>
                        <a
                          href={conMensaje(whatsapp || "https://api.whatsapp.com/send?phone=526682419579", tm.mensajeAngosta.replace("{cm}", cmEscrito))}
                          target="_blank"
                          rel="noopener noreferrer"
                          data-evento="toca_whatsapp"
                          className="mt-3 flex min-h-12 items-center justify-center gap-2 rounded-xl border-2 border-[#15803d] px-3 text-center font-titulo text-[17px] font-semibold text-[#116932]"
                        >
                          <IconoWhatsapp className="size-5 shrink-0 text-[#15803d]" />
                          {tm.masAngostaEnlace}
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {pasoMedida && (
            <div className="mt-5 border-t border-[#dde2e8] pt-4">
              <TituloPaso numero={2} clase={c.numero}>{textos.tamano}</TituloPaso>
            </div>
          )}
          <div role="radiogroup" aria-label={textos.tamano} className="mt-2.5 divide-y divide-[#dde2e8] overflow-hidden rounded-xl border border-[#c9d1db]">
            {tamanos.map((x) => {
              const si = x.id === elegido;
              const agotado = x.existencias === 0;
              return (
                <button
                  key={x.id}
                  type="button"
                  role="radio"
                  aria-checked={si}
                  disabled={agotado}
                  onClick={() => {
                    setElegido(x.id);
                    setAviso("");
                    medir("elige_tamano");
                  }}
                  className={`flex min-h-14 w-full cursor-pointer items-center gap-3 px-3.5 py-2 text-left transition-colors disabled:cursor-not-allowed disabled:opacity-45 ${si ? c.elegido : "bg-white text-[#0b2545] hover:bg-[#f2f6fb]"}`}
                >
                  <span aria-hidden="true" className={`flex size-[22px] shrink-0 items-center justify-center rounded-full border-2 ${si ? c.punto.split(" ").filter((x) => x.startsWith("border")).join(" ") : "border-[#9fb3c8]"}`}>
                    {si && <span className={`size-2.5 rounded-full ${c.punto.split(" ").filter((x) => x.startsWith("bg")).join(" ")}`} />}
                  </span>
                  <span className="flex-1 font-titulo text-[18px] leading-tight font-bold">{conMedidas ? x.medidas : x.nombre}</span>
                  {(conMedidas || variosPrecios || agotado) && <span className={`text-[15px] ${si ? "text-white/85" : "text-[#4a5568]"}`}>{agotado ? textos.agotado : conMedidas ? x.nombre : pesosD(x.precio)}</span>}
                </button>
              );
            })}
          </div>
          {conMedidas && enlaceMasAncha && hasta && !sinBotonMasAncha && (
            <>
              <button
                type="button"
                aria-expanded={verMasAncha}
                aria-controls={`${id}-mas-ancha`}
                onClick={() => {
                  setVerMasAncha(!verMasAncha);
                  if (!verMasAncha) medir("mas_ancha");
                }}
                className="mt-2 flex min-h-14 w-full cursor-pointer items-center gap-3 rounded-xl border-2 border-dashed border-[#9a6700] bg-[#fffaeb] px-3.5 py-2 text-left text-[#7a5200]"
              >
                <IconoD nombre="ancho" className="size-[22px]" />
                <span className="flex-1 leading-tight">
                  <span className="block font-titulo text-[17px] font-bold">{textos.masAncha.replace("{hasta}", String(hasta))}</span>
                  <span className="block text-[15px]">{textos.masAnchaTexto}</span>
                </span>
                <svg viewBox="0 0 24 24" className={`size-6 shrink-0 transition-transform duration-300 ${verMasAncha ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </button>
              <div id={`${id}-mas-ancha`} className={`medida-crece grid ${verMasAncha ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`} inert={!verMasAncha}>
                <div className="min-h-0 overflow-hidden">
                  {verMasAncha && (
                    <div className="medida-entra">
                      <Sello color="bg-[#0b2545]" icono={<Ancho />} frase={tm.masAncha} foto={fotos.medida} contenida={false}>
                        <p className="m-0">{tm.masAnchaDetalle}</p>
                      </Sello>
                      <a
                        href={enlaceMasAncha}
                        {...(/^https?:/.test(enlaceMasAncha) ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                        data-evento="ve_a_la_medida"
                        className={`${c.botonSecundario} ${masAnchaWhatsapp ? "gap-2" : ""}`}
                      >
                        {masAnchaWhatsapp && <IconoWhatsapp className="size-5 shrink-0" />}
                        {tm.masAnchaEnlace}
                      </a>
                    </div>
                  )}
                </div>
              </div>
            </>
          )}
        </div>
      )}

      <button ref={boton} type="button" onClick={anadir} disabled={t?.existencias === 0} data-evento="agrega_carrito" className={`${c.boton} ${tamanos.length > 1 ? "mt-4" : ""} w-full text-[20px] sm:w-full`}>
        {textos.anadir}
        <svg viewBox="0 0 24 24" className="size-6 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
          <path d="M3 4h2.2l2.1 10.6a1.6 1.6 0 0 0 1.6 1.3h8.4a1.6 1.6 0 0 0 1.6-1.2L20.5 8H6.2" />
          <circle cx="9.5" cy="19.5" r="1.4" fill="currentColor" stroke="none" />
          <circle cx="17" cy="19.5" r="1.4" fill="currentColor" stroke="none" />
        </svg>
      </button>
      {aviso && (
        <p className="m-0 mt-2 text-[17px] font-semibold text-[#b42318]" role="status">
          {aviso}
        </p>
      )}

      {garantias.length > 0 && (
        <ul className={`m-0 mt-4 list-none border-t border-[#dde2e8] p-0 pt-4 grid ${centrado ? "grid-cols-2 gap-3" : "gap-2.5"}`}>
          {garantias.map((g) => (
            <li key={g.id} data-pieza={g.id} className={`flex items-center leading-snug font-semibold ${centrado ? "flex-col gap-1.5 text-center text-[16px]" : "gap-3 text-[17px]"}`}>
              <span className={`flex size-9 shrink-0 items-center justify-center rounded-full ${c.icono}`}>
                <IconoCompra nombre={g.icono} className="size-5" />
              </span>
              {g.texto}
            </li>
          ))}
        </ul>
      )}
      {pagos && <LogosPago centrado={centrado} />}
      {enlacePolitica && textos.politica && (
        <a href={enlacePolitica} className={`mt-1.5 ${centrado ? "mx-auto flex w-fit" : "ml-12 inline-flex"} min-h-11 items-center text-[16px] font-semibold text-[#0b2545] underline underline-offset-4`}>
          {textos.politica}
        </a>
      )}
      {whatsapp && (
        <a href={whatsapp} target="_blank" rel="noopener noreferrer" data-evento="toca_whatsapp" className="mt-3 flex min-h-14 w-full items-center justify-center gap-2.5 rounded-xl border-2 border-[#15803d] px-4 text-center font-titulo text-[18px] font-semibold text-[#116932] hover:bg-[#15803d]/5">
          <IconoWhatsapp className="size-6 text-[#15803d]" />
          {textos.whatsapp}
        </a>
      )}

      <div
        aria-hidden={!verBarra}
        inert={!verBarra}
        className={`fixed inset-x-0 bottom-0 z-40 border-t border-[#c9d1db] bg-white pb-[env(safe-area-inset-bottom)] shadow-[0_-6px_18px_-12px_rgba(11,37,69,0.4)] transition-[transform,visibility] duration-300 will-change-transform lg:hidden ${verBarra ? "visible translate-y-0" : "invisible translate-y-full"}`}
      >
        <div className="marco-version flex items-center gap-3 py-2.5">
          <p className="m-0 flex flex-col leading-tight text-[#0b2545]">
            {!t && variosPrecios && <span className="text-[13px] text-[#4a5568]">{textos.barraDesde}</span>}
            <span className="font-titulo text-[24px] leading-[1.1] font-bold">{pesosD(visto.precio)}</span>
            {visto.precioAntes && visto.precioAntes > visto.precio && (
              <span className="text-[13px] text-[#4a5568]">
                {textos.barraAntes} <s>{pesosD(visto.precioAntes)}</s>
              </span>
            )}
          </p>
          <button
            type="button"
            onClick={t ? anadir : () => caja.current?.scrollIntoView({ behavior: "smooth", block: "center" })}
            disabled={t?.existencias === 0}
            data-evento={t ? "agrega_carrito" : "boton_barra"}
            className={`${c.boton} min-h-12 flex-1 px-4 text-[18px] shadow-none sm:w-auto`}
          >
            {t ? textos.anadir : textos.barraElegir}
          </button>
        </div>
      </div>
    </div>
  );
}
