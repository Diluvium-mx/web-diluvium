import { Atkinson_Hyperlegible_Next, Bricolage_Grotesque } from "next/font/google";

// Letras propias de la versión B (dueño, 8-dic-2026: eligió la propuesta B). Bricolage Grotesque para títulos y Atkinson
// Hyperlegible Next para leer, hecha para que se lea bien aunque se vea poco (cliente de 40 a 60 años en el celular).
// Solo Google Fonts gratis, cargadas aquí y puestas en el contenedor de D (DisenoD.tsx y el carrito) con --font-titulo y
// --font-texto; nunca en el diseño raíz de las versiones ni en globals.css, que son de todas. Así las piezas
// compartidas (cd/, ListaResenasC) toman las letras de D sin cambiar las de C y E.

const titulo = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-d-titulo", display: "swap", preload: false });
const textoD = Atkinson_Hyperlegible_Next({ subsets: ["latin"], variable: "--font-d-texto", display: "swap", preload: false });

/** Clases del contenedor de D: carga las dos letras, las pone como --font-titulo y --font-texto y deja los títulos de cada
 *  parte en negritas (`.titulo-version` trae grosor 500 sin capa en versiones.css, por eso el `!`).
 *  Letras más juntas en los títulos (dueño, 10-dic-2026, «títulos apretados se ven ordenados»): los grandes (h1 y el
 *  título de cada parte) a -0.035em y los chicos (h2 a h4 que no son título de parte) a -0.015em. Nunca el texto para
 *  leer, los botones ni las etiquetas chicas (cliente de 40 a 60 años). */
export const LETRAS_D = `${titulo.variable} ${textoD.variable} font-texto [--font-texto:var(--font-d-texto),ui-sans-serif,system-ui,sans-serif] [--font-titulo:var(--font-d-titulo),ui-sans-serif,system-ui,sans-serif] [&_:is(.titulo-version,h1)]:font-extrabold! [&_:is(.titulo-version,h1)]:tracking-[-0.035em] [&_:is(h2,h3,h4):not(.titulo-version)]:tracking-[-0.015em]`;
