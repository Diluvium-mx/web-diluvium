// Sección «f-preguntas»: las preguntas frecuentes de Bebbia (docs/estudio-bebbia.md › 11). Los primeros «visible»
// plegables a la vista; debajo, el recuadro «¿No ve su pregunta? Búsquela aquí» con un buscador y temas en pastillas
// (piezas «topic»: el texto que se busca), que busca en todas las preguntas (piezas «question»), y «Ver todas las
// preguntas», que abre las demás. Si no encuentra nada, ofrece WhatsApp con el mensaje escrito.

import type { PropsSeccion } from "../registro";
import { numero, texto } from "@/lib/contenido";
import { PRODUCTO_PRINCIPAL, tx } from "../landing/datos";
import { AdornoF, claseFondoF, oscuroF, rellenarF, soloOtroProducto, TituloF } from "./comun";
import { PreguntasFCliente } from "./PreguntasFCliente";

export function PreguntasF({ seccion, producto }: PropsSeccion) {
  const a = seccion.ajustes;
  // En la ficha (9-dic-2026) las preguntas son de la compuerta: salen solo en ese producto (o en el de «producto»).
  if (soloOtroProducto({ producto: texto(a, "producto") || PRODUCTO_PRINCIPAL }, producto)) return null;
  const t = (clave: string) => rellenarF(texto(a, clave));
  const preguntas = seccion.bloques
    .filter((b) => b.tipo === "question" && texto(b.ajustes, "heading"))
    .map((b) => ({ id: b.id, pregunta: rellenarF(texto(b.ajustes, "heading")), respuesta: rellenarF(texto(b.ajustes, "description")) }));
  const temas = seccion.bloques.filter((b) => b.tipo === "topic" && texto(b.ajustes, "text")).map((b) => texto(b.ajustes, "text"));
  const fondo = texto(a, "fondo");
  const oscuro = oscuroF(fondo);
  return (
    <section data-seccion={seccion.tipo} id={seccion.id} aria-labelledby={`titulo-${seccion.id}`} className={`${claseFondoF(fondo)} scroll-mt-28 py-14 md:py-20`}>
      <AdornoF fondo={fondo} lado="izquierda" />
      <div className="marco-version max-w-[1000px]">
        <TituloF id={`titulo-${seccion.id}`} centrado oscuro={oscuro}>
          {t("heading")}
        </TituloF>
        {texto(a, "text") && <p className={`m-0 mt-2 text-center text-[17px] ${oscuro ? "text-[#c3d6f1]" : "text-[#5b6b80]"}`}>{t("text")}</p>}
        <PreguntasFCliente
          preguntas={preguntas}
          temas={temas}
          visibles={numero(a, "visible", 6)}
          whatsapp={tx(a, "whatsapp_link", "https://api.whatsapp.com/send?phone=526682419579")}
          oscuro={oscuro}
          textos={{
            buscarTitulo: t("search_heading"),
            buscarEjemplo: tx(a, "search_placeholder", "Ej. envío, factura, medida"),
            verTodas: tx(a, "all_button", "Ver todas las preguntas"),
            verMenos: tx(a, "less_button", "Ver menos preguntas"),
            sinResultados: tx(a, "empty_text", "No encontramos esa pregunta."),
            whatsapp: tx(a, "whatsapp_text", "Pregúntenos por WhatsApp"),
            mensaje: tx(a, "whatsapp_message", "Hola, tengo una pregunta que no encontré en su página, ¿me pueden ayudar?"),
            encontradas: tx(a, "found_text", "{n} preguntas con «{q}»"),
          }}
        />
      </div>
    </section>
  );
}
