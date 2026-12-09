// Datos de la versión H que salen del catálogo y de las reseñas publicadas (nunca escritos a mano).

import resenas from "@contenido/resenas.json";
import { calificacionProducto, calificacionTienda, redondear } from "@/components/resenas/calificaciones";

export type ResenaG = { nombre: string; calificacion: number; texto: string; fotos: string[] };

const COMPUERTA = "/products/compuerta-anti-inundaciones";

/** Reseñas de 5 estrellas de la compuerta, con foto y texto que se lee de un vistazo. */
export function resenasConFoto(cuantas: number): ResenaG[] {
  return (resenas.pagina as (ResenaG & { producto?: { url: string } })[])
    .filter((r) => r.producto?.url === COMPUERTA && r.calificacion === 5 && r.fotos?.length && r.texto.length >= 70 && r.texto.length <= 260)
    .slice(0, cuantas);
}

export function notaTienda(): { numero: string; total: number } {
  const c = calificacionTienda();
  return { numero: redondear(c.promedio, 1).toFixed(1), total: c.total };
}

export function notaCompuerta(): { numero: string; total: number } {
  const c = calificacionProducto("compuerta-anti-inundaciones");
  return { numero: redondear(c.promedio, 1).toFixed(1), total: c.total };
}
