import { texto } from "@/lib/contenido";

// Fondos con diseño de la versión D (dueño, 8-dic-2026: eligió la propuesta B «Agua», sin palabras en el fondo y con más
// detalles). Ninguna parte de D se queda en texto sobre blanco: los fondos de siempre de la plantilla se pintan así, solo
// en las piezas de D (fondoD) y en las compartidas cuando van dentro de D (DisenoD.tsx):
//   «blanco» (o sin fondo) → «claro»: degradado azul muy suave, dos manchas de luz y una esquina de puntos.
//   «gris»                 → «ola»: azul de agua, una ola arriba, rayas de agua y burbujas.
//   «marino»               → «profundo»: azul hondo con un brillo, rayas de agua y burbujas claras.
// claseFondoD (comun.tsx), que usan E y las piezas compartidas fuera de D, no cambia.

type TipoFondo = "claro" | "ola" | "profundo";

const BASE = "relative isolate overflow-clip";

const CLASE: Record<TipoFondo, string> = {
  claro: `${BASE} bg-gradient-to-b from-[#f5fbff] to-[#e4f2fc] text-[#1f2a37]`,
  ola: `${BASE} bg-gradient-to-b from-[#cfe7f8] via-[#ddeffb] to-[#ecf6fd] text-[#1f2a37]`,
  profundo: `${BASE} bg-gradient-to-b from-[#062744] via-[#0a3d66] to-[#0d5a8f] text-white`,
};

/** Color de abajo de «claro»: la ola de arriba de «ola» lo lleva, para que se vea que una parte corre hacia la otra. */
const ABAJO_CLARO = "#e4f2fc";

/** Qué fondo con diseño toca a un fondo de la plantilla. */
export function tipoFondoD(fondo: unknown): TipoFondo {
  return fondo === "marino" || fondo === "azul" ? "profundo" : fondo === "gris" ? "ola" : "claro";
}

/** Clase del fondo de una parte de D. */
export function fondoD(fondo: unknown): string {
  return CLASE[tipoFondoD(fondo)];
}

/** Clase para la <section> de una pieza compartida que va dentro de D (DisenoD.tsx): el mismo fondo, desde afuera. */
export function fondoDesdeAfueraD(fondo: unknown): string {
  const t = tipoFondoD(fondo);
  if (t === "profundo") return "[&>section]:relative [&>section]:isolate [&>section]:overflow-clip [&>section]:bg-gradient-to-b [&>section]:from-[#062744] [&>section]:via-[#0a3d66] [&>section]:to-[#0d5a8f]";
  if (t === "ola") return "[&>section]:relative [&>section]:isolate [&>section]:overflow-clip [&>section]:bg-gradient-to-b [&>section]:from-[#cfe7f8] [&>section]:via-[#ddeffb] [&>section]:to-[#ecf6fd]";
  return "[&>section]:relative [&>section]:isolate [&>section]:overflow-clip [&>section]:bg-gradient-to-b [&>section]:from-[#f5fbff] [&>section]:to-[#e4f2fc]";
}

const ATRAS = "pointer-events-none absolute -z-10";

/** Ola de arriba de «ola», del color de abajo de «claro». */
function Ola() {
  return (
    <svg viewBox="0 0 1440 60" preserveAspectRatio="none" aria-hidden="true" focusable="false" className={`${ATRAS} inset-x-0 top-0 h-6 w-full md:h-10`}>
      <path d="M0 0h1440v24c-120 22-240 32-360 24S840 12 720 18 480 50 360 50 120 34 0 24z" fill={ABAJO_CLARO} />
    </svg>
  );
}

/** Rayas de agua: tres líneas onduladas en una esquina de abajo. */
function Rayas({ claro, lado }: { claro: boolean; lado: "derecha" | "izquierda" }) {
  return (
    <svg viewBox="0 0 400 120" aria-hidden="true" focusable="false" className={`${ATRAS} bottom-6 w-[300px] md:w-[520px] ${lado === "derecha" ? "right-[-40px]" : "left-[-40px]"} ${claro ? "text-white/[0.12]" : "text-[#1f7fc4]/[0.20]"}`}>
      {[20, 55, 90].map((y) => (
        <path key={y} d={`M0 ${y}c33-16 67-16 100 0s67 16 100 0 67-16 100 0 67 16 100 0`} fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
      ))}
    </svg>
  );
}

/** Burbujas: círculos de varios tamaños, unos rellenos y otros de contorno, en una orilla. */
function Burbujas({ claro, lado }: { claro: boolean; lado: "derecha" | "izquierda" }) {
  const c = claro ? "rgba(255,255,255,0.16)" : "rgba(31,127,196,0.22)";
  const r = claro ? "rgba(255,255,255,0.07)" : "rgba(31,127,196,0.10)";
  return (
    <svg viewBox="0 0 160 260" aria-hidden="true" focusable="false" className={`${ATRAS} top-16 w-[110px] md:top-20 md:w-[170px] ${lado === "derecha" ? "right-1 md:right-6" : "left-1 md:left-6"}`}>
      <circle cx="40" cy="40" r="26" fill="none" stroke={c} strokeWidth="3" />
      <circle cx="110" cy="92" r="14" fill={r} />
      <circle cx="58" cy="140" r="9" fill="none" stroke={c} strokeWidth="2.5" />
      <circle cx="120" cy="190" r="22" fill={r} />
      <circle cx="30" cy="225" r="6" fill={c} />
    </svg>
  );
}

/** Adorno de «claro»: dos manchas de luz y una esquina de puntos. */
function Claro({ lado }: { lado: "derecha" | "izquierda" }) {
  const der = lado === "derecha";
  return (
    <>
      <span aria-hidden="true" className={`${ATRAS} -top-24 size-72 rounded-full bg-[#bfe0f7]/60 blur-3xl md:size-[28rem] ${der ? "-right-20" : "-left-20"}`} />
      <span aria-hidden="true" className={`${ATRAS} -bottom-28 size-64 rounded-full bg-[#ffe8a8]/35 blur-3xl md:size-96 ${der ? "-left-24" : "-right-24"}`} />
      <span aria-hidden="true" className={`${ATRAS} bottom-5 h-24 w-36 bg-[radial-gradient(#1f7fc4_1.5px,transparent_1.6px)] bg-[size:14px_14px] opacity-[0.22] md:h-36 md:w-56 ${der ? "right-4" : "left-4"}`} />
    </>
  );
}

/**
 * Adorno detrás de una parte de D (la parte lleva «isolate» y el adorno va hasta atrás). Nunca lleva palabras (dueño,
 * 8-dic-2026). «base» es el fondo de la pieza cuando la plantilla no trae «fondo».
 */
export function AdornoD({ a, lado = "derecha", base = "blanco" }: { a: Record<string, unknown>; lado?: "derecha" | "izquierda"; base?: string }) {
  const t = tipoFondoD(texto(a, "fondo") || base);
  const otro = lado === "derecha" ? "izquierda" : "derecha";
  if (t === "claro") return <Claro lado={lado} />;
  return (
    <>
      {t === "ola" && <Ola />}
      {t === "profundo" && <span aria-hidden="true" className={`${ATRAS} -top-32 size-96 rounded-full bg-[#2f8fd8]/30 blur-3xl ${lado === "derecha" ? "-right-24" : "-left-24"}`} />}
      <Rayas claro={t === "profundo"} lado={lado} />
      <Burbujas claro={t === "profundo"} lado={otro} />
    </>
  );
}
