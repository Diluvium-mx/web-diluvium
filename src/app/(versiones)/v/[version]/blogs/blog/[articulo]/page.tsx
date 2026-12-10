import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { plantilla } from "@/lib/contenido";
import { VERSIONES, version } from "@/lib/versiones";
import { articuloBlog, articulosBlog } from "@/components/secciones/Articulo";
import { DatosEstructurados, datosArticuloBlog, datosMigasArticulo, datosPreguntasArticulo, descripcionArticulo } from "@/lib/seo";
import { MarcoVersion } from "../../../../../MarcoVersion";

// Un artículo del blog en una versión (/v/a1/blogs/blog/<artículo>; 23-nov-2026). La plantilla trae la sección del
// artículo de cada versión, que pinta el artículo de la dirección. Nunca se indexa, pero lleva la misma descripción y
// los mismos datos para Google que la tienda (apuntan a /blogs/blog/<artículo>), por si la versión queda como la tienda.

export function generateStaticParams() {
  return VERSIONES.filter((v) => v.paginas).flatMap((v) => articulosBlog().map((a) => ({ version: v.clave, articulo: a.slug })));
}

export const dynamicParams = false;

type Props = { params: Promise<{ version: string; articulo: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { version: clave, articulo } = await params;
  const v = version(clave);
  const a = articuloBlog(articulo);
  return v && a ? { title: `${a.titulo} | versión ${v.etiqueta}`, description: descripcionArticulo(a) || undefined } : {};
}

export default async function ArticuloVersionPagina({ params }: Props) {
  const { version: clave, articulo } = await params;
  const v = version(clave);
  const a = articuloBlog(articulo);
  if (!v?.paginas || !a) notFound();
  const preguntas = datosPreguntasArticulo(a);
  return (
    <>
      <DatosEstructurados datos={datosArticuloBlog(a)} />
      {preguntas && <DatosEstructurados datos={preguntas} />}
      <DatosEstructurados datos={datosMigasArticulo(a)} />
      <MarcoVersion v={v} secciones={plantilla(v.paginas.articulo).secciones} slugArticulo={articulo} archivoMapa={`article.${v.clave}`} />
    </>
  );
}
