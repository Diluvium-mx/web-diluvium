// Sección «d-resenas»: todas las reseñas publicadas (de 2 estrellas para arriba, como en B). Arriba el recuadro azul con
// el número, las estrellas y cuántas hay. Desde el 4-dic-2026 (dueño: «que en E y D quede el mismo que C», en lugar del
// mazo de páginas ResenasDCliente) va el sistema de reseñas de C (ListaResenasC): botones con lo que más dicen los
// clientes y cuántos lo dicen (piezas «topic»: nombre y palabras que lo cuentan, separadas por comas) y la lista de 5
// al abrir y de 10 en 10, que se abre en grande. Los colores de C se cambian por los de D con sus variables
// (PALETA_D), sin tocar la pieza de C. Con «product_filter» (p. ej. la XXL), solo las de ese producto, y el número de
// arriba es el de esas reseñas; sin filtro, el de la tienda.
//
// Revisión del 7-dic-2026 (la portada cuenta la historia, la ficha ayuda a decidir): con piezas «featured» (la foto de
// una reseña publicada) la parte sale corta, como en la portada: solo esas reseñas con su foto y el botón «Ver las {n}
// reseñas», que lleva a todas en la ficha («all_link»). Con «show_bars» (la ficha) van las barras de estrellas bajo el
// recuadro azul, en porcentaje de todas las reseñas publicadas.
//
// Rediseño del 8-dic-2026 (dueño: «todas las reseñas siempre tienen que estar ahí», en la portada, plegadas): con
// «compact» salen primero 3 reseñas cortas con foto y el botón abre las demás ahí mismo, de 10 en 10
// (ResenasCortasDCliente). Arriba, en una sola línea, el número, las estrellas y cuántas hay.

// 9-dic-2026 (dueño, S8 de docs/cro.md): con piezas «video» (video, poster, duration) corren arriba de las reseñas los
// videos de clientes (pieza compartida cd/CarruselVideosCD), con las flechas y esquinas de B.
//
// 11-dic-2026 (dueño, en las tres versiones): en las fichas las reseñas van justo después de la caja de compra, sin
// barras de estrellas, y con «hide_topics_title» los temas corren sin el título «Lo que más dicen», justo debajo de
// la calificación. En la compuerta, debajo del número va «más de 2,000 compuertas vendidas» («total_text», dueño 11-dic-2026), y el botón dice «Ver más reseñas», sin contador.

import resenas from "@contenido/resenas.json";
import { CarruselVideosCD } from "../cd/CarruselVideosCD";
import type { PropsSeccion } from "../registro";
import { texto } from "@/lib/contenido";
import { marcaEditar } from "@/lib/mapa";
import { calificacion, textoVersion, tx } from "../landing/datos";
import { formato } from "../landing/formato";
import type { CSSProperties } from "react";
import { ListaResenasC } from "../c/ListaResenasC";
import Image from "next/image";
import { BOTON_D_MARINO, EstrellaD, TARJETA_D, TituloD } from "./comun";
import { ResenasCortasDCliente } from "./ResenasCortasDCliente";
import { AdornoD, fondoD } from "./fondos";

type Resena = { nombre: string; calificacion: number | string; texto: string; fotos: string[]; producto?: { url?: string } | null };

const MINIMO_ESTRELLAS = 2;
/** Interruptor de la plantilla: el administrador lo guarda como texto («true»). */
const si = (v: unknown) => v === true || v === "true";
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
  const videos = seccion.bloques
    .filter((b) => b.tipo === "video" && texto(b.ajustes, "video"))
    .map((b) => ({ id: b.id, video: texto(b.ajustes, "video"), poster: texto(b.ajustes, "poster"), duracion: texto(b.ajustes, "duration") }));
  const carrusel = videos.length > 0 && (
    <CarruselVideosCD videos={videos} claseFlecha="bg-[#0b2545] text-white ring-2 ring-white shadow-[0_8px_20px_-8px_rgba(11,37,69,0.6)]" claseVideo="rounded-xl" />
  );
  // Las reseñas escogidas (piezas «featured»), en el orden de la plantilla.
  const escogidas = seccion.bloques
    .filter((b) => b.tipo === "featured" && texto(b.ajustes, "photo"))
    .map((b) => ({ id: b.id, r: lista.find((r) => r.fotos.includes(texto(b.ajustes, "photo"))) }))
    .filter((x): x is { id: string; r: (typeof lista)[number] } => Boolean(x.r));
  // Barras de estrellas: porcentaje de cada calificación entre todas las publicadas (también las de 1 estrella).
  const publicadas = (resenas.pagina as Resena[]).filter((r) => !filtro || r.producto?.url === filtro);
  const barras = a.show_bars === true && publicadas.length ? [5, 4, 3, 2, 1].map((e) => ({ e, pct: Math.round((publicadas.filter((r) => Number(r.calificacion) === e).length / publicadas.length) * 100) })) : [];
  // Nunca la cifra exacta (dueño, 9-dic-2026): con 200 o más, «más de 200 reseñas» («total_text»); con menos (los
  // productos con pocas reseñas), solo las estrellas.
  const total = lista.length >= 200 ? tx(a, "total_text", "más de 200 reseñas") : "";
  const numero = filtro ? (Math.round((lista.reduce((s, r) => s + r.estrellas, 0) / lista.length) * 10) / 10).toFixed(1) : calificacion();
  if (a.compact === true) {
    // Primero 3 con foto y 5 estrellas; luego todas las demás en su orden.
    const primeras = lista.filter((r) => r.foto && r.estrellas === 5).slice(0, 3);
    const orden = [...primeras, ...lista.filter((r) => !primeras.includes(r))];
    return (
      <section data-seccion="d-resenas" id="resenas" aria-labelledby={`titulo-${seccion.id}`} className={`${fondoD(texto(a, "fondo") || "blanco")} py-10 md:py-14`}>
        <AdornoD a={a} />
        <div className="marco-version max-w-[1100px]">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <TituloD id={`titulo-${seccion.id}`}>{formato(textoVersion(a, "heading"))}</TituloD>
            <p className="m-0 flex shrink-0 items-center gap-3 text-[#0b2545]">
              <span className="font-titulo text-[44px] leading-none font-extrabold">{numero}</span>
              <span>
                <span className="flex text-estrella" role="img" aria-label={`${numero} de 5 estrellas`}>
                  {[0, 1, 2, 3, 4].map((i) => (
                    <EstrellaD key={i} className="size-6" />
                  ))}
                </span>
                {total && <span className="block text-[17px] font-semibold">{total}</span>}
              </span>
            </p>
          </div>
          {texto(a, "text") && <p className="m-0 mt-4 text-[18px] leading-[1.6]">{formato(textoVersion(a, "text"))}</p>}
          {carrusel}
          <div className="mt-6">
            <ResenasCortasDCliente
              resenas={orden.map(({ id, nombre, texto: t, estrellas, foto }) => ({ id, nombre, texto: t, estrellas, foto }))}
              textos={{
                verTodas: tx(a, "more_button", "Ver más reseñas"),
                verMas: tx(a, "next_button", "Ver más reseñas"),
                viendo: texto(a, "viewing_text") ? textoVersion(a, "viewing_text") : "",
                cerrar: tx(a, "close_text", "Cerrar las reseñas"),
                leer: tx(a, "read_more_text", "Leer completa"),
                leerMenos: tx(a, "read_less_text", "Leer menos"),
              }}
            />
          </div>
        </div>
      </section>
    );
  }
  return (
    <section data-seccion="d-resenas" id="resenas" aria-labelledby={`titulo-${seccion.id}`} className={`${fondoD(texto(a, "fondo") || "blanco")} py-8 md:py-12`}>
      <AdornoD a={a} />
      <div className="marco-version max-w-[1040px]">
        <TituloD id={`titulo-${seccion.id}`}>{formato(textoVersion(a, "heading"))}</TituloD>
        {texto(a, "text") && <p className="m-0 mt-4 text-[18px] leading-[1.6]">{formato(textoVersion(a, "text"))}</p>}
        <div className="mt-7 flex items-center gap-5 rounded-xl bg-[#0b2545] p-5 text-white md:max-w-[480px]">
          <span className="font-titulo text-[56px] leading-none font-bold">{numero}</span>
          <div>
            <span className="flex text-estrella" role="img" aria-label={`${numero} de 5 estrellas`}>
              {[0, 1, 2, 3, 4].map((i) => (
                <EstrellaD key={i} className="size-7" />
              ))}
            </span>
            {total && <p className="m-0 mt-1 text-[17px]">{total}</p>}
          </div>
        </div>
        {barras.length > 0 && (
          <ul className="m-0 mt-4 grid list-none gap-2 p-0 md:max-w-[480px]" aria-label={tx(a, "bars_label", "Cuántas reseñas hay de cada calificación")}>
            {barras.map(({ e, pct }) => (
              <li key={e} className="flex items-center gap-3 text-[17px] font-semibold text-[#0b2545]">
                <span className="flex w-10 shrink-0 items-center gap-1">
                  {e}
                  <EstrellaD className="size-4 text-estrella" />
                </span>
                <span className="h-3 flex-1 overflow-hidden rounded-full bg-[#dde2e8]">
                  <span className="block h-full rounded-full bg-estrella" style={{ width: `${pct}%` }} />
                </span>
                <span className="w-12 shrink-0 text-right text-[#4a5568]">{pct}%</span>
              </li>
            ))}
          </ul>
        )}
        {escogidas.length > 0 ? (
          <>
            <ul className="m-0 mt-6 grid list-none gap-4 p-0 md:grid-cols-3">
              {escogidas.map(({ id, r }) => (
                <li key={id} data-pieza={id} className={`${TARJETA_D} overflow-hidden`}>
                  <div className="relative aspect-[4/3] bg-[#dde2e8]">
                    <Image src={r.foto} alt={`Foto de ${r.nombre} con su compuerta Diluvium`} fill sizes="(min-width: 768px) 330px, calc(100vw - 32px)" className="object-cover" {...marcaEditar(seccion.id, id, "photo")} />
                  </div>
                  <div className="p-5">
                    <span className="flex text-estrella" role="img" aria-label={`${r.estrellas} de 5 estrellas`}>
                      {Array.from({ length: r.estrellas }, (_, i) => (
                        <EstrellaD key={i} />
                      ))}
                    </span>
                    <p className="m-0 mt-2 text-[18px] leading-[1.55]">«{r.texto}»</p>
                    <p className="m-0 mt-2 font-titulo text-[17px] font-semibold text-[#0b2545]">{r.nombre}</p>
                  </div>
                </li>
              ))}
            </ul>
            {texto(a, "all_button") && (
              <div className="mt-7 text-center">
                <a href={tx(a, "all_link", "/products/compuerta-anti-inundaciones#resenas")} data-evento="ver_resenas" className={BOTON_D_MARINO}>
                  {tx(a, "all_button", "Ver todas las reseñas")}
                </a>
              </div>
            )}
          </>
        ) : (
        <div className={si(a.hide_topics_title) ? "mt-4" : "mt-6"} style={PALETA_D}>
          <ListaResenasC
            resenas={lista}
            temas={temas.map(({ id, nombre }) => ({ id, nombre }))}
            sinTituloTemas={si(a.hide_topics_title)}
            textos={{
              temas: tx(a, "topics_text", "Lo que más dicen"),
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
      </div>
    </section>
  );
}
