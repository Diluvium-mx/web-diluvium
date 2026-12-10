import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { plantilla, type Seccion } from "@/lib/contenido";
import { version } from "@/lib/versiones";
import { Secciones } from "@/components/secciones/registro";
import { SeccionesConOlas, type FormaPropuesta } from "@/components/secciones/landing/Olas";
import type { CentroPropuesta } from "@/components/secciones/landing/CentroPortadaB";
import { AlejarFotos } from "@/components/AlejarFotos";
import { FotosNitidas } from "@/components/FotosNitidas";
import { editorDisponible, hostLocal } from "@/lib/editor/guardia";
import { IrA } from "./IrA";

// Vista de una propuesta para la Portada de F1 (dueño, 9-dic-2026), para los cuadros de /editor/propuestas-b-portada:
// la portada de F1 de verdad, con el centro de la primera pantalla de la opción (?centro=m1…m4) y la división entre
// partes de la opción (?ola=o1…o4). No cambia la plantilla: la opción se pone solo aquí. Sin medición ni pastilla.

export const dynamic = "force-dynamic";

const CENTROS: CentroPropuesta[] = ["m1", "m2", "m3", "m4"];
const OLAS: FormaPropuesta[] = ["o1", "o2", "o3", "o4"];

export default async function VistaPropuestaPortadaB({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  if (!editorDisponible() || !hostLocal((await headers()).get("host"))) notFound();
  const q = await searchParams;
  const uno = (k: string) => (typeof q[k] === "string" ? (q[k] as string) : "");
  const centro = CENTROS.find((c) => c === uno("centro"));
  const ola = OLAS.find((o) => o === uno("ola"));
  const v = version("f1");
  if (!v) notFound();

  let vuelta = 0;
  const secciones: Seccion[] = plantilla(v.plantilla).secciones.map((s) => {
    let ajustes = s.ajustes;
    if (centro && s.tipo === "landing-portada") ajustes = { ...ajustes, centro_propuesta: centro };
    // La división de la opción en cada lugar donde hoy hay ola; el corte inclinado (O4) cambia de lado en cada una.
    if (ola && ajustes.ola !== "ninguna" && s.tipo !== "landing-encabezado" && s.tipo !== "landing-portada") {
      ajustes = { ...ajustes, ola, ola_espejo: ola === "o4" ? vuelta++ % 2 === 1 : false };
    }
    return ajustes === s.ajustes ? s : { ...s, ajustes };
  });
  const encabezado = secciones.filter((s) => s.tipo === "landing-encabezado");
  const pie = secciones.filter((s) => s.tipo === "landing-pie");
  const cuerpo = secciones.filter((s) => s.tipo !== "landing-encabezado" && s.tipo !== "landing-pie");

  return (
    <div className="version fondos-cielo bg-white text-marino">
      <Secciones secciones={encabezado} />
      <main id="contenido">
        <SeccionesConOlas secciones={cuerpo} />
      </main>
      <Secciones secciones={pie} />
      <AlejarFotos />
      <FotosNitidas />
      <IrA parte={uno("ir")} />
    </div>
  );
}
