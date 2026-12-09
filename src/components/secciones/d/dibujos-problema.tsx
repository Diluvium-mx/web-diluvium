// Dibujos del problema para las respuestas del asistente de D (B1-I 53, 54 y 55; dueño, 28-nov-2026: forma S2, el
// dibujo grande arriba). El dueño eligió el estilo W2 (escena con flecha blanca), la coladera de cerca de W3 y la ola
// baja con movimiento; la puerta lisa, solo con la manija, y las flechas en el naranja de la marca para que se
// distingan. Las demás variaciones se quitaron. El asistente usa ESTILO_ELEGIDO. Al
// elegir el dueño, se quedan solo los del estilo elegido (docs/editor.md › Propuestas).
// Cada dibujo: inundacion (entra mucha agua), filtracion (se mete un poco o se encharca) y coladera (el agua sale por la
// coladera). El agua siempre como superficie azul con brillo (olas, charco, ondas), nunca chorros ni gotas.

import type { ReactNode } from "react";

const NAVY = "#0b2545";
const AGUA = "#2f80ed";
const BRILLO = "#bfe0ff";
const PUERTA = "#c9a06b";
const PARED = "#eef2f6";
const PISO = "#d7dee7";

type Dibujo = (p: { className?: string }) => ReactNode;
export type EstiloProblema = { codigo: string; nombre: string; idea: string; inundacion: Dibujo; filtracion: Dibujo; coladera: Dibujo };

function Svg({ className = "size-24", children }: { className?: string; children: ReactNode }) {
  return (
    <svg viewBox="0 0 96 72" className={className} aria-hidden="true" focusable="false">
      {children}
    </svg>
  );
}

const Ola = ({ y, c = AGUA }: { y: number; c?: string }) => <path d={`M0 ${y}c6-3 10 3 16 0s10 3 16 0 10 3 16 0 10 3 16 0 10 3 16 0 10 3 16 0V72H0z`} fill={c} />;
/** La coladera vista desde arriba, en el piso: rejilla redonda. */
const Coladera = ({ cx = 48, cy = 56, rx = 13, ry = 4.6 }: { cx?: number; cy?: number; rx?: number; ry?: number }) => (
  <>
    <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="#7d8a9b" stroke={NAVY} strokeWidth="1.6" />
    <path d={`M${cx - rx + 4} ${cy}h${2 * rx - 8}M${cx - rx + 6} ${cy - 2}h${2 * rx - 12}M${cx - rx + 6} ${cy + 2}h${2 * rx - 12}`} stroke={NAVY} strokeWidth="1.1" />
  </>
);
/** Ondas del agua que sube por la coladera (anillos de brillo, sin chorro). */
const Ondas = ({ cx = 48, cy = 56 }: { cx?: number; cy?: number }) => (
  <>
    <ellipse cx={cx} cy={cy} rx="19" ry="6.5" fill="none" stroke={BRILLO} strokeWidth="1.6" />
    <ellipse cx={cx} cy={cy} rx="25" ry="8.5" fill="none" stroke={BRILLO} strokeWidth="1.2" opacity="0.7" />
  </>
);

type Tallado = (p: { y: number; alto: number }) => ReactNode;

/** La puerta sin el recuadro de adentro; el tallado cambia según la variación. */
const PuertaTallada = ({ y, alto, Tallado }: { y: number; alto: number; Tallado: Tallado }) => (
  <>
    <rect x="30" y={y} width="36" height={alto} rx="2" fill={PUERTA} stroke={NAVY} strokeWidth="2" />
    <Tallado y={y} alto={alto} />
    <circle cx="59" cy={y + alto * 0.55} r="2.2" fill={NAVY} />
  </>
);

/** Flecha naranja de la marca (#f8a01d) con un contorno delgado azul marino casi negro, para que se distinga sobre el
 *  agua, la pared o la puerta (dueño, 28-nov-2026). */
const Flecha = ({ d }: { d: string }) => (
  <>
    <path d={d} stroke={NAVY} strokeWidth="5.4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    <path d={d} stroke="#f8a01d" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
  </>
);
/** Arma los tres dibujos con el estilo W2 que eligió el dueño (28-nov-2026), cambiando solo el tallado de la puerta:
 *  - inundación: la ola más baja, por debajo de la manija (la compuerta llega a 60 cm), con las rayas de movimiento de
 *    W3 y la flecha blanca que entra;
 *  - filtración: como W2, con la flecha blanca;
 *  - coladera: el dibujo de cerca de W3 con la flecha blanca hacia arriba. */
function estilo(codigo: string, nombre: string, idea: string, Tallado: Tallado): EstiloProblema {
  return {
    codigo,
    nombre,
    idea,
    inundacion: ({ className }) => (
      <Svg className={className}>
        <rect width="96" height="72" rx="10" fill={PARED} />
        <PuertaTallada y={8} alto={58} Tallado={Tallado} />
        <Ola y={50} />
        <path d="M62 60c5-2 8 2 13 0M34 66c5-2 8 2 13 0" stroke={BRILLO} strokeWidth="2" strokeLinecap="round" fill="none" />
        <Flecha d="M8 56h16m-5-5 5 5-5 5" />
      </Svg>
    ),
    filtracion: ({ className }) => (
      <Svg className={className}>
        <rect width="96" height="72" rx="10" fill={PARED} />
        <PuertaTallada y={6} alto={54} Tallado={Tallado} />
        <rect y="60" width="96" height="12" fill={PISO} />
        <path d="M26 62c6-1.6 38-1.6 46 0 6 1.2 6 6-2 7-12 1.4-34 1.4-42-.4-6-1.4-6-5.6-2-6.6z" fill={AGUA} />
        <Flecha d="M48 50v9m-4-4 4 4 4-4" />
      </Svg>
    ),
    coladera: ({ className }) => (
      <Svg className={className}>
        <rect width="96" height="72" rx="10" fill={PISO} />
        <ellipse cx="48" cy="44" rx="42" ry="22" fill={AGUA} />
        <Ondas cx={48} cy={44} />
        <ellipse cx="48" cy="44" rx="30" ry="15" fill="none" stroke={BRILLO} strokeWidth="1.4" opacity="0.6" />
        <Coladera cx={48} cy={44} rx={16} ry={7} />
        <Flecha d="M48 34V12m-6 6 6-6 6 6" />
      </Svg>
    ),
  };
}

/** Puerta lisa, solo con la manija (dueño, 28-nov-2026: ningún tallado). */
const SinTallado: Tallado = () => null;
const FINAL = estilo("D1", "Final", "Estilo W2, ola baja con movimiento, coladera de cerca y flechas naranjas; puerta lisa con su manija.", SinTallado);

export const ESTILOS_PROBLEMA: EstiloProblema[] = [FINAL];
/** El que usa el asistente (elegido por el dueño el 28-nov-2026). */
export const ESTILO_ELEGIDO: EstiloProblema = FINAL;

/** El dibujo del problema según el ícono de la respuesta del asistente («agua», «gota» o «coladera»). */
export function DibujoProblema({ icono, className, estilo = ESTILO_ELEGIDO }: { icono: string; className?: string; estilo?: EstiloProblema }) {
  const D = icono === "coladera" ? estilo.coladera : icono === "gota" ? estilo.filtracion : estilo.inundacion;
  return <D className={className} />;
}
