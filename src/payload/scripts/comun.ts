// Lo que comparten el que carga el contenido al administrador (sembrar.ts) y el que lo vuelve a escribir (exportar.ts):
// qué archivos hay, con qué sangría se escriben y cómo se llaman las plantillas en español.

import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import path from "node:path";
import { ESQUEMA, type SeccionEsquema } from "../secciones";

export const RAIZ = path.resolve(import.meta.dirname, "../../..");
export const CONTENIDO = path.join(RAIZ, "contenido");

// Sangría con la que está escrito cada archivo (para que exportar no cambie nada que no se editó).
export const SANGRIA: Record<string, number> = {
  "blog.json": 2,
  "menus.json": 2,
  "resenas.json": 2,
  "seo.json": 2,
};

export function leer<T = unknown>(archivo: string): T {
  return JSON.parse(readFileSync(path.join(CONTENIDO, archivo), "utf8")) as T;
}

export function escribir(carpeta: string, archivo: string, datos: unknown) {
  const destino = path.join(carpeta, archivo);
  mkdirSync(path.dirname(destino), { recursive: true });
  writeFileSync(destino, JSON.stringify(datos, null, SANGRIA[archivo] ?? 1) + "\n");
}

// Plantillas del tema (contenido/tema/<archivo>.json) y cómo se ven en el administrador.
export const PLANTILLAS: Record<string, string> = {
  index: "Portada",
  "header-group": "Encabezado (todas las páginas)",
  "footer-group": "Pie (todas las páginas)",
  "product.compuerta-estandar-2": "Producto: Compuerta estándar 2",
  "product.compuerta-estandar": "Producto: Compuerta estándar",
  "product.medida-especial": "Producto: Medida especial",
  "product.mini-compuerta": "Producto: Mini compuerta",
  "product.tapon-inflable": "Producto: Tapón inflable",
  product: "Producto: básica",
  "product.quick-add": "Producto: agregar rápido",
  "product.quick-view": "Producto: vista rápida",
  collection: "Colección",
  "list-collections": "Lista de colecciones",
  "page.nosotros": "Página: Nosotros",
  "page.contact": "Página: Contacto",
  "page.instalacion": "Página: Instalación",
  "page.distribuidor": "Página: Distribuidor",
  "page.about-us": "Página: About us",
  page: "Página: básica",
  blog: "Blog",
  article: "Artículo del blog",
  cart: "Carrito",
  search: "Búsqueda",
  "404": "Página no encontrada (404)",
  password: "Contraseña",
  // Versiones de la portada para pruebas (/v/<versión>, sin indexar; src/lib/versiones.ts).
  "index.b1": "Portada · versión B1 (prueba)",
  // Ficha nueva de la compuerta en cada versión (/v/<versión>/products/compuerta-anti-inundaciones).
  "product.b1": "Producto · versión B1 (prueba)",
  // Las demás páginas de B1 (/v/b1/pages/contact, /pages/nosotros, /blogs/blog, /collections/all-products y los demás
  // productos; 23-nov-2026).
  "page.contact.b1": "Contacto · versión B1 (prueba)",
  "page.nosotros.b1": "Nosotros · versión B1 (prueba)",
  "blog.b1": "Blog · versión B1 (prueba)",
  "article.b1": "Artículo del blog · versión B1 (prueba)",
  "collection.b1": "Productos · versión B1 (prueba)",
  "product.b1.mini-compuerta": "Mini compuerta · versión B1 (prueba)",
  "product.b1.medida-especial": "Compuerta a la medida · versión B1 (prueba)",
  "product.b1.tapon-inflable": "Tapón inflable · versión B1 (prueba)",
  "product.b1.funda": "Funda de repuesto · versión B1 (prueba)",
  "product.b1.tira": "Tira de hule · versión B1 (prueba)",
  "product.b1.plastilina": "Plastilina de secado rápido · versión B1 (prueba)",
  // Versión C (24-nov-2026).
  "index.c1": "Portada · versión C1 (prueba)",
  "product.c1": "Producto · versión C1 (prueba)",
  "collection.c1": "Productos · versión C1 (prueba)",
  "product.c1.mini-compuerta": "Mini compuerta · versión C1 (prueba)",
  "product.c1.medida-especial": "Compuerta a la medida · versión C1 (prueba)",
  "product.c1.tapon-inflable": "Tapón inflable · versión C1 (prueba)",
  "product.c1.funda": "Funda de repuesto · versión C1 (prueba)",
  "product.c1.tira": "Tira de hule · versión C1 (prueba)",
  "product.c1.plastilina": "Plastilina de secado rápido · versión C1 (prueba)",
  "page.contact.c1": "Contacto · versión C1 (prueba)",
  "page.nosotros.c1": "Nosotros · versión C1 (prueba)",
  "blog.c1": "Blog · versión C1 (prueba)",
  "article.c1": "Artículo del blog · versión C1 (prueba)",
  "index.d1": "Portada · versión D1 (prueba)",
  "product.d1": "Producto · versión D1 (prueba)",
  "collection.d1": "Productos · versión D1 (prueba)",
  "product.d1.mini-compuerta": "Mini compuerta · versión D1 (prueba)",
  "product.d1.medida-especial": "Compuerta a la medida · versión D1 (prueba)",
  "product.d1.tapon-inflable": "Tapón inflable · versión D1 (prueba)",
  "product.d1.funda": "Funda de repuesto · versión D1 (prueba)",
  "product.d1.tira": "Tira de hule · versión D1 (prueba)",
  "product.d1.plastilina": "Plastilina de secado rápido · versión D1 (prueba)",
  "page.contact.d1": "Contacto · versión D1 (prueba)",
  "page.nosotros.d1": "Nosotros · versión D1 (prueba)",
  "blog.d1": "Blog · versión D1 (prueba)",
  "article.d1": "Artículo del blog · versión D1 (prueba)",
  "index.e1": "Portada · versión E1 (prueba)",
  "product.e1": "Producto · versión E1 (prueba)",
  "collection.e1": "Productos · versión E1 (prueba)",
  "product.e1.mini-compuerta": "Mini compuerta · versión E1 (prueba)",
  "product.e1.medida-especial": "Compuerta a la medida · versión E1 (prueba)",
  "product.e1.tapon-inflable": "Tapón inflable · versión E1 (prueba)",
  "product.e1.funda": "Funda de repuesto · versión E1 (prueba)",
  "product.e1.tira": "Tira de hule · versión E1 (prueba)",
  "product.e1.plastilina": "Plastilina de secado rápido · versión E1 (prueba)",
  "page.contact.e1": "Contacto · versión E1 (prueba)",
  "page.nosotros.e1": "Nosotros · versión E1 (prueba)",
  "blog.e1": "Blog · versión E1 (prueba)",
  "article.e1": "Artículo del blog · versión E1 (prueba)",
  "index.f1": "Portada · versión F1 (prueba)",
  "product.f1": "Producto · versión F1 (prueba)",
};

const POR_TIPO = new Map(ESQUEMA.secciones.map((s) => [s.tipo, s]));
const POR_SLUG = new Map(ESQUEMA.secciones.map((s) => [s.slug, s]));

export function seccionPorTipo(tipo: string): SeccionEsquema {
  const s = POR_TIPO.get(tipo);
  if (!s) throw new Error(`Tipo de sección sin esquema: ${tipo} (correr npm run admin:esquema)`);
  return s;
}

export function seccionPorSlug(slug: string): SeccionEsquema {
  const s = POR_SLUG.get(slug);
  if (!s) throw new Error(`Bloque desconocido: ${slug}`);
  return s;
}

/** Campos de foto o video (guardan una referencia a «Fotos y videos» en lugar del texto de la dirección). */
export function esMedio(tipo: string) {
  return tipo === "imagen" || tipo === "video";
}

/** Nombre del producto como lo guardan las reseñas: recortado a 50 letras con «...». */
export function tituloResena(titulo: string) {
  return titulo.length > 50 ? `${titulo.slice(0, 50)}...` : titulo;
}
