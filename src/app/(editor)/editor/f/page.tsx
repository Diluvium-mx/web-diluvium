import type { Metadata } from "next";
import { editorDe } from "../editorDe";

// Editor · F (21-nov-2026): todas las páginas de la versión F1. Solo en esta Mac: http://localhost:3100/editor/f. Antes era el de la versión B; nombres nuevos del 9-dic-2026.

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Editor · F" };

export default async function EditorVersionF() {
  return editorDe("F1");
}
