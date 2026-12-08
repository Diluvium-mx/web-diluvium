import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { editorDisponible, hostLocal } from "@/lib/editor/guardia";
import { plantilla, type Seccion } from "@/lib/contenido";
import { Secciones } from "@/components/secciones/registro";

// Una propuesta de la portada de C sobre sus partes de verdad (dueño, 8-dic-2026):
// /editor/propuestas-c-portada/vista?parte=fotos|videos&op=1|2|3|hoy.
// La abren los marcos de /editor/propuestas-c-portada. Solo en esta Mac y sin medición.

export const dynamic = "force-dynamic";

const PARTES: Record<string, string[]> = {
  fotos: ["c-encabezado", "c-resultado", "c-resenas"],
  videos: ["c-encabezado", "c-comparacion", "c-testimonios", "c-ayuda"],
};

// Los videos de clientes con lo que duran: los 4 de la tienda de hoy y los 7 de clientes reales que hay en la
// carpeta de Diluvium (Escritorio › 8. Testimonios e imagenes; los hechos con IA no entran).
const DURACIONES: Record<string, string> = {
  "46333397": "0:19",
  "46333407": "0:21",
  "46333409": "0:38",
  "46333749": "0:15",
};
const NUEVOS = [
  ["cliente-5", "0:41"],
  ["cliente-6", "0:08"],
  ["cliente-7", "0:13"],
  ["cliente-8", "0:13"],
  ["cliente-9", "0:11"],
  ["cliente-10", "0:23"],
  ["cliente-11", "0:17"],
] as const;

function conPropuesta(s: Seccion, parte: string, op: string): Seccion {
  if (op === "hoy") return s;
  if (s.tipo === "c-resultado" && parte === "fotos") return { ...s, ajustes: { ...s.ajustes, diseno: op } };
  if (s.tipo === "c-testimonios" && parte === "videos") {
    const actuales = s.bloques.map((b) => {
      if (b.tipo !== "video") return b;
      const id = Object.keys(DURACIONES).find((k) => String(b.ajustes.video).includes(k));
      return id ? { ...b, ajustes: { ...b.ajustes, duration: DURACIONES[id] } } : b;
    });
    const nuevos = NUEVOS.map(([n, d]) => ({ id: `video_${n}`, tipo: "video", ajustes: { video: `/media/admin/resenas-c/${n}.mp4`, poster: `/media/admin/resenas-c/${n}.jpg`, duration: d } }));
    const ultimoVideo = actuales.map((b) => b.tipo).lastIndexOf("video");
    return { ...s, ajustes: { ...s.ajustes, diseno: op }, bloques: [...actuales.slice(0, ultimoVideo + 1), ...nuevos, ...actuales.slice(ultimoVideo + 1)] };
  }
  return s;
}

export default async function VistaPropuestaPortadaC({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  if (!editorDisponible() || !hostLocal((await headers()).get("host"))) notFound();
  const { parte = "fotos", op = "1" } = await searchParams;
  const tipos = PARTES[parte];
  if (!tipos || !["1", "2", "3", "hoy"].includes(op)) notFound();
  const todas = plantilla("portada.c1").secciones;
  const secciones = tipos
    .map((t) => todas.find((s) => s.tipo === t))
    .filter((s): s is Seccion => Boolean(s))
    .map((s) => conPropuesta(s, parte, op));
  return (
    <div className="version bg-white text-tinta">
      <main>
        <Secciones secciones={secciones} />
      </main>
    </div>
  );
}
