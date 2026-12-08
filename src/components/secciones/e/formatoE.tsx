// Formato de los textos de E: igual que landing/formato (saltos de línea, **negrita** y ==palabra resaltada==), y
// además marca con «e-trazo» la palabra resaltada que trae letras que bajan de la línea (g, j, p, q, y, coma). Dueño,
// 8-dic-2026 (Mapa 50, «todo sigue seco»): la raya derecha de abajo se corta con la g, así que esas palabras llevan un
// trazo de crayola dibujado debajo (fondos-e.css). Las demás siguen con su raya derecha. No toca landing/formato, que
// es de todas las versiones.

import { Fragment, type ReactNode } from "react";

const MARCAS = /(\*\*[^*\n]+?\*\*|==[^=\n]+?==)/g;
const BAJAN = /[gjpqyQç,;]/;

/** El texto con sus saltos de línea, negritas y resaltados (con trazo de crayola si alguna letra baja de la línea). */
export function formatoE(texto: string | null | undefined): ReactNode {
  if (!texto) return texto ?? null;
  if (!/\n|\*\*|==/.test(texto)) return texto;
  return texto.split("\n").map((linea, i) => (
    <Fragment key={i}>
      {i > 0 && <br />}
      {linea.split(MARCAS).map((parte, k) => {
        if (parte.length > 4 && parte.startsWith("**") && parte.endsWith("**")) return <strong key={k}>{parte.slice(2, -2)}</strong>;
        if (parte.length > 4 && parte.startsWith("==") && parte.endsWith("==")) {
          const palabra = parte.slice(2, -2);
          return (
            <span key={k} className={BAJAN.test(palabra) ? "text-boton e-trazo" : "text-boton"}>
              {palabra}
            </span>
          );
        }
        return parte;
      })}
    </Fragment>
  ));
}
