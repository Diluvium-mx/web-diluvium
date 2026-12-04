import type { Metadata } from "next";
import { editorDe } from "../editorDe";

// Editor · F (4-dic-2026): las páginas de la versión F1. Solo en esta Mac: http://localhost:3100/editor/f.

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Editor · F" };

export default async function EditorVersionF() {
  return editorDe("F1");
}
