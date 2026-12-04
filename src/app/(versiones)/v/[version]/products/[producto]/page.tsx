import type { Metadata } from "next";
import { notFound } from "next/navigation";
import productos from "@contenido/productos.json";
import { plantilla, plantillaProducto } from "@/lib/contenido";
import { EXPERIMENTO, PRODUCTOS_VERSION, VERSIONES, fichaDe, version } from "@/lib/versiones";
import { producto as buscarProducto } from "@/components/producto/catalogo";
import { PiezasTienda } from "@/components/MarcoSitio";
import { Secciones } from "@/components/secciones/registro";
import { ResenasProducto } from "@/components/resenas/ResenasProducto";
import { Medicion } from "@/components/secciones/landing/Medicion";
import { EnlacesVersion } from "@/components/secciones/landing/EnlacesVersion";
import { PastillaVersion } from "../../../../PastillaVersion";
import { MarcoVersion } from "../../../../MarcoVersion";

// La ficha del producto dentro de una versión: /v/a/products/<producto> es la ficha de hoy con el marco de la tienda;
// /v/b1/products/<producto>… es la ficha nueva de cada versión (contenido/tema/product.<versión>.json), que nace del
// mapa de calor del 11-nov-2026. Las dos llevan la medición con la etiqueta de su versión. Nunca se indexan.

/** Archivo de cada ficha en contenido/tema (para el mapa «?mapa» y el editor local). */
const ARCHIVO_FICHA: Partial<Record<string, string>> = {
  "producto.b1": "product.b1",
  "producto.b1.mini": "product.b1.mini-compuerta",
  "producto.b1.medida": "product.b1.medida-especial",
  "producto.b1.tapon": "product.b1.tapon-inflable",
  "producto.b1.funda": "product.b1.funda",
  "producto.b1.tira": "product.b1.tira",
  "producto.b1.plastilina": "product.b1.plastilina",
  "producto.c1": "product.c1",
  "producto.c1.mini": "product.c1.mini-compuerta",
  "producto.c1.medida": "product.c1.medida-especial",
  "producto.c1.tapon": "product.c1.tapon-inflable",
  "producto.c1.funda": "product.c1.funda",
  "producto.c1.tira": "product.c1.tira",
  "producto.c1.plastilina": "product.c1.plastilina",
  "producto.d1": "product.d1",
  "producto.d1.mini": "product.d1.mini-compuerta",
  "producto.d1.medida": "product.d1.medida-especial",
  "producto.d1.tapon": "product.d1.tapon-inflable",
  "producto.d1.funda": "product.d1.funda",
  "producto.d1.tira": "product.d1.tira",
  "producto.d1.plastilina": "product.d1.plastilina",
  "producto.e1": "product.e1",
  "producto.e1.mini": "product.e1.mini-compuerta",
  "producto.e1.medida": "product.e1.medida-especial",
  "producto.e1.tapon": "product.e1.tapon-inflable",
  "producto.e1.funda": "product.e1.funda",
  "producto.e1.tira": "product.e1.tira",
  "producto.e1.plastilina": "product.e1.plastilina",
  "producto.f1": "product.f1",
};

export function generateStaticParams() {
  return VERSIONES.flatMap((v) => PRODUCTOS_VERSION.map((producto) => ({ version: v.clave, producto })));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ version: string; producto: string }> }): Promise<Metadata> {
  const { version: clave, producto } = await params;
  const v = version(clave);
  const p = buscarProducto(producto);
  return v && p ? { title: `${p.titulo} | versión ${v.etiqueta}` } : {};
}

export default async function FichaVersion({ params }: { params: Promise<{ version: string; producto: string }> }) {
  const { version: clave, producto } = await params;
  const v = version(clave);
  const p = buscarProducto(producto);
  const datos = productos.productos.find((x) => x.nombre === producto);
  if (!v || !p || !datos || !PRODUCTOS_VERSION.includes(producto)) notFound();

  if (!v.ficha) {
    // A: la ficha de hoy, igual que /products/<producto> (las reseñas van justo después de la ficha principal).
    const secciones = plantillaProducto(datos.plantilla).secciones;
    const corte = secciones.findIndex((s) => s.tipo === "main-product") + 1;
    return (
      <>
        <PiezasTienda>
          <Secciones secciones={secciones.slice(0, corte)} producto={p} />
          <ResenasProducto producto={p} />
          <Secciones secciones={secciones.slice(corte)} producto={p} />
        </PiezasTienda>
        <PastillaVersion etiqueta={v.etiqueta} />
        <Medicion experimento={EXPERIMENTO} version={v.etiqueta} />
        <EnlacesVersion clave={v.clave} />
      </>
    );
  }

  const ficha = fichaDe(v, producto);
  if (!ficha) notFound();
  return <MarcoVersion v={v} secciones={plantilla(ficha).secciones} producto={p} archivoMapa={ARCHIVO_FICHA[ficha]} />;
}
