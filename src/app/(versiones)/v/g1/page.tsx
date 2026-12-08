import type { Metadata } from "next";
import { MarcoG } from "@/components/g/MarcoG";
import { PortadaG } from "@/components/g/PortadaG";
import { entradaDe, fondoDe } from "@/components/g/config";

// Portada de la versión G (prueba fija, 4-dic-2026). Va aparte de /v/[version] porque todavía no sale de una plantilla
// del administrador (src/components/g/config.ts).

export const metadata: Metadata = { title: "Versión G1: La línea del agua" };

export default async function PortadaVersionG({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const { entrada, fondo } = await searchParams;
  return (
    <MarcoG>
      <PortadaG entrada={entradaDe(entrada)} fondo={fondoDe(fondo)} />
    </MarcoG>
  );
}
