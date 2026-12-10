// Primera pantalla de B con la compuerta animada (dueño, 10-dic-2026: P1 «Encima del título», aprobada con «Me gusta,
// síguele»). La sección «d-portada» la usa cuando su ajuste «diseno» es «animada». El título enorme y, encima, la
// compuerta tapando un poco el final de sus últimos renglones. La compuerta es la foto quieta y, sobre ella, un video
// que corre una vez (VideoHeroD; la página no carga three). Debajo del título las estrellas, «Proteger ahora» y los
// datos con ícono, a la vista sin bajar; más abajo la pareja Sin y Con Diluvium y la franja de logos (S2).

import Image, { getImageProps } from "next/image";
import type { PropsSeccion } from "../registro";
import { texto } from "@/lib/contenido";
import { estiloFoto, marcaEditar } from "@/lib/mapa";
import { calificacion, textoVersion, tx } from "../landing/datos";
import { formato } from "../landing/formato";
import { BOTON_D, CalificacionD, ChipsD } from "./comun";
import { EtiquetaSharkD } from "./PortadaD";
import { FranjaLogosCD } from "../cd/FranjaLogosCD";
import { AdornoD, fondoD } from "./fondos";
import { LIENZO, LIENZO_CEL, VIDEO_HERO } from "./escena-ola-medidas";
import { VideoHeroD } from "./VideoHeroD";

const pct = (n: number) => `${n * 100}%`;
const TAMANOS = "(min-width: 1280px) 713px, (min-width: 1024px) 555px, 607px";
const TAMANO_CEL = "437px";
const CEL = "(max-width: 767px)";

/** Una foto quieta con su versión de celular (otro cuadro: sobresale más a la izquierda). */
function FotoQuieta({ compu, cel, alt, primera }: { compu: string; cel: string; alt: string; primera?: boolean }) {
  const comun = { alt, fill: true, ...(primera ? { preload: true, loading: "eager" as const } : {}) };
  const { props: { srcSet: celSet } } = getImageProps({ ...comun, src: cel, sizes: TAMANO_CEL });
  const { props: { sizes, ...resto } } = getImageProps({ ...comun, src: compu, sizes: TAMANOS });
  return (
    <picture>
      <source media={CEL} srcSet={celSet} sizes={TAMANO_CEL} />
      {/* eslint-disable-next-line jsx-a11y/alt-text -- el alt viene en «resto» */}
      <img {...resto} sizes={sizes} className="object-contain" />
    </picture>
  );
}

/** La compuerta: una caja cuadrada (la de las fotos) y el cuadro del video, que sobresale de ella (LIENZO; en celular
 *  LIENZO_CEL, que pasa la orilla izquierda de la pantalla para que el agua salga de ahí). */
function Compuerta() {
  const marco = {
    "--izq": pct(-LIENZO.izquierda),
    "--ancho": pct(1 + LIENZO.izquierda + LIENZO.derecha),
    "--izq-cel": pct(-LIENZO_CEL.izquierda),
    "--ancho-cel": pct(1 + LIENZO_CEL.izquierda + LIENZO_CEL.derecha),
    top: pct(-LIENZO.arriba),
    height: pct(1 + LIENZO.arriba + LIENZO.abajo),
  } as React.CSSProperties;
  return (
    <div className="relative aspect-square w-full">
      <div className="absolute left-[var(--izq-cel)] w-[var(--ancho-cel)] md:left-[var(--izq)] md:w-[var(--ancho)]" style={marco}>
        <VideoHeroD
          inicio={<FotoQuieta compu={VIDEO_HERO.inicio} cel={VIDEO_HERO.inicioCel} alt="Compuerta Diluvium por detrás, con su gato y sus tornillos" primera />}
          final={<FotoQuieta compu={VIDEO_HERO.quieta} cel={VIDEO_HERO.quietaCel} alt="Compuerta Diluvium por detrás y su funda negra con el logo" />}
        />
      </div>
    </div>
  );
}

export function HeroAnimadoD({ seccion }: PropsSeccion) {
  const a = seccion.ajustes;
  const chips = seccion.bloques.filter((b) => b.tipo === "chip").map((b) => ({ id: b.id, icono: texto(b.ajustes, "icon"), texto: textoVersion(b.ajustes, "text") }));
  const logos = seccion.bloques
    .filter((b) => b.tipo === "logo" && texto(b.ajustes, "image"))
    .map((b) => ({ id: b.id, src: texto(b.ajustes, "image"), alt: texto(b.ajustes, "alt") }));
  const pareja = [
    { src: texto(a, "image_before"), alt: texto(a, "alt_before"), etiqueta: tx(a, "label_before", "Sin Diluvium"), color: "#b42318", campo: "image_before" },
    { src: texto(a, "image"), alt: texto(a, "alt"), etiqueta: tx(a, "label_after", "Con Diluvium"), color: "#15803d", campo: "image" },
  ];
  return (
    <section data-seccion="d-portada" aria-labelledby="titulo-portada-d" className={`${fondoD(texto(a, "fondo") || "blanco")} pb-6 lg:pb-10`}>
      <AdornoD a={a} />
      {/* En la computadora el título va a la izquierda y la compuerta a la derecha, tapando el final de sus últimos
          renglones; en el celular todo va apilado al centro. */}
      <div className="marco-version relative pt-5 text-center md:pt-8 lg:pt-6 lg:text-left">
        {texto(a, "badge") && (
          <div className="flex justify-center lg:justify-start">
            <EtiquetaSharkD
              texto={textoVersion(a, "badge")}
              enlace={texto(a, "badge_link")}
              video={texto(a, "badge_video")}
              logo={texto(a, "badge_logo")}
              titulo={tx(a, "badge_popup_title", "Shark Tank México")}
              foto={texto(a, "badge_popup_image")}
              alt={texto(a, "badge_popup_alt")}
            />
          </div>
        )}
        <h1
          id="titulo-portada-d"
          className="titulo-version relative z-0 mx-auto mt-3 max-w-[11ch] text-[42px] md:mt-5 leading-[0.98] text-[#0b2545] sm:max-w-[13ch] md:text-[78px] lg:mx-0 lg:max-w-[13ch] lg:text-[80px] xl:text-[88px]"
        >
          {formato(textoVersion(a, "heading"))}
        </h1>
        {/* La caja trae aire transparente arriba, por eso sube más de lo que tapa. Con el encabezado de la tienda arriba,
            todo sube 24 px en la computadora para que «Proteger ahora» quede con aire a la vista en 1280×800. */}
        <div className="relative z-10 mx-auto -mt-[40px] -mb-5 w-[80%] max-w-[280px] md:-mt-[100px] md:mb-0 md:max-w-[460px] lg:pointer-events-none lg:absolute lg:top-[226px] lg:left-[calc(var(--margen-version)+472px)] lg:mx-0 lg:mt-0 lg:mb-0 lg:w-[420px] lg:max-w-none xl:top-[248px] xl:left-[calc(var(--margen-version)+520px)] xl:w-[540px]">
          <Compuerta />
        </div>
        <div className="relative z-20 lg:max-w-[46%]">
          {texto(a, "rating_text") && (
            <div className="-mt-2 flex justify-center lg:mt-4 lg:justify-start">
              <CalificacionD numero={calificacion()} texto={textoVersion(a, "rating_text")} />
            </div>
          )}
          <div className="mx-auto mt-4 max-w-[420px] md:mt-5 lg:mx-0">
            <a href={tx(a, "button_link", "/products/compuerta-anti-inundaciones")} data-evento="boton_portada" className={`${BOTON_D} sm:w-full`}>
              {tx(a, "button_text", "Proteger ahora")}
            </a>
          </div>
          <div className="mt-5 flex justify-center text-left lg:justify-start">
            <ChipsD datos={chips} />
          </div>
        </div>
        {pareja[0].src && pareja[1].src && (
          <div className="mx-auto mt-10 grid max-w-[640px] grid-cols-2 overflow-hidden rounded-2xl shadow-[0_10px_30px_rgba(11,37,69,0.18)]">
            {pareja.map((f) => (
              <figure key={f.campo} className="m-0">
                <figcaption className="py-2 text-center text-[15px] font-bold tracking-wide text-white uppercase md:text-[17px]" style={{ background: f.color }}>
                  {f.etiqueta}
                </figcaption>
                <div className="relative aspect-[3/4] bg-[#f4f6f8]">
                  <Image src={f.src} alt={f.alt} fill sizes="(min-width: 768px) 320px, 50vw" className="object-cover" style={estiloFoto(a, f.campo)} {...marcaEditar(seccion.id, "", f.campo)} />
                </div>
              </figure>
            ))}
          </div>
        )}
      </div>
      <FranjaLogosCD logos={logos} color={texto(a, "logos_color") || "#0b2545"} opacidad={0.55} sinPausa className="mt-8 pb-2" />
    </section>
  );
}
