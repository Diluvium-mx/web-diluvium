// Sección «landing-resenas»: muro de reseñas a la vista (sin carrusel ni flechas). Cada pieza elige una foto de una
// reseña publicada; el nombre (como se publicó), las estrellas y el texto salen de esa reseña en contenido/resenas.json,
// nunca se escriben aquí. Si la foto ya no corresponde a ninguna reseña publicada, la pieza no se muestra.
// Con «layout» = dos_columnas (Producto de F1, 21-nov-2026): dos columnas como en la tienda de hoy y la reseña en
// grande con su número y flechas (MuroResenas.tsx).
// Con «product_filter» (XXL de F1, 24-nov-2026): solo las reseñas de ese producto (su dirección, p. ej.
// /products/compuerta-anti-inundaciones-hecha-a-la-medida), y {calificacion} y {total} del título son las de ellas.

import Image from "next/image";
import resenas from "@contenido/resenas.json";
import type { PropsSeccion } from "../registro";
import { texto } from "@/lib/contenido";
import { estiloFoto, marcaEditar } from "@/lib/mapa";
import { rellenar, textoVersion } from "./datos";
import { formato } from "./formato";
import { Estrellas } from "./piezas";
import { medidasImagen } from "../ImagenBanner";
import { MuroResenas } from "./MuroResenas";
import { TEXTOS_MURO, TEXTOS_RESENA_NUEVA } from "./textos";
import { producto as buscarProducto } from "@/components/producto/catalogo";
import { PRODUCTO_PRINCIPAL } from "./datos";
import { tx } from "./datos";
import { claseFondo, fondoPropio } from "./Olas";
import { redondear } from "@/components/resenas/calificaciones";

type Resena = { nombre: string; calificacion: number; texto: string; fotos: string[]; producto?: { url?: string } | null };
// Sin las de 1 estrella (dueño, 24-nov-2026: la única es de una puerta de 3.90 m, más grande de lo que se hace). La
// calificación de la tienda ({calificacion} sin filtro) sigue siendo la de todas las publicadas, como en la tienda.
const MINIMO_ESTRELLAS = 2;
const PUBLICADAS = (resenas.pagina as Resena[]).filter((r) => Number(r.calificacion) >= MINIMO_ESTRELLAS);

function EstrellasResena({ n }: { n: number }) {
  return (
    <span className="flex text-estrella" role="img" aria-label={`${n} de 5 estrellas`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <svg key={i} viewBox="0 0 20 20" className={`size-4 ${i <= n ? "" : "opacity-25"}`} fill="currentColor" aria-hidden="true" focusable="false">
          <path d="M10 1.5l2.6 5.5 6 .7-4.5 4.1 1.2 5.9L10 14.8 4.7 17.7l1.2-5.9L1.4 7.7l6-.7L10 1.5z" />
        </svg>
      ))}
    </span>
  );
}

/** Todas las fotos de una reseña con sus medidas, empezando por la que se ve en la tarjeta (24-nov-2026: en la reseña
 *  en grande se pasan con flechas). */
function fotosDe(r: Resena, primera: string) {
  return [primera, ...r.fotos.filter((f) => f !== primera)].filter(Boolean).map((src) => ({ src, ...medidasImagen(src) }));
}

/** Las demás reseñas publicadas, sin las que ya eligió la sección. Para «Ver más»: primero todas las que traen foto
 *  y al final las de puro texto (dueño, 21-nov-2026), cada grupo en el orden de la tienda. */
function restantes(elegidas: string[], publicadas: Resena[]) {
  const todas = publicadas.flatMap((r, i) => {
    if (r.fotos.some((f) => elegidas.includes(f))) return [];
    const foto = r.fotos[0] ?? "";
    const { ancho, alto } = foto ? medidasImagen(foto) : { ancho: 0, alto: 0 };
    return [{ id: `resena-${i + 1}`, nombre: r.nombre, calificacion: r.calificacion, texto: r.texto.trim(), foto, ancho, alto, fotos: fotosDe(r, foto) }];
  });
  return [...todas.filter((r) => r.foto), ...todas.filter((r) => !r.foto)];
}

export function ResenasVersion({ seccion, producto }: PropsSeccion) {
  const a = seccion.ajustes;
  const filtro = texto(a, "product_filter");
  const publicadas = filtro ? PUBLICADAS.filter((r) => r.producto?.url === filtro) : PUBLICADAS;
  // Título: con filtro, la calificación y el número son los de las reseñas de ese producto.
  const titulo = filtro
    ? rellenar(
        texto(a, "heading")
          .replace(/\{calificacion\}/g, redondear(publicadas.reduce((t, r) => t + Number(r.calificacion), 0) / Math.max(1, publicadas.length), 1).toFixed(1))
          .replace(/\{total\}/g, String(publicadas.length)),
      )
    : textoVersion(a, "heading");
  const tarjetas = seccion.bloques
    .filter((b) => b.tipo === "review")
    .map((b) => {
      const foto = texto(b.ajustes, "image");
      const r = publicadas.find((x) => x.fotos.includes(foto));
      return r ? { id: b.id, foto, ajustes: b.ajustes, ...r } : null;
    })
    .filter((x): x is NonNullable<typeof x> => x !== null);
  if (!tarjetas.length) return null;

  // Tarjeta para escribir una reseña (24-nov-2026): la reseña queda del producto de la página (XXL: el del filtro) y,
  // en la portada, de la compuerta estándar (dueño).
  const prod = (filtro ? buscarProducto(filtro) : undefined) ?? producto ?? buscarProducto(PRODUCTO_PRINCIPAL);
  const R = TEXTOS_RESENA_NUEVA;
  const invitar = prod
    ? {
        producto: { nombre: prod.nombre, titulo: prod.titulo, imagen: prod.imagenes[0]?.src ?? null },
        // Copia de prueba (SITIO_PRUEBA=1 al construir): la ventana avisa que ahí no se guardan.
        prueba: process.env.SITIO_PRUEBA === "1",
        textos: {
          invitarTitulo: tx(a, "invite_heading", R.invitarTitulo),
          invitarTexto: tx(a, "invite_text", R.invitarTexto),
          invitarBoton: tx(a, "invite_button", R.invitarBoton),
          titulo: tx(a, "form_heading", R.titulo),
          calificacion: tx(a, "form_rating", R.calificacion),
          comentario: tx(a, "form_comment", R.comentario),
          comentarioEjemplo: tx(a, "form_comment_placeholder", R.comentarioEjemplo),
          fotos: tx(a, "form_photos", R.fotos),
          nombre: tx(a, "form_name", R.nombre),
          enviar: tx(a, "form_submit", R.enviar),
          gracias: tx(a, "form_thanks", R.gracias),
          graciasTexto: tx(a, "form_thanks_text", R.graciasTexto),
        },
      }
    : undefined;

  return (
    <section data-seccion="landing-resenas" id="resenas" aria-labelledby="titulo-resenas" className={`${claseFondo(fondoPropio(seccion.ajustes, "blanco"))} py-14 text-marino md:py-20`}>
      <div className="marco-version">
        <div className="mb-8 max-w-[44rem] md:mb-10">
          <h2 id="titulo-resenas" className="titulo-version m-0 text-[28px] md:text-[38px]">
            {/* «{estrellas}» en el título (Portada de F1, dueño 3-dic-2026): las estrellas van a la derecha del número y lo
                que sigue baja a su propia línea («4.9 de 5 ★★★★★» y abajo «Más de 2,000 compuertas vendidas»). */}
            {titulo.includes("{estrellas}") ? (
              <>
                {formato(titulo.split("{estrellas}")[0].trim())}{" "}
                <span className="inline-block align-[-1px] md:align-[-2px]">
                  <Estrellas className="size-[22px] md:size-[30px]" />
                </span>
                <span className="block">{formato(titulo.split("{estrellas}")[1].trim())}</span>
              </>
            ) : (
              formato(titulo)
            )}
          </h2>
          {texto(a, "subheading") && <p className="m-0 mt-3 text-[17px] text-texto-suave">{formato(textoVersion(a, "subheading"))}</p>}
        </div>
        {texto(a, "layout") === "dos_columnas" ? (
          <MuroResenas
            tarjetas={tarjetas.map((t) => {
              const { ancho, alto } = medidasImagen(t.foto);
              return { id: t.id, nombre: t.nombre, calificacion: t.calificacion, texto: t.texto, foto: t.foto, ancho, alto, fotos: fotosDe(t, t.foto), estilo: estiloFoto(t.ajustes), marca: marcaEditar(seccion.id, t.id, "image") };
            })}
            mas={restantes(tarjetas.map((t) => t.foto), publicadas)}
            difuminado={typeof a.photo_blur === "number" ? a.photo_blur : undefined}
            invitar={invitar}
            textos={{
              verMas: tx(a, "more_button", TEXTOS_MURO.verMas),
              viendo: tx(a, "count_text", TEXTOS_MURO.viendo),
              leerMas: tx(a, "read_more_text", TEXTOS_MURO.leerMas),
              resena: tx(a, "viewer_title", TEXTOS_MURO.resena),
              anterior: tx(a, "prev_button", TEXTOS_MURO.anterior),
              siguiente: tx(a, "next_button", TEXTOS_MURO.siguiente),
              verSeisMas: tx(a, "more_six_button", TEXTOS_MURO.verSeisMas),
            }}
          />
        ) : (
        <ul className="m-0 grid list-none gap-4 p-0 md:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {tarjetas.map((t) => (
            <li key={t.id} data-pieza={t.id} className="grid min-h-[176px] grid-cols-[116px_minmax(0,1fr)] overflow-hidden rounded-2xl border border-linea bg-white md:grid-cols-[140px_minmax(0,1fr)]">
              <div className="relative overflow-hidden bg-niebla">
                <Image src={t.foto} alt={`Compuerta de ${t.nombre} colocada en su entrada`} fill sizes="140px" className="object-cover" style={estiloFoto(t.ajustes)} {...marcaEditar(seccion.id, t.id, "image")} />
              </div>
              <figure className="m-0 flex flex-col gap-2 p-4 md:p-5">
                <EstrellasResena n={t.calificacion} />
                <blockquote className="m-0 text-[15.5px] leading-[1.5] text-tinta">{t.texto.trim()}</blockquote>
                <figcaption className="mt-auto pt-1 text-[15px] font-bold">{t.nombre}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
        )}
      </div>
    </section>
  );
}
