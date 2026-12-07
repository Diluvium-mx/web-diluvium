// Sección «f-recorrido»: «Así funciona por dentro tu purificador» de Bebbia (docs/estudio-bebbia.md › 10), contado con
// la compuerta: así detiene el agua, capa por capa. Arriba, la línea de etapas (piezas «stage»: nombre corto, etiqueta,
// título, texto y foto); al centro, la foto de esa etapa en un círculo y su tarjeta; abajo «Anterior» y «Siguiente».

import type { PropsSeccion } from "../registro";
import { texto } from "@/lib/contenido";
import { estiloFoto, marcaEditar } from "@/lib/mapa";
import { tx } from "../landing/datos";
import { claseFondoF, rellenarF, soloOtroProducto, TituloF } from "./comun";
import { RecorridoFCliente } from "./RecorridoFCliente";

export function RecorridoF({ seccion, producto }: PropsSeccion) {
  const a = seccion.ajustes;
  if (soloOtroProducto(a, producto)) return null;
  const etapas = seccion.bloques
    .filter((b) => b.tipo === "stage" && texto(b.ajustes, "heading"))
    .map((b) => ({
      id: b.id,
      nombre: rellenarF(texto(b.ajustes, "label")),
      etiqueta: rellenarF(texto(b.ajustes, "kicker")),
      titulo: rellenarF(texto(b.ajustes, "heading")),
      texto: rellenarF(texto(b.ajustes, "text")),
      foto: texto(b.ajustes, "image"),
      alt: texto(b.ajustes, "alt"),
      estilo: estiloFoto(b.ajustes),
      marca: marcaEditar(seccion.id, b.id, "image"),
    }));
  return (
    <section data-seccion={seccion.tipo} id={seccion.id} aria-labelledby={`titulo-${seccion.id}`} className={`${claseFondoF(texto(a, "fondo"))} scroll-mt-28 py-14 md:py-20`}>
      <div className="marco-version">
        <TituloF id={`titulo-${seccion.id}`} centrado>
          {rellenarF(texto(a, "heading"))}
        </TituloF>
        {texto(a, "text") && <p className="m-0 mt-2 text-center text-[17px] text-[#5b6b80]">{rellenarF(texto(a, "text"))}</p>}
        <RecorridoFCliente etapas={etapas} textos={{ anterior: tx(a, "prev_button", "Anterior"), empezar: tx(a, "start_button", "Empezar recorrido"), siguiente: tx(a, "next_button", "Siguiente"), otraVez: tx(a, "again_button", "Ver otra vez") }} />
      </div>
    </section>
  );
}
