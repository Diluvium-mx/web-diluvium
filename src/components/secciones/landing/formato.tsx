// Formato de los textos que se escriben en el editor (pestaña Textos, 23-nov-2026, dueño): para acomodar cada texto
// como se quiera.
//   - Salto de línea: Enter o Shift+Enter en el editor (se guarda como un salto de línea normal).
//   - **negrita**   → en negritas.
//   - ==naranja==   → en el naranja de la marca (como las palabras resaltadas de los títulos de la tienda de hoy).
//   - [icono-abajo] → ícono dibujado grande en ese lugar, en vez de un emoji (dueño, 8-dic-2026). abajo es la flecha
//     hacia lo que sigue (en computadora apunta a la derecha, donde van las preguntas), duda es el globo con «?» y
//     trofeo es la copa. Los lectores de pantalla no lo leen.
// Un texto sin marcas se pinta igual que siempre. Sirve en las piezas del servidor y en las del teléfono.

import { Fragment, type ReactNode } from "react";
import { IconoDibujado } from "./iconos-dibujados";

const MARCAS = /(\*\*[^*\n]+?\*\*|==[^=\n]+?==|\[icono-[a-z]+\])/g;
const ICONO = /^\[icono-([a-z]+)\]$/;

/** Cada ícono con su color y su giro: del tamaño de las letras que lo rodean, un poco más grande para que se vea claro. */
const CLASE_ICONO: Record<string, string> = {
  abajo: "size-[1.15em] align-[-0.2em] text-boton lg:-rotate-90",
  // En un enlace de una línea (letra chica): más grande y con su espacio, porque ahí el espacio del texto se pierde.
  duda: "ml-[0.35em] size-[1.7em] align-[-0.5em]",
  // Dorado (el naranja de la marca) aunque el título cambie su resaltado a otro color, como el azul de B.
  trofeo: "size-[1.15em] align-[-0.2em] text-[#f8a01d]",
};

/** El texto con sus saltos de línea, negritas y resaltados en naranja. */
export function formato(texto: string | null | undefined): ReactNode {
  if (!texto) return texto ?? null;
  if (!/\n|\*\*|==|\[icono-/.test(texto)) return texto;
  return texto.split("\n").map((linea, i) => (
    <Fragment key={i}>
      {i > 0 && <br />}
      {linea.split(MARCAS).map((parte, k) => {
        if (parte.length > 4 && parte.startsWith("**") && parte.endsWith("**")) return <strong key={k}>{parte.slice(2, -2)}</strong>;
        if (parte.length > 4 && parte.startsWith("==") && parte.endsWith("==")) return <span key={k} className="text-boton">{parte.slice(2, -2)}</span>;
        const icono = parte.match(ICONO)?.[1];
        if (icono && icono in CLASE_ICONO)
          return <IconoDibujado key={k} nombre={icono} className={`inline-block ${CLASE_ICONO[icono]}`} />;
        return parte;
      })}
    </Fragment>
  ));
}

/** El mismo texto sin marcas ni saltos (para etiquetas de accesibilidad, ejemplos dentro de un campo, etc.). */
export const sinFormato = (texto: string) =>
  texto
    .replace(/\*\*([^*\n]+?)\*\*/g, "$1")
    .replace(/==([^=\n]+?)==/g, "$1")
    .replace(/\s*\[icono-[a-z]+\]\s*/g, " ")
    .replace(/\s*\n\s*/g, " ")
    .trim();
