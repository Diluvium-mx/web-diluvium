// «c-titulo» y «d-titulo»: el arranque de las páginas secundarias de C y D (Productos, Contacto, Nosotros, Blog).
// C: banda azul muy clara con la etiqueta azul, el título grande, el texto y, si trae, la foto y un botón.
// D: blanco, migas de pan («Inicio › Contacto»), la raya amarilla, el título y lo mismo.
// Solo C, con piezas «image» (dueño, 8-dic-2026, Nosotros): la foto y las demás se deslizan una por una con flechas (FotosDeslizablesC),
// el mismo de «Lo que está en juego» de la portada. D no lleva esas piezas y no cambia.

import Image from "next/image";
import type { PropsSeccion } from "../registro";
import { texto } from "@/lib/contenido";
import { estiloFoto, marcaEditar } from "@/lib/mapa";
import { conMensaje, textoVersion, tx } from "../landing/datos";
import { formato } from "../landing/formato";
import { esWhatsapp } from "../landing/piezas";
import { FotosDeslizablesC } from "../c/FotosDeslizablesC";
import { Arriba, Raya, claseFondo, ESTILOS, Flecha, type Estilo } from "./estilo";

export function TituloCD({ seccion, estilo }: PropsSeccion & { estilo: Estilo }) {
  const a = seccion.ajustes;
  const e = ESTILOS[estilo];
  const foto = texto(a, "image");
  const boton = textoVersion(a, "button_text");
  const enlace = texto(a, "button_link");
  const titulo = textoVersion(a, "heading");
  const fotos =
    estilo === "c" && foto
      ? [
          { src: foto, alt: texto(a, "alt"), estilo: estiloFoto(a), marca: marcaEditar(seccion.id, "", "image") },
          ...seccion.bloques
            .filter((b) => b.tipo === "image" && texto(b.ajustes, "image"))
            .map((b) => ({ src: texto(b.ajustes, "image"), alt: texto(b.ajustes, "alt"), estilo: estiloFoto(b.ajustes), marca: marcaEditar(seccion.id, b.id, "image") })),
        ]
      : [];
  return (
    <section data-seccion={seccion.tipo} aria-labelledby={`titulo-${seccion.id}`} className={`${claseFondo(estilo, texto(a, "fondo"))} ${estilo === "c" ? "pt-6 pb-8 md:pt-10 md:pb-12" : "pt-8 pb-10 md:pt-12 md:pb-16"}`}>
      <div className={`marco-version ${foto ? "grid items-center gap-7 md:grid-cols-2 md:gap-12" : ""}`}>
        <div className={foto ? "" : "max-w-[46rem]"}>
          {estilo === "d" && (
            <nav aria-label={tx(a, "breadcrumb_label", "Está en")} className="mb-5">
              <ol className="m-0 flex list-none flex-wrap items-center gap-1.5 p-0 text-[16px] text-[#4a5a6c]">
                <li>
                  {/* Enlace normal y no <Link>: EnlacesVersion lo deja dentro de la versión. */}
                  {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
                  <a href="/" className="font-semibold text-[#0b2545] underline underline-offset-4">
                    {tx(a, "home_text", "Inicio")}
                  </a>
                </li>
                <li aria-hidden="true">
                  <Flecha className="size-4" />
                </li>
                <li aria-current="page">{tx(a, "breadcrumb_text", titulo.replace(/<[^>]+>/g, ""))}</li>
              </ol>
            </nav>
          )}
          <Arriba estilo={estilo}>{texto(a, "subheading") ? formato(textoVersion(a, "subheading")) : null}</Arriba>
          <h1 id={`titulo-${seccion.id}`} className={e.h1}>
            {formato(titulo)}
          </h1>
          <Raya estilo={estilo} />
          {texto(a, "text") && <p className={`m-0 mt-4 max-w-[40rem] ${e.texto}`}>{formato(textoVersion(a, "text"))}</p>}
          {boton && enlace && (
            <a
              href={esWhatsapp(enlace) && texto(a, "whatsapp_message") ? conMensaje(enlace, textoVersion(a, "whatsapp_message")) : enlace}
              {...(esWhatsapp(enlace) ? { target: "_blank", rel: "noopener noreferrer", "data-evento": "toca_whatsapp" } : {})}
              className={`${esWhatsapp(enlace) ? e.whatsapp : e.boton} mt-6`}
            >
              {boton}
            </a>
          )}
        </div>
        {fotos.length > 1 ? (
          <div className="-mx-(--margen-version) md:mx-0">
            <FotosDeslizablesC fotos={fotos} etiqueta={tx(a, "gallery_label", "Fotos de casas después de una inundación")} />
          </div>
        ) : foto && (
          <div className={`relative aspect-[4/3] overflow-hidden ${e.foto} bg-(--c-fondo) ${estilo === "d" ? "border border-[#d9e2ec]" : "shadow-[0_20px_50px_-28px_rgba(6,24,47,0.55)]"}`}>
            <Image
              src={foto}
              alt={texto(a, "alt")}
              fill
              priority
              sizes="(min-width: 1200px) 600px, (min-width: 768px) 46vw, calc(100vw - 32px)"
              style={estiloFoto(a)}
              {...marcaEditar(seccion.id, "", "image")}
              className="object-cover"
            />
          </div>
        )}
      </div>
    </section>
  );
}
