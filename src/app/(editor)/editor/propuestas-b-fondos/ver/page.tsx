import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { Bevan } from "next/font/google";
import { editorDisponible, hostLocal } from "@/lib/editor/guardia";
import { plantilla } from "@/lib/contenido";
import { fichaDe, version } from "@/lib/versiones";
import { producto as buscarProducto } from "@/components/producto/catalogo";
import { Secciones } from "@/components/secciones/registro";
import { SeccionesConOlas } from "@/components/secciones/landing/Olas";
import { FotosNitidas } from "@/components/FotosNitidas";
import { AlejarFotos } from "@/components/AlejarFotos";
import { ESTILOS, PROPUESTAS, partesDe, type ClavePropuesta, type PaginaPropuesta } from "../propuestas";

// Una propuesta de fondo sobre las partes reales de B (/editor/propuestas-b-fondos/ver?op=1&pag=portada). La abren los
// cuadros de /editor/propuestas-b-fondos a tamaño de celular y de computadora. Sin medición: no cuenta como visita.

export const dynamic = "force-dynamic";

// La letra grande y borrosa de atrás va en Bevan, la de la marca (el diseño del editor no la carga).
const bevan = Bevan({ subsets: ["latin"], weight: "400", variable: "--font-bevan", display: "swap" });
const PRODUCTO = "compuerta-anti-inundaciones";

export default async function VerPropuestaFondo({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  if (!editorDisponible() || !hostLocal((await headers()).get("host"))) notFound();
  const { op, pag } = await searchParams;
  const v = version("b1");
  const clave = PROPUESTAS.find((p) => p.clave === op)?.clave as ClavePropuesta | undefined;
  const pagina: PaginaPropuesta | undefined = pag === "portada" || pag === "ficha" ? pag : undefined;
  if (!v || !clave || !pagina) notFound();

  const ficha = fichaDe(v, PRODUCTO);
  const producto = pagina === "ficha" ? buscarProducto(PRODUCTO) : undefined;
  const nombre = pagina === "ficha" ? ficha : v.plantilla;
  if (!nombre || (pagina === "ficha" && !producto)) notFound();
  const partes = partesDe(clave, pagina, plantilla(nombre).secciones);
  const encabezado = partes.filter((s) => s.tipo === "landing-encabezado");
  const pie = partes.filter((s) => s.tipo === "landing-pie");
  const cuerpo = partes.filter((s) => s.tipo !== "landing-encabezado" && s.tipo !== "landing-pie");

  return (
    <div className={`version prop prop-${clave} ${bevan.variable} bg-white text-marino`}>
      <style dangerouslySetInnerHTML={{ __html: ESTILOS }} />
      <Secciones secciones={encabezado} producto={producto} />
      <main id="contenido">
        <SeccionesConOlas secciones={cuerpo} producto={producto} />
      </main>
      <Secciones secciones={pie} producto={producto} />
      <AlejarFotos />
      <FotosNitidas />
    </div>
  );
}
