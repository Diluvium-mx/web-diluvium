import { revisarPedido } from "@/lib/editor/guardia";
import { FONDOS } from "../../fondos";

// La hoja de estilos de una propuesta de fondo de C, para agregarla encima de la página de verdad (en la página de
// propuestas y en las capturas). Solo en esta Mac.

export async function GET(request: Request, { params }: { params: Promise<{ opcion: string }> }) {
  const no = revisarPedido(request);
  if (no) return no;
  const css = FONDOS[(await params).opcion];
  if (!css) return new Response("No encontrado", { status: 404 });
  return new Response(css, { headers: { "content-type": "text/css; charset=utf-8", "cache-control": "no-store" } });
}
