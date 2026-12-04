// Sección «f-cierre»: el cierre azul de Bebbia (docs/estudio-bebbia.md › 12). Una tarjeta azul grande con el título,
// la oferta en pastilla, 3 palomitas (piezas «check»), el botón blanco y «Prefiero preguntar por WhatsApp». A la
// derecha, 2 reseñas cortas en tarjetas blancas (piezas «review»: nombre como aparece en la reseña; sale su texto).

import type { PropsSeccion } from "../registro";
import { texto } from "@/lib/contenido";
import { conMensaje, tx } from "../landing/datos";
import { formato } from "../landing/formato";
import { claseFondoF, EstrellasF, IconoF, RESENAS, rellenarF } from "./comun";

export function CierreF({ seccion }: PropsSeccion) {
  const a = seccion.ajustes;
  const t = (clave: string) => rellenarF(texto(a, clave));
  const palomitas = seccion.bloques.filter((b) => b.tipo === "check" && texto(b.ajustes, "text"));
  const resenas = seccion.bloques
    .filter((b) => b.tipo === "review" && texto(b.ajustes, "name"))
    .map((b) => {
      const nombre = texto(b.ajustes, "name").trim();
      const r = RESENAS.find((x) => x.nombre.trim() === nombre);
      return r ? { id: b.id, nombre, estrellas: Number(r.calificacion), texto: texto(b.ajustes, "text") || r.texto.trim() } : null;
    })
    .filter((x): x is NonNullable<typeof x> => x !== null);
  const whatsapp = tx(a, "whatsapp_link", "https://api.whatsapp.com/send?phone=526682419579");
  return (
    <section data-seccion={seccion.tipo} className={`${claseFondoF(texto(a, "fondo"))} py-12 md:py-16`}>
      <div className="marco-version">
        <div className="grid gap-7 rounded-[28px] bg-gradient-to-br from-[#155eeb] to-[#0b46c4] p-6 text-white sm:p-9 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:items-center lg:gap-10 lg:p-11">
          <div>
            <h2 className="m-0 font-titulo text-[30px] leading-[1.12] font-black md:text-[38px]">{formato(t("heading"))}</h2>
            {(texto(a, "offer_label") || texto(a, "offer_text")) && (
              <p className="m-0 mt-4 inline-flex flex-wrap items-center gap-2 rounded-full border border-white/30 bg-white/10 py-1 pr-4 pl-1 text-[16px] font-semibold">
                {texto(a, "offer_label") && <span className="rounded-full bg-[#0b2545] px-3 py-1 text-[13px] font-bold tracking-wide uppercase">{t("offer_label")}</span>}
                {t("offer_text")}
              </p>
            )}
            <ul className="m-0 mt-4 flex list-none flex-wrap gap-x-5 gap-y-2 p-0">
              {palomitas.map((b) => (
                <li key={b.id} data-pieza={b.id} className="flex items-center gap-2 text-[16px] font-semibold">
                  <span className="flex size-5 items-center justify-center rounded-full bg-white/20">
                    <IconoF nombre="palomita" className="size-3.5" />
                  </span>
                  {rellenarF(texto(b.ajustes, "text"))}
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
              <a href={tx(a, "button_link", "/products/compuerta-anti-inundaciones")} data-evento="boton_portada" className="inline-flex min-h-14 items-center justify-center rounded-full bg-white px-8 font-titulo text-[18px] font-bold text-[#155eeb] no-underline hover:bg-[#eef5ff]">
                {tx(a, "button_text", "Elegir mi tamaño")}
              </a>
              {texto(a, "whatsapp_text") && (
                <a href={conMensaje(whatsapp, t("whatsapp_message"))} target="_blank" rel="noopener" data-evento="toca_whatsapp" className="inline-flex min-h-11 items-center justify-center text-[17px] font-semibold text-white underline underline-offset-4">
                  {t("whatsapp_text")}
                </a>
              )}
            </div>
          </div>
          {resenas.length > 0 && (
            <div className="grid gap-3">
              {resenas.map((r) => (
                <figure key={r.id} data-pieza={r.id} className="m-0 rounded-[18px] bg-white p-4 text-[#1f2a37] shadow-lg">
                  <EstrellasF n={r.estrellas} className="size-4" />
                  <blockquote className="m-0 mt-1.5 text-[16px] leading-[1.5] font-semibold text-[#0b2545]">{r.texto}</blockquote>
                  <figcaption className="mt-1.5 text-[14px] text-[#5b6b80]">
                    <strong className="text-[#0b2545]">{r.nombre}</strong> {tx(a, "source_text", "Reseña en la tienda")}
                  </figcaption>
                </figure>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
