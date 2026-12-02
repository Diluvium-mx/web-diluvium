import type { Metadata } from "next";
import { editorDe } from "../editorDe";

// Editor · E (1-dic-2026): todas las páginas de la versión E1. Solo en esta Mac: http://localhost:3100/editor/e.

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Editor · E" };

export default async function EditorVersionE() {
  return editorDe("E1");
}
