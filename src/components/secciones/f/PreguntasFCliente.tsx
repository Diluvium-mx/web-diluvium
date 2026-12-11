"use client";

// Las preguntas de «f-preguntas»: plegables con «+», el buscador con sus temas y «Ver todas». Busca sin importar
// acentos ni mayúsculas, en la pregunta y en la respuesta.

import { useId, useMemo, useState } from "react";
import { limpiarHtml } from "@/lib/limpiar-html";
import { conMensaje } from "../landing/datos";
import { IconoWhatsapp } from "../landing/piezas";

type Pregunta = { id: string; pregunta: string; respuesta: string };

const llano = (s: string) =>
  s
    .replace(/<[^>]+>/g, " ")
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase();

function Plegable({ p }: { p: Pregunta }) {
  return (
    <details data-pieza={p.id} className="group rounded-[18px] border border-[#e3ebf6] bg-[#fafcff] open:bg-white open:shadow-[0_10px_30px_-18px_rgba(11,37,69,0.35)]">
      <summary className="flex min-h-[64px] cursor-pointer list-none items-center gap-4 px-5 py-3 [&::-webkit-details-marker]:hidden">
        <span className="flex-1 font-titulo text-[18px] leading-snug font-bold text-[#0b2545]">{p.pregunta}</span>
        <svg viewBox="0 0 24 24" className="size-6 shrink-0 text-[#155eeb] transition-transform group-open:rotate-45" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true" focusable="false">
          <path d="M12 5v14M5 12h14" />
        </svg>
      </summary>
      <div className="px-5 pb-5 text-[17px] leading-[1.6] text-[#3b4a5e] [&_a]:font-bold [&_a]:text-[#155eeb] [&_p]:m-0 [&_p+p]:mt-2 [&_ul]:my-2 [&_ul]:pl-5" dangerouslySetInnerHTML={{ __html: limpiarHtml(p.respuesta) }} />
    </details>
  );
}

export function PreguntasFCliente({
  preguntas,
  temas,
  visibles,
  whatsapp,
  textos,
  oscuro = false,
}: {
  preguntas: Pregunta[];
  temas: string[];
  visibles: number;
  whatsapp: string;
  textos: { buscarTitulo: string; buscarEjemplo: string; verTodas: string; verMenos: string; sinResultados: string; whatsapp: string; mensaje: string; encontradas: string };
  /** Sobre fondo oscuro: las letras que van fuera de las tarjetas, en blanco. */
  oscuro?: boolean;
}) {
  const id = useId();
  const [q, setQ] = useState("");
  const [todas, setTodas] = useState(false);
  const encontradas = useMemo(() => {
    const busca = llano(q.trim());
    return busca ? preguntas.filter((p) => llano(p.pregunta + " " + p.respuesta).includes(busca)) : null;
  }, [q, preguntas]);
  const lista = encontradas ?? (todas ? preguntas : preguntas.slice(0, visibles));
  return (
    <>
      <div className="mt-8 grid gap-3">
        {encontradas && (
          <p className={`m-0 text-[16px] font-semibold ${oscuro ? "text-[#d3e2f7]" : "text-[#3b4a5e]"}`} aria-live="polite">
            {textos.encontradas.replace("{n}", String(encontradas.length)).replace("{q}", q.trim())}
          </p>
        )}
        {lista.map((p) => (
          <Plegable key={p.id} p={p} />
        ))}
        {encontradas && encontradas.length === 0 && (
          <div className={`rounded-[18px] border border-dashed p-5 text-center ${oscuro ? "border-white/35" : "border-[#cfe0fa]"}`}>
            <p className={`m-0 text-[17px] ${oscuro ? "text-[#d3e2f7]" : "text-[#3b4a5e]"}`}>{textos.sinResultados}</p>
            <a href={conMensaje(whatsapp, textos.mensaje)} target="_blank" rel="noopener" data-evento="toca_whatsapp" className="mt-3 inline-flex min-h-12 items-center gap-2 rounded-full bg-[#25d366] px-5 font-titulo text-[17px] font-bold text-white no-underline">
              <IconoWhatsapp className="size-5" />
              {textos.whatsapp}
            </a>
          </div>
        )}
      </div>
      {textos.buscarTitulo && (
        <div className="mt-8 rounded-[24px] bg-[#eef5ff] p-5 sm:p-7">
          <label htmlFor={`${id}-buscar`} className="block font-titulo text-[19px] font-bold text-[#0b2545]">
            {textos.buscarTitulo}
          </label>
          <div className="mt-3 flex min-h-14 items-center gap-3 rounded-full border border-[#dbe6f5] bg-white px-5 focus-within:border-[#155eeb]">
            <svg viewBox="0 0 24 24" className="size-5 shrink-0 text-[#7a8ba1]" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true" focusable="false">
              <circle cx="11" cy="11" r="7" />
              <path d="M20 20l-3.5-3.5" />
            </svg>
            <input id={`${id}-buscar`} type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={textos.buscarEjemplo} className="min-w-0 flex-1 bg-transparent text-[18px] text-[#0b2545] outline-none placeholder:text-[#9aabc4]" />
          </div>
          {temas.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-2">
              {temas.map((tema) => (
                <button key={tema} type="button" onClick={() => setQ(tema)} className={`min-h-11 cursor-pointer rounded-full px-4 text-[16px] font-bold ${q === tema ? "bg-[#155eeb] text-white" : "bg-white text-[#0b2545] hover:bg-[#dfeaff]"}`}>
                  {tema}
                </button>
              ))}
            </div>
          )}
          {!encontradas && preguntas.length > visibles && (
            <p className="m-0 mt-4 text-center">
              <button type="button" onClick={() => setTodas(!todas)} className="cursor-pointer py-2 text-[17px] font-bold text-[#155eeb] underline underline-offset-4">
                {todas ? textos.verMenos : textos.verTodas}
              </button>
            </p>
          )}
        </div>
      )}
    </>
  );
}
