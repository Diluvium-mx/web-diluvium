// Sección «d-resenas»: todas las reseñas publicadas (de 2 estrellas para arriba, como en B). Arriba el recuadro azul con
// el número, las estrellas y cuántas hay. Desde el 4-dic-2026 (dueño: «que en E y D quede el mismo que C», en lugar del
// mazo de páginas ResenasDCliente) va el sistema de reseñas de C (ListaResenasC): botones con lo que más dicen los
// clientes y cuántos lo dicen (piezas «topic»: nombre y palabras que lo cuentan, separadas por comas) y la lista de 5
// al abrir y de 10 en 10, que se abre en grande. Los colores de C se cambian por los de D con sus variables
// (PALETA_D), sin tocar la pieza de C. Con «product_filter» (p. ej. la XXL), solo las de ese producto, y el número de
// arriba es el de esas reseñas; sin filtro, el de la tienda.

import resenas from "@contenido/resenas.json";
import type { PropsSeccion } from "../registro";
import { texto } from "@/lib/contenido";
import { calificacion, textoVersion, tx } from "../landing/datos";
import { formato } from "../landing/formato";
import type { CSSProperties } from "react";
import { ListaResenasC } from "../c/ListaResenasC";
import { claseFondoD, EstrellaD, EtiquetaD, TituloD } from "./comun";

type Resena = { nombre: string; calificacion: number | string; texto: string; fotos: string[]; producto?: { url?: string } | null };

const MINIMO_ESTRELLAS = 2;
const sinAcentos = (t: string) => t.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

/** Los colores de D para las piezas de C, que leen sus variables --c-…. */
const PALETA_D = {
  "--c-tinta": "#0b2545",
  "--c-titulo": "#0b2545",
  "--c-texto": "#1f2a37",
  "--c-suave": "#4a5a6c",
  "--c-acento": "#0b2545",
  "--c-fondo": "#f4f6f8",
  "--c-linea": "#dde2e8",
  "--c-linea-media": "#c9d1db",
} as CSSProperties;

export function ResenasD({ seccion }: PropsSeccion) {
  const a = seccion.ajustes;
  const filtro = texto(a, "product_filter");
  const temas = seccion.bloques
    .filter((b) => b.tipo === "topic" && texto(b.ajustes, "text"))
    .map((b) => ({ id: b.id, nombre: textoVersion(b.ajustes, "text"), palabras: sinAcentos(texto(b.ajustes, "words")).split(",").map((p) => p.trim()).filter(Boolean) }));
  const lista = (resenas.pagina as Resena[])
    .filter((r) => Number(r.calificacion) >= MINIMO_ESTRELLAS && (!filtro || r.producto?.url === filtro))
    .map((r, i) => {
      const limpio = sinAcentos(r.texto);
      return {
        id: `d-resena-${i}`,
        nombre: r.nombre,
        texto: r.texto.trim(),
        estrellas: Number(r.calificacion),
        foto: r.fotos[0] ?? "",
        fotos: r.fotos,
        temas: temas.filter((x) => x.palabras.some((p) => limpio.includes(p))).map((x) => x.id),
      };
    });
  if (!lista.length) return null;
  const numero = filtro ? (Math.round((lista.reduce((s, r) => s + r.estrellas, 0) / lista.length) * 10) / 10).toFixed(1) : calificacion();
  return (
    <section data-seccion="d-resenas" id="resenas" aria-labelledby={`titulo-${seccion.id}`} className={`${claseFondoD(texto(a, "fondo") || "blanco")} py-12 md:py-20`}>
      <div className="marco-version max-w-[1040px]">
        <EtiquetaD>{formato(textoVersion(a, "subheading"))}</EtiquetaD>
        <TituloD id={`titulo-${seccion.id}`} raya={a.title_line !== false}>{formato(textoVersion(a, "heading"))}</TituloD>
        {texto(a, "text") && <p className="m-0 mt-4 text-[18px] leading-[1.6]">{formato(textoVersion(a, "text"))}</p>}
        <div className="mt-7 flex items-center gap-5 rounded-xl bg-[#0b2545] p-5 text-white md:max-w-[480px]">
          <span className="font-titulo text-[56px] leading-none font-bold">{numero}</span>
          <div>
            <span className="flex text-estrella" role="img" aria-label={`${numero} de 5 estrellas`}>
              {[0, 1, 2, 3, 4].map((i) => (
                <EstrellaD key={i} className="size-7" />
              ))}
            </span>
            <p className="m-0 mt-1 text-[17px]">{tx(a, "total_text", "{n} reseñas publicadas").replace("{n}", String(lista.length))}</p>
          </div>
        </div>
        <div className="mt-6" style={PALETA_D}>
          <ListaResenasC
            resenas={lista}
            temas={temas.map(({ id, nombre }) => ({ id, nombre }))}
            textos={{
              temas: tx(a, "topics_text", "Lo que más dicen"),
              todas: tx(a, "all_text", "Todas"),
              verMas: tx(a, "more_button", "Ver 10 reseñas más de {n}"),
              leer: tx(a, "read_more_text", "Ver más"),
              resena: tx(a, "viewer_title", "Reseña {n} de {total}"),
              anterior: tx(a, "prev_button", "Anterior"),
              siguiente: tx(a, "next_button", "Siguiente"),
              cerrar: tx(a, "close_text", "Cerrar"),
            }}
          />
        </div>
      </div>
    </section>
  );
}
