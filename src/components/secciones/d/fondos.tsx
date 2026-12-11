import { texto } from "@/lib/contenido";

// Fondos con diseño de la versión B (dueño, 8-dic-2026: eligió la propuesta B «Agua», sin palabras en el fondo y con más
// detalles). Ninguna parte de D se queda en texto sobre blanco: los fondos de siempre de la plantilla se pintan así, solo
// en las piezas de D (fondoD) y en las compartidas cuando van dentro de D (DisenoD.tsx):
//   «blanco» (o sin fondo) → «claro»: azul muy suave, dos manchas de luz y una esquina de puntos.
//   «gris»                 → «ola»: azul de agua, rayas de agua y gotas.
//   «marino»               → «profundo»: azul hondo con un brillo, rayas de agua y gotas claras.
// claseFondoD (comun.tsx), que usan E y las piezas compartidas fuera de D, no cambia.
// Dueño, 10-dic-2026: ningún corte entre una parte y la siguiente. Todos los fondos empiezan y terminan en el mismo azul
// muy claro (#eaf4fc), así una parte corre hacia la otra sin línea ni salto de degradado; el azul hondo entra y sale
// despacio. En lugar de burbujas van gotas de agua.

type TipoFondo = "claro" | "ola" | "profundo";

const BASE = "relative isolate overflow-clip";

// Las clases van escritas completas para que Tailwind las encuentre.
const DEGRADADO: Record<TipoFondo, string> = {
  claro: "bg-[linear-gradient(180deg,#eaf4fc_0%,#f6fbff_45%,#eaf4fc_100%)]",
  ola: "bg-[linear-gradient(180deg,#eaf4fc_0%,#d3e9f8_32%,#d8ebf9_68%,#eaf4fc_100%)]",
  profundo: "bg-[linear-gradient(180deg,#eaf4fc_0px,#b4d3ea_45px,#4a8cc0_100px,#0d5a8f_150px,#062744_40%,#0a3d66_calc(100%-150px),#4a8cc0_calc(100%-100px),#b4d3ea_calc(100%-45px),#eaf4fc_100%)]",
};

// El azul hondo necesita lugar para entrar y salir despacio (150 px, en pasos suaves para que no se vea una línea): un espacio extra arriba y abajo (antes y después del
// contenido), para que los títulos blancos siempre queden sobre azul oscuro.
const TEXTO: Record<TipoFondo, string> = {
  claro: "text-[#1f2a37]",
  ola: "text-[#1f2a37]",
  profundo: "text-white before:block before:h-24 before:content-[''] after:block after:h-24 after:content-['']",
};

/** Qué fondo con diseño toca a un fondo de la plantilla. */
export function tipoFondoD(fondo: unknown): TipoFondo {
  return fondo === "marino" || fondo === "azul" ? "profundo" : fondo === "gris" ? "ola" : "claro";
}

/** Clase del fondo de una parte de D. */
export function fondoD(fondo: unknown): string {
  const t = tipoFondoD(fondo);
  return `${BASE} ${DEGRADADO[t]} ${TEXTO[t]}`;
}

/** Clase para la <section> de una pieza compartida que va dentro de D (DisenoD.tsx): el mismo fondo, desde afuera. */
export function fondoDesdeAfueraD(fondo: unknown): string {
  const t = tipoFondoD(fondo);
  if (t === "profundo") return "[&>section]:relative [&>section]:isolate [&>section]:overflow-clip [&>section]:bg-[linear-gradient(180deg,#eaf4fc_0px,#b4d3ea_45px,#4a8cc0_100px,#0d5a8f_150px,#062744_40%,#0a3d66_calc(100%-150px),#4a8cc0_calc(100%-100px),#b4d3ea_calc(100%-45px),#eaf4fc_100%)]";
  if (t === "ola") return "[&>section]:relative [&>section]:isolate [&>section]:overflow-clip [&>section]:bg-[linear-gradient(180deg,#eaf4fc_0%,#d3e9f8_32%,#d8ebf9_68%,#eaf4fc_100%)]";
  return "[&>section]:relative [&>section]:isolate [&>section]:overflow-clip [&>section]:bg-[linear-gradient(180deg,#eaf4fc_0%,#f6fbff_45%,#eaf4fc_100%)]";
}

const ATRAS = "pointer-events-none absolute -z-10";

/** Rayas de agua: tres líneas onduladas en una esquina de abajo. */
function Rayas({ claro, lado }: { claro: boolean; lado: "derecha" | "izquierda" }) {
  return (
    <svg viewBox="0 0 400 120" aria-hidden="true" focusable="false" className={`${ATRAS} bottom-24 w-[300px] md:w-[520px] ${lado === "derecha" ? "right-[-40px]" : "left-[-40px]"} ${claro ? "text-white/[0.12]" : "text-[#1f7fc4]/[0.20]"}`}>
      {[20, 55, 90].map((y) => (
        <path key={y} d={`M0 ${y}c33-16 67-16 100 0s67 16 100 0 67-16 100 0 67 16 100 0`} fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
      ))}
    </svg>
  );
}

/** Gotas de agua de varios tamaños, unas rellenas y otras de contorno, en una orilla (dueño, 10-dic-2026: gotas, no
 *  burbujas). */
function Gotas({ claro, lado }: { claro: boolean; lado: "derecha" | "izquierda" }) {
  const c = claro ? "rgba(255,255,255,0.20)" : "rgba(31,127,196,0.26)";
  const r = claro ? "rgba(255,255,255,0.09)" : "rgba(31,127,196,0.13)";
  const gotas = [
    { x: 40, y: 40, t: 1.9, borde: true },
    { x: 112, y: 96, t: 1.1, borde: false },
    { x: 56, y: 150, t: 0.8, borde: true },
    { x: 118, y: 200, t: 1.5, borde: false },
    { x: 30, y: 236, t: 0.6, borde: false },
  ];
  return (
    <svg viewBox="0 0 160 260" aria-hidden="true" focusable="false" className={`${ATRAS} top-28 w-[110px] md:w-[170px] ${lado === "derecha" ? "right-1 md:right-6" : "left-1 md:left-6"}`}>
      {gotas.map((g) => (
        <path
          key={`${g.x}-${g.y}`}
          d="M0-16C-5-8-10-2.5-10 3.5a10 10 0 0 0 20 0C10-2.5 5-8 0-16z"
          transform={`translate(${g.x} ${g.y}) scale(${g.t})`}
          fill={g.borde ? "none" : r}
          stroke={g.borde ? c : "none"}
          strokeWidth={g.borde ? 2.6 / g.t : 0}
        />
      ))}
    </svg>
  );
}

/** Adorno de «claro»: dos manchas de luz y una esquina de puntos, lejos de las orillas de arriba y abajo para que no se
 *  corten donde empieza la parte siguiente. */
function Claro({ lado }: { lado: "derecha" | "izquierda" }) {
  const der = lado === "derecha";
  return (
    <>
      <span aria-hidden="true" className={`${ATRAS} top-16 size-64 rounded-full bg-[#bfe0f7]/45 blur-3xl md:size-96 ${der ? "-right-20" : "-left-20"}`} />
      <span aria-hidden="true" className={`${ATRAS} bottom-16 size-56 rounded-full bg-[#ffe8a8]/30 blur-3xl md:size-80 ${der ? "-left-24" : "-right-24"}`} />
      <span aria-hidden="true" className={`${ATRAS} bottom-16 h-24 w-36 bg-[radial-gradient(#1f7fc4_1.5px,transparent_1.6px)] bg-[size:14px_14px] opacity-[0.20] md:h-36 md:w-56 ${der ? "right-4" : "left-4"}`} />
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
  return (
    // Dueño, 10-dic-2026: ningún corte entre partes. Las manchas de luz difuminadas se cortaban en seco en la orilla de
    // la parte (overflow-clip) y dibujaban una línea recta. Todo el adorno se desvanece en los primeros y últimos 120 px.
    <div aria-hidden="true" className={`${ATRAS} inset-0 [mask-image:linear-gradient(180deg,transparent_0,#000_120px,#000_calc(100%-120px),transparent_100%)]`}>
      {t === "claro" ? (
        <Claro lado={lado} />
      ) : (
        <>
          {t === "profundo" && <span aria-hidden="true" className={`${ATRAS} top-1/4 size-96 rounded-full bg-[#2f8fd8]/25 blur-3xl ${lado === "derecha" ? "-right-24" : "-left-24"}`} />}
          <Rayas claro={t === "profundo"} lado={lado} />
          <Gotas claro={t === "profundo"} lado={otro} />
        </>
      )}
    </div>
  );
}
