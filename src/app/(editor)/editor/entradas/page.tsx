import type { Metadata } from "next";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { editorDisponible, hostLocal } from "@/lib/editor/guardia";
import { biblioteca, leerPlantilla } from "@/lib/editor/archivos";
import { EditorEntradas } from "./EditorEntradas";

// Editor de las 3 tarjetas «Compuertas para cada tipo de entrada» (dueño, 11-dic-2026, noche): solo esa parte de la
// portada de A, B y C. Cada tarjeta es una lista de hasta 6 fotos o videos (cd/medios-entrada.ts); el dueño agrega,
// quita, cambia el orden y acomoda cada uno dentro de su marco, viendo la página en el celular y en la computadora.
// Solo en esta Mac: http://localhost:3100/editor/entradas.

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Editor · Entradas" };

export default async function PaginaEditorEntradas() {
  if (!editorDisponible() || !hostLocal((await headers()).get("host"))) notFound();
  const plantillas = { "index.a1": leerPlantilla("index.a1"), "index.b1": leerPlantilla("index.b1"), "index.c1": leerPlantilla("index.c1") };
  return <EditorEntradas plantillas={plantillas} biblioteca={biblioteca()} />;
}
