// Ícono de «Transferencia» de las formas de pago de C (dueño, 28-nov-2026: en lugar del 🏦, un celular que deja ver la
// acción de pagar). Eligió T4, el celular con la palomita de pago hecho; las otras siete se quitaron.

import type { ReactNode } from "react";

const VERDE = "#15803d";

type Icono = (p: { className?: string }) => ReactNode;
export type OpcionTransferencia = { codigo: string; nombre: string; Icono: Icono };

function Svg({ className = "h-8 w-8", children }: { className?: string; children: ReactNode }) {
  return (
    <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true" focusable="false">
      {children}
    </svg>
  );
}
const Celular = ({ x = 9, w = 14 }: { x?: number; w?: number }) => (
  <>
    <rect x={x} y="3" width={w} height="26" rx="3" stroke="currentColor" strokeWidth="2.2" />
    <path d={`M${x + w / 2 - 2} 25.5h4`} stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </>
);
const T4: OpcionTransferencia = {
  codigo: "T4",
  nombre: "Pago hecho, con palomita",
  Icono: ({ className }) => (
    <Svg className={className}>
      <Celular />
      <circle cx="16" cy="13" r="5.2" fill={VERDE} />
      <path d="M13.5 13.2l1.8 1.8 3.4-3.6" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M12.5 21h7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </Svg>
  ),
};
export const OPCIONES_TRANSFERENCIA: OpcionTransferencia[] = [T4];
/** El que eligió el dueño (28-nov-2026): T4, el celular con la palomita de pago hecho. */
export const TRANSFERENCIA_ELEGIDA: OpcionTransferencia = T4;
