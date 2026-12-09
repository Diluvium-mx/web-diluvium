"use client";

// Reseñas de la portada de D (dueño, 8-dic-2026): todas las reseñas ahí mismo, en la portada, pero plegadas. Primero
// salen 3 cortas (con «Leer completa» para abrir cada una ahí mismo) y el botón abre las demás de 10 en 10, sin salir
// de la página. «Cerrar las reseñas» las vuelve a dejar en 3.

import Image from "next/image";
import { useRef, useState } from "react";
import { BOTON_D_MARINO, EstrellaD, TARJETA_D } from "./comun";

export type ResenaCorta = { id: string; nombre: string; texto: string; estrellas: number; foto: string };

export type TextosResenasCortas = {
  verTodas: string;
  verMas: string;
  viendo: string;
  cerrar: string;
  leer: string;
  leerMenos: string;
};

const LARGA = 150;

export function ResenasCortasDCliente({ resenas, textos, inicio = 3, paso = 10 }: { resenas: ResenaCorta[]; textos: TextosResenasCortas; inicio?: number; paso?: number }) {
  const [vistas, setVistas] = useState(inicio);
  const [abiertas, setAbiertas] = useState<string[]>([]);
  const caja = useRef<HTMLDivElement>(null);
  const total = resenas.length;
  const quedan = total - vistas;

  function alternar(id: string) {
    setAbiertas((antes) => (antes.includes(id) ? antes.filter((x) => x !== id) : [...antes, id]));
  }

  function cerrar() {
    setVistas(inicio);
    setAbiertas([]);
    caja.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <div ref={caja} className="scroll-mt-24">
      <ul className="m-0 grid list-none items-start gap-3 p-0 md:grid-cols-3 md:gap-4">
        {resenas.slice(0, vistas).map((r) => {
          const abierta = abiertas.includes(r.id);
          const larga = r.texto.length > LARGA;
          return (
            <li key={r.id} className={`${TARJETA_D} p-4 md:p-5`}>
              <div className="flex items-center gap-3">
                {r.foto && (
                  <span className="relative size-14 shrink-0 overflow-hidden rounded-lg bg-[#dde2e8]">
                    <Image src={r.foto} alt={`Foto de ${r.nombre} con su compuerta`} fill sizes="56px" className="object-cover" />
                  </span>
                )}
                <div className="min-w-0">
                  <span className="flex text-estrella" role="img" aria-label={`${r.estrellas} de 5 estrellas`}>
                    {Array.from({ length: r.estrellas }, (_, i) => (
                      <EstrellaD key={i} className="size-5" />
                    ))}
                  </span>
                  <span className="mt-0.5 block truncate font-titulo text-[17px] font-bold text-[#0b2545]">{r.nombre}</span>
                </div>
              </div>
              <p className={`m-0 mt-3 text-[18px] leading-[1.5] ${abierta || !larga ? "" : "line-clamp-3"}`}>«{r.texto}»</p>
              {larga && (
                <button type="button" onClick={() => alternar(r.id)} aria-expanded={abierta} className="mt-1 min-h-11 cursor-pointer text-[17px] font-semibold text-[#0b2545] underline underline-offset-4">
                  {abierta ? textos.leerMenos : textos.leer}
                </button>
              )}
            </li>
          );
        })}
      </ul>
      <div className="mt-6 flex flex-col items-center gap-3 text-center">
        {vistas > inicio && textos.viendo && <p className="m-0 text-[17px] text-[#4a5568]">{textos.viendo.replace("{n}", String(Math.min(vistas, total))).replace("{total}", String(total))}</p>}
        {quedan > 0 && (
          <button type="button" onClick={() => setVistas((v) => Math.min(total, v + paso))} data-evento="ver_resenas" className={BOTON_D_MARINO}>
            {vistas === inicio ? textos.verTodas.replace("{n}", String(total)) : textos.verMas.replace("{n}", String(Math.min(paso, quedan)))}
          </button>
        )}
        {vistas > inicio && (
          <button type="button" onClick={cerrar} className="min-h-11 cursor-pointer text-[17px] font-semibold text-[#0b2545] underline underline-offset-4">
            {textos.cerrar}
          </button>
        )}
      </div>
    </div>
  );
}
