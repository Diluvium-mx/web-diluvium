// Cómo se ve un artículo del blog en contenido/blog.json y cómo se guarda en el administrador (Contenido › Blog). Lo
// comparten la bajada completa (exportar.ts), la carga inicial (sembrar.ts) y el camino del blog (blog.ts), para que los
// tres escriban lo mismo, byte por byte.

type Dic = Record<string, unknown>;

export type ArticuloArchivo = {
  titulo: string;
  url: string;
  fecha: string;
  resumen: string;
  imagen: { src: string; alt: string; ancho: number; alto: number } | null;
  slug: string;
  autor: string;
  publicado: string;
  /** Solo si el artículo se actualizó de verdad (docs/blog.md § 4). */
  actualizado?: string;
  etiquetas: unknown[];
  anterior: string | null;
  siguiente: string | null;
  seo: { titulo: string; descripcion: string };
  cuerpo: string;
};

/** Una foto de «Fotos y videos»: su dirección en la página y sus medidas. */
export type FotoAdmin = { ruta: string; ancho: number | null; alto: number | null };

const txt = (v: unknown) => (v == null ? "" : String(v));
const num = (v: unknown) => (v == null || v === "" ? null : Number(v));

/** Artículo del administrador → como va en contenido/blog.json, con las claves en el orden de siempre. «actualizado»
 *  solo va si tiene fecha, así los artículos sin actualizar quedan igual que antes. */
export function articuloParaArchivo(a: Dic, foto: (id: unknown) => FotoAdmin | undefined): Dic {
  const img = (a.imagen ?? {}) as Dic;
  const datosFoto = img.foto ? foto(img.foto) : undefined;
  const actualizado = txt(a.actualizado).trim();
  return {
    titulo: a.titulo,
    url: `/blogs/blog/${a.slug as string}`,
    fecha: txt(a.fecha),
    resumen: txt(a.resumen),
    imagen: img.foto
      ? { src: datosFoto?.ruta ?? null, alt: txt(img.alt), ancho: num(img.ancho) ?? datosFoto?.ancho, alto: num(img.alto) ?? datosFoto?.alto }
      : null,
    slug: a.slug,
    autor: txt(a.autor),
    publicado: txt(a.publicado),
    ...(actualizado ? { actualizado } : {}),
    etiquetas: a.etiquetas ?? [],
    anterior: (a.anterior as string) || null,
    siguiente: (a.siguiente as string) || null,
    seo: { titulo: txt((a.seo as Dic)?.titulo), descripcion: txt((a.seo as Dic)?.descripcion) },
    cuerpo: txt(a.cuerpo),
  };
}

/** Artículo de contenido/blog.json → datos del administrador. `foto` es el id de su foto en «Fotos y videos». */
export function articuloParaAdmin(a: ArticuloArchivo, orden: number, foto: number | null): Dic {
  return {
    titulo: a.titulo,
    slug: a.slug,
    resumen: a.resumen,
    cuerpo: a.cuerpo,
    autor: a.autor,
    fecha: a.fecha,
    publicado: a.publicado,
    actualizado: a.actualizado?.trim() || null,
    etiquetas: a.etiquetas,
    anterior: a.anterior,
    siguiente: a.siguiente,
    seo: a.seo,
    orden,
    imagen: a.imagen ? { foto, alt: a.imagen.alt, ancho: a.imagen.ancho, alto: a.imagen.alto } : { foto: null, alt: null, ancho: null, alto: null },
  };
}
