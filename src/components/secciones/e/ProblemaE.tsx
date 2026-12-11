// Sección «e-problema»: lo que está en juego (investigación, portada › 3). Problema y agitación, sin asustar de más.
// Desde el 8-dic-2026 (dueño: la portada de E, nueva y distinta de C y D) es una franja de foto a todo lo ancho: la
// casa después de una inundación («image») con un velo azul marino, el título en blanco y lo que cuesta en grande (un
// dato con su fuente: «stat», «stat_text» y «stat_source»; nunca una cifra inventada). «review_photo» agrega la reseña
// de un cliente en un recuadro.

import type { PropsSeccion } from "../registro";
import { texto } from "@/lib/contenido";
import { tx } from "../landing/datos";
import { estiloFoto, marcaEditar } from "@/lib/mapa";
import { formatoE as formato } from "./formatoE";
import { CitaResena, rellenarE, resenaPorFoto, TituloE } from "./comun";
import { FotosProblemaE } from "./FotosProblemaE";
import { FuenteE } from "./FuenteE";

// Fotos que siguen a «image» (dueño, 8-dic-2026, Mapa 43): otras ya aprobadas de lo que hace el agua. Orden (regla del
// dueño, 9-dic-2026: primero la que más se siente): el agua entrando a la casa, los costales que no la detienen y al
// final la calle inundada, que es la más genérica.
const MAS_FOTOS = [
  { src: "/media/arcads/aprobadas/g18a-d1-sin-compuerta.webp", alt: "Agua de la calle entrando por la puerta de una casa sin compuerta" },
  { src: "/media/arcads/aprobadas/g13-blog-costales.webp", alt: "Costales en la entrada de una casa que dejan pasar el agua" },
  { src: "/media/arcads/aprobadas/g11-blog-calle-inundada.webp", alt: "Calle inundada frente a unas casas después de una lluvia fuerte" },
];

export function ProblemaE({ seccion }: PropsSeccion) {
  const a = seccion.ajustes;
  const t = (clave: string) => rellenarE(texto(a, clave));
  const foto = texto(a, "image");
  const resena = resenaPorFoto(texto(a, "review_photo"));
  const statTexto = t("stat_text").trim();
  const corte = statTexto.lastIndexOf(" ") + 1;
  const [statInicio, statFin] = [statTexto.slice(0, corte), statTexto.slice(corte)];
  return (
    <section data-seccion={seccion.tipo} id={seccion.id} aria-labelledby={`titulo-${seccion.id}`} className="fondo-oscuro relative bg-[#0b2545] text-white">
      {foto && (
        <>
          <FotosProblemaE fotos={[{ src: foto, alt: texto(a, "alt"), estilo: estiloFoto(a), marca: marcaEditar(seccion.id, "", "image") }, ...MAS_FOTOS.filter((f) => f.src !== foto)]} />
          <div aria-hidden="true" className="e-foto-funde absolute inset-0 -z-10 bg-linear-to-b from-[#0b2545]/70 via-[#0b2545]/85 to-[#0b2545]/95 lg:bg-linear-to-r lg:from-[#0b2545]/95 lg:via-[#0b2545]/80 lg:to-[#0b2545]/30" />
        </>
      )}
      <div className="marco-version relative grid gap-8 pt-24 pb-16 md:pt-32 md:pb-24 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:items-end">
        <div>
          {/* Dueño, 8-dic-2026 (Mapa 38): el título más marcado, con sombra para leerse sobre cualquier foto. */}
          <TituloE id={`titulo-${seccion.id}`} oscuro className="[text-shadow:0_2px_18px_rgba(6,23,45,0.85)]">
            {formato(t("heading"))}
          </TituloE>
          {texto(a, "text") && <p className="m-0 mt-5 text-[19px] leading-[1.6] text-white/90">{formato(t("text"))}</p>}
        </div>
        {/* Dueño, 9-dic-2026: el recuadro de la fuente sale debajo de Mapa 310; en celular, al abrirlo, deja espacio
            debajo para que la orilla inclinada de la parte siguiente no lo tape. */}
        {texto(a, "stat") && (
          <div className="relative border-l-[6px] border-[#ffc83d] pl-5 max-lg:has-[[role=note]:not([hidden])]:mb-32">
            <p className="m-0 font-titulo text-[56px] leading-none font-extrabold tracking-tight text-[#ffc83d] md:text-[76px]">{t("stat")}</p>
            {/* La fuente («stat_source») va en el ícono «i» al final del texto (dueño, 8-dic-2026, Mapa 42). */}
            <p className="m-0 mt-3 text-[19px] leading-[1.5] text-white">
              {texto(a, "stat_source") ? (
                <>
                  {formato(statInicio)}
                  {/* La última palabra y el ícono no se separan de renglón. */}
                  <span className="whitespace-nowrap">
                    {formato(statFin)}
                    <FuenteE fuente={t("stat_source")} etiqueta={tx(a, "source_label", "Ver la fuente del dato")} />
                  </span>
                </>
              ) : (
                formato(t("stat_text"))
              )}
            </p>
          </div>
        )}
        {resena && <CitaResena resena={resena} className="rounded-2xl bg-white p-5 lg:col-span-2 lg:max-w-[640px]" />}
      </div>
    </section>
  );
}
