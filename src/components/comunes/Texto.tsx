import type { ElementType, ReactNode } from "react";
import { limpiarHtml } from "@/lib/limpiar-html";

/** Título con las palabras entre [corchetes] en el color destacado, como en el tema. */
export function Titulo({
  como: Etiqueta = "h2",
  texto,
  className,
  style,
}: {
  como?: ElementType;
  texto: string;
  className?: string;
  style?: React.CSSProperties;
}) {
  if (!texto) return null;
  const partes: ReactNode[] = [];
  const patron = /\[([^\]]+)\]/g;
  let ultimo = 0;
  for (const m of texto.matchAll(patron)) {
    if (m.index > ultimo) partes.push(texto.slice(ultimo, m.index));
    partes.push(
      <span key={m.index} className="resaltado">
        {m[1]}
      </span>,
    );
    ultimo = m.index + m[0].length;
  }
  if (ultimo < texto.length) partes.push(texto.slice(ultimo));
  return (
    <Etiqueta className={className} style={style}>
      {partes}
    </Etiqueta>
  );
}

// El limpiador vive en lib/limpiar-html.ts (se puede probar sin React); aquí se sigue exportando como antes.
export { limpiarHtml, limpiarHtmlPagina } from "@/lib/limpiar-html";

/** Texto con formato (párrafos, negritas, enlaces) del contenido. */
export function TextoRico({ html, className, como: Etiqueta = "div" }: { html: string; className?: string; como?: ElementType }) {
  if (!html) return null;
  return <Etiqueta className={`texto-rico ${className ?? ""}`} dangerouslySetInnerHTML={{ __html: limpiarHtml(html) }} />;
}
