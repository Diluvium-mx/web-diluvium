// Tips de prevención del blog, hasta abajo de la portada (dueño, 9-dic-2026, docs/cro.md › S10). Pieza compartida de
// A, B y C: cada versión la coloca al final de su portada con su estilo («c» o «d» de estilo.tsx).
// Toma sola los artículos de contenido/blog.json: las 3 notas más nuevas (por fecha de publicación), así los que
// escriba el chat «Web – Blog» salen aquí sin tocar código. Cada tarjeta lleva solo foto, título y botón al artículo
// (sin fecha ni resumen) y al final «Ver todos los consejos» al blog.
// Para Google y los chats de IA (docs/seo-y-chats-ia.md): título h2 con la idea («consejos para proteger su casa de
// inundaciones»), cada nota con su h3, enlaces de verdad (<a href>, no botones) y el texto de la foto del artículo.
// No es un tipo de sección nuevo: no agrega campos al administrador. El título y los botones van fijos aquí.

import type { ReactNode } from "react";
import Image from "next/image";
import { articulosBlog } from "../Articulo";
import { Raya, claseFondo, ESTILOS, Flecha, type Estilo } from "./estilo";

type Props = {
  estilo: Estilo;
  /** Fondo de la parte, como en claseFondo (C: «claro», «blanco»; D: «blanco», «gris»). */
  fondo?: string;
  titulo?: ReactNode;
  /** Rayita bajo el título (la versión C la esconde). */
  raya?: boolean;
  cuantos?: number;
  /** A (dueño, 10-dic-2026): «Ver todos los consejos» solo abajo de las tarjetas, centrado, con el mismo botón
   *  fino de «Ver 10 reseñas más» (ListaResenasC › botonFino). Sin él, cada versión sigue como estaba. */
  botonFino?: boolean;
};

const BOTON_FINO =
  "inline-flex min-h-11 cursor-pointer items-center justify-center gap-1.5 rounded-full border-[1.5px] border-(--c-tinta)/35 bg-white px-5 font-titulo text-[16px] font-medium text-(--c-tinta) shadow-[0_6px_16px_-10px_rgba(15,39,71,0.5)] transition-colors hover:border-(--c-tinta) hover:bg-(--c-tinta) hover:text-white";

export const TITULO_TIPS = "Consejos para proteger su casa de las inundaciones";

export function TipsBlogCD({ estilo, fondo, titulo = TITULO_TIPS, raya = true, cuantos = 3, botonFino = false }: Props) {
  const e = ESTILOS[estilo];
  const notas = [...articulosBlog()].sort((x, y) => (y.publicado || "").localeCompare(x.publicado || "")).slice(0, cuantos);
  if (!notas.length) return null;
  return (
    <section data-seccion="tips-blog" aria-labelledby="titulo-tips-blog" className={`${claseFondo(estilo, fondo)} ${e.seccion}`}>
      <div className="marco-version">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
          <div>
            <h2 id="titulo-tips-blog" className={`${e.h2} max-w-[40rem]`}>
              {titulo}
            </h2>
            {raya && <Raya estilo={estilo} />}
          </div>
          {/* Enlace normal y no <Link>: EnlacesVersion le coloca la dirección de la versión. */}
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
          {!botonFino && <a href="/blogs/blog" className={`hidden min-h-12 items-center gap-1.5 text-[18px] md:inline-flex ${e.enlace}`} data-evento="ver_blog">
            Ver todos los consejos
            <Flecha />
          </a>}
        </div>
        <ul className="m-0 grid list-none gap-6 p-0 md:grid-cols-3">
          {notas.map((art) => (
            <li key={art.slug} className="flex">
              <a href={art.url} className={`group flex w-full flex-col overflow-hidden text-(--c-tinta) ${e.tarjeta}`} data-evento="abre_articulo">
                {art.imagen?.src && (
                  <div className="relative aspect-[16/9] shrink-0 overflow-hidden bg-(--c-fondo)">
                    <Image
                      src={art.imagen.src}
                      alt={art.imagen.alt || art.titulo}
                      fill
                      sizes="(min-width: 768px) 33vw, calc(100vw - 32px)"
                      className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                )}
                <div className="flex flex-1 flex-col p-5 md:p-6">
                  <h3 className={`m-0 font-titulo text-[22px] leading-tight font-semibold md:text-[24px] ${e.fuerte}`}>{art.titulo}</h3>
                  <span className={`mt-auto inline-flex min-h-12 items-center gap-1.5 pt-4 text-[18px] ${e.enlace}`}>
                    Leer el consejo
                    <Flecha />
                  </span>
                </div>
              </a>
            </li>
          ))}
        </ul>
        {botonFino ? (
          <div className="mt-6 flex justify-center">
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
            <a href="/blogs/blog" className={BOTON_FINO} data-evento="ver_blog">
              Ver todos los consejos
              <svg viewBox="0 0 24 24" className="size-[18px]" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
                <path d="M9 6l6 6-6 6" />
              </svg>
            </a>
          </div>
        ) : (
          // eslint-disable-next-line @next/next/no-html-link-for-pages
          <a href="/blogs/blog" className={`mt-6 flex w-full md:hidden ${e.botonSec}`} data-evento="ver_blog">
            Ver todos los consejos
          </a>
        )}
      </div>
    </section>
  );
}
