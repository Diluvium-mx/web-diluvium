"use client";

// La tarjeta del formulario de «f-asesor»: nombre, medida y ciudad. Al enviar abre WhatsApp con el mensaje ya escrito
// (no se guarda nada). Lo que falte se quita del mensaje para que siempre se lea bien.

import { useId, useState, type FormEvent } from "react";
import { conMensaje } from "../landing/datos";
import { IconoWhatsapp } from "../landing/piezas";
import { IconoF } from "./comun";

type Textos = {
  titulo: string;
  disponible: string;
  nombre: string;
  nombreEjemplo: string;
  medida: string;
  medidaEjemplo: string;
  ciudad: string;
  ciudadEjemplo: string;
  privado: string;
  boton: string;
  nota: string;
};

const CAMPO = "mt-1.5 block min-h-14 w-full rounded-2xl border border-[#dbe6f5] bg-[#f5f8fc] px-4 text-[18px] text-[#0b2545] outline-none placeholder:text-[#9aabc4] focus:border-[#155eeb] focus:bg-white";

/** Arma el mensaje con lo que escribió la persona (sin dejar huecos si algo falta). */
export function mensajeAsesor(plantilla: string, nombre: string, cm: string, ciudad: string): string {
  let m = plantilla || "Hola, soy {nombre}. Mi entrada mide {cm} cm y estoy en {ciudad}. ¿Qué compuerta me recomiendan?";
  m = nombre ? m.replace("{nombre}", nombre) : m.replace(/\s*soy \{nombre\}[.,]?/i, "").replace("{nombre}", "");
  m = cm ? m.replace("{cm}", cm) : m.replace(/\s*Mi entrada mide \{cm\} cm( y)?/i, "").replace("{cm}", "");
  m = ciudad ? m.replace("{ciudad}", ciudad) : m.replace(/\s*(y )?estoy en \{ciudad\}\.?/i, ".").replace("{ciudad}", "");
  return m.replace(/\s+\./g, ".").replace(/\.\./g, ".").replace(/,\s*\./g, ".").replace(/\s{2,}/g, " ").trim();
}

export function AsesorFCliente({ whatsapp, mensaje, textos }: { whatsapp: string; mensaje: string; textos: Textos }) {
  const id = useId();
  const [nombre, setNombre] = useState("");
  const [cm, setCm] = useState("");
  const [ciudad, setCiudad] = useState("");
  const enviar = (e: FormEvent) => {
    e.preventDefault();
    document.dispatchEvent(new CustomEvent("dlv-evento", { detail: "toca_whatsapp" }));
    window.open(conMensaje(whatsapp, mensajeAsesor(mensaje, nombre.trim(), cm.trim(), ciudad.trim())), "_blank", "noopener");
  };
  return (
    <form onSubmit={enviar} className="rounded-[26px] bg-white p-5 shadow-[0_20px_50px_-24px_rgba(11,37,69,0.35)] sm:p-7">
      <div className="flex items-center gap-3.5 border-b border-[#e6edf7] pb-4">
        <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-[#155eeb] text-white">
          <IconoF nombre="chat" className="size-6" />
        </span>
        <p className="m-0 font-titulo text-[20px] leading-tight font-black text-[#0b2545]">{textos.titulo}</p>
      </div>
      {textos.disponible && (
        // El horario, un renglón por día y sin cortes en el celular (dueño, 8-dic-2026).
        <p className="m-0 mt-3 rounded-[14px] bg-[#eef5ff] px-2 py-2.5 text-center text-[14px] leading-[1.5] font-semibold text-[#0b2545] sm:text-[15px]">
          <span>
            {textos.disponible.split("\n").map((renglon) => (
              <span key={renglon} className="block whitespace-nowrap">
                {renglon}
              </span>
            ))}
          </span>
        </p>
      )}
      <label htmlFor={`${id}-nombre`} className="mt-4 block text-[16px] font-bold text-[#0b2545]">
        {textos.nombre}
      </label>
      <input id={`${id}-nombre`} value={nombre} onChange={(e) => setNombre(e.target.value)} autoComplete="given-name" placeholder={textos.nombreEjemplo} className={CAMPO} />
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor={`${id}-cm`} className="block text-[16px] font-bold text-[#0b2545]">
            {textos.medida}
          </label>
          <div className="relative">
            <input id={`${id}-cm`} value={cm} onChange={(e) => setCm(e.target.value.replace(/[^\d.]/g, ""))} inputMode="decimal" placeholder={textos.medidaEjemplo} className={`${CAMPO} pr-12`} />
            <span className="absolute top-1/2 right-4 mt-0.5 -translate-y-1/2 text-[16px] text-[#5b6b80]">cm</span>
          </div>
        </div>
        <div>
          <label htmlFor={`${id}-ciudad`} className="block text-[16px] font-bold text-[#0b2545]">
            {textos.ciudad}
          </label>
          <input id={`${id}-ciudad`} value={ciudad} onChange={(e) => setCiudad(e.target.value)} autoComplete="address-level2" placeholder={textos.ciudadEjemplo} className={CAMPO} />
        </div>
      </div>
      {textos.privado && (
        <p className="m-0 mt-2 flex items-center gap-1.5 text-[14px] text-[#5b6b80]">
          <IconoF nombre="candado" className="size-3.5" />
          {textos.privado}
        </p>
      )}
      <button type="submit" className="mt-5 flex min-h-14 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#155eeb] font-titulo text-[18px] font-bold text-white hover:bg-[#0f4fd0]">
        <IconoWhatsapp className="size-6" />
        {textos.boton}
      </button>
      {textos.nota && <p className="m-0 mt-3 text-center text-[14px] text-[#5b6b80]">{textos.nota}</p>}
    </form>
  );
}
