// Sección «e-problema»: lo que está en juego (investigación, portada › 3). Problema y agitación, sin asustar de más: una
// foto real de una casa después de una inundación, el texto, lo que cuesta (un dato con su fuente: «stat», «stat_text»
// y «stat_source»; nunca una cifra inventada) y una reseña con las palabras de un cliente («review_photo» elige la
// reseña por su foto). Termina con la pregunta que contesta la parte siguiente («bridge»).

import Image from "next/image";
import type { PropsSeccion } from "../registro";
import { texto } from "@/lib/contenido";
import { estiloFoto, marcaEditar } from "@/lib/mapa";
import { formato } from "../landing/formato";
import { CitaResena, claseFondoE, Puente, rellenarE, resenaPorFoto, TituloE } from "./comun";

export function ProblemaE({ seccion }: PropsSeccion) {
  const a = seccion.ajustes;
  const t = (clave: string) => rellenarE(texto(a, clave));
  const foto = texto(a, "image");
  const resena = resenaPorFoto(texto(a, "review_photo"));
  const oscuro = texto(a, "fondo") === "marino";
  return (
    <section data-seccion={seccion.tipo} id={seccion.id} aria-labelledby={`titulo-${seccion.id}`} className={`${claseFondoE(texto(a, "fondo") || "gris")} py-12 md:py-20`}>
      <div className="marco-version grid gap-7 lg:grid-cols-2 lg:items-start lg:gap-14">
        <div>
          <TituloE id={`titulo-${seccion.id}`} oscuro={oscuro}>
            {formato(t("heading"))}
          </TituloE>
          {texto(a, "text") && <p className="m-0 mt-5 text-[19px] leading-[1.6]">{formato(t("text"))}</p>}
          {texto(a, "stat") && (
            <div className="mt-6 rounded-xl border-l-[6px] border-[#b42318] bg-white p-5 text-[#1f2a37] shadow-[0_10px_28px_-20px_rgba(11,37,69,0.45)]">
              <p className="m-0 font-titulo text-[40px] leading-none font-bold text-[#b42318] md:text-[48px]">{t("stat")}</p>
              <p className="m-0 mt-2 text-[18px] leading-[1.5]">{formato(t("stat_text"))}</p>
              {texto(a, "stat_source") && <p className="m-0 mt-2 text-[15px] leading-snug text-[#4a5568]">{t("stat_source")}</p>}
            </div>
          )}
        </div>
        <div>
          {foto && (
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-[#e6eaef]">
              <Image src={foto} alt={texto(a, "alt")} fill sizes="(min-width: 1024px) 560px, calc(100vw - 32px)" className="object-cover" style={estiloFoto(a)} {...marcaEditar(seccion.id, "", "image")} />
            </div>
          )}
          {resena && <CitaResena resena={resena} className="mt-5 rounded-xl bg-white p-5 shadow-[0_10px_28px_-20px_rgba(11,37,69,0.45)]" />}
        </div>
      </div>
      <div className="marco-version">
        <Puente oscuro={oscuro}>{formato(t("bridge"))}</Puente>
      </div>
    </section>
  );
}
