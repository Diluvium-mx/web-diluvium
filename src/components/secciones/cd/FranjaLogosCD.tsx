// Franja de logos de las empresas con las que ha trabajado Diluvium (dueño, 9-dic-2026, «Lo que siempre lleva la
// portada» S2 en docs/cro.md). Va en la primera pantalla de A, B y C: avanza sola de lado a lado, sin título ni texto,
// sin recuadro blanco y todos los logos del mismo tono para que se vea ordenado. Las imágenes vienen sin fondo; cada logo
// se pinta con el color que pide la versión («color», un color de CSS) usando la imagen como máscara.
// Sirve en cualquier versión: la portada le pasa sus piezas «logo» (image, alt) y el color que combina con su fondo.

import type { CSSProperties } from "react";

export type LogoCD = { id: string; src: string; alt: string };

export function FranjaLogosCD({
  logos,
  color = "#06182f",
  opacidad = 0.62,
  etiqueta = "Empresas con las que hemos trabajado",
  className = "",
  sinPausa = false,
  intercalado = false,
}: {
  logos: LogoCD[];
  /** Tono de todos los logos (por omisión, el azul marino de A). */
  color?: string;
  /** Qué tan fuerte se ve el tono (0 a 1). */
  opacidad?: number;
  /** Nombre para el lector de pantalla; no se ve en la página. */
  etiqueta?: string;
  className?: string;
  /** A (dueño, 10-dic-2026): la franja nunca se detiene, ni con el cursor ni con el dedo encima. */
  sinPausa?: boolean;
  /** A (dueño, 10-dic-2026): logos más grandes y más juntos, uno arriba y el siguiente abajo, en el mismo lugar. */
  intercalado?: boolean;
}) {
  if (!logos.length) return null;
  return (
    <div className={`franja-logos-cd overflow-hidden ${sinPausa ? "franja-logos-cd-sin-pausa" : ""} ${className}`} role="region" aria-label={etiqueta}>
      <div className="franja-logos-cd-cinta flex w-max items-center">
        {[0, 1].map((vuelta) => (
          <ul
            key={vuelta}
            className={`m-0 flex list-none p-0 ${intercalado ? "h-[6.5rem] items-stretch gap-0 pr-10 md:h-28 md:pr-12" : "items-center gap-8 pr-8 md:gap-12 md:pr-12"}`}
            aria-hidden={vuelta === 1 || undefined}
          >
            {logos.map((l, i) => {
              const mascara = `url("${l.src}") center / contain no-repeat`;
              const estilo: CSSProperties = { backgroundColor: color, opacity: opacidad, WebkitMask: mascara, mask: mascara };
              return (
                <li
                  key={l.id}
                  className={intercalado ? `-mr-10 h-16 w-32 shrink-0 md:-mr-12 md:h-[4.5rem] md:w-44 ${i % 2 ? "self-end" : "self-start"}` : "h-14 w-28 shrink-0 md:h-20 md:w-36"}
                  role={vuelta === 1 ? undefined : "img"} aria-label={vuelta === 1 ? undefined : l.alt} style={estilo} />
              );
            })}
          </ul>
        ))}
      </div>
    </div>
  );
}
