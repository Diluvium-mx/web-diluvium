// Sección «f-equipo»: «Toca los puntos para conocer el equipo» y «Un servicio, todo incluido» de Bebbia
// (docs/estudio-bebbia.md › 4). A la izquierda, la foto de la compuerta con puntos que se tocan (piezas «point»: dónde
// va en la foto, en %, su nombre y su texto). A la derecha, el título, una línea y los plegables con ícono (piezas
// «feature»: ícono, título, texto y una nota azul opcional), la pastilla de la garantía y una frase en cursiva.

import type { PropsSeccion } from "../registro";
import { texto } from "@/lib/contenido";
import { marcaEditar, estiloFoto } from "@/lib/mapa";
import { tx } from "../landing/datos";
import { formato } from "../landing/formato";
import { AdornoF, claseFondoF, InsigniaF, oscuroF, rellenarF, soloOtroProducto, TituloF } from "./comun";
import { EquipoFCliente } from "./EquipoFCliente";

export function EquipoF({ seccion, producto }: PropsSeccion) {
  const a = seccion.ajustes;
  if (soloOtroProducto(a, producto)) return null;
  const t = (clave: string) => rellenarF(texto(a, clave));
  const puntos = seccion.bloques
    .filter((b) => b.tipo === "point" && texto(b.ajustes, "heading"))
    .map((b) => ({ id: b.id, x: Number(texto(b.ajustes, "x")) || 50, y: Number(texto(b.ajustes, "y")) || 50, titulo: rellenarF(texto(b.ajustes, "heading")), texto: rellenarF(texto(b.ajustes, "text")) }));
  const plegables = seccion.bloques
    .filter((b) => b.tipo === "feature" && texto(b.ajustes, "heading"))
    .map((b) => ({ id: b.id, icono: texto(b.ajustes, "icon") || "palomita", titulo: rellenarF(texto(b.ajustes, "heading")), texto: rellenarF(texto(b.ajustes, "text")), nota: rellenarF(texto(b.ajustes, "note")) }));
  const fondo = texto(a, "fondo");
  const oscuro = oscuroF(fondo);
  return (
    <section data-seccion={seccion.tipo} id={seccion.id} aria-labelledby={`titulo-${seccion.id}`} className={`${claseFondoF(fondo)} scroll-mt-28 py-14 md:py-20`}>
      <AdornoF fondo={fondo} palabra={tx(a, "watermark", "caja")} />
      <div className="marco-version grid gap-9 lg:grid-cols-2 lg:items-center lg:gap-14">
        <EquipoFCliente
          foto={texto(a, "image")}
          alt={texto(a, "alt")}
          estilo={estiloFoto(a)}
          marca={marcaEditar(seccion.id, "", "image")}
          ayuda={t("hint")}
          puntos={puntos}
        />
        <div>
          <TituloF id={`titulo-${seccion.id}`} oscuro={oscuro}>{t("heading")}</TituloF>
          {texto(a, "text") && <p className={`m-0 mt-3 text-[18px] leading-[1.55] ${oscuro ? "text-[#d3e2f7] [&_strong]:text-white" : "text-[#3b4a5e] [&_strong]:text-[#0b2545]"}`}>{formato(t("text"))}</p>}
          <div className={`mt-6 divide-y border-y ${oscuro ? "divide-white/15 border-white/15" : "divide-[#e6edf7] border-[#e6edf7]"}`}>
            {plegables.map((p) => (
              <details key={p.id} data-pieza={p.id} className="group">
                <summary className="flex min-h-16 cursor-pointer list-none items-center gap-3.5 py-3 [&::-webkit-details-marker]:hidden">
                  <InsigniaF nombre={p.icono} className="size-10" />
                  <span className={`flex-1 font-titulo text-[18px] leading-snug font-bold ${oscuro ? "text-white" : "text-[#0b2545]"}`}>{p.titulo}</span>
                  <svg viewBox="0 0 24 24" className={`size-5 shrink-0 transition-transform group-open:rotate-180 ${oscuro ? "text-[#9fd0ff]" : "text-[#5b6b80]"}`} fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
                    <path d="M6 9l6 6 6-6" />
                  </svg>
                </summary>
                <div className={`pb-4 pl-[54px] text-[17px] leading-[1.55] ${oscuro ? "text-[#d3e2f7]" : "text-[#3b4a5e]"}`}>
                  {formato(p.texto)}
                  {p.nota && <p className={`m-0 mt-2 font-titulo text-[16px] font-bold ${oscuro ? "text-[#9fd0ff]" : "text-[#155eeb]"}`}>{p.nota}</p>}
                </div>
              </details>
            ))}
          </div>
          {texto(a, "badge_heading") && (
            <div className="mt-6 inline-flex items-center gap-3 rounded-full bg-[#eef5ff] py-2 pr-5 pl-2">
              <InsigniaF nombre="garantia" className="size-10 bg-white" />
              <span className="leading-tight">
                <strong className="block font-titulo text-[16px] text-[#0b2545]">{t("badge_heading")}</strong>
                <span className="text-[15px] text-[#155eeb]">{t("badge_text")}</span>
              </span>
            </div>
          )}
          {texto(a, "quote") && <p className={`m-0 mt-6 border-l-4 pl-4 text-[17px] italic ${oscuro ? "border-white/30 text-[#c3d6f1]" : "border-[#cfe0fa] text-[#5b6b80]"}`}>{formato(t("quote"))}</p>}
        </div>
      </div>
    </section>
  );
}
