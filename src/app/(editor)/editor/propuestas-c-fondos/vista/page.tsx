import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { editorDisponible, hostLocal } from "@/lib/editor/guardia";
import { plantilla, type Seccion } from "@/lib/contenido";
import { producto as buscarProducto } from "@/components/producto/catalogo";
import { Secciones } from "@/components/secciones/registro";
import { LETRAS_PROPUESTA, type OpcionFondo } from "../letras";
import "../fondos.css";

// Una opción de letras y fondos de C, con las partes de muestra de la portada o de la ficha (la primera pantalla y 3
// partes más). La página de propuestas la enseña en marcos de celular (375) y de computadora (1280); también se abre
// sola para verla a pantalla completa. Los textos y fotos son los de hoy; solo a los títulos se les marca una palabra
// para enseñar el juego de dos colores. Solo en esta Mac.

export const dynamic = "force-dynamic";

const PARTES = {
  portada: ["c-encabezado", "c-portada", "c-problema", "c-resultado", "c-resenas", "c-barra"],
  ficha: ["c-encabezado", "c-ficha", "c-beneficios", "c-detalles", "c-preguntas"],
} as const;

// La palabra de cada título que va en el segundo color (solo en esta muestra).
const RESALTAR: Record<string, string> = {
  "c-portada": "inundaciones",
  "c-problema": "años de esfuerzo",
  "c-resultado": "Adentro todo sigue seco.",
  "c-resenas": "duermen tranquilas",
  "c-beneficios": "se quede afuera",
  "c-detalles": "Medidas",
  "c-preguntas": "antes de comprar",
};

function conResaltado(s: Seccion): Seccion {
  const palabra = RESALTAR[s.tipo];
  const titulo = typeof s.ajustes.heading === "string" ? s.ajustes.heading : "";
  if (!palabra || !titulo.includes(palabra) || titulo.includes("==")) return s;
  return { ...s, ajustes: { ...s.ajustes, heading: titulo.replace(palabra, `==${palabra}==`) } };
}

export default async function VistaPropuestaFondosC({ searchParams }: { searchParams: Promise<{ op?: string; pagina?: string }> }) {
  if (!editorDisponible() || !hostLocal((await headers()).get("host"))) notFound();
  const { op = "1", pagina = "portada" } = await searchParams;
  if (!(op in LETRAS_PROPUESTA) || !(pagina in PARTES)) notFound();
  const letras = LETRAS_PROPUESTA[op as OpcionFondo];
  const tipos: readonly string[] = PARTES[pagina as keyof typeof PARTES];
  const portada = plantilla("portada.c1").secciones;
  const propias = pagina === "ficha" ? plantilla("producto.c1").secciones : portada;
  // El encabezado y la barra de la ficha son los de la portada (igual que en la página de verdad).
  const secciones = tipos
    .map((t) => propias.find((s) => s.tipo === t) ?? portada.find((s) => s.tipo === t))
    .filter((s): s is Seccion => Boolean(s))
    .map(conResaltado);
  const producto = pagina === "ficha" ? buscarProducto("compuerta-anti-inundaciones") : undefined;
  return (
    <div data-fondos-c={op} className={`version fondos-c ${letras.clases} bg-white text-tinta`}>
      <main>
        <Secciones secciones={secciones} producto={producto} />
      </main>
    </div>
  );
}
