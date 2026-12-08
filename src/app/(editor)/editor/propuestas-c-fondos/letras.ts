import { Barlow, Barlow_Semi_Condensed, Bitter, Figtree, Lexend, Open_Sans } from "next/font/google";

// Letras de las 3 propuestas de C (dueño, 8-dic-2026: letras nuevas para C, D y E; docs/versiones/c.md). Solo las usa
// /editor/propuestas-c-fondos. Cada pareja define --font-titulo y --font-texto en el contenedor de su opción, así las
// piezas de C (y las compartidas cd/ y ListaResenasC) toman esas letras sin tocar las de las otras versiones. Ninguna es
// de B (Archivo, Instrument Sans, Bevan) ni de F, ni de las de D (Red Hat, Bricolage, Atkinson, Roboto Slab, Source Sans)
// o E (Plus Jakarta Sans, Public Sans). Al elegir, la pareja elegida pasa a src/components/secciones/c/letras.ts
// y esta carpeta se mueve a _para-borrar.

// Opción 1 «Acero»: letra de letrero industrial, angosta y firme (títulos), con su hermana normal para leer.
const acerotitulo = Barlow_Semi_Condensed({ subsets: ["latin"], weight: ["600", "700", "800"], variable: "--font-titulo", display: "swap", preload: false });
const acerotexto = Barlow({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-texto", display: "swap", preload: false });

// Opción 2 «Cielo»: Lexend (hecha para leer más fácil) en títulos y Figtree (redonda, abierta y clara) en textos.
const cielotitulo = Lexend({ subsets: ["latin"], variable: "--font-titulo", display: "swap", preload: false });
const cielotexto = Figtree({ subsets: ["latin"], variable: "--font-texto", display: "swap", preload: false });

// Opción 3 «Nivel del agua»: Bitter (letra con remates hecha para pantallas, sólida y de confianza) en títulos y Open
// Sans (muy clara en el celular) en textos.
const aguatitulo = Bitter({ subsets: ["latin"], variable: "--font-titulo", display: "swap", preload: false });
const aguatexto = Open_Sans({ subsets: ["latin"], variable: "--font-texto", display: "swap", preload: false });

export const LETRAS_PROPUESTA = {
  "1": { clases: `${acerotitulo.variable} ${acerotexto.variable}`, titulo: "Barlow Semi Condensed", texto: "Barlow" },
  "2": { clases: `${cielotitulo.variable} ${cielotexto.variable}`, titulo: "Lexend", texto: "Figtree" },
  "3": { clases: `${aguatitulo.variable} ${aguatexto.variable}`, titulo: "Bitter", texto: "Open Sans" },
} as const;

export type OpcionFondo = keyof typeof LETRAS_PROPUESTA;
