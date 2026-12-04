// Sección «f-asesor»: «Resuelve tus dudas con un asesor» de Bebbia (docs/estudio-bebbia.md › 6). A la izquierda el título,
// una línea y 3 renglones (piezas «line»); a la derecha la tarjeta con el formulario. En la tienda no hay quien llame,
// así que el formulario no guarda nada: abre WhatsApp con el mensaje ya escrito con el nombre, la medida y la ciudad
// («whatsapp_message» con {nombre}, {cm} y {ciudad}; termina en pregunta).

import type { PropsSeccion } from "../registro";
import { texto } from "@/lib/contenido";
import { tx } from "../landing/datos";
import { formato } from "../landing/formato";
import { claseFondoF, rellenarF, TituloF } from "./comun";
import { AsesorFCliente } from "./AsesorFCliente";

export function AsesorF({ seccion }: PropsSeccion) {
  const a = seccion.ajustes;
  const t = (clave: string) => rellenarF(texto(a, clave));
  const renglones = seccion.bloques.filter((b) => b.tipo === "line" && texto(b.ajustes, "text"));
  return (
    <section data-seccion={seccion.tipo} id={seccion.id} aria-labelledby={`titulo-${seccion.id}`} className={`${claseFondoF(texto(a, "fondo") || "cielo")} scroll-mt-28 py-14 md:py-20`}>
      <div className="marco-version grid gap-9 lg:grid-cols-2 lg:items-center lg:gap-16">
        <div>
          <TituloF id={`titulo-${seccion.id}`}>{t("heading")}</TituloF>
          {texto(a, "text") && <p className="m-0 mt-3 text-[18px] leading-[1.55] text-[#3b4a5e]">{formato(t("text"))}</p>}
          <ul className="m-0 mt-6 list-none divide-y divide-[#dbe6f5] border-y border-[#dbe6f5] p-0">
            {renglones.map((b) => (
              <li key={b.id} data-pieza={b.id} className="py-3.5 font-titulo text-[18px] font-bold text-[#0b2545]">
                {rellenarF(texto(b.ajustes, "text"))}
              </li>
            ))}
          </ul>
        </div>
        <AsesorFCliente
          whatsapp={tx(a, "whatsapp_link", "https://api.whatsapp.com/send?phone=526682419579")}
          mensaje={texto(a, "whatsapp_message")}
          textos={{
            titulo: t("card_heading"),
            disponible: t("card_status"),
            nombre: tx(a, "name_label", "Su nombre"),
            nombreEjemplo: tx(a, "name_placeholder", "Ej. María López"),
            medida: tx(a, "measure_label", "¿Cuánto mide su entrada?"),
            medidaEjemplo: tx(a, "measure_placeholder", "Ej. 95"),
            ciudad: tx(a, "city_label", "Ciudad"),
            ciudadEjemplo: tx(a, "city_placeholder", "Ej. Villahermosa"),
            privado: t("privacy_text"),
            boton: tx(a, "button_text", "Escribir por WhatsApp"),
            nota: t("note"),
          }}
        />
      </div>
    </section>
  );
}
