// Propuestas de fondos para B (dueño, 8-dic-2026: «ninguna parte de la portada ni de la ficha se queda en texto sobre
// blanco»; el ejemplo es F). Tres diseños con las mismas letras de B, aplicados a la primera pantalla y a 3 partes de la
// portada y de la ficha. Solo en esta Mac: /editor/propuestas-b-fondos. Cuando el dueño elija, el diseño pasa a las
// piezas de landing/ y esta carpeta se mueve a _para-borrar (docs/editor.md › Propuestas).

import type { Seccion } from "@/lib/contenido";

export type ClavePropuesta = "1" | "2" | "3";
export type PaginaPropuesta = "portada" | "ficha";

export const PROPUESTAS: { clave: ClavePropuesta; nombre: string; descripcion: string }[] = [
  {
    clave: "1",
    nombre: "Cielo",
    descripcion:
      "Todo claro, como F. Cada parte con un degradado celeste y una luz naranja muy suave, la palabra grande y borrosa atrás, títulos en negritas con una palabra en azul y el cierre azul con brillo.",
  },
  {
    clave: "2",
    nombre: "Marino y arena",
    descripcion:
      "Con contraste. La primera pantalla y algunas partes en azul marino con brillo, las demás en color arena cálido. Títulos en negritas con una palabra en naranja y la palabra grande y borrosa atrás.",
  },
  {
    clave: "3",
    nombre: "Agua",
    descripcion:
      "Más color. Manchas de agua azul y naranja difuminadas, tarjetas blancas como de vidrio, la palabra grande solo con su contorno y títulos en negritas con una palabra en degradado azul.",
  },
];

/** Las partes que se muestran en cada página: la primera pantalla y 3 partes más (el cierre incluido). */
export const PARTES: Record<PaginaPropuesta, string[]> = {
  portada: ["landing-encabezado", "landing-portada", "landing-comparacion", "landing-historia", "landing-cierre", "landing-pie"],
  ficha: ["landing-encabezado", "landing-ficha", "landing-beneficios", "landing-caja", "landing-cierre", "landing-pie"],
};

/** La palabra resaltada de cada título (==así==), solo para ver la propuesta. Si el dueño elige, se escribe en la plantilla. */
const RESALTAR: [string, string][] = [
  ["contra inundaciones", "contra ==inundaciones=="],
  ["costales de arena", "==costales de arena=="],
  ["duerma tranquila", "==duerma tranquila=="],
  ["el agua no pase", "==el agua no pase=="],
  ["trae la caja", "trae ==la caja=="],
  ["lluvias no espera", "lluvias ==no espera=="],
];

function resaltar(valor: unknown): unknown {
  if (typeof valor !== "string" || valor.includes("==")) return valor;
  for (const [busca, cambia] of RESALTAR) if (valor.includes(busca)) return valor.replace(busca, cambia);
  return valor;
}

function conTitulos(ajustes: Seccion["ajustes"]): Seccion["ajustes"] {
  return { ...ajustes, heading: resaltar(ajustes.heading) as Seccion["ajustes"][string] };
}

/** Las partes de la página con lo que cada propuesta cambia (en memoria, sin tocar la plantilla). */
export function partesDe(clave: ClavePropuesta, pagina: PaginaPropuesta, secciones: Seccion[]): Seccion[] {
  const fondoOscuro = clave === "2" ? ["landing-historia", "landing-beneficios"] : [];
  return secciones
    .filter((s) => PARTES[pagina].includes(s.tipo))
    .map((s) => {
      let ajustes = conTitulos(s.ajustes);
      if (clave === "2" && s.tipo === "landing-portada") ajustes = { ...ajustes, color_scheme: "marino" };
      if (fondoOscuro.includes(s.tipo)) ajustes = { ...ajustes, fondo: "marino" };
      const bloques = s.bloques.map((b) => ({ ...b, ajustes: conTitulos(b.ajustes) }));
      return { ...s, ajustes, bloques };
    });
}

// ── Estilos de cada propuesta ──────────────────────────────────────────────────────────────────────────────────────
// Van fuera de capa: le ganan a las clases de Tailwind de cada pieza. Los 4 fondos de B (blanco, niebla, cielo y marino)
// cambian de color en cada propuesta, también en las olas (su color de arriba y su relleno), para que sigan uniendo.

const PALABRA: Record<string, string> = {
  "landing-portada": "Diluvium",
  "landing-comparacion": "Adiós",
  "landing-historia": "México",
  "landing-cierre": "Lluvias",
  "landing-ficha": "Diluvium",
  "landing-beneficios": "Seco",
  "landing-caja": "Lista",
};

const PARTES_CON_FONDO = Object.keys(PALABRA);

function olas(p: string, blanco: string, niebla: string, cielo: string): string {
  return `
.${p} [data-ola][style*="#ffffff"] { background: ${blanco} !important; }
.${p} [data-ola][style*="--color-niebla"] { background: ${niebla} !important; }
.${p} [data-ola][style*="#e6f0fb"] { background: ${cielo} !important; }
.${p} [data-ola] path[fill="#ffffff"] { fill: ${blanco}; }
.${p} [data-ola] path[fill="var(--color-niebla)"] { fill: ${niebla}; }
.${p} [data-ola] path[fill="#e6f0fb"] { fill: ${cielo}; }`;
}

const COMUN = `
.prop [data-seccion]:is(${PARTES_CON_FONDO.map((t) => `[data-seccion="${t}"]`).join(",")}) {
  position: relative;
  isolation: isolate;
  overflow: clip;
}
.prop [data-seccion]::before {
  position: absolute;
  z-index: -1;
  pointer-events: none;
  font-family: var(--font-bevan), Georgia, serif;
  font-size: clamp(120px, 34vw, 380px);
  line-height: 0.8;
  white-space: nowrap;
  top: 0.08em;
  right: -0.12em;
  filter: blur(3px);
}
${PARTES_CON_FONDO.map((t) => `.prop [data-seccion="${t}"]::before { content: "${PALABRA[t]}"; }`).join("\n")}
.prop [data-seccion="landing-historia"]::before, .prop [data-seccion="landing-caja"]::before { right: auto; left: -0.1em; }
.prop .titulo-version { font-weight: 800; letter-spacing: -0.015em; line-height: 1.1; }
`;

const CIELO = `
.prop-1 [data-seccion].bg-white { background: radial-gradient(50% 45% at 100% 10%, rgba(43, 140, 230, 0.14), transparent 70%), #f4f8fd; }
.prop-1 [data-seccion].bg-niebla { background: radial-gradient(50% 45% at 0% 15%, rgba(248, 160, 29, 0.1), transparent 70%), radial-gradient(45% 40% at 100% 90%, rgba(43, 140, 230, 0.14), transparent 70%), #e9f1fa; }
.prop-1 [data-seccion][class*="bg-[#e6f0fb]"] { background: radial-gradient(55% 45% at 100% 0%, rgba(255, 255, 255, 0.85), transparent 70%), radial-gradient(45% 40% at 0% 100%, rgba(43, 140, 230, 0.18), transparent 70%), #dcebfa; }
.prop.prop-1 [data-seccion="landing-portada"] {
  background: radial-gradient(60% 50% at 95% 5%, rgba(43, 140, 230, 0.22), transparent 70%),
    radial-gradient(50% 40% at 0% 95%, rgba(248, 160, 29, 0.12), transparent 70%),
    linear-gradient(180deg, #dcebfb 0%, #f4f8fd 100%);
}
.prop.prop-1 [data-seccion="landing-ficha"] {
  background: radial-gradient(55% 35% at 100% 0%, rgba(43, 140, 230, 0.2), transparent 70%),
    radial-gradient(45% 30% at 0% 70%, rgba(248, 160, 29, 0.1), transparent 70%),
    linear-gradient(180deg, #e2eefb 0%, #f4f8fd 60%);
}
.prop-1 [data-seccion="landing-cierre"] {
  background: radial-gradient(60% 60% at 85% 10%, rgba(120, 190, 255, 0.45), transparent 70%),
    radial-gradient(40% 50% at 5% 100%, rgba(248, 160, 29, 0.22), transparent 70%),
    linear-gradient(160deg, #0a559a 0%, #083e72 100%);
}
.prop-1 [data-seccion]::before { color: rgba(10, 85, 154, 0.08); }
.prop-1 [data-seccion].fondo-oscuro::before { color: rgba(255, 255, 255, 0.08); }
.prop-1 .titulo-version { color: #083e72; }
.prop-1 .fondo-oscuro .titulo-version { color: #ffffff; }
.prop-1 .titulo-version .text-boton { color: #1f86e0; }
.prop-1 .fondo-oscuro .titulo-version .text-boton { color: #8fd0ff; }
${olas("prop-1", "#f4f8fd", "#e9f1fa", "#dcebfa")}
`;

const ARENA = "#fbf4ea";
const MARINO_Y_ARENA = `
.prop-2 [data-seccion].fondo-oscuro:not([data-seccion="landing-pie"]) {
  background: radial-gradient(55% 50% at 92% 8%, rgba(90, 175, 255, 0.4), transparent 70%),
    radial-gradient(45% 45% at 0% 100%, rgba(248, 160, 29, 0.22), transparent 70%),
    linear-gradient(160deg, #0a559a 0%, #062f57 100%);
}
.prop-2 [data-seccion].bg-white, .prop-2 [data-seccion][class*="bg-[#e6f0fb]"] {
  background: radial-gradient(50% 45% at 100% 5%, rgba(248, 160, 29, 0.16), transparent 70%),
    radial-gradient(45% 40% at 0% 95%, rgba(10, 85, 154, 0.08), transparent 70%), ${ARENA};
}
.prop.prop-2 [data-seccion="landing-ficha"] {
  background: linear-gradient(180deg, #0a559a 0, #083e72 210px, ${ARENA} 210px);
}
@media (min-width: 1024px) {
  .prop.prop-2 [data-seccion="landing-ficha"] { background: linear-gradient(90deg, #0a559a 0, #083e72 46%, ${ARENA} 46%); }
}
.prop-2 [data-seccion]::before { color: rgba(10, 85, 154, 0.07); }
.prop-2 [data-seccion].fondo-oscuro::before { color: rgba(255, 255, 255, 0.07); }
.prop-2 [data-seccion="landing-ficha"]::before { color: rgba(10, 85, 154, 0.06); top: auto; bottom: 0.05em; }
.prop-2 .titulo-version { color: #083e72; }
.prop-2 .fondo-oscuro .titulo-version { color: #ffffff; }
.prop-2 .titulo-version .text-boton { color: #ec8a00; }
.prop-2 .fondo-oscuro .titulo-version .text-boton { color: #ffb547; }
.prop-2 .fondo-oscuro :is(p, li, h3) { color: rgba(255, 255, 255, 0.9); }
.prop-2 .fondo-oscuro a:not([class*="bg-"]) { color: #ffffff; }
.prop-2 .fondo-oscuro p.text-boton { color: #ffb547; }
.prop-2 [data-seccion="landing-portada"] > .border-y { background: rgba(255, 255, 255, 0.08); border-color: rgba(255, 255, 255, 0.18); color: #ffffff; }
.prop-2 [data-seccion="landing-portada"] > .border-y li > .text-texto-suave { color: rgba(255, 255, 255, 0.85); }
${olas("prop-2", ARENA, "#0a559a", ARENA)}
`;

const AGUA = `
.prop-3 [data-seccion].bg-white { background: radial-gradient(40% 40% at 95% 20%, rgba(31, 163, 216, 0.3), transparent 70%), radial-gradient(35% 35% at 5% 85%, rgba(248, 160, 29, 0.2), transparent 70%), #eef7ff; }
.prop-3 [data-seccion].bg-niebla { background: radial-gradient(40% 40% at 5% 15%, rgba(31, 163, 216, 0.28), transparent 70%), radial-gradient(35% 35% at 95% 85%, rgba(248, 160, 29, 0.2), transparent 70%), #e7f1ff; }
.prop-3 [data-seccion][class*="bg-[#e6f0fb]"] { background: radial-gradient(45% 40% at 90% 10%, rgba(248, 160, 29, 0.22), transparent 70%), radial-gradient(45% 45% at 10% 90%, rgba(31, 163, 216, 0.34), transparent 70%), #d9effb; }
.prop.prop-3 [data-seccion="landing-portada"], .prop.prop-3 [data-seccion="landing-ficha"] {
  background: radial-gradient(45% 40% at 90% 12%, rgba(31, 163, 216, 0.38), transparent 70%),
    radial-gradient(40% 35% at 8% 55%, rgba(248, 160, 29, 0.24), transparent 70%),
    radial-gradient(50% 40% at 60% 100%, rgba(10, 85, 154, 0.2), transparent 70%),
    linear-gradient(180deg, #e3f3fd 0%, #eef7ff 100%);
}
.prop-3 [data-seccion="landing-cierre"] {
  background: radial-gradient(50% 55% at 90% 0%, rgba(31, 190, 230, 0.55), transparent 70%),
    radial-gradient(40% 50% at 0% 100%, rgba(248, 160, 29, 0.3), transparent 70%),
    linear-gradient(150deg, #0a559a 0%, #0b6f9e 100%);
}
.prop-3 [data-seccion]::before {
  color: transparent;
  -webkit-text-stroke: 2px rgba(10, 85, 154, 0.16);
  filter: blur(0.6px);
  mask-image: linear-gradient(180deg, #000 30%, transparent 95%);
}
.prop-3 [data-seccion].fondo-oscuro::before { -webkit-text-stroke-color: rgba(255, 255, 255, 0.2); }
/* En la primera pantalla la palabra va más tenue: pasa por detrás del título. */
.prop-3 [data-seccion="landing-portada"]::before, .prop-3 [data-seccion="landing-ficha"]::before { -webkit-text-stroke-color: rgba(10, 85, 154, 0.1); }
.prop-3 [data-seccion]:is([data-seccion="landing-comparacion"], [data-seccion="landing-historia"], [data-seccion="landing-beneficios"], [data-seccion="landing-caja"], [data-seccion="landing-ficha"]) .bg-white {
  background-color: rgba(255, 255, 255, 0.72);
  backdrop-filter: blur(10px);
}
.prop-3 .titulo-version { color: #0a4a86; }
.prop-3 .fondo-oscuro .titulo-version { color: #ffffff; }
.prop-3 .titulo-version .text-boton {
  background: linear-gradient(90deg, #0a559a, #1fa3d8);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}
.prop-3 .fondo-oscuro .titulo-version .text-boton { background: linear-gradient(90deg, #ffffff, #9fe3ff); -webkit-background-clip: text; background-clip: text; }
${olas("prop-3", "#eef7ff", "#e7f1ff", "#d9effb")}
`;

export const ESTILOS = COMUN + CIELO + MARINO_Y_ARENA + AGUA;
