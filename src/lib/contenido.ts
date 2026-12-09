// Contenido de la página, sacado del tema publicado de Shopify (npm run contenido → contenido/tema/*.json).
// En el paso 2 este archivo cambia para leer del administrador; las secciones no se enteran.

import ajustesTema from "@contenido/tema/ajustes.json";
import encabezado from "@contenido/tema/header-group.json";
import pie from "@contenido/tema/footer-group.json";
import portada from "@contenido/tema/index.json";
// Versiones de la portada para pruebas (/v/<versión>, sin indexar; src/lib/versiones.ts).
import portadaF1 from "@contenido/tema/index.f1.json";
// Ficha nueva de la compuerta en cada versión (/v/<versión>/products/<producto>; mapa de calor del 11-nov-2026).
import productoF1 from "@contenido/tema/product.f1.json";
import portadaA1 from "@contenido/tema/index.a1.json";
import productoA1 from "@contenido/tema/product.a1.json";
// Las demás páginas de A1 y todas las de B1 (25-nov-2026).
import t_coleccion_a1 from "@contenido/tema/collection.a1.json";
import t_producto_a1_mini from "@contenido/tema/product.a1.mini-compuerta.json";
import t_producto_a1_medida from "@contenido/tema/product.a1.medida-especial.json";
import t_producto_a1_tapon from "@contenido/tema/product.a1.tapon-inflable.json";
import t_producto_a1_funda from "@contenido/tema/product.a1.funda.json";
import t_producto_a1_tira from "@contenido/tema/product.a1.tira.json";
import t_producto_a1_plastilina from "@contenido/tema/product.a1.plastilina.json";
import t_contacto_a1 from "@contenido/tema/page.contact.a1.json";
import t_nosotros_a1 from "@contenido/tema/page.nosotros.a1.json";
import t_blog_a1 from "@contenido/tema/blog.a1.json";
import t_articulo_a1 from "@contenido/tema/article.a1.json";
import t_portada_b1 from "@contenido/tema/index.b1.json";
import t_producto_b1 from "@contenido/tema/product.b1.json";
import t_coleccion_b1 from "@contenido/tema/collection.b1.json";
import t_producto_b1_mini from "@contenido/tema/product.b1.mini-compuerta.json";
import t_producto_b1_medida from "@contenido/tema/product.b1.medida-especial.json";
import t_producto_b1_tapon from "@contenido/tema/product.b1.tapon-inflable.json";
import t_producto_b1_funda from "@contenido/tema/product.b1.funda.json";
import t_producto_b1_tira from "@contenido/tema/product.b1.tira.json";
import t_producto_b1_plastilina from "@contenido/tema/product.b1.plastilina.json";
import t_contacto_b1 from "@contenido/tema/page.contact.b1.json";
import t_nosotros_b1 from "@contenido/tema/page.nosotros.b1.json";
import t_blog_b1 from "@contenido/tema/blog.b1.json";
import t_articulo_b1 from "@contenido/tema/article.b1.json";
// Versión C1 (1-dic-2026): la de docs/investigacion-portada-y-producto.md, con sus 13 páginas.
import t_portada_c1 from "@contenido/tema/index.c1.json";
import t_producto_c1 from "@contenido/tema/product.c1.json";
import t_coleccion_c1 from "@contenido/tema/collection.c1.json";
import t_producto_c1_mini from "@contenido/tema/product.c1.mini-compuerta.json";
import t_producto_c1_medida from "@contenido/tema/product.c1.medida-especial.json";
import t_producto_c1_tapon from "@contenido/tema/product.c1.tapon-inflable.json";
import t_producto_c1_funda from "@contenido/tema/product.c1.funda.json";
import t_producto_c1_tira from "@contenido/tema/product.c1.tira.json";
import t_producto_c1_plastilina from "@contenido/tema/product.c1.plastilina.json";
import t_contacto_c1 from "@contenido/tema/page.contact.c1.json";
import t_nosotros_c1 from "@contenido/tema/page.nosotros.c1.json";
import t_blog_c1 from "@contenido/tema/blog.c1.json";
import t_articulo_c1 from "@contenido/tema/article.c1.json";
// Versión G1 (4-dic-2026): la de bebbia.com (docs/estudio-bebbia.md); una ficha para todos los productos.
import t_portada_g1 from "@contenido/tema/index.g1.json";
import t_producto_g1 from "@contenido/tema/product.g1.json";
// Las demás páginas de F1 (23-nov-2026): Contacto, Nosotros, Blog, artículo, Productos y las fichas de los demás productos.
import contactoF1 from "@contenido/tema/page.contact.f1.json";
import nosotrosF1 from "@contenido/tema/page.nosotros.f1.json";
import blogF1 from "@contenido/tema/blog.f1.json";
import articuloF1 from "@contenido/tema/article.f1.json";
import coleccionF1 from "@contenido/tema/collection.f1.json";
import miniF1 from "@contenido/tema/product.f1.mini-compuerta.json";
import medidaF1 from "@contenido/tema/product.f1.medida-especial.json";
import taponF1 from "@contenido/tema/product.f1.tapon-inflable.json";
import fundaF1 from "@contenido/tema/product.f1.funda.json";
import tiraF1 from "@contenido/tema/product.f1.tira.json";
import plastilinaF1 from "@contenido/tema/product.f1.plastilina.json";
import productoGeneral from "@contenido/tema/product.json";
import productoCompuerta from "@contenido/tema/product.compuerta-estandar-2.json";
import productoMedida from "@contenido/tema/product.medida-especial.json";
import productoMini from "@contenido/tema/product.mini-compuerta.json";
import productoTapon from "@contenido/tema/product.tapon-inflable.json";
import paginaGeneral from "@contenido/tema/page.json";
import paginaNosotros from "@contenido/tema/page.nosotros.json";
import paginaContacto from "@contenido/tema/page.contact.json";
import paginaInstalacion from "@contenido/tema/page.instalacion.json";
import paginaDistribuidor from "@contenido/tema/page.distribuidor.json";
import blog from "@contenido/tema/blog.json";
import articulo from "@contenido/tema/article.json";
import coleccion from "@contenido/tema/collection.json";
import listaColecciones from "@contenido/tema/list-collections.json";
import carrito from "@contenido/tema/cart.json";
import busqueda from "@contenido/tema/search.json";
import noEncontrada from "@contenido/tema/404.json";

export type Ajustes = Record<string, unknown>;
export type Bloque = { id: string; tipo: string; ajustes: Ajustes };
export type Seccion = { id: string; tipo: string; ajustes: Ajustes; bloques: Bloque[] };
export type Plantilla = { fuente: string; secciones: Seccion[] };

const PLANTILLAS = {
  portada: portada as Plantilla,
  "portada.f1": portadaF1 as Plantilla,
  "producto.f1": productoF1 as Plantilla,
  "portada.a1": portadaA1 as Plantilla,
  "producto.a1": productoA1 as Plantilla,
  "coleccion.a1": t_coleccion_a1 as Plantilla,
  "producto.a1.mini": t_producto_a1_mini as Plantilla,
  "producto.a1.medida": t_producto_a1_medida as Plantilla,
  "producto.a1.tapon": t_producto_a1_tapon as Plantilla,
  "producto.a1.funda": t_producto_a1_funda as Plantilla,
  "producto.a1.tira": t_producto_a1_tira as Plantilla,
  "producto.a1.plastilina": t_producto_a1_plastilina as Plantilla,
  "contacto.a1": t_contacto_a1 as Plantilla,
  "nosotros.a1": t_nosotros_a1 as Plantilla,
  "blog.a1": t_blog_a1 as Plantilla,
  "articulo.a1": t_articulo_a1 as Plantilla,
  "portada.b1": t_portada_b1 as Plantilla,
  "producto.b1": t_producto_b1 as Plantilla,
  "coleccion.b1": t_coleccion_b1 as Plantilla,
  "producto.b1.mini": t_producto_b1_mini as Plantilla,
  "producto.b1.medida": t_producto_b1_medida as Plantilla,
  "producto.b1.tapon": t_producto_b1_tapon as Plantilla,
  "producto.b1.funda": t_producto_b1_funda as Plantilla,
  "producto.b1.tira": t_producto_b1_tira as Plantilla,
  "producto.b1.plastilina": t_producto_b1_plastilina as Plantilla,
  "contacto.b1": t_contacto_b1 as Plantilla,
  "nosotros.b1": t_nosotros_b1 as Plantilla,
  "blog.b1": t_blog_b1 as Plantilla,
  "articulo.b1": t_articulo_b1 as Plantilla,
  "portada.c1": t_portada_c1 as Plantilla,
  "producto.c1": t_producto_c1 as Plantilla,
  "coleccion.c1": t_coleccion_c1 as Plantilla,
  "producto.c1.mini": t_producto_c1_mini as Plantilla,
  "producto.c1.medida": t_producto_c1_medida as Plantilla,
  "producto.c1.tapon": t_producto_c1_tapon as Plantilla,
  "producto.c1.funda": t_producto_c1_funda as Plantilla,
  "producto.c1.tira": t_producto_c1_tira as Plantilla,
  "producto.c1.plastilina": t_producto_c1_plastilina as Plantilla,
  "contacto.c1": t_contacto_c1 as Plantilla,
  "nosotros.c1": t_nosotros_c1 as Plantilla,
  "blog.c1": t_blog_c1 as Plantilla,
  "articulo.c1": t_articulo_c1 as Plantilla,
  "portada.g1": t_portada_g1 as Plantilla,
  "producto.g1": t_producto_g1 as Plantilla,
  "contacto.f1": contactoF1 as Plantilla,
  "nosotros.f1": nosotrosF1 as Plantilla,
  "blog.f1": blogF1 as Plantilla,
  "articulo.f1": articuloF1 as Plantilla,
  "coleccion.f1": coleccionF1 as Plantilla,
  "producto.f1.mini": miniF1 as Plantilla,
  "producto.f1.medida": medidaF1 as Plantilla,
  "producto.f1.tapon": taponF1 as Plantilla,
  "producto.f1.funda": fundaF1 as Plantilla,
  "producto.f1.tira": tiraF1 as Plantilla,
  "producto.f1.plastilina": plastilinaF1 as Plantilla,
  encabezado: encabezado as Plantilla,
  pie: pie as Plantilla,
  product: productoGeneral as Plantilla,
  "product.compuerta-estandar-2": productoCompuerta as Plantilla,
  "product.medida-especial": productoMedida as Plantilla,
  "product.mini-compuerta": productoMini as Plantilla,
  "product.tapon-inflable": productoTapon as Plantilla,
  "page": paginaGeneral as Plantilla,
  "page.nosotros": paginaNosotros as Plantilla,
  "page.contact": paginaContacto as Plantilla,
  "page.instalacion": paginaInstalacion as Plantilla,
  "page.distribuidor": paginaDistribuidor as Plantilla,
  "blog": blog as Plantilla,
  "article": articulo as Plantilla,
  "collection": coleccion as Plantilla,
  "list-collections": listaColecciones as Plantilla,
  "cart": carrito as Plantilla,
  "search": busqueda as Plantilla,
  "404": noEncontrada as Plantilla,
};

export type NombrePlantilla = keyof typeof PLANTILLAS;

/** Plantilla del tema que usa un producto («compuerta-estandar-2» → «product.compuerta-estandar-2»). */
export function plantillaProducto(sufijo: string): Plantilla {
  const nombre = (sufijo ? `product.${sufijo}` : "product") as NombrePlantilla;
  return PLANTILLAS[nombre] ?? PLANTILLAS.product;
}

export function plantilla(nombre: NombrePlantilla): Plantilla {
  return PLANTILLAS[nombre];
}

export const ajustesGlobales = ajustesTema as Ajustes;

export function texto(ajustes: Ajustes, clave: string): string {
  const valor = ajustes[clave];
  return typeof valor === "string" ? valor : "";
}

export function numero(ajustes: Ajustes, clave: string, porDefecto = 0): number {
  const valor = ajustes[clave];
  if (typeof valor === "number") return valor;
  if (typeof valor === "string" && valor.trim() !== "" && !Number.isNaN(Number(valor))) return Number(valor);
  return porDefecto;
}

export function siNo(ajustes: Ajustes, clave: string): boolean {
  const valor = ajustes[clave];
  return valor === true || valor === "true";
}

/** «scheme-3» → «esquema-3» (clases de globals.css). */
export function esquema(ajustes: Ajustes, porDefecto = "scheme-1"): string {
  const valor = texto(ajustes, "color_scheme") || porDefecto;
  return valor.replace("scheme-", "esquema-");
}

export function bloquesDe(seccion: Seccion, tipo: string): Bloque[] {
  return seccion.bloques.filter((b) => b.tipo === tipo);
}
