// Sección «e-objeciones»: «Funciona aunque nunca haya puesto algo así» (Mapa 76). Desde el 8-dic-2026 (dueño) debajo
// del título va «Gírela usted», la compuerta en 3D que la persona coloca con la llave (`GirelaE`). Las piezas
// «objection» siguen en el administrador pero ya no salen aquí.

import type { PropsSeccion } from "../registro";
import { texto } from "@/lib/contenido";
import { formatoE as formato } from "./formatoE";
import { rellenarE, TituloE } from "./comun";
import { GirelaE } from "./GirelaE";

export function ObjecionesE({ seccion }: PropsSeccion) {
  const a = seccion.ajustes;
  const t = (clave: string) => rellenarE(texto(a, clave));
  return (
    <section data-seccion={seccion.tipo} id={seccion.id} aria-labelledby={`titulo-${seccion.id}`} className="fondo-oscuro bg-[#0b2545] py-14 text-white md:py-20">
      <div className="marco-version">
        <div className="max-w-[760px]">
          <TituloE id={`titulo-${seccion.id}`} oscuro>
            {formato(t("heading"))}
          </TituloE>
        </div>
        <GirelaE />
      </div>
    </section>
  );
}
