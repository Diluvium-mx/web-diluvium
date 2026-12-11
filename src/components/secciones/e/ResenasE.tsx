// Sección «e-resenas»: todas las reseñas en la ficha (investigación, producto › 10). Arriba, un recuadro blanco con la
// calificación, las 5 estrellas debajo y un texto («summary_text», hoy «Más de 2,000 compuertas vendidas»; {n} = cuántas
// reseñas tiene); el dueño quitó las barras por estrella y el «Reseñas de clientes» el 1-dic-2026. Debajo, desde el
// 4-dic-2026 (dueño, «C1-P5 como A1-P4»), el sistema de reseñas de C (ListaResenasC): botones con lo que más dicen los
// clientes y cuántos lo dicen, y la lista de 5 al abrir y de 10 en 10, que se abre en grande. Los temas son piezas
// «topic» (su nombre y las palabras que lo cuentan, separadas por comas). Los colores de C se cambian por los de E con
// sus variables (PALETA_E), sin tocar la pieza de C. «min_stars» decide desde cuántas estrellas entran (1 = todas). Las
// piezas «hidden_review» (nombre y texto como aparecen) sacan una reseña en particular (el dueño quitó la de 1 estrella
// de la XXL el 1-dic-2026); la calificación sigue contando todas las publicadas, igual que la tienda. Con
// «product_filter» (p. ej. la XXL), solo las de ese producto. En la portada (dueño, 4-dic-2026) va este mismo bloque
// entero, sin mandar a la ficha, y termina con la pregunta para la parte siguiente («bridge»). Desde el 7-dic-2026
// (dueño) la portada abre con 3 («open_count») y el botón «Ver más reseñas» («first_button»); al tocarlo siguen
// apareciendo ahí mismo de 10 en 10. Regla del dueño (9-dic-2026): nunca la cifra exacta de reseñas, ni en botones ni
// en el visor ni en los filtros; si hace falta, «más de 200 reseñas». Desde el 9-dic-2026 (dueño, S8 de docs/cro.md),
// si la sección trae piezas «video», debajo de la calificación corren los videos de clientes (cd/CarruselVideosCD).
// Dueño, 11-dic-2026 (las 3 versiones): sin «topics_text», los temas van deslizándose justo debajo de la calificación,
// sin el título «Lo que más dicen»; en la ficha las reseñas van justo después de la caja de compra.

import type { CSSProperties } from "react";
import type { PropsSeccion } from "../registro";
import { texto } from "@/lib/contenido";
import { calificacion, textoVersion, tx } from "../landing/datos";
import { formatoE as formato } from "./formatoE";
import { ListaResenasC } from "../c/ListaResenasC";
import { CarruselVideosCD } from "../cd/CarruselVideosCD";
import { claseFondoE, EstrellasE, Puente, RESENAS, rellenarE, TituloE } from "./comun";

/** Los colores de E (los de D) para las piezas de C, que leen sus variables --c-…. */
export const PALETA_E = {
  "--c-tinta": "#0b2545",
  "--c-titulo": "#0b2545",
  "--c-texto": "#1f2a37",
  "--c-suave": "#4a5a6c",
  "--c-acento": "#0b2545",
  "--c-fondo": "#f4f6f8",
  "--c-linea": "#dde2e8",
  "--c-linea-media": "#c9d1db",
} as CSSProperties;

const sinAcentos = (t: string) => t.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

export function ResenasE({ seccion }: PropsSeccion) {
  const a = seccion.ajustes;
  const t = (clave: string) => rellenarE(texto(a, clave));
  const filtro = texto(a, "product_filter");
  const minimo = typeof a.min_stars === "number" ? a.min_stars : 1;
  const todas = RESENAS.filter((r) => !filtro || r.producto?.url === filtro);
  if (!todas.length) return null;
  const ocultas = seccion.bloques
    .filter((b) => b.tipo === "hidden_review" && texto(b.ajustes, "name"))
    .map((b) => ({ nombre: texto(b.ajustes, "name").trim(), texto: texto(b.ajustes, "text").trim() }));
  const oculta = (r: (typeof todas)[number]) =>
    ocultas.some((o) => o.nombre === r.nombre.trim() && (!o.texto || o.texto === r.texto.trim()));
  const temas = seccion.bloques
    .filter((b) => b.tipo === "topic" && texto(b.ajustes, "text"))
    .map((b) => ({ id: b.id, nombre: textoVersion(b.ajustes, "text"), palabras: sinAcentos(texto(b.ajustes, "words")).split(",").map((p) => p.trim()).filter(Boolean) }));
  const lista = todas
    .filter((r) => Number(r.calificacion) >= minimo && !oculta(r))
    .map((r, i) => {
      const limpio = sinAcentos(r.texto);
      return {
        id: `e-resena-${i}`,
        nombre: r.nombre,
        texto: r.texto.trim(),
        estrellas: Number(r.calificacion),
        foto: r.fotos[0] ?? "",
        fotos: r.fotos,
        temas: temas.filter((x) => x.palabras.some((p) => limpio.includes(p))).map((x) => x.id),
      };
    });
  const numero = filtro ? (Math.round((todas.reduce((s, r) => s + Number(r.calificacion), 0) / todas.length) * 10) / 10).toFixed(1) : calificacion();
  const videos = seccion.bloques
    .filter((b) => b.tipo === "video" && texto(b.ajustes, "video"))
    .map((b) => ({ id: b.id, video: texto(b.ajustes, "video"), poster: texto(b.ajustes, "poster"), duracion: texto(b.ajustes, "duration") }));
  return (
    <section data-seccion={seccion.tipo} id="resenas" aria-labelledby={`titulo-${seccion.id}`} className={`${claseFondoE(texto(a, "fondo") || "blanco")} py-12 md:py-20`}>
      <div className="marco-version max-w-[1040px]">
        <TituloE id={`titulo-${seccion.id}`}>{formato(t("heading"))}</TituloE>
        <div className="mt-6 rounded-xl border-2 border-[#dde2e8] bg-white px-5 py-6 text-center md:max-w-[440px]">
          <p className="m-0 font-titulo text-[56px] leading-none font-bold text-[#0b2545]">
            {numero}
            <span className="sr-only"> de 5 estrellas</span>
          </p>
          <div className="mt-3 flex justify-center" aria-hidden="true">
            <EstrellasE n={5} className="size-7" />
          </div>
          {texto(a, "summary_text") && (
            <p className="m-0 mt-3 text-[19px] leading-snug font-semibold text-[#0b2545]">{formato(rellenarE(texto(a, "summary_text").replace("{n}", String(todas.length))))}</p>
          )}
        </div>
        {videos.length > 0 && (
          <div className="mt-8">
            <CarruselVideosCD videos={videos} claseFlecha="bg-white text-[#0b2545] ring-2 ring-[#dde2e8]" claseVideo="rounded-xl" />
          </div>
        )}
        {lista.length > 0 && (
          <div className={texto(a, "topics_text") ? "mt-6" : "mt-4"} style={PALETA_E}>
            <ListaResenasC
              resenas={lista}
              temas={temas.map(({ id, nombre }) => ({ id, nombre }))}
              alAbrir={typeof a.open_count === "number" && a.open_count > 0 ? a.open_count : undefined}
              primerBoton={texto(a, "first_button") ? textoVersion(a, "first_button") : undefined}
              sinTituloTemas={!texto(a, "topics_text")}
              textos={{
                temas: texto(a, "topics_text"),
                todas: tx(a, "all_text", "Todas"),
                verMas: tx(a, "more_button", "Ver más reseñas"),
                leer: tx(a, "read_more_text", "Ver más"),
                resena: tx(a, "viewer_title", "Reseña {n}"),
                anterior: tx(a, "prev_button", "Anterior"),
                siguiente: tx(a, "next_button", "Siguiente"),
                cerrar: tx(a, "close_text", "Cerrar"),
              }}
            />
          </div>
        )}
        {texto(a, "bridge") && <Puente>{formato(t("bridge"))}</Puente>}
      </div>
    </section>
  );
}
