import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { plantilla, type Seccion } from "@/lib/contenido";
import { producto as buscarProducto } from "@/components/producto/catalogo";
import { Secciones } from "@/components/secciones/registro";
import { editorDisponible, hostLocal } from "@/lib/editor/guardia";
import { IrA } from "./IrA";

// Vista de una propuesta de fondos de F (8-dic-2026), para los cuadros de /editor/propuestas-f-fondos: la portada o la
// ficha de la compuerta de F1 con sus partes de verdad, y las que eran texto sobre blanco con el fondo de la opción
// (?o=hoy, a, b o c). No cambia la plantilla: el fondo se pone solo aquí. Sin medición, sin barra de abajo.

export const dynamic = "force-dynamic";

/** Las partes que eran texto sobre blanco. */
const BLANCAS = ["f-respaldo", "f-resenas", "f-pasos", "f-preguntas", "f-equipo", "f-confianza"];

/** El fondo de cada opción (claseFondoF en src/components/secciones/f/comun.tsx). */
const FONDO: Record<string, string> = { a: "degradado", b: "marino", c: "brillo" };

export default async function VistaPropuestaFondosF({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  if (!editorDisponible() || !hostLocal((await headers()).get("host"))) notFound();
  const q = await searchParams;
  const uno = (k: string) => (typeof q[k] === "string" ? (q[k] as string) : "");
  const ficha = uno("p") === "ficha";
  const fondo = FONDO[uno("o")];
  const producto = ficha ? buscarProducto("compuerta-anti-inundaciones") : undefined;
  const todas = plantilla(ficha ? "producto.f1" : "portada.f1").secciones.filter((s) => s.tipo !== "f-barra");
  const secciones: Seccion[] = fondo ? todas.map((s) => (BLANCAS.includes(s.tipo) ? { ...s, ajustes: { ...s.ajustes, fondo } } : s)) : todas;
  return (
    <div className="version bg-white text-tinta">
      <Secciones secciones={secciones} producto={producto} />
      <IrA parte={uno("ir")} />
    </div>
  );
}
