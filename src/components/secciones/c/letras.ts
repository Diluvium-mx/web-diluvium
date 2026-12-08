import { Barlow, Barlow_Semi_Condensed } from "next/font/google";

// Letras de la versión C (dueño, 8-dic-2026: eligió las letras de la opción «Acero» con los fondos de «Nivel del agua»).
// Barlow Semi Condensed, angosta y muy gruesa como de letrero, para los títulos, y Barlow, su hermana normal, para leer.
// Solo se cargan aquí y se ponen en el contenedor de C (DisenoC.tsx) con --font-titulo y --font-texto, así las piezas
// que C comparte (cd/, ListaResenasC) toman estas letras sin cambiar las de D y E. Nunca van en
// src/app/(versiones)/layout.tsx ni en globals.css. No repiten las de B, D, E ni F.
// Sin precarga: el registro de piezas es de todas las versiones y así las otras no descargan estas letras.

const titulo = Barlow_Semi_Condensed({ subsets: ["latin"], weight: ["600", "700", "800"], variable: "--font-c-titulo", display: "swap", preload: false });
const texto = Barlow({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-c-texto", display: "swap", preload: false });

export const LETRAS_C = { clase: `${titulo.variable} ${texto.variable}`, titulo: "Barlow Semi Condensed", texto: "Barlow" };
