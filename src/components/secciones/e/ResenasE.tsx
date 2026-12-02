// Sección «e-resenas»: todas las reseñas en la ficha (investigación, producto › 10). Arriba, un recuadro blanco con la
// calificación, las 5 estrellas debajo y un texto («summary_text», hoy «+2,000 compuertas vendidas»; {n} = cuántas
// reseñas tiene); el dueño quitó las barras por estrella y el «Reseñas de clientes» el 1-dic-2026. Luego el mazo de
// páginas de D (ResenasDCliente: primero las que traen foto, se desliza con el dedo y da la vuelta). «min_stars» decide
// desde cuántas estrellas entran al mazo (1 = todas). Las piezas «hidden_review» (nombre y texto como aparecen) sacan
// del mazo una reseña en particular (el dueño quitó la de 1 estrella de la XXL el 1-dic-2026); la calificación sigue
// contando todas las publicadas, igual que la tienda. Con «product_filter» (p. ej. la XXL), solo las de ese producto.

import type { PropsSeccion } from "../registro";
import { texto } from "@/lib/contenido";
import { calificacion, tx } from "../landing/datos";
import { formato } from "../landing/formato";
import { ResenasDCliente, type ResenaD } from "../d/ResenasDCliente";
import { claseFondoE, EstrellasE, RESENAS, rellenarE, TituloE } from "./comun";

export function ResenasE({ seccion }: PropsSeccion) {
  const a = seccion.ajustes;
  const t = (clave: string) => rellenarE(texto(a, clave));
  const filtro = texto(a, "product_filter");
  const minimo = typeof a.min_stars === "number" ? a.min_stars : 1;
  const todas = RESENAS.filter((r) => !filtro || r.producto?.url === filtro);
  if (!todas.length) return null;
  const ocultas = seccion.bloques
    .filter((b) => b.tipo === "hidden_review" && texto(b.ajustes, "name"))
    .map((b) => ({ nombre: texto(b.ajustes, "name").trim(), texto: texto(b.ajustes, "text").trim() }));
  const oculta = (r: (typeof todas)[number]) =>
    ocultas.some((o) => o.nombre === r.nombre.trim() && (!o.texto || o.texto === r.texto.trim()));
  const mazo: ResenaD[] = todas
    .filter((r) => Number(r.calificacion) >= minimo && !oculta(r))
    .map((r, i) => ({ id: `e-resena-${i}`, nombre: r.nombre, texto: r.texto.trim(), estrellas: Number(r.calificacion), fotos: r.fotos }));
  const numero = filtro ? (Math.round((todas.reduce((s, r) => s + Number(r.calificacion), 0) / todas.length) * 10) / 10).toFixed(1) : calificacion();
  const resumen = (
    <div key="resumen" className="rounded-xl border-2 border-[#dde2e8] bg-white px-5 py-6 text-center md:max-w-[440px]">
      <p className="m-0 font-titulo text-[56px] leading-none font-bold text-[#0b2545]">
        {numero}
        <span className="sr-only"> de 5 estrellas</span>
      </p>
      <div className="mt-3 flex justify-center" aria-hidden="true">
        <EstrellasE n={5} className="size-7" />
      </div>
      {texto(a, "summary_text") && (
        <p className="m-0 mt-3 text-[19px] leading-snug font-semibold text-[#0b2545]">{formato(rellenarE(texto(a, "summary_text").replace("{n}", String(todas.length))))}</p>
      )}
    </div>
  );
  return (
    <section data-seccion={seccion.tipo} id="resenas" aria-labelledby={`titulo-${seccion.id}`} className={`${claseFondoE(texto(a, "fondo") || "blanco")} py-12 md:py-20`}>
      <div className="marco-version max-w-[1040px]">
        <TituloE id={`titulo-${seccion.id}`}>{formato(t("heading"))}</TituloE>
        <div className="mt-6">
          <ResenasDCliente
            resenas={mazo}
            numero={numero}
            cabeza={resumen}
            textos={{
              total: texto(a, "summary_text"),
              anterior: tx(a, "prev_button", "Página anterior"),
              siguiente: tx(a, "next_button", "Página siguiente"),
              pagina: tx(a, "page_text", "Página {n} de {total}"),
              cerrar: tx(a, "close_text", "Cerrar"),
            }}
          />
        </div>
      </div>
    </section>
  );
}
