// Fotos y videos de las tarjetas «Compuertas para cada tipo de entrada» (dueño, 11-dic-2026, noche): las tres tarjetas
// de A, B y C comparten la misma estructura, una lista de hasta 6 piezas que pasan una tras otra en su cuadro
// (cd/CicloEntradaCD). El dueño las arma en su editor propio (http://localhost:3100/editor/entradas).
// Campos de cada pieza de la tarjeta, con n de 1 a 6:
//   medio_n         la foto o el video (un video termina en .mp4 o .webm),
//   alt_medio_n     el texto para quien no ve la imagen,
//   poster_medio_n  la foto que se ve mientras carga el video (opcional),
//   focal_medio_n   el acomodo dentro del marco («x% y%»),
//   zoom_medio_n    cuánto se acerca (1 a 3).
// Si la tarjeta no trae «medio_1», cada versión usa sus campos de antes (image_sin, image_con, video_hosted).

import { texto } from "@/lib/contenido";
import { estiloFoto, marcaEditar } from "@/lib/mapa";
import type { VisualEntrada } from "./CicloEntradaCD";

export const MAX_MEDIOS_ENTRADA = 6;

export const esVideoEntrada = (src: string) => /\.(mp4|webm)(\?|$)/i.test(src);

/** Las piezas de una tarjeta en su orden, o null si la tarjeta todavía no usa la lista. */
export function visualesMedios(seccionId: string, b: { id: string; ajustes: Record<string, unknown> }): VisualEntrada[] | null {
  const t = b.ajustes;
  if (!texto(t, "medio_1")) return null;
  const titulo = texto(t, "heading").replace(/==/g, "");
  const lista: VisualEntrada[] = [];
  for (let n = 1; n <= MAX_MEDIOS_ENTRADA; n++) {
    const clave = `medio_${n}`;
    const src = texto(t, clave);
    if (!src) continue;
    const alt = texto(t, `alt_${clave}`) || titulo;
    const comun = { src, alt, estilo: estiloFoto(t, clave), marca: marcaEditar(seccionId, b.id, clave) };
    lista.push(esVideoEntrada(src) ? { tipo: "video", poster: texto(t, `poster_${clave}`), ...comun } : { tipo: "foto", ...comun });
  }
  return lista;
}
