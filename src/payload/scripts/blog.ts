// El camino del blog (docs/blog.md § 7): los artículos se escriben en contenido/blog.json y se cargan al administrador
// (Contenido › Blog), para que la próxima bajada completa (npm run admin:exportar) no borre lo escrito.
//
// Uso: npm run admin:blog -- --bajar    (antes de escribir: baja el blog del administrador a contenido/blog.json; solo
//                                         ese archivo)
//      npm run admin:blog               (revisa contenido/blog.json y dice qué cambiaría en el administrador; no cambia
//                                         nada)
//      npm run admin:blog -- --cargar   (crea o actualiza en el administrador los artículos del archivo, por su dirección)
// Nunca borra: un artículo que está en el administrador y ya no en el archivo se avisa y se deja.

import { existsSync } from "node:fs";
import path from "node:path";
import { getPayload, type Payload } from "payload";
import config from "../../payload.config";
import { CONTENIDO, RAIZ, escribir, leer } from "./comun";
import { articuloParaAdmin, articuloParaArchivo, type ArticuloArchivo, type FotoAdmin } from "./blog-comun";

type Dic = Record<string, unknown>;
type Doc = Dic & { id: number };

const bajar = process.argv.includes("--bajar");
const cargar = process.argv.includes("--cargar");
if (bajar && cargar) {
  console.error("Va --bajar o --cargar, no los dos.");
  process.exit(2);
}

const payload: Payload = await getPayload({ config });

/** Fotos y artículos del administrador, como los ve la bajada completa. */
async function leerAdmin() {
  const fotos = new Map<number, FotoAdmin>();
  const porRuta = new Map<string, number>();
  for (const m of (await payload.find({ collection: "medios", pagination: false, depth: 0 })).docs as unknown as Doc[]) {
    const ruta = (m.ruta as string) || (m.url as string);
    fotos.set(m.id, { ruta, ancho: (m.width as number) ?? null, alto: (m.height as number) ?? null });
    if (ruta && !porRuta.has(ruta)) porRuta.set(ruta, m.id);
  }
  const articulos = (await payload.find({ collection: "articulos", pagination: false, depth: 0, sort: "orden" })).docs as unknown as Doc[];
  return { fotos, porRuta, articulos };
}

const admin = await leerAdmin();
const comoArchivo = (doc: Doc, fotos = admin.fotos) => articuloParaArchivo(doc, (id) => fotos.get(id as number));

// --- Bajar -----------------------------------------------------------------------------------------------------------
if (bajar) {
  const fuentes = ((await payload.findGlobal({ slug: "fuentes", depth: 0 })) as unknown as Dic).datos as Dic | undefined;
  escribir(CONTENIDO, "blog.json", { fuente: fuentes?.["blog.json"], articulos: admin.articulos.map((a) => comoArchivo(a)) });
  console.log(`contenido/blog.json al día con el administrador (${admin.articulos.length} artículos). Ya se puede escribir.`);
  process.exit(0);
}

// --- Revisar el archivo ----------------------------------------------------------------------------------------------
const CLAVES = ["titulo", "url", "fecha", "resumen", "imagen", "slug", "autor", "publicado", "actualizado", "etiquetas", "anterior", "siguiente", "seo", "cuerpo"];
const RE_SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const RE_ISO = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2}(\.\d+)?)?Z$/;
const existeEnPublic = (src: string) => existsSync(path.join(RAIZ, "public", decodeURIComponent(src)));

const archivo = leer<{ fuente: unknown; articulos: ArticuloArchivo[] }>("blog.json");
const errores: string[] = [];
const avisos: string[] = [];
if (!Array.isArray(archivo.articulos)) {
  console.error("contenido/blog.json no tiene la lista «articulos».");
  process.exit(1);
}
const lista = archivo.articulos;
const vistos = new Set<string>();
for (const [i, a] of lista.entries()) {
  const quien = `«${a.slug || `artículo ${i + 1}`}»`;
  const mal = (texto: string) => errores.push(`${quien}: ${texto}`);
  for (const k of Object.keys(a)) if (!CLAVES.includes(k)) mal(`la clave «${k}» no existe en el administrador (se perdería)`);
  if (typeof a.slug !== "string" || !RE_SLUG.test(a.slug)) mal("la dirección (slug) va en minúsculas, sin acentos y con guiones");
  else if (vistos.has(a.slug)) mal("la dirección está repetida");
  else vistos.add(a.slug);
  if (a.url !== `/blogs/blog/${a.slug}`) mal(`«url» tiene que ser /blogs/blog/${a.slug}`);
  if (typeof a.titulo !== "string" || !a.titulo.trim()) mal("falta el título");
  if (typeof a.cuerpo !== "string" || !a.cuerpo.trim()) mal("falta el texto del artículo");
  if (typeof a.resumen !== "string" || !a.resumen.trim()) mal("falta el resumen");
  if (typeof a.publicado !== "string" || !RE_ISO.test(a.publicado)) mal("«publicado» va así, 2027-03-01T16:00:00Z");
  if (a.actualizado !== undefined) {
    if (typeof a.actualizado !== "string" || !RE_ISO.test(a.actualizado)) mal("«actualizado» va así, 2027-03-01T16:00:00Z");
    else if (new Date(a.actualizado) <= new Date(a.publicado)) mal("«actualizado» tiene que ser después de «publicado»");
  }
  if (typeof a.seo?.titulo !== "string" || typeof a.seo?.descripcion !== "string") mal("«seo» lleva «titulo» y «descripcion» (pueden ir vacíos)");
  if (!Array.isArray(a.etiquetas)) mal("«etiquetas» es una lista (puede ir vacía, [])");
  if (a.imagen !== null) {
    const img = a.imagen;
    if (!img || typeof img.src !== "string" || !img.src.startsWith("/") || img.src.includes("?")) mal("la foto principal va con «src» desde /media/…, sin «?»");
    else if (!admin.porRuta.has(img.src) && !existeEnPublic(img.src)) mal(`no existe la foto ${img.src} (ni en el administrador ni en public/)`);
    if (!img?.alt?.trim()) mal("la foto principal no tiene texto alternativo («alt»)");
    if (!(Number(img?.ancho) > 0 && Number(img?.alto) > 0)) mal("la foto principal lleva «ancho» y «alto» en píxeles");
  }
  for (const [, src] of (a.cuerpo ?? "").matchAll(/<img\b[^>]*\bsrc=["']([^"']+)["']/gi)) {
    if (src.startsWith("/") && !src.startsWith("/api/") && !existeEnPublic(src.split("?")[0])) mal(`no existe la foto ${src} del texto`);
  }
  // anterior = el artículo más viejo (el que sigue en la lista); siguiente = el más nuevo (el de arriba).
  const anterior = lista[i + 1]?.url ?? null;
  const siguiente = lista[i - 1]?.url ?? null;
  if ((a.anterior ?? null) !== anterior) avisos.push(`${quien}: «anterior» sería ${anterior ?? "null"}`);
  if ((a.siguiente ?? null) !== siguiente) avisos.push(`${quien}: «siguiente» sería ${siguiente ?? "null"}`);
}
if (errores.length) {
  console.error(`contenido/blog.json tiene ${errores.length} error(es); no se cargó nada:`);
  for (const e of errores) console.error(`  - ${e}`);
  process.exit(1);
}

// --- Comparar con el administrador -----------------------------------------------------------------------------------
const enAdmin = new Map(admin.articulos.map((d) => [d.slug as string, d]));
/** El artículo del archivo como quedaría después de pasar por el administrador (mismas claves y en el mismo orden). */
const comoQueda = (a: ArticuloArchivo) =>
  articuloParaArchivo(articuloParaAdmin(a, 0, a.imagen ? -1 : null), () =>
    a.imagen ? { ruta: a.imagen.src, ancho: a.imagen.ancho, alto: a.imagen.alto } : undefined,
  );
type Cambio = { a: ArticuloArchivo; orden: number; doc?: Doc; campos: string[] };
const cambios: Cambio[] = [];
let iguales = 0;
for (const [orden, a] of lista.entries()) {
  const doc = enAdmin.get(a.slug);
  if (!doc) {
    cambios.push({ a, orden, campos: [] });
    continue;
  }
  const nuevo = comoQueda(a);
  const viejo = comoArchivo(doc);
  const campos = CLAVES.filter((k) => JSON.stringify(nuevo[k]) !== JSON.stringify(viejo[k]));
  if (doc.orden !== orden) campos.push(`lugar en la lista (${String(doc.orden)} → ${orden})`);
  if (campos.length) cambios.push({ a, orden, doc, campos });
  else iguales++;
}
const sobran = admin.articulos.filter((d) => !vistos.has(d.slug as string));

for (const c of cambios) console.log(c.doc ? `cambia  ${c.a.slug}: ${c.campos.join(", ")}` : `nuevo   ${c.a.slug}`);
if (iguales) console.log(`igual   ${iguales} artículo(s)`);
for (const d of sobran) console.log(`solo en el administrador (no se borra): ${String(d.slug)}`);
for (const a of avisos) console.log(`aviso   ${a}`);

if (!cargar) {
  console.log(cambios.length ? "\nPara cargarlo: npm run admin:blog -- --cargar" : "\nEl administrador ya tiene lo mismo que contenido/blog.json.");
  process.exit(0);
}

// --- Cargar ----------------------------------------------------------------------------------------------------------
async function fotoDe(a: ArticuloArchivo): Promise<number | null> {
  if (!a.imagen) return null;
  const ya = admin.porRuta.get(a.imagen.src);
  if (ya) return ya;
  const doc = await payload.create({
    collection: "medios",
    data: { alt: a.imagen.alt, ruta: a.imagen.src },
    filePath: path.join(RAIZ, "public", decodeURIComponent(a.imagen.src)),
  });
  admin.porRuta.set(a.imagen.src, doc.id as number);
  console.log(`foto subida  ${a.imagen.src}`);
  return doc.id as number;
}
for (const c of cambios) {
  const data = articuloParaAdmin(c.a, c.orden, await fotoDe(c.a)) as never;
  if (c.doc) await payload.update({ collection: "articulos", id: c.doc.id, data });
  else await payload.create({ collection: "articulos", data });
}

// Se vuelve a leer el administrador y se compara: lo cargado tiene que salir igual que el archivo.
const despues = await leerAdmin();
const porSlug = new Map(despues.articulos.map((d) => [d.slug as string, d]));
const distintos = lista.filter((a) => {
  const doc = porSlug.get(a.slug);
  return !doc || JSON.stringify(comoArchivo(doc, despues.fotos)) !== JSON.stringify(comoQueda(a));
});
if (distintos.length) {
  console.error(`Se cargó, pero ${distintos.length} artículo(s) no salen igual del administrador: ${distintos.map((a) => a.slug).join(", ")}`);
  process.exit(1);
}
console.log(`\nListo: ${cambios.length} artículo(s) cargados. El administrador y contenido/blog.json dicen lo mismo.`);
process.exit(0);
