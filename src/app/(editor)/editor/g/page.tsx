import type { Metadata } from "next";
import { editorDe } from "../editorDe";

// Editor · G (4-dic-2026): todas las páginas de la versión G1. Solo en esta Mac: http://localhost:3100/editor/g. Antes era el de la versión F; nombres nuevos del 9-dic-2026.

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Editor · G" };

export default async function EditorVersionG() {
  return editorDe("G1");
}
