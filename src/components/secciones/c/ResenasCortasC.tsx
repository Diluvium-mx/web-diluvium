// Sección «c-resenas-cortas»: tres reseñas con foto en la portada de C (dueño, 7-dic-2026: revisión de portada y ficha;
// todas las reseñas viven en la ficha; desde el 8-dic-2026 la portada de C usa «c-resenas» con todas y esta pieza ya no la usa nadie). La calificación con cuántas reseñas hay, tres clientes reales con la foto de su
// compuerta puesta y el botón «Ver las {total} reseñas», que lleva a las reseñas de la ficha. Piezas «review»: «photo»
// es la foto de la reseña publicada (así se elige cuál sale); el nombre, las estrellas y el texto salen de la reseña tal
// como está publicada.

import Image from "next/image";
import resenas from "@contenido/resenas.json";
import type { PropsSeccion } from "../registro";
import { texto } from "@/lib/contenido";
import { calificacionTienda } from "@/components/resenas/calificaciones";
import { calificacion, textoVersion, tx } from "../landing/datos";
import { formato } from "../landing/formato";
import { BOTON_C_SEC, CalificacionC, claseFondoC, EstrellaC, Etiqueta, TITULO_C } from "./comun";

type Resena = { nombre: string; calificacion: number | string; texto: string; fotos: string[] };

export function ResenasCortasC({ seccion }: PropsSeccion) {
  const a = seccion.ajustes;
  const fondo = texto(a, "fondo") || "blanco";
  const total = String(calificacionTienda().total);
  const publicadas = resenas.pagina as Resena[];
  const elegidas = seccion.bloques
    .filter((b) => b.tipo === "review" && texto(b.ajustes, "photo"))
    .map((b) => ({ id: b.id, foto: texto(b.ajustes, "photo"), resena: publicadas.find((r) => r.fotos.includes(texto(b.ajustes, "photo"))) }))
    .filter((x): x is { id: string; foto: string; resena: Resena } => !!x.resena);
  if (!elegidas.length) return null;
  const conTotal = (t: string) => t.replace("{total}", total);
  return (
    <section data-seccion="c-resenas-cortas" aria-labelledby={`titulo-${seccion.id}`} className={`${claseFondoC(fondo)} py-8 md:py-14`}>
      <div className="marco-version">
        <Etiqueta>{formato(textoVersion(a, "subheading"))}</Etiqueta>
        <h2 id={`titulo-${seccion.id}`} className={`${TITULO_C} titulo-c`}>
          {formato(textoVersion(a, "heading"))}
        </h2>
        <div className="mt-3">
          <CalificacionC numero={calificacion()} texto={conTotal(tx(a, "rating_text", "{total} reseñas"))} grande />
        </div>
        <ul className="m-0 mt-6 grid list-none gap-4 p-0 md:grid-cols-3 md:gap-5">
          {elegidas.map(({ id, foto, resena }) => {
            const estrellas = Math.round(Number(resena.calificacion));
            return (
              <li key={id} data-pieza={id} className={`flex overflow-hidden rounded-3xl ${fondo === "blanco" ? "bg-(--c-fondo)" : "bg-white"} ring-1 ring-(--c-linea) md:flex-col`}>
                <div className="relative aspect-[3/4] w-[38%] shrink-0 self-start md:aspect-square md:w-full">
                  <Image src={foto} alt={`Foto que mandó ${resena.nombre} de su compuerta`} fill sizes="(min-width: 768px) 380px, 38vw" className="object-cover" />
                </div>
                <div className="min-w-0 p-4 md:p-5">
                  <span className="flex text-estrella" role="img" aria-label={`${estrellas} de 5 estrellas`}>
                    {Array.from({ length: estrellas }, (_, i) => (
                      <EstrellaC key={i} className="size-5" />
                    ))}
                  </span>
                  <p className="m-0 mt-2 text-[17px] leading-[1.5] text-(--c-tinta)">«{resena.texto.trim()}»</p>
                  <p className="m-0 mt-2 text-[16px] font-semibold text-(--c-suave)">{resena.nombre}</p>
                </div>
              </li>
            );
          })}
        </ul>
        <a href={texto(a, "button_link") || "/products/compuerta-anti-inundaciones#resenas"} data-evento="ver_resenas" className={`${BOTON_C_SEC} mt-6 sm:w-full md:mx-auto md:flex md:w-fit`}>
          {conTotal(tx(a, "button_text", "Ver las {total} reseñas"))} →
        </a>
      </div>
    </section>
  );
}
