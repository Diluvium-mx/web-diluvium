import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { producto as buscarProducto } from "@/components/producto/catalogo";
import { MarcoG } from "@/components/g/MarcoG";
import { FichaG } from "@/components/g/FichaG";
import { fondoDe, selectorDe } from "@/components/g/config";

// Ficha de la compuerta en la versión H (prueba fija, 4-dic-2026; src/components/g/config.ts).

export const metadata: Metadata = { title: "Versión H1: Compuerta Anti-Inundaciones" };

export default async function FichaVersionG({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const p = buscarProducto("compuerta-anti-inundaciones");
  if (!p) notFound();
  const { selector, fondo } = await searchParams;
  return (
    <MarcoG producto={p}>
      <FichaG producto={p} selector={selectorDe(selector)} fondo={fondoDe(fondo)} />
    </MarcoG>
  );
}
