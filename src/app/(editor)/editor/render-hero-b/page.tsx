import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { editorDisponible, hostLocal } from "@/lib/editor/guardia";
import { RenderHeroD } from "@/components/secciones/d/RenderHeroD";

// Página para grabar el video de la primera pantalla de B (herramientas/render-hero-b.mjs): solo el cuadro de la
// animación, arriba a la izquierda, sobre fondo transparente. «?ancho=1000» elige el ancho en píxeles y «&cel=1» el cuadro y el agua del celular. Solo en esta Mac.

export const dynamic = "force-dynamic";

export default async function PaginaRenderHeroB({ searchParams }: { searchParams: Promise<{ ancho?: string; cel?: string }> }) {
  if (!editorDisponible() || !hostLocal((await headers()).get("host"))) notFound();
  const q = await searchParams;
  const ancho = Math.min(2000, Math.max(200, Number(q.ancho) || 1000));
  return (
    <>
      <style>{"html,body{background:transparent!important}nextjs-portal{display:none!important}"}</style>
      <RenderHeroD ancho={ancho} cel={q.cel === "1"} />
    </>
  );
}
