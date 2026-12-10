// Dibujos de la ventana del regalo (cd/regalo): la caja de regalo con su tapa, los íconos de línea y la nube del
// clima. Íconos dibujados, nunca emojis (regla del dueño, 8-dic-2026).

import type { ReactNode } from "react";

const TRAZOS: Record<string, ReactNode> = {
  lluvia: (
    <>
      <path d="M7 14.5a4.2 4.2 0 1 1 1-8.3A5.3 5.3 0 0 1 18 8.6a3.6 3.6 0 0 1-.6 7.1H7.5" />
      <path d="M8.5 18.5l-1 2.5M12.5 18.5l-1 2.5M16.5 18.5l-1 2.5" />
    </>
  ),
  guia: (
    <>
      <path d="M7 2.8h7.2l4.8 4.8V20a1.2 1.2 0 0 1-1.2 1.2H7A1.2 1.2 0 0 1 5.8 20V4A1.2 1.2 0 0 1 7 2.8z" />
      <path d="M14 2.8v5h5" />
      <path d="M8.6 13.2h6.8M8.6 16.6h4.8" />
    </>
  ),
  oferta: (
    <>
      <path d="M3.2 12.2V4.4a1.2 1.2 0 0 1 1.2-1.2h7.8l8.6 8.6a1.2 1.2 0 0 1 0 1.7l-7.6 7.6a1.2 1.2 0 0 1-1.7 0z" />
      <circle cx="7.8" cy="7.8" r="1.6" />
    </>
  ),
  regalo: (
    <>
      <rect x="3.5" y="8" width="17" height="4.5" rx="1" />
      <path d="M5 12.5V20a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-7.5M12 8v13" />
      <path d="M12 8c-1.5-3.6-6-4.6-6-1.6C6 8 9 8 12 8zM12 8c1.5-3.6 6-4.6 6-1.6C18 8 15 8 12 8z" />
    </>
  ),
  // Guías en PDF.
  casa: (
    <>
      <path d="M3.5 11.5L12 4l8.5 7.5" />
      <path d="M6 10v9.5h12V10" />
      <path d="M10 19.5v-5h4v5" />
    </>
  ),
  agua: (
    <>
      <path d="M3 8c2 0 2-1.5 4.5-1.5S10 8 12 8s2-1.5 4.5-1.5S19 8 21 8" />
      <path d="M3 13c2 0 2-1.5 4.5-1.5S10 13 12 13s2-1.5 4.5-1.5S19 13 21 13" />
      <path d="M3 18c2 0 2-1.5 4.5-1.5S10 18 12 18s2-1.5 4.5-1.5S19 18 21 18" />
    </>
  ),
  limpia: (
    <>
      <path d="M11 3l1.8 4.6L17.5 9l-4.7 1.6L11 15l-1.8-4.4L4.5 9l4.7-1.4z" />
      <path d="M18 14l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z" />
    </>
  ),
  mochila: (
    <>
      <path d="M8.5 7V5.5A2.5 2.5 0 0 1 11 3h2a2.5 2.5 0 0 1 2.5 2.5V7" />
      <rect x="5" y="7" width="14" height="14" rx="3" />
      <path d="M9 13h6v4H9z" />
    </>
  ),
  coladera: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M8 8.5v7M12 7v10M16 8.5v7" />
    </>
  ),
  // La flechita de la lista de estados.
  abajo: <path d="M6 9.5l6 6 6-6" />,
};

export function Icono({ nombre, className = "size-6" }: { nombre: string; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={`${className} shrink-0`} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      {TRAZOS[nombre] ?? TRAZOS.regalo}
    </svg>
  );
}

/** La caja de regalo: caja, tapa (que se abre con la clase r-tapa-abierta), listón y moño. */
export function CajaRegalo({ className = "size-16", caja = "var(--r-oscuro-2)", liston = "var(--r-cinta)", tapa = "var(--r-oscuro)" }: { className?: string; caja?: string; liston?: string; tapa?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true" focusable="false">
      <rect x="10" y="29" width="44" height="29" rx="3.5" fill={caja} />
      <rect x="28" y="29" width="8" height="29" fill={liston} />
      <rect x="10" y="29" width="44" height="4" fill="rgba(0,0,0,0.18)" />
      <g className="r-tapa">
        <rect x="6" y="19" width="52" height="11" rx="3" fill={tapa} />
        <rect x="27.5" y="19" width="9" height="11" fill={liston} />
        <path d="M32 19c-4-9-15-12-15-5 0 4 8 5 15 5z" fill={liston} />
        <path d="M32 19c4-9 15-12 15-5 0 4-8 5-15 5z" fill={liston} />
        <path d="M32 19c-3-6-10-8-10-4 0 2.6 5 4 10 4z" fill="rgba(0,0,0,0.16)" />
        <path d="M32 19c3-6 10-8 10-4 0 2.6-5 4-10 4z" fill="rgba(0,0,0,0.16)" />
        <circle cx="32" cy="18.5" r="3.6" fill={liston} />
      </g>
    </svg>
  );
}

/** Nube con lluvia que cae, o nube con sol si no viene lluvia. */
export function Clima({ lluvia, className = "size-8" }: { lluvia: boolean; className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={`${className} shrink-0 overflow-visible`} aria-hidden="true" focusable="false">
      {!lluvia && (
        <g className="v-sol">
          <circle cx="21" cy="10" r="5.2" fill="var(--r-cinta)" />
          <path d="M21 1.5v2.2M21 16.3v2.2M12.5 10h2.2M27.3 10h2.2M15 4l1.5 1.5M25.5 14.5L27 16M27 4l-1.5 1.5" stroke="var(--r-cinta)" strokeWidth="1.8" strokeLinecap="round" />
        </g>
      )}
      <path d="M9 22.5a5.5 5.5 0 1 1 1.4-10.8A7 7 0 0 1 23.6 14a4.6 4.6 0 0 1-.8 9.1H9.6z" fill="#fff" />
      {lluvia && (
        <g stroke="var(--r-luz)" strokeWidth="2.2" strokeLinecap="round">
          <path className="v-gota" d="M11 26l-1 2.6" />
          <path className="v-gota v-gota-2" d="M16 26l-1 2.6" />
          <path className="v-gota v-gota-3" d="M21 26l-1 2.6" />
        </g>
      )}
    </svg>
  );
}
