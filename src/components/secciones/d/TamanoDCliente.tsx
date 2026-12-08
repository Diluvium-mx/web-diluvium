"use client";

// «Le ayudamos a elegir su tamaño» (ficha de D, dueño 8-dic-2026): preguntas sencillas. ¿Ya midió su entrada? Si no,
// el video de dónde medir. Luego cuántos centímetros mide y, ahí mismo, el tamaño que le queda con su botón, que lo
// deja elegido arriba en la caja de compra (?variant=…). Si es más ancha, la hecha a la medida; si es más angosta,
// WhatsApp.

import { useState } from "react";
import { VideoMedirC } from "../c/VideosC";
import { IconoWhatsapp } from "../landing/piezas";
import { BOTON_D, BOTON_D_CONTORNO, BOTON_D_WHATSAPP, IconoD } from "./comun";

export type TamanoGuiado = { id: number; nombre: string; desde: number; hasta: number; agotado: boolean };

export type TextosTamano = {
  pregunta1: string;
  si: string;
  no: string;
  comoMedir: string;
  pregunta2: string;
  unidad: string;
  leQueda: string;
  paraEntradas: string;
  elegir: string;
  masAncha: string;
  masAnchaBoton: string;
  masAngosta: string;
  whatsapp: string;
  agotado: string;
};

export function TamanoDCliente({
  tamanos,
  textos,
  enlace,
  enlaceMedida,
  whatsapp,
  video,
}: {
  tamanos: TamanoGuiado[];
  textos: TextosTamano;
  enlace: string;
  enlaceMedida?: string;
  whatsapp?: string;
  video?: { src: string; poster: string; alt: string; texto: string };
}) {
  const [midio, setMidio] = useState<boolean | null>(null);
  const [ancho, setAncho] = useState("");
  const n = Number(ancho.replace(",", "."));
  const valido = ancho.trim() !== "" && Number.isFinite(n) && n > 0;
  const min = Math.min(...tamanos.map((t) => t.desde));
  const max = Math.max(...tamanos.map((t) => t.hasta));
  // El tamaño que le queda; si cae entre dos, el más cercano.
  const tamano = valido && n >= min && n <= max ? (tamanos.find((t) => n >= t.desde && n <= t.hasta) ?? [...tamanos].sort((x, y) => Math.abs((x.desde + x.hasta) / 2 - n) - Math.abs((y.desde + y.hasta) / 2 - n))[0]) : null;

  const boton = (activo: boolean) =>
    `flex min-h-[60px] flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl border-2 px-4 font-titulo text-[18px] font-bold transition-colors ${activo ? "border-[#0b2545] bg-[#0b2545] text-white" : "border-[#c9d1db] bg-white text-[#0b2545] hover:border-[#0b2545]"}`;

  return (
    <div className="grid gap-6">
      <fieldset className="m-0 border-0 p-0">
        <legend className="mb-3 flex items-center gap-3 p-0 font-titulo text-[20px] leading-snug font-bold text-[#0b2545]">
          <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[#ffc83d] text-[17px]">1</span>
          {textos.pregunta1}
        </legend>
        <div className="flex gap-3">
          <button type="button" aria-pressed={midio === true} onClick={() => setMidio(true)} className={boton(midio === true)}>
            {textos.si}
          </button>
          <button type="button" aria-pressed={midio === false} onClick={() => setMidio(false)} className={boton(midio === false)}>
            {textos.no}
          </button>
        </div>
      </fieldset>

      {midio === false && video && (
        <div>
          <p className="m-0 mb-3 text-[18px] leading-[1.5]">{textos.comoMedir}</p>
          <VideoMedirC src={video.src} poster={video.poster} alt={video.alt} texto={video.texto} />
        </div>
      )}

      {midio !== null && (
        <div>
          <label htmlFor="ancho-entrada" className="mb-3 flex items-center gap-3 font-titulo text-[20px] leading-snug font-bold text-[#0b2545]">
            <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[#ffc83d] text-[17px]">2</span>
            {textos.pregunta2}
          </label>
          <div className="flex items-center gap-3">
            <input
              id="ancho-entrada"
              type="text"
              inputMode="decimal"
              autoComplete="off"
              value={ancho}
              onChange={(e) => setAncho(e.target.value.replace(/[^\d.,]/g, ""))}
              className="h-[64px] w-[150px] rounded-xl border-2 border-[#c9d1db] bg-white px-4 text-center font-titulo text-[28px] font-bold text-[#0b2545] outline-none focus:border-[#0b2545]"
            />
            <span className="font-titulo text-[22px] font-bold text-[#0b2545]">{textos.unidad}</span>
          </div>
        </div>
      )}

      {valido && (
        <div aria-live="polite" className="rounded-2xl border-2 border-[#0b2545] bg-[#f5fbff] p-5">
          {tamano ? (
            <>
              <p className="m-0 flex items-center gap-2 text-[18px] font-semibold text-[#15803d]">
                <IconoD nombre="palomita" className="size-6" />
                {textos.leQueda}
              </p>
              <p className="m-0 mt-1 font-titulo text-[30px] leading-tight font-extrabold text-[#0b2545]">{tamano.nombre}</p>
              <p className="m-0 mt-1 text-[18px]">{textos.paraEntradas.replace("{desde}", String(tamano.desde)).replace("{hasta}", String(tamano.hasta))}</p>
              {tamano.agotado ? (
                <p className="m-0 mt-4 font-titulo text-[19px] font-bold text-[#b42318]">{textos.agotado}</p>
              ) : (
                <a href={`${enlace}?variant=${tamano.id}#comprar`} data-evento="elige_tamano" className={`${BOTON_D} mt-4`}>
                  {textos.elegir.replace("{nombre}", tamano.nombre)}
                </a>
              )}
            </>
          ) : n > max ? (
            <>
              <p className="m-0 text-[18px] leading-[1.5] font-semibold text-[#0b2545]">{textos.masAncha.replace("{hasta}", String(max))}</p>
              {enlaceMedida && (
                <a href={enlaceMedida} data-evento="elige_medida" className={`${BOTON_D_CONTORNO} mt-4`}>
                  {textos.masAnchaBoton}
                </a>
              )}
            </>
          ) : (
            <>
              <p className="m-0 text-[18px] leading-[1.5] font-semibold text-[#0b2545]">{textos.masAngosta.replace("{desde}", String(min))}</p>
              {whatsapp && (
                <a href={whatsapp} target="_blank" rel="noopener noreferrer" data-evento="toca_whatsapp" className={`${BOTON_D_WHATSAPP} mt-4`}>
                  <IconoWhatsapp className="size-6" />
                  {textos.whatsapp}
                </a>
              )}
            </>
          )}
        </div>
      )}
    </div>
  );
}
