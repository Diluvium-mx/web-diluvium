// Sello de Shark Tank de C (dueño, 7-dic-2026: revisión de portada y ficha). El logo y «Así como lo vio en Shark Tank México»
// subrayado; al tocarlo abre la ventana con el video del programa y la persona sigue donde iba. Lo usan la portada
// (junto a las estrellas), la ficha y la historia de Los Mochis. Lee de los ajustes de su sección: «shark_video» (sin
// él no sale), «shark_text», «shark_logo», «shark_popup_title», «shark_image», «shark_alt» y «shark_close».

import Image from "next/image";
import { texto, type Ajustes } from "@/lib/contenido";
import { tx } from "../landing/datos";
import { VentanaSharkTank } from "../landing/VentanaSharkTank";

export function SelloSharkC({ a, cerrar = "Seguir viendo la página", className = "" }: { a: Ajustes; cerrar?: string; className?: string }) {
  const video = texto(a, "shark_video");
  if (!video) return null;
  const logo = texto(a, "shark_logo");
  const etiqueta = tx(a, "shark_text", "Así como lo vio en Shark Tank México");
  return (
    <VentanaSharkTank
      className={`inline-flex min-h-11 cursor-pointer items-center gap-2 text-left text-[16px] leading-tight font-bold text-(--c-tinta) ${className}`}
      etiqueta={etiqueta}
      titulo={tx(a, "shark_popup_title", "Shark Tank México")}
      foto={texto(a, "shark_image") || undefined}
      alt={texto(a, "shark_alt") || undefined}
      video={video}
      cerrar={tx(a, "shark_close", cerrar)}
    >
      {logo && (
        <span className="flex h-8 w-11 shrink-0 items-center justify-center">
          <Image src={logo} alt="" width={160} height={128} className="h-full w-auto object-contain" />
        </span>
      )}
      <span className="underline decoration-boton decoration-[3px] underline-offset-4">{etiqueta}</span>
    </VentanaSharkTank>
  );
}
