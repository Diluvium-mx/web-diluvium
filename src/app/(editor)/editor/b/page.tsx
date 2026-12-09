import type { Metadata } from "next";
import { editorDe } from "../editorDe";

// Editor · B (25-nov-2026): todas las páginas de la versión B1. Solo en esta Mac: http://localhost:3100/editor/b. Antes era el de la versión D; nombres nuevos del 9-dic-2026.

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Editor · B" };

export default async function EditorVersionB() {
  return editorDe("B1");
}
