// Sección «e-pasos»: el plan en 3 pasos (investigación, portada › 5; Hormozi, bajar el tiempo y el esfuerzo). Desde el
// 3-dic-2026 (dueño, «Portada 61», preferentemente como en B) son los 3 pasos clave de B en tarjetas (PasosMedir, los
// mismos de la ventana «¿Cómo medir?»): 1 el dibujo de la puerta con el ancho, 2 la tabla de tamaños del catálogo (con
// «table_links», cada tamaño lleva a la ficha con ese tamaño elegido) y 3 el dibujo de la puerta con la compuerta.
// Piezas «step»: título y dibujo («image», con su encuadre). Debajo, el video corto de cómo se pone («video», video
// automático) con su pie («caption»), y la pregunta para la parte siguiente («bridge»).

import type { PropsSeccion } from "../registro";
import { texto } from "@/lib/contenido";
import { estiloFoto, marcaEditar } from "@/lib/mapa";
import { tieneSonido } from "@/lib/videos";
import { datosVenta, tx } from "../landing/datos";
import { formato } from "../landing/formato";
import { PasosMedir, type PasoMedir } from "../landing/PasosMedir";
import { VideoAutomatico } from "../landing/VideoAutomatico";
import { claseFondoE, Puente, rellenarE, TituloE } from "./comun";

export function PasosE({ seccion }: PropsSeccion) {
  const a = seccion.ajustes;
  const t = (clave: string) => rellenarE(texto(a, clave));
  const pasos = seccion.bloques.filter((b) => b.tipo === "step" && texto(b.ajustes, "heading"));
  const video = texto(a, "video");
  const venta = datosVenta(texto(a, "producto") || undefined);
  const tamanos = (venta?.tamanos ?? [])
    .filter((m) => m.medidas)
    .map((m) => ({ nombre: m.nombre, medidas: m.medidas, ...(a.table_links === true && venta ? { enlace: `${venta.enlace}?variant=${m.id}` } : {}) }));
  const columnas: [string, string] = [tx(a, "table_size", "Tamaño"), tx(a, "table_width", "Ancho de entrada")];
  const tarjetas: PasoMedir[] = pasos.map((p, i) => ({
    titulo: rellenarE(texto(p.ajustes, "heading")),
    tabla: i === 1,
    imagen: texto(p.ajustes, "image") || undefined,
    alt: texto(p.ajustes, "alt"),
    estilo: estiloFoto(p.ajustes),
    marca: marcaEditar(seccion.id, p.id, "image"),
    pieza: p.id,
  }));
  return (
    <section data-seccion={seccion.tipo} id={seccion.id} aria-labelledby={`titulo-${seccion.id}`} className={`${claseFondoE(texto(a, "fondo") || "gris")} py-12 md:py-20`}>
      <div className="marco-version">
        <TituloE id={`titulo-${seccion.id}`}>{formato(t("heading"))}</TituloE>
        <div className="mx-auto mt-7 max-w-[560px] lg:max-w-none">
          <PasosMedir variante="a" tamanos={tamanos} pasos={tarjetas} columnas={columnas} enFila />
        </div>
        {video && (
          <figure className="mx-auto mt-7 mb-0 max-w-[560px] lg:max-w-[760px]">
            <div className="relative aspect-video overflow-hidden rounded-xl bg-[#0b2545]">
              <VideoAutomatico
                src={video}
                poster={texto(a, "video_poster")}
                alt={texto(a, "alt")}
                estilo={estiloFoto(a, "video")}
                tocaParaOir={tx(a, "sound_hint", "Toque para oír")}
                sinSonido={!tieneSonido(video)}
                marca={marcaEditar(seccion.id, "", "video")}
              />
            </div>
            {texto(a, "caption") && <figcaption className="mt-2.5 text-[16px] leading-snug text-[#4a5568]">{formato(t("caption"))}</figcaption>}
          </figure>
        )}
        <Puente>{formato(t("bridge"))}</Puente>
      </div>
    </section>
  );
}
