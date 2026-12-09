"use client";

// Compra en la ficha de las versiones: tamaños, «¿Cuánto mide tu entrada?» (opcional), el botón y su aviso.
// Mapa de calor (11-nov-2026): elegir tamaño es lo primero que la gente sí hace y la guía «¿Qué tamaño necesito?»
// se abre y se cierra sin decidir. Por eso:
// - cada tamaño dice su medida, sin abrir nada;
// - con la medida de la entrada se elige solo el tamaño que le queda (o se ofrece la medida especial o WhatsApp);
// - el botón dice el precio del tamaño elegido y, sin tamaño, lleva a elegirlo en vez de fallar.
// El tamaño elegido lo comparten la barra de compra del celular y este bloque (eleccion.ts).

import Image from "next/image";
import { useEffect, useId, useState, type ReactNode } from "react";
import { conMensaje, type Tamano } from "./datos";
import { agregarElegido, elegir, useElegido } from "./eleccion";
import { ComoMedir } from "./ComoMedir";
import { TEXTOS_COMPRA, type TextosComoMedir, type TextosCompra } from "./textos";


import { CLASE_BOTON, IconoWhatsapp } from "./piezas";
import { formato } from "./formato";

/** Avisa a la medición de algo que no es un clic (escribir la medida). */
function medir(nombre: string) {
  document.dispatchEvent(new CustomEvent("dlv-evento", { detail: nombre }));
}

const RANGO = /(\d+)\s*–\s*(\d+)/;

/** El tamaño que le queda a una entrada de «cm» de ancho. Los rangos van seguidos: 78.5 cm todavía es el primero. */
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

/** «69–78 cm» → [69, 78]. */
function rango(medidas: string): [number, number] | null {
  const m = medidas.match(RANGO);
  return m ? [Number(m[1]), Number(m[2])] : null;
}

/** Diseño M4 que eligió el dueño (30-nov-2026): franja de color con la frase y, debajo, la foto con el detalle. También lo
 *  usa la tabla de tamaños de la Portada de F1 al tocar un tamaño (PasosMedir, dueño 9-dic-2026). */
export function Sello({ color, icono, frase, foto, contenida, children }: { color: string; icono: ReactNode; frase: string; foto: string; contenida: boolean; children: ReactNode }) {
  return (
    <div className="mt-2.5 overflow-hidden rounded-xl bg-white">
      <p className={`m-0 flex items-center gap-2 px-3 py-2 font-titulo text-[16px] leading-snug font-semibold text-white ${color}`}>
        <span className="shrink-0" aria-hidden="true">
          {icono}
        </span>
        {frase}
      </p>
      <div className="flex items-center gap-3 p-3">
        <div className="relative h-[70px] w-[90px] shrink-0 overflow-hidden rounded-md">
          <Image src={foto} alt="" fill sizes="90px" className={`medida-foto ${contenida ? "object-contain" : "object-cover"}`} />
        </div>
        <div className="min-w-0 flex-1 text-[15px] leading-5 text-tinta">{children}</div>
      </div>
    </div>
  );
}

const CLASE_BOTON_AZUL =
  "mt-2 flex min-h-12 w-full items-center justify-center rounded-xl bg-marino px-4 text-center font-titulo text-[16px] font-medium text-white hover:bg-marino/90";

export const IconoPalomita = () => (
  <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" focusable="false">
    <path d="M5 12.5l4.5 4.5L19 7.5" className="medida-palomita" />
  </svg>
);

/** ↔ de «hecha a su medida» (animación H3, dueño 30-nov-2026): la línea queda fija y las puntas empujan hacia afuera
 *  dos veces, de ida y vuelta, y terminan en su lugar. */
const IconoAncho = () => (
  <svg viewBox="0 0 30 24" className="h-5 w-[26px]" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" focusable="false">
    <path d="M6 12h18" />
    <path d="M10 7l-5 5 5 5" className="medida-ancho-izq" />
    <path d="M20 7l5 5-5 5" className="medida-ancho-der" />
  </svg>
);

/** →← de la Mini (animación N1, dueño 30-nov-2026): las flechas se acercan al centro tres veces, de ida y vuelta,
 *  dejando siempre aire entre las puntas (8 de distancia; cada una se mueve a lo más 2.5). */
const IconoAngosto = () => (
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

export function CompraFicha({
  titulo,
  tamanos,
  textoMedir,
  textoAyuda,
  textoMedida,
  textoEnlaceMedida,
  enlaceMedida,
  textoBoton,
  textoError,
  whatsapp,
  textos = TEXTOS_COMPRA,
  textosComoMedir,
  fotos,
  mini,
}: {
  titulo: string;
  tamanos: Tamano[];
  textoMedir: string;
  /** «¿Cuánto mide tu entrada?»: si viene vacío, no se muestra la ayuda para medir. */
  textoAyuda: string;
  textoMedida: string;
  textoEnlaceMedida: string;
  enlaceMedida: string;
  textoBoton: string;
  textoError: string;
  whatsapp: string;
  textos?: TextosCompra;
  textosComoMedir?: TextosComoMedir;
  /** Fotos del resultado de la medida: la del tamaño que le queda, la hecha a la medida y la Mini. */
  fotos: { tamano: string; tamanoRecorte: boolean; medida: string; mini: string };
  /** La Mini Compuerta para entradas más angostas que el tamaño más chico (null en la página de la propia Mini). */
  mini: { desde: number; enlace: string } | null;
}) {
  const elegido = useElegido();
  const [aviso, setAviso] = useState("");
  const [medida, setMedida] = useState("");
  const [medido, setMedido] = useState(false);
  const nombre = useId();
  const idAviso = `${nombre}-aviso`;
  const idAyuda = `${nombre}-ayuda`;

  const actual = tamanos.find((t) => t.id === elegido) ?? null;
  const cmNumero = Number(medida.replace(",", "."));
  const cmEscrito = medida.replace(",", ".");
  // El resultado sale desde dos dígitos (dueño, 30-nov-2026): con un solo número aún está escribiendo y no debe salir
  // «más angosta».
  const completa = medida.replace(/\D/g, "").length >= 2;
  const resultado = completa ? tamanoPara(cmNumero, tamanos) : null;
  const claveResultado = !resultado ? "nada" : "tamano" in resultado ? `tamano-${resultado.tamano.id}` : `${resultado.fuera}-${mini && cmNumero >= mini.desde ? "mini" : "no"}`;
  const unico = tamanos.length === 1;
  // Para la tabla de «Ver pasos clave»: solo los tamaños con medidas.
  const pasos = tamanos.filter((t) => t.medidas).map((t) => ({ nombre: t.nombre, medidas: t.medidas }));

  // Con ?variant=… en la dirección (la tabla de tamaños de la portada de F1, dueño 3-dic-2026), ese tamaño llega elegido.
  useEffect(() => {
    const id = Number(new URLSearchParams(window.location.search).get("variant"));
    const t = tamanos.find((x) => x.id === id);
    if (t && !(t.existencias !== null && t.existencias <= 0)) elegir(t.id);
  }, [tamanos]);

  function alMedir(valor: string) {
    setMedida(valor);
    const r = valor.replace(/\D/g, "").length >= 2 ? tamanoPara(Number(valor.replace(",", ".")), tamanos) : null;
    if (r && "tamano" in r) {
      const agotado = r.tamano.existencias !== null && r.tamano.existencias <= 0;
      // Elegido por su medida: cuenta igual que tocar el tamaño.
      if (!agotado && r.tamano.id !== elegido) {
        elegir(r.tamano.id);
        medir("elige_tamano");
      }
    }
    if (!medido && valor.length >= 2) {
      setMedido(true);
      medir("usa_medida");
    }
  }

  return (
    <div>
      {textoAyuda && !unico && (
        <div className="mb-3 rounded-xl bg-niebla px-3.5 py-3">
          <label htmlFor={idAyuda} className="block font-titulo text-[16px] leading-5 font-medium">
            {formato(textoAyuda)}
          </label>
          <div className="mt-1.5 flex items-center gap-2">
            <div className="relative w-32">
              <input
                id={idAyuda}
                type="text"
                inputMode="decimal"
                autoComplete="off"
                placeholder={textos.placeholder}
                value={medida}
                onChange={(e) => alMedir(e.target.value.replace(/[^\d.,]/g, "").slice(0, 5))}
                aria-describedby={`${idAyuda}-resultado`}
                className="h-12 w-full rounded-lg border-2 border-linea bg-white pr-11 pl-3 text-[17px] font-semibold text-tinta placeholder:font-normal placeholder:text-texto-suave focus:border-marino focus:outline-none"
              />
              <span className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-[15px] text-texto-suave">cm</span>
            </div>
            {textoMedir && (
              <ComoMedir
                texto={textoMedir}
                tamanos={pasos}
                textos={textosComoMedir}
                className="min-h-11 cursor-pointer text-[15px] font-semibold underline decoration-2 underline-offset-4 hover:decoration-4"
              />
            )}
          </div>
          {/* Sin texto de ayuda mientras no escriben (Producto 74, quitado el 21-nov-2026): el resultado aparece al escribir. */}
          {/* Animación A5 que eligió el dueño (30-nov-2026): el recuadro crece de alto suave (lo de abajo baja poco a poco),
              el resultado sube mientras aparece, la palomita se dibuja y la foto se acerca. Al cambiar de caso o de tamaño
              vuelve a entrar (la clave cambia). Quien pide menos movimiento lo ve sin animación (versiones.css). */}
          <div id={`${idAyuda}-resultado`} aria-live="polite" className={`medida-crece grid ${resultado ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
            <div className="min-h-0 overflow-hidden">
            <div key={claveResultado} className="medida-entra">
            {resultado && "tamano" in resultado && (
              <Sello
                color="bg-[#1a7f37]"
                icono={<IconoPalomita />}
                frase={textos.teQueda.replace("{cm}", cmEscrito).replace("{tamano}", resultado.tamano.nombre)}
                foto={fotos.tamano}
                contenida={fotos.tamanoRecorte}
              >
                <p className="m-0 font-titulo text-[20px] leading-tight font-bold text-marino">{resultado.tamano.nombre}</p>
                {rango(resultado.tamano.medidas) && (
                  <p className="m-0">{textos.teQuedaDetalle.replace("{medidas}", `${rango(resultado.tamano.medidas)?.[0]} a ${rango(resultado.tamano.medidas)?.[1]} cm`)}</p>
                )}
              </Sello>
            )}
            {resultado && "fuera" in resultado && resultado.fuera === "grande" && (
              <Sello color="bg-marino" icono={<IconoAncho />} frase={textos.masAncha} foto={fotos.medida} contenida={false}>
                <p className="m-0">{textos.masAnchaDetalle}</p>
              </Sello>
            )}
            {resultado && "fuera" in resultado && resultado.fuera === "grande" && (
              <a href={enlaceMedida} className={CLASE_BOTON_AZUL}>
                {textos.masAnchaEnlace}
              </a>
            )}
            {resultado && "fuera" in resultado && resultado.fuera === "chica" && mini && cmNumero >= mini.desde && (
              <>
                <Sello color="bg-[#9a6700]" icono={<IconoAngosto />} frase={textos.mini} foto={fotos.mini} contenida={false}>
                  <p className="m-0">{textos.miniDetalle}</p>
                </Sello>
                <a href={mini.enlace} className={CLASE_BOTON_AZUL}>
                  {textos.miniEnlace}
                </a>
              </>
            )}
            {resultado && "fuera" in resultado && resultado.fuera === "chica" && !(mini && cmNumero >= mini.desde) && (
              // Más angosta que todo (diseño M2): la pregunta con su medida y el botón de WhatsApp con su medida ya escrita.
              <div className="mt-2.5 rounded-xl border-2 border-marino bg-white p-3">
                <div className="flex items-start gap-3">
                  <div className="relative size-16 shrink-0 overflow-hidden rounded-lg">
                    <Image src={fotos.mini} alt="" fill sizes="64px" className="object-cover" />
                  </div>
                  <div>
                    <p className="m-0 font-titulo text-[18px] leading-snug font-semibold text-marino">{textos.masAngosta.replace("{cm}", cmEscrito)}</p>
                    <p className="m-0 mt-1 text-[15px] leading-5 text-tinta">{textos.masAngostaDetalle}</p>
                  </div>
                </div>
                <a
                  href={conMensaje(whatsapp, textos.mensajeAngosta.replace("{cm}", cmEscrito))}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-evento="toca_whatsapp"
                  className="mt-3 flex min-h-12 items-center justify-center gap-2 rounded-xl border-2 border-[#1a7f37] px-3 text-center font-titulo text-[16px] font-medium text-[#14632b] hover:bg-[#1a7f37]/5"
                >
                  <IconoWhatsapp className="size-5 shrink-0 text-[#1a7f37]" />
                  {textos.masAngostaEnlace}
                </a>
              </div>
            )}
            </div>
            </div>
          </div>
        </div>
      )}

      {!unico && (
        <fieldset id="tamanos" className="m-0 scroll-mt-28 border-0 p-0" aria-describedby={aviso ? idAviso : undefined}>
          <legend className="float-left flex min-h-9 items-center p-0 font-titulo text-[17px] font-medium">
            {formato(titulo)}
            {/* Sin «·» (regla del dueño): el tamaño elegido va aparte, en gris. */}
            {actual && <span className="ml-2.5 font-sans text-[15px] font-semibold text-texto-suave">{actual.nombre}</span>}
          </legend>
          {textoMedir && !textoAyuda && (
            <ComoMedir
              texto={textoMedir}
              tamanos={pasos}
                textos={textosComoMedir}
              className="float-right min-h-11 cursor-pointer text-[15px] font-semibold underline decoration-2 underline-offset-4 hover:decoration-4"
            />
          )}
          <div className="clear-both grid grid-cols-3 gap-2 pt-1 md:grid-cols-5 lg:grid-cols-3 xl:grid-cols-5">
            {tamanos.map((t) => {
              const agotado = t.existencias !== null && t.existencias <= 0;
              const activo = elegido === t.id;
              return (
                <label
                  key={t.id}
                  data-pieza={`tamano-${t.id}`}
                  className={`relative flex min-h-[60px] cursor-pointer flex-col items-center justify-center rounded-xl border-2 px-1 py-1.5 text-center transition-colors has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-marino ${
                    agotado
                      ? "cursor-not-allowed border-linea text-texto-suave line-through"
                      : activo
                        ? "border-marino bg-marino text-white"
                        : "border-linea bg-white hover:border-marino"
                  }`}
                >
                  <input
                    type="radio"
                    name={nombre}
                    value={t.id}
                    checked={activo}
                    disabled={agotado}
                    data-evento="elige_tamano"
                    onChange={() => {
                      elegir(t.id);
                      setAviso("");
                    }}
                    className="sr-only"
                  />
                  <span className="text-[14.5px] leading-tight font-bold">{t.nombre}</span>
                  {t.medidas && <span className={`text-[13px] leading-5 ${activo ? "text-white" : "text-texto-suave"}`}>{t.medidas}</span>}
                  {agotado && <span className="text-[12px] leading-4 no-underline">{textos.agotado}</span>}
                </label>
              );
            })}
          </div>
        </fieldset>
      )}

      {textoMedida && enlaceMedida && (
        <p className="m-0 mt-1 text-[15px] text-texto-suave">
          {textoEnlaceMedida ? (
            <>
              {formato(textoMedida)}{" "}
              <a href={enlaceMedida} className="inline-flex min-h-11 items-center font-semibold text-marino underline decoration-2 underline-offset-4">
                {formato(textoEnlaceMedida)}
              </a>
            </>
          ) : (
            // Sin texto de enlace aparte, la pregunta completa es el enlace (Producto 80, 21-nov-2026).
            <a href={enlaceMedida} className="inline-flex min-h-11 items-center font-semibold text-marino underline decoration-2 underline-offset-4">
              {formato(textoMedida)}
            </a>
          )}
        </p>
      )}

      <button
        id="boton-principal"
        type="button"
        data-evento={elegido === null && !unico ? undefined : "agrega_carrito"}
        className={`${CLASE_BOTON} mt-2 w-full`}
        onClick={() => {
          const id = unico ? tamanos[0].id : elegido;
          if (id === null) {
            setAviso(textoError || "Elija un tamaño para continuar.");
            const grupo = document.getElementById("tamanos");
            grupo?.scrollIntoView({ block: "center", behavior: "smooth" });
            grupo?.querySelector<HTMLInputElement>("input:not(:disabled)")?.focus({ preventScroll: true });
            return;
          }
          setAviso(agregarElegido(id) ?? "");
        }}
      >
        {/* Producto 81 (dueño, 21-nov-2026): solo «Añadir al carrito» y el carrito; el precio ya está arriba. */}
        <span>{textoBoton}</span>
        <svg viewBox="0 0 24 24" className="size-6 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
          <path d="M3 4h2.2l2.1 10.6a1.6 1.6 0 0 0 1.6 1.3h8.4a1.6 1.6 0 0 0 1.6-1.2L20.5 8H6.2" />
          <circle cx="9.5" cy="19.5" r="1.4" fill="currentColor" stroke="none" />
          <circle cx="17" cy="19.5" r="1.4" fill="currentColor" stroke="none" />
        </svg>
      </button>
      <p id={idAviso} role="status" className="m-0 text-[15px] font-semibold text-[#b42318] empty:hidden">
        {aviso}
      </p>
      {whatsapp && (
        <a
          href={whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          data-evento="toca_whatsapp"
          className="mt-2 flex min-h-12 w-full items-center justify-center gap-2 rounded-xl border-2 border-[#1a7f37] px-4 text-center font-titulo text-[16px] font-medium text-[#14632b] hover:bg-[#1a7f37]/5"
        >
          <IconoWhatsapp className="size-5 text-[#1a7f37]" />
          {textos.whatsapp}
        </a>
      )}
    </div>
  );
}
