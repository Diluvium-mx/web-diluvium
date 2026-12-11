// Sección «c-resenas» (25-nov-2026, propuesta R2 «Reseñas por tema»; tres a la vez no servía: hay más de 230). La
// calificación grande arriba con «más de 200 reseñas», botones con lo que más dicen los clientes («Fácil de
// poner»), y la lista: al tocar un tema salen esas reseñas, de 10 en 10, con su foto si la mandaron.
// Los temas son piezas «topic»: su nombre y las palabras que lo cuentan (separadas por comas; sin acentos ni
// mayúsculas), así se cambian en el editor. Todas las reseñas publicadas de 2 estrellas o más; con «product_filter»,
// solo las de ese producto (la XXL, las hechas a la medida). Las que traen foto van primero (dueño, 9-dic-2026).
// Con «show_bars» (dueño, 7-dic-2026: ficha de C), junto a la calificación van las barras de cuántas reseñas tiene cada
// número de estrellas, contando todas las publicadas (también las de 1 estrella), sin el número de cada una (dueño,
// 9-dic-2026: nunca la cifra exacta de reseñas; arriba siempre «más de 200 reseñas»).
// Con piezas «video» (dueño, 9-dic-2026, revisión de ventas: A1-I8 y A1-I9 juntos en la portada), debajo de
// la calificación corren los videos de clientes (TestimoniosVideosC). Los logos pasaron a la primera pantalla (9-dic-2026).
// Dueño, 11-dic-2026: con «show_count», debajo de «Ver más reseñas» va «17 de 237» en letra chica; con
// «hide_topics_title», los temas van sin «Lo que más dicen», justo debajo de la calificación.

import resenas from "@contenido/resenas.json";
import type { PropsSeccion } from "../registro";
import { texto } from "@/lib/contenido";
import { calificacion, textoVersion, tx } from "../landing/datos";
import { formato } from "../landing/formato";
import { claseFondoC, EstrellaC, Etiqueta, TITULO_C } from "./comun";
import { ListaResenasC } from "./ListaResenasC";
import { TestimoniosVideosC } from "./TestimoniosVideosC";

type Resena = { nombre: string; calificacion: number | string; texto: string; fotos: string[]; producto?: { url?: string } | null };

const MINIMO_ESTRELLAS = 2;
/** Interruptor de la plantilla: el administrador lo guarda como texto («true»). */
const si = (v: unknown) => v === true || v === "true";
const sinAcentos = (t: string) => t.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

export function ResenasC({ seccion }: PropsSeccion) {
  const a = seccion.ajustes;
  const fondo = texto(a, "fondo") || "claro";
  const filtro = texto(a, "product_filter");
  const temas = seccion.bloques
    .filter((b) => b.tipo === "topic" && texto(b.ajustes, "text"))
    .map((b) => ({ id: b.id, nombre: textoVersion(b.ajustes, "text"), palabras: sinAcentos(texto(b.ajustes, "words")).split(",").map((p) => p.trim()).filter(Boolean) }));
  const todas = (resenas.pagina as Resena[]).filter((r) => !filtro || r.producto?.url === filtro);
  const barras = a.show_bars === true;
  const lista = todas
    .filter((r) => Number(r.calificacion) >= MINIMO_ESTRELLAS)
    .map((r, i) => {
      const t = sinAcentos(r.texto);
      return {
        id: `c-resena-${i}`,
        nombre: r.nombre,
        texto: r.texto.trim(),
        estrellas: Number(r.calificacion),
        foto: r.fotos[0] ?? "",
        fotos: r.fotos,
        temas: temas.filter((x) => x.palabras.some((p) => t.includes(p))).map((x) => x.id),
      };
    })
    // Dueño, 9-dic-2026: primero todas las que traen foto y al final las de puro texto (cada grupo en su orden).
    .sort((x, y) => Number(!x.foto) - Number(!y.foto));
  if (!lista.length) return null;
  const videos = seccion.bloques.filter((b) => b.tipo === "video" && texto(b.ajustes, "video"));
  return (
    <section data-seccion="c-resenas" id="resenas" aria-labelledby={`titulo-${seccion.id}`} className={`${claseFondoC(fondo)} py-8 md:py-14`}>
      <div className="marco-version">
        <Etiqueta>{formato(textoVersion(a, "subheading"))}</Etiqueta>
        <h2 id={`titulo-${seccion.id}`} className={`${TITULO_C} titulo-c`}>
          {formato(textoVersion(a, "heading"))}
        </h2>
        <div className={barras ? "mt-4 grid gap-5 md:grid-cols-[auto_minmax(0,26rem)] md:items-center md:gap-12" : ""}>
          <p className={`m-0 flex flex-wrap items-center gap-x-3 gap-y-1 text-(--c-tinta) ${barras ? "" : "mt-4"}`}>
            <span className="font-titulo text-[48px] leading-none font-semibold">{calificacion()}</span>
            <span className="flex text-estrella" role="img" aria-label={`${calificacion()} de 5 estrellas`}>
              {[0, 1, 2, 3, 4].map((i) => (
                <EstrellaC key={i} className="size-7" />
              ))}
            </span>
            <span className="w-full text-[18px] text-(--c-suave)">{tx(a, "rating_text", "más de 200 reseñas").replace("{total}", String(barras ? todas.length : lista.length))}</span>
          </p>
          {barras && (
            <ul className="m-0 grid list-none gap-2 p-0" aria-label={tx(a, "bars_label", "Reseñas por número de estrellas")}>
              {[5, 4, 3, 2, 1].map((n) => {
                const cuantas = todas.filter((r) => Math.round(Number(r.calificacion)) === n).length;
                return (
                  <li key={n} className="grid grid-cols-[3.2rem_minmax(0,1fr)] items-center gap-3 text-[17px] text-(--c-tinta)">
                    <span className="flex items-center gap-1 font-semibold">
                      {n}
                      <EstrellaC className="size-4.5 text-estrella" />
                    </span>
                    <span className="h-3 overflow-hidden rounded-full bg-(--c-linea)" aria-hidden="true">
                      <span className="block h-full rounded-full bg-estrella" style={{ width: `${todas.length ? (cuantas / todas.length) * 100 : 0}%` }} />
                    </span>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
        {videos.length > 0 && (
          <TestimoniosVideosC
            videos={videos.map((b) => ({ id: b.id, video: texto(b.ajustes, "video"), poster: texto(b.ajustes, "poster"), duracion: texto(b.ajustes, "duration") }))}
          />
        )}
        <div className={si(a.hide_topics_title) ? "mt-4" : "mt-6"}>
          <ListaResenasC
            resenas={lista}
            temas={temas.map(({ id, nombre }) => ({ id, nombre }))}
            haciaAbajo
            botonFino
            contador={si(a.show_count)}
            sinTituloTemas={si(a.hide_topics_title)}
            textos={{
              temas: tx(a, "topics_text", "Lo que más dicen"),
              todas: tx(a, "all_text", "Todas"),
              verMas: tx(a, "more_button", "Ver 10 reseñas más"),
              leer: tx(a, "read_more_text", "Ver más"),
              resena: tx(a, "viewer_title", "Reseña {n}"),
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
