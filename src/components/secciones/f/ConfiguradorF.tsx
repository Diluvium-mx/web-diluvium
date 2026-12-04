"use client";

// El configurador de la ficha F (Bebbia). Una pregunta por pantalla con la barra de avance arriba. La medida elige el
// tamaño que le queda (o lleva a la hecha a la medida, la Mini o WhatsApp); el tamaño cambia el precio de arriba; la
// última pantalla junta todo y añade al carrito (el mismo de todas las versiones).

import Image from "next/image";
import { useEffect, useId, useRef, useState } from "react";
import { conMensaje, pesos, type Tamano } from "../landing/datos";
import { IconoWhatsapp } from "../landing/piezas";
import { anadirAlCarrito } from "../d/ElegirTamanoD";
import { IconoF, InsigniaF } from "./comun";

type Pantalla = "medida" | "tamano" | "revisar";

const RANGO = /(\d+)\s*–\s*(\d+)/;

/** Lo que se paga cada mes a 6 meses (con centavos solo si no es exacto). */
function aMeses(precio: number): string {
  const m = precio / 6;
  return Number.isInteger(m) ? pesos(m) : `$${m.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

function medir(nombre: string) {
  document.dispatchEvent(new CustomEvent("dlv-evento", { detail: nombre }));
}

/** El tamaño que le queda a una entrada de «cm» de ancho. */
function tamanoPara(cm: number, tamanos: Tamano[]): { tamano: Tamano } | { fuera: "chica" | "grande" } | null {
  const rangos = tamanos
    .map((t) => {
      const m = t.medidas.match(RANGO);
      return m ? { t, desde: Number(m[1]), hasta: Number(m[2]) } : null;
    })
    .filter((x): x is NonNullable<typeof x> => x !== null)
    .sort((a, b) => a.desde - b.desde);
  if (!rangos.length || !Number.isFinite(cm) || cm <= 0) return null;
  if (cm < rangos[0].desde) return { fuera: "chica" };
  if (cm > rangos[rangos.length - 1].hasta + 0.99) return { fuera: "grande" };
  for (let i = 0; i < rangos.length; i++) {
    const siguiente = rangos[i + 1];
    if (!siguiente || cm < siguiente.desde) return { tamano: rangos[i].t };
  }
  return null;
}

type Textos = Record<
  | "promo" | "paso" | "medidaTitulo" | "medidaTexto" | "medidaEjemplo" | "medidaBoton" | "medidaAlt" | "sinMedida" | "ayudaMedida"
  | "tamanoTitulo" | "tamanoTexto" | "leQueda" | "agotado" | "continuar" | "revisarTitulo" | "incluyeTitulo" | "meses" | "envio"
  | "anadir" | "anterior" | "cambiar" | "paraSuEntrada" | "masAncha" | "masAnchaBoton" | "masAngosta" | "masAngostaMini" | "miniBoton"
  | "whatsappAngosta" | "ayuda" | "ayudaBoton" | "ayudaMensaje" | "botonWhatsapp" | "seguro",
  string
>;

export function ConfiguradorF({
  nombre,
  foto,
  tamanos,
  esCompuerta,
  incluye,
  garantias,
  enlaces,
  textos,
}: {
  nombre: string;
  foto: string;
  tamanos: Tamano[];
  esCompuerta: boolean;
  incluye: string[];
  garantias: { icono: string; texto: string }[];
  enlaces: { medida: string; mini: string; whatsapp: string; comoMedir: string };
  textos: Textos;
}) {
  const id = useId();
  const conMedidas = tamanos.some((t) => RANGO.test(t.medidas));
  const pantallas: Pantalla[] = [...(conMedidas ? (["medida"] as const) : []), ...(tamanos.length > 1 ? (["tamano"] as const) : []), "revisar"];
  const [pantalla, setPantalla] = useState<Pantalla>(pantallas[0]);
  const [cm, setCm] = useState("");
  const [cmUsado, setCmUsado] = useState<number | null>(null);
  const [fuera, setFuera] = useState<"chica" | "grande" | null>(null);
  const [recomendado, setRecomendado] = useState<number | null>(null);
  const [elegido, setElegido] = useState<number | null>(tamanos.length === 1 ? tamanos[0].id : null);
  const [aviso, setAviso] = useState("");
  const cuerpo = useRef<HTMLDivElement>(null);

  // Con ?variant=… en la dirección, ese tamaño llega elegido y se salta a revisar.
  useEffect(() => {
    const v = Number(new URLSearchParams(window.location.search).get("variant"));
    const t = tamanos.find((x) => x.id === v && x.existencias !== 0);
    if (t) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- se lee la dirección una vez al abrir
      setElegido(t.id);
      setPantalla("revisar");
    }
  }, [tamanos]);

  const ir = (p: Pantalla) => {
    setPantalla(p);
    requestAnimationFrame(() => cuerpo.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
  };

  const elegidoT = tamanos.find((t) => t.id === elegido);
  const precioArriba = elegidoT ?? tamanos.reduce((a, b) => (b.precio < a.precio ? b : a), tamanos[0]);
  const n = pantallas.indexOf(pantalla) + 1;
  const total = pantallas.length;

  const verMedida = () => {
    const valor = Number(cm.replace(",", "."));
    const r = tamanoPara(valor, tamanos);
    medir("usa_medida");
    if (!r) return;
    setCmUsado(valor);
    if ("fuera" in r) {
      setFuera(r.fuera);
      return;
    }
    setFuera(null);
    setRecomendado(r.tamano.id);
    if (r.tamano.existencias !== 0) setElegido(r.tamano.id);
    ir(tamanos.length > 1 ? "tamano" : "revisar");
  };

  const anadir = () => {
    if (!elegidoT) return;
    setAviso(anadirAlCarrito(elegidoT));
  };

  const atras = () => {
    const i = pantallas.indexOf(pantalla);
    if (i > 0) ir(pantallas[i - 1]);
  };

  const ayudaEnlace = conMensaje(enlaces.whatsapp, textos.ayudaMensaje || `Hola, estoy viendo la ${nombre} en su página, ¿me ayudan con una duda antes de comprar?`);

  return (
    <>
      <div className="sticky top-[68px] z-20 border-b border-[#e3ebf6] bg-[#eef5ff]/95 backdrop-blur md:top-[76px]">
        <div className="mx-auto w-full max-w-[640px] px-4 py-3">
          <div className="h-1.5 overflow-hidden rounded-full bg-[#d3e2f6]" role="progressbar" aria-valuemin={1} aria-valuemax={total} aria-valuenow={n} aria-label={textos.paso.replace("{n}", String(n)).replace("{total}", String(total))}>
            <div className="h-full rounded-full bg-[#2b8ce6] transition-[width] duration-500" style={{ width: `${(n / total) * 100}%` }} />
          </div>
          <div className="mt-2 flex items-end justify-between gap-3">
            <div className="min-w-0 leading-tight">
              <p className="m-0 line-clamp-2 font-titulo text-[16px] font-black text-[#0b2545]">
                {nombre}
                {elegidoT && tamanos.length > 1 && <span className="font-semibold text-[#2b8ce6]"> {elegidoT.nombre}</span>}
              </p>
              {textos.promo && <p className="m-0 mt-0.5 text-[13px] font-bold text-[#1f9d55]">{textos.promo}</p>}
            </div>
            <p className="m-0 shrink-0 text-right leading-tight">
              {precioArriba.precioAntes && <s className="mr-1.5 text-[15px] text-[#7a8ba1]">{pesos(precioArriba.precioAntes)}</s>}
              <strong className="font-titulo text-[20px] font-black text-[#2b8ce6]">{pesos(precioArriba.precio)}</strong>
            </p>
          </div>
        </div>
      </div>

      <div ref={cuerpo} className="mx-auto w-full max-w-[640px] scroll-mt-40 px-4 pt-8 pb-14">
        <div className="flex items-center justify-between">
          {n > 1 ? (
            <button type="button" onClick={atras} className="inline-flex min-h-11 cursor-pointer items-center gap-1 text-[16px] font-bold text-[#155eeb]">
              <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
                <path d="M15 6l-6 6 6 6" />
              </svg>
              {textos.anterior}
            </button>
          ) : (
            <span />
          )}
          {total > 1 && <span className="text-[15px] font-semibold text-[#7a8ba1]">{textos.paso.replace("{n}", String(n)).replace("{total}", String(total))}</span>}
        </div>

        <div key={pantalla} className="motion-safe:animate-[f-entra_0.35s_ease-out]">
          {pantalla === "medida" && (
            <div className="mt-2 text-center">
              <h1 className="m-0 font-titulo text-[32px] leading-[1.1] font-black text-[#0b2545] md:text-[38px]">{textos.medidaTitulo}</h1>
              {textos.medidaTexto && <p className="m-0 mt-3 text-[18px] leading-[1.5] text-[#3b4a5e]">{textos.medidaTexto}</p>}
              {enlaces.comoMedir && (
                <div className="relative mx-auto mt-5 aspect-[4/3] w-full max-w-[380px] overflow-hidden rounded-[22px] bg-white">
                  <Image src={enlaces.comoMedir} alt={textos.medidaAlt} fill sizes="380px" className="object-contain" />
                </div>
              )}
              <form
                className="mx-auto mt-6 flex max-w-[460px] items-stretch overflow-hidden rounded-2xl border-2 border-[#cfe0fa] bg-white focus-within:border-[#155eeb]"
                onSubmit={(e) => {
                  e.preventDefault();
                  verMedida();
                }}
              >
                <label htmlFor={`${id}-cm`} className="sr-only">
                  {textos.medidaTitulo}
                </label>
                <input
                  id={`${id}-cm`}
                  inputMode="decimal"
                  value={cm}
                  onChange={(e) => {
                    setCm(e.target.value.replace(/[^\d.,]/g, ""));
                    setFuera(null);
                  }}
                  placeholder={textos.medidaEjemplo}
                  className="min-h-16 min-w-0 flex-1 bg-transparent px-5 text-[22px] font-bold text-[#0b2545] outline-none placeholder:font-normal placeholder:text-[#9aabc4]"
                />
                <span className="flex items-center pr-3 text-[18px] text-[#5b6b80]">cm</span>
                <button type="submit" disabled={!cm} className="flex min-w-16 cursor-pointer items-center justify-center bg-[#155eeb] px-4 text-white disabled:cursor-default disabled:bg-[#9ab8ef]" aria-label={textos.medidaBoton}>
                  <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </button>
              </form>

              {fuera && cmUsado !== null && (
                <div className="mx-auto mt-5 max-w-[460px] rounded-[20px] bg-white p-5 text-left shadow-[0_12px_32px_-18px_rgba(11,37,69,0.4)]" role="status">
                  {fuera === "grande" ? (
                    <>
                      <p className="m-0 text-[17px] leading-[1.5] text-[#1f2a37]">{textos.masAncha.replace("{cm}", String(cmUsado))}</p>
                      <a href={enlaces.medida} className="mt-3 flex min-h-12 items-center justify-center rounded-full bg-[#155eeb] font-titulo text-[17px] font-bold text-white no-underline">
                        {textos.masAnchaBoton}
                      </a>
                    </>
                  ) : (
                    <>
                      <p className="m-0 text-[17px] leading-[1.5] text-[#1f2a37]">{(esCompuerta ? textos.masAngostaMini : textos.masAngosta).replace("{cm}", String(cmUsado))}</p>
                      {esCompuerta && (
                        <a href={enlaces.mini} className="mt-3 flex min-h-12 items-center justify-center rounded-full bg-[#155eeb] font-titulo text-[17px] font-bold text-white no-underline">
                          {textos.miniBoton}
                        </a>
                      )}
                      <a href={conMensaje(enlaces.whatsapp, textos.whatsappAngosta.replace("{cm}", String(cmUsado)))} target="_blank" rel="noopener" data-evento="toca_whatsapp" className="mt-2 flex min-h-12 items-center justify-center gap-2 rounded-full border-2 border-[#25d366] font-titulo text-[17px] font-bold text-[#128c4a] no-underline">
                        <IconoWhatsapp className="size-5" />
                        {textos.botonWhatsapp}
                      </a>
                    </>
                  )}
                </div>
              )}

              {textos.ayudaMedida && <p className="m-0 mt-5 text-[16px] text-[#5b6b80]">{textos.ayudaMedida}</p>}
              {textos.sinMedida && tamanos.length > 1 && (
                <button type="button" onClick={() => ir("tamano")} className="mt-2 cursor-pointer py-2 text-[17px] font-bold text-[#155eeb] underline underline-offset-4">
                  {textos.sinMedida}
                </button>
              )}
            </div>
          )}

          {pantalla === "tamano" && (
            <div className="mt-2">
              <h1 className="m-0 text-center font-titulo text-[32px] leading-[1.1] font-black text-[#0b2545] md:text-[38px]">{textos.tamanoTitulo}</h1>
              {cmUsado !== null && recomendado !== null ? (
                <p className="m-0 mt-3 text-center text-[18px] text-[#3b4a5e]">{textos.paraSuEntrada.replace("{cm}", String(cmUsado))}</p>
              ) : (
                textos.tamanoTexto && <p className="m-0 mt-3 text-center text-[18px] text-[#3b4a5e]">{textos.tamanoTexto}</p>
              )}
              <fieldset className="m-0 mt-6 grid gap-3 border-0 p-0">
                <legend className="sr-only">{textos.tamanoTitulo}</legend>
                {tamanos.map((t) => {
                  const agotado = t.existencias === 0;
                  const activo = elegido === t.id;
                  return (
                    <label
                      key={t.id}
                      className={`relative flex min-h-[76px] items-center gap-4 rounded-[20px] border-2 bg-white px-5 py-3 ${agotado ? "cursor-not-allowed opacity-50" : "cursor-pointer"} ${activo ? "border-[#155eeb] shadow-[0_10px_26px_-14px_rgba(21,94,235,0.7)]" : "border-[#e3ebf6] hover:border-[#9fc0f5]"}`}
                    >
                      <input
                        type="radio"
                        name={`${id}-tamano`}
                        value={t.id}
                        checked={activo}
                        disabled={agotado}
                        onChange={() => {
                          setElegido(t.id);
                          medir("elige_tamano");
                        }}
                        className="size-6 shrink-0 accent-[#155eeb]"
                      />
                      <span className="min-w-0 flex-1 leading-tight">
                        <strong className="block font-titulo text-[19px] text-[#0b2545]">{t.nombre}</strong>
                        {t.medidas && <span className="text-[16px] text-[#5b6b80]">{t.medidas}</span>}
                      </span>
                      <span className="text-right leading-tight">
                        {agotado ? (
                          <span className="text-[16px] font-bold text-[#7a8ba1]">{textos.agotado}</span>
                        ) : (
                          <>
                            {t.precioAntes && <s className="block text-[14px] text-[#7a8ba1]">{pesos(t.precioAntes)}</s>}
                            <strong className="font-titulo text-[19px] text-[#0b2545]">{pesos(t.precio)}</strong>
                          </>
                        )}
                      </span>
                      {recomendado === t.id && <span className="absolute -top-3 left-5 rounded-full bg-[#1f9d55] px-3 py-0.5 text-[13px] font-bold text-white">{textos.leQueda}</span>}
                    </label>
                  );
                })}
              </fieldset>
              <button type="button" disabled={!elegidoT} onClick={() => ir("revisar")} className="mt-6 flex min-h-14 w-full cursor-pointer items-center justify-center rounded-full bg-[#155eeb] font-titulo text-[18px] font-bold text-white hover:bg-[#0f4fd0] disabled:cursor-default disabled:bg-[#9ab8ef]">
                {textos.continuar}
              </button>
            </div>
          )}

          {pantalla === "revisar" && elegidoT && (
            <div className="mt-2">
              <h1 className="m-0 text-center font-titulo text-[32px] leading-[1.1] font-black text-[#0b2545] md:text-[38px]">{textos.revisarTitulo}</h1>
              <div className="mt-6 rounded-[24px] bg-white p-5 shadow-[0_16px_40px_-22px_rgba(11,37,69,0.4)]">
                <div className="flex items-center gap-4">
                  {foto && (
                    <span className="relative size-24 shrink-0 overflow-hidden rounded-2xl bg-[#eef5ff]">
                      <Image src={foto} alt={nombre} fill sizes="96px" className="object-cover" />
                    </span>
                  )}
                  <div className="min-w-0 flex-1 leading-tight">
                    <p className="m-0 font-titulo text-[19px] font-black text-[#0b2545]">{nombre}</p>
                    {tamanos.length > 1 && (
                      <p className="m-0 mt-1 text-[16px] text-[#3b4a5e]">
                        {elegidoT.nombre}
                        {elegidoT.medidas && ` de ${elegidoT.medidas}`}
                        <button type="button" onClick={() => ir("tamano")} className="ml-2 cursor-pointer font-bold text-[#155eeb] underline underline-offset-2">
                          {textos.cambiar}
                        </button>
                      </p>
                    )}
                    <p className="m-0 mt-2">
                      {elegidoT.precioAntes && <s className="mr-2 text-[16px] text-[#7a8ba1]">{pesos(elegidoT.precioAntes)}</s>}
                      <strong className="font-titulo text-[26px] font-black text-[#0b2545]">{pesos(elegidoT.precio)}</strong>
                    </p>
                  </div>
                </div>
                <ul className="m-0 mt-4 grid list-none gap-1.5 border-t border-[#eef2f8] p-0 pt-4 text-[16px] text-[#3b4a5e]">
                  {textos.meses && (
                    <li className="flex items-center gap-2">
                      <IconoF nombre="pago" className="size-5 text-[#155eeb]" />
                      {textos.meses.replace("{mensual}", aMeses(elegidoT.precio))}
                    </li>
                  )}
                  {textos.envio && (
                    <li className="flex items-center gap-2">
                      <IconoF nombre="envio" className="size-5 text-[#155eeb]" />
                      {textos.envio}
                    </li>
                  )}
                </ul>
                {incluye.length > 0 && (
                  <div className="mt-4 rounded-2xl bg-[#f5f8fc] p-4">
                    {textos.incluyeTitulo && <p className="m-0 font-titulo text-[17px] font-bold text-[#0b2545]">{textos.incluyeTitulo}</p>}
                    <ul className="m-0 mt-2 grid list-none gap-1.5 p-0">
                      {incluye.map((x) => (
                        <li key={x} className="flex items-start gap-2 text-[16px] leading-snug text-[#3b4a5e]">
                          <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-[#dcebff] text-[#155eeb]">
                            <IconoF nombre="palomita" className="size-3.5" />
                          </span>
                          {x}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                <button type="button" onClick={anadir} data-evento="agrega_carrito" className="mt-5 flex min-h-[60px] w-full cursor-pointer items-center justify-center rounded-full bg-[#155eeb] font-titulo text-[19px] font-bold text-white shadow-[0_12px_28px_-12px_rgba(21,94,235,0.9)] hover:bg-[#0f4fd0]">
                  {textos.anadir}
                </button>
                {aviso && (
                  <p className="m-0 mt-2 text-center text-[15px] font-semibold text-[#c8321f]" role="status">
                    {aviso}
                  </p>
                )}
                {garantias.length > 0 && (
                  <ul className="m-0 mt-4 grid list-none gap-2.5 p-0">
                    {garantias.map((g) => (
                      <li key={g.texto} className="flex items-center gap-3 text-[16px] leading-snug text-[#3b4a5e]">
                        <InsigniaF nombre={g.icono} className="size-9" />
                        {g.texto}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          )}
        </div>

        <div className="mt-10 border-t border-[#e3ebf6] pt-6 text-center">
          {textos.ayuda && <p className="m-0 text-[17px] text-[#3b4a5e]">{textos.ayuda}</p>}
          <a href={ayudaEnlace} target="_blank" rel="noopener" data-evento="toca_whatsapp" className="mt-3 inline-flex min-h-12 items-center gap-2 rounded-full bg-[#25d366] px-6 font-titulo text-[17px] font-bold text-white no-underline hover:bg-[#1eb457]">
            <IconoWhatsapp className="size-5" />
            {textos.ayudaBoton}
          </a>
          {textos.seguro && (
            <p className="m-0 mt-5 inline-flex items-center gap-2 text-[15px] font-semibold text-[#5b6b80]">
              <IconoF nombre="candado" className="size-4" />
              {textos.seguro}
            </p>
          )}
        </div>
      </div>
    </>
  );
}
