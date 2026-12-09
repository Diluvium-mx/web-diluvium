// Letras de la versión C (dueño, 8-dic-2026: eligió las letras de la opción «Agua clara»). Solo se cargan aquí y se
// ponen en el contenedor de E (DisenoE) con --font-titulo y --font-texto, así las piezas que E comparte (cd/,
// ListaResenasC) toman estas letras sin cambiar las de C y D. Nunca van en src/app/(versiones)/layout.tsx ni en
// globals.css. Para un cliente de 40 a 60 años que lee en el celular: títulos modernos y gruesos y un texto muy claro.
// No repiten las de B ni F, ni las de las propuestas de C y D.
// Sin precarga: el registro de piezas es de todas las versiones y así las otras no descargan estas letras.

import { Plus_Jakarta_Sans, Public_Sans } from "next/font/google";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-e-jakarta", display: "swap", preload: false });
const publicSans = Public_Sans({ subsets: ["latin"], variable: "--font-e-public", display: "swap", preload: false });

/** La clase que carga las dos letras y sus nombres. */
export const LETRAS_E = { clase: `${jakarta.variable} ${publicSans.variable}`, titulo: "Plus Jakarta Sans", texto: "Public Sans" };
