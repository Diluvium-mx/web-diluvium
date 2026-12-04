"use client";

// La calculadora de «f-calculadora»: una barra (lluvias fuertes al año) y tres cantidades (costales por lluvia, precio
// por costal y limpieza por lluvia). Muestra el gasto al año sin compuerta y lo que se ahorra en los años que dura,
// contra el precio de la compuerta (un solo pago). Como la de Bebbia, con su tarjeta de «lo que paga».

import { useId, useState, type ReactNode } from "react";
import { pesos } from "../landing/datos";

type Valores = { lluvias: number; costales: number; costal: number; limpieza: number };

const CAMPO = "flex min-h-14 items-center rounded-2xl border border-[#dbe6f5] bg-[#f5f8fc] px-4 focus-within:border-[#155eeb] focus-within:bg-white";

function Cantidad({ id, etiqueta, valor, cambiar, pesosAntes = true, unidad }: { id: string; etiqueta: string; valor: number; cambiar: (n: number) => void; pesosAntes?: boolean; unidad?: string }) {
  return (
    <div className="mt-4">
      <label htmlFor={id} className="block text-[16px] font-bold text-[#0b2545]">
        {etiqueta}
      </label>
      <div className={`${CAMPO} mt-1.5`}>
        {pesosAntes && <span className="mr-1.5 text-[17px] text-[#5b6b80]">$</span>}
        <input
          id={id}
          inputMode="numeric"
          value={valor ? String(valor) : ""}
          placeholder="0"
          onChange={(e) => cambiar(Math.min(999999, Number(e.target.value.replace(/\D/g, "")) || 0))}
          className="min-w-0 flex-1 bg-transparent text-[18px] font-bold text-[#0b2545] outline-none"
        />
        {unidad && <span className="text-[15px] text-[#5b6b80]">{unidad}</span>}
      </div>
    </div>
  );
}

export function CalculadoraFCliente({
  precio,
  anos,
  inicial,
  titulo,
  textos,
}: {
  precio: number;
  anos: number;
  inicial: Valores;
  titulo: ReactNode;
  textos: Record<
    "resumen" | "explica" | "comparaTitulo" | "sin" | "con" | "alAno" | "unaVez" | "tarjeta" | "tarjetaTexto" | "lluvias" | "lluviasUnidad" | "costales" | "costal" | "limpieza" | "gastoAno" | "ahorro" | "ahorroNota" | "boton" | "enlace" | "nota",
    string
  >;
}) {
  const id = useId();
  const [v, setV] = useState<Valores>(inicial);
  const cambiar = (clave: keyof Valores) => (n: number) => setV((x) => ({ ...x, [clave]: n }));
  const alAno = v.lluvias * (v.costales * v.costal + v.limpieza);
  const ahorro = Math.max(0, alAno * anos - precio);
  const ahorroTexto = textos.ahorro.replace("{anos}", String(anos));
  return (
    <div className="grid gap-8 lg:grid-cols-2 lg:items-center lg:gap-14">
      <div>
        {titulo}
        <div className="mt-6 rounded-[20px] bg-white px-5 py-4">
          <p className="m-0 font-titulo text-[40px] leading-none font-black text-[#2b8ce6]" aria-live="polite">
            {pesos(ahorro)}
          </p>
          <p className="m-0 mt-1.5 text-[16px] font-semibold text-[#3b4a5e]">{textos.resumen.replace("{anos}", String(anos))}</p>
        </div>
        {textos.explica && <p className="m-0 mt-5 text-[17px] leading-[1.55] text-[#3b4a5e]">{textos.explica}</p>}
        {textos.comparaTitulo && <p className="m-0 mt-5 text-[16px] font-bold text-[#0b2545]">{textos.comparaTitulo}</p>}
        <div className="mt-2.5 grid grid-cols-2 gap-3">
          <div className="rounded-[18px] border border-[#dbe6f5] bg-white px-3 py-4 text-center">
            <p className="m-0 text-[15px] font-semibold text-[#5b6b80]">{textos.sin}</p>
            <p className="m-0 mt-1 font-titulo text-[26px] font-black text-[#9aabc4] line-through decoration-2">{pesos(alAno)}</p>
            <p className="m-0 text-[14px] text-[#5b6b80]">{textos.alAno}</p>
          </div>
          <div className="rounded-[18px] bg-[#0b2545] px-3 py-4 text-center text-white">
            <p className="m-0 text-[15px] font-semibold text-white/80">{textos.con}</p>
            <p className="m-0 mt-1 font-titulo text-[26px] font-black">{pesos(precio)}</p>
            <p className="m-0 text-[14px] text-white/80">{textos.unaVez}</p>
          </div>
        </div>
      </div>
      <div className="rounded-[26px] bg-white p-5 shadow-[0_20px_50px_-24px_rgba(11,37,69,0.35)] sm:p-7">
        {textos.tarjeta && <p className="m-0 font-titulo text-[20px] font-black text-[#0b2545]">{textos.tarjeta}</p>}
        {textos.tarjetaTexto && <p className="m-0 mt-1 text-[15px] text-[#5b6b80]">{textos.tarjetaTexto}</p>}
        <div className="mt-5 flex items-center justify-between gap-3">
          <label htmlFor={`${id}-lluvias`} className="text-[16px] font-bold text-[#0b2545]">
            {textos.lluvias}
          </label>
          <span className="rounded-full bg-[#2b8ce6] px-3 py-1 text-[14px] font-bold text-white">
            {v.lluvias} {textos.lluviasUnidad}
          </span>
        </div>
        <input
          id={`${id}-lluvias`}
          type="range"
          min={1}
          max={12}
          value={v.lluvias}
          onChange={(e) => setV((x) => ({ ...x, lluvias: Number(e.target.value) }))}
          className="mt-3 h-11 w-full cursor-pointer accent-[#155eeb]"
        />
        <Cantidad id={`${id}-costales`} etiqueta={textos.costales} valor={v.costales} cambiar={cambiar("costales")} pesosAntes={false} unidad="costales" />
        <Cantidad id={`${id}-costal`} etiqueta={textos.costal} valor={v.costal} cambiar={cambiar("costal")} unidad="MXN" />
        <Cantidad id={`${id}-limpieza`} etiqueta={textos.limpieza} valor={v.limpieza} cambiar={cambiar("limpieza")} unidad="MXN" />
        <div className="mt-5 rounded-[18px] border border-[#dbe6f5] bg-[#f5f8fc] px-4 py-3">
          <p className="m-0 flex items-center justify-between gap-3 border-b border-[#dbe6f5] py-2 text-[16px] font-bold text-[#0b2545]">
            {textos.gastoAno} <span className="font-titulo text-[20px] text-[#155eeb]">{pesos(alAno)}</span>
          </p>
          <p className="m-0 flex items-center justify-between gap-3 py-2 text-[16px] font-bold text-[#0b2545]">
            {ahorroTexto} <span className="font-titulo text-[26px] text-[#155eeb]">{pesos(ahorro)}</span>
          </p>
          {textos.ahorroNota && <p className="m-0 pb-1 text-[14px] text-[#5b6b80]">{textos.ahorroNota.replace("{anos}", String(anos))}</p>}
        </div>
        <a href={textos.enlace} data-evento="boton_portada" className="mt-5 flex min-h-14 w-full items-center justify-center rounded-full bg-[#155eeb] font-titulo text-[18px] font-bold text-white no-underline hover:bg-[#0f4fd0]">
          {textos.boton}
        </a>
        {textos.nota && <p className="m-0 mt-3 text-center text-[14px] text-[#5b6b80]">{textos.nota}</p>}
      </div>
    </div>
  );
}
