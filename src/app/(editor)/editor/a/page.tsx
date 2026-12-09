import type { Metadata } from "next";
import { editorDe } from "../editorDe";

// Editor · A (25-nov-2026): todas las páginas de la versión A1. Solo en esta Mac: http://localhost:3100/editor/a. Antes era el de la versión C; nombres nuevos del 9-dic-2026.

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Editor · A" };

export default async function EditorVersionA() {
  return editorDe("A1");
}
