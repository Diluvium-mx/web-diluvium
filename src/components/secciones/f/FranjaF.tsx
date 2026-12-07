// Sección «f-franja»: «¿Tienes un negocio? También lo instalamos ahí» de Bebbia (docs/estudio-bebbia.md › 13), una
// franja azul marino a todo lo ancho con ícono, título, una línea y un botón con borde blanco.

import type { PropsSeccion } from "../registro";
import { texto } from "@/lib/contenido";
import { tx } from "../landing/datos";
import { IconoF, rellenarF, soloOtroProducto } from "./comun";

export function FranjaF({ seccion, producto }: PropsSeccion) {
  const a = seccion.ajustes;
  if (soloOtroProducto(a, producto)) return null;
  return (
    <section data-seccion={seccion.tipo} className="bg-[#0b2545] text-white">
      <div className="marco-version flex flex-col gap-4 py-7 sm:flex-row sm:items-center sm:gap-5">
        <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-[#9fd0ff]">
          <IconoF nombre={texto(a, "icon") || "medida"} className="size-6" />
        </span>
        <div className="flex-1">
          <h2 className="m-0 font-titulo text-[21px] leading-tight font-black">{rellenarF(texto(a, "heading"))}</h2>
          {texto(a, "text") && <p className="m-0 mt-1 text-[16px] text-white/80">{rellenarF(texto(a, "text"))}</p>}
        </div>
        {texto(a, "button_text") && (
          <a href={tx(a, "button_link", "/products/compuerta-anti-inundaciones-hecha-a-la-medida")} className="inline-flex min-h-12 shrink-0 items-center justify-center rounded-full border-2 border-white/80 px-6 font-titulo text-[16px] font-bold text-white no-underline hover:bg-white hover:text-[#0b2545]">
            {texto(a, "button_text")}
          </a>
        )}
      </div>
    </section>
  );
}
