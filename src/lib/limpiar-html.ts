// Limpiador del texto con formato que viene del contenido (administrador, plantillas, políticas y páginas). Cada
// etiqueta permitida se vuelve a escribir desde cero, sin los atributos que traía, y el resto se quita. Así nada de lo
// escrito en el administrador puede meter un script, un evento (onclick…) ni un enlace «javascript:».
// Antes vivía en components/comunes/Texto.tsx (que lo sigue exportando); aquí se puede probar sin React.

// Etiquetas de formato permitidas en todos lados.
const ETIQUETAS = new Set(["p", "br", "strong", "b", "em", "i", "u", "a", "ul", "ol", "li", "span", "h1", "h2", "h3", "h4", "h5", "h6"]);
// Además, en las páginas y políticas (revisión de seguridad del 10-dic-2026, P2): las que usan hoy, para que se vean igual.
const ETIQUETAS_PAGINA = new Set([...ETIQUETAS, "div", "hr", "blockquote", "img"]);

const comillas = (v: string) => v.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** Valor de un atributo con comillas dobles, sencillas o sin comillas. */
function atributo(atributos: string, nombre: string): string | null {
  const m = new RegExp(`(?:^|\\s)${nombre}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s"'>]+))`, "i").exec(atributos);
  return m ? (m[1] ?? m[2] ?? m[3] ?? "") : null;
}

/** Enlace seguro: solo http(s), direcciones propias, anclas, teléfono y correo. Lo demás («javascript:»…) va a «#». */
function enlace(atributos: string): string {
  const href = atributos.match(/href\s*=\s*"([^"]*)"/i)?.[1] ?? "";
  const seguro = /^(https?:\/\/|\/|#|tel:|mailto:)/i.test(href) ? href : "#";
  const externo = /^https?:\/\//i.test(seguro) ? ' target="_blank" rel="noopener noreferrer"' : "";
  return `<a href="${seguro.replace(/"/g, "&quot;")}"${externo}>`;
}

// Estilos que se conservan en las fotos de las páginas (centrarlas); cualquier otro se quita.
const ESTILO_FOTO = /^(display:\s*(block|inline-block)|margin-(left|right):\s*(auto|0)|text-align:\s*(left|center|right))$/i;

/** Foto de una página: solo dirección propia o https, texto alternativo, medidas en números y el centrado. */
function foto(atributos: string): string {
  const src = atributo(atributos, "src") ?? "";
  if (!/^(https:\/\/|\/(?!\/))/i.test(src)) return "";
  let html = `<img src="${comillas(src)}" alt="${comillas(atributo(atributos, "alt") ?? "")}"`;
  for (const medida of ["width", "height"]) {
    const v = atributo(atributos, medida);
    if (v && /^\d{1,4}$/.test(v)) html += ` ${medida}="${v}"`;
  }
  const estilos = (atributo(atributos, "style") ?? "")
    .split(";")
    .map((e) => e.trim())
    .filter((e) => ESTILO_FOTO.test(e));
  if (estilos.length) html += ` style="${estilos.join("; ")}"`;
  return `${html}>`;
}

function limpiar(html: string, permitidas: Set<string>): string {
  return html
    .replace(/<(script|style|iframe|object|embed)[\s\S]*?<\/\1>/gi, "")
    .replace(/<meta[^>]*>/gi, "")
    .replace(/<\/?([a-z0-9]+)([^>]*)>/gi, (todo, etiqueta: string, atributos: string) => {
      const nombre = etiqueta.toLowerCase();
      if (!permitidas.has(nombre)) return "";
      // «</img>» y «</hr>» no existen; el resto igual que antes (un «</br>» suelto el navegador lo lee como «<br>»).
      if (todo.startsWith("</")) return nombre === "img" || nombre === "hr" ? "" : `</${nombre}>`;
      if (nombre === "a") return enlace(atributos);
      if (nombre === "img") return foto(atributos);
      return `<${nombre}>`;
    });
}

/** Limpia HTML del contenido: solo etiquetas de formato y enlaces seguros; quita estilos, scripts y eventos. */
export function limpiarHtml(html: string): string {
  return limpiar(html, ETIQUETAS);
}

/** Igual, para el cuerpo de las páginas y las políticas: además deja divisiones, líneas, citas y fotos seguras. */
export function limpiarHtmlPagina(html: string): string {
  return limpiar(html, ETIQUETAS_PAGINA);
}
