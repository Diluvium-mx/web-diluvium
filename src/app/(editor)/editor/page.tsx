import { editorDe } from "./editorDe";

// Editor local de las versiones: fotos (orden, cambiar, subir, encuadre) y textos de cada parte, con los mismos
// nombres del mapa (A1-P3.4…). Solo en esta Mac: http://localhost:3100/editor con npm run dev. docs/editor.md.
// Uno por versión: A en /editor (y /editor/a), B en /editor/b, C en /editor/c; en pausa F en /editor/f y G en /editor/g
// (nombres nuevos del dueño, 9-dic-2026).

export const dynamic = "force-dynamic";

export default async function PaginaEditor() {
  return editorDe("A1");
}
