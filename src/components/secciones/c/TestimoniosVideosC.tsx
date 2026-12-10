// Los videos de clientes de A (reseñas de la portada, A1-I8). Desde el 9-dic-2026 (dueño, S8 de docs/cro.md) son la
// pieza compartida cd/CarruselVideosCD: avanzan solos, se deslizan con el dedo y llevan flechas de atrás y adelante
// siempre a la vista. Aquí solo va el estilo de A (flechas azul marino sobre blanco y esquinas muy redondas).
// Sin el aviso de arriba ni el renglón con cuántos clientes son (dueño, 9-dic-2026, 615 y 638).

import { CarruselVideosCD, type VideoCliente } from "../cd/CarruselVideosCD";

export type { VideoCliente };

export function TestimoniosVideosC({ videos }: { videos: VideoCliente[] }) {
  return <CarruselVideosCD videos={videos} claseFlecha="bg-white text-(--c-tinta) ring-2 ring-(--c-linea)" claseVideo="rounded-3xl" />;
}
