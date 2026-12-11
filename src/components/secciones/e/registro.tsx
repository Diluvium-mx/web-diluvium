// Piezas de la versión C (1-dic-2026): la portada que cuenta la historia y la ficha que decide
// (docs/investigacion-portada-y-producto.md). Las páginas secundarias (título, productos, contacto, historia, premios,
// mensaje, blog y artículo) usan las piezas de C y D (cd/) con el estilo de D, que es el de E, y su propio tipo «e-…»
// para que el mapa y el editor de E las reconozcan.

import type { ComponentType } from "react";
import type { PropsSeccion } from "../registro";
import { TituloCD } from "../cd/TituloCD";
import { ProductosCD } from "../cd/ProductosCD";
import { ContactoCD } from "../cd/ContactoCD";
import { CitaCD, HistoriaCD } from "../cd/NosotrosCD";
import { ArticuloCD, BlogCD } from "../cd/BlogCD";
import { CorreoCD } from "../cd/CorreoCD";
import { ComparacionE } from "./ComparacionE";
import type { Estilo } from "../cd/estilo";
import { EncabezadoE } from "./EncabezadoE";
import { EntradaE } from "./EntradaE";
import { ProblemaE } from "./ProblemaE";
import { ResultadoE } from "./ResultadoE";
import { PasosE } from "./PasosE";
import { ObjecionesE } from "./ObjecionesE";
import { UsosE } from "./UsosE";
import { ResenasCortasE } from "./ResenasCortasE";
import { FamiliaE } from "./FamiliaE";
import { FundadorE } from "./FundadorE";
import { DudasE } from "./DudasE";
import { CierreE } from "./CierreE";
import { PieE } from "./PieE";
import { FichaE } from "./FichaE";
import { PilaE } from "./PilaE";
import { BeneficiosE } from "./BeneficiosE";
import { VideoE } from "./VideoE";
import { ResenasE } from "./ResenasE";
import { PlegablesE } from "./PlegablesE";
import { DespuesE } from "./DespuesE";
import { OtrosE } from "./OtrosE";
import { PremiosE } from "./PremiosE";
import { conDisenoE } from "./DisenoE";

type PiezaCD = ComponentType<PropsSeccion & { estilo: Estilo }>;

/** Una pieza de cd/ con el estilo de D (el de E). En E no va la rayita amarilla bajo el título (dueño, 1-dic-2026):
 *  se esconde desde aquí («Raya» de cd/estilo.tsx es el único span w-16 de cd/) para no tocar las piezas de C y D. La
 *  etiqueta de arriba no sale porque las plantillas de E no traen «subheading». */
function estiloE(Pieza: PiezaCD): ComponentType<PropsSeccion> {
  function PiezaE(props: PropsSeccion) {
    return (
      <div className="contents [&_span.w-16.rounded-full]:hidden">
        <Pieza {...props} estilo="d" />
      </div>
    );
  }
  return PiezaE;
}

const PIEZAS: Record<string, ComponentType<PropsSeccion>> = {
  // Portada.
  "e-encabezado": EncabezadoE,
  "e-entrada": EntradaE,
  "e-problema": ProblemaE,
  "e-resultado": ResultadoE,
  "e-pasos": PasosE,
  "e-objeciones": ObjecionesE,
  "e-usos": UsosE,
  "e-resenas-cortas": ResenasCortasE,
  "e-familia": FamiliaE,
  "e-fundador": FundadorE,
  "e-dudas": DudasE,
  "e-cierre": CierreE,
  "e-pie": PieE,
  // Formulario de correo con su ventana (dueño, 9-dic-2026, docs/cro.md › S9): la pieza compartida de B (cd/CorreoCD) con
  // el estilo de D, que es el de C.
  // C: la foto en un marco dentro de la tarjeta (dueño 11-dic-2026, Mapa 443; fotoMarco en cd/CorreoCD).
  "e-correo": estiloE((props) => <CorreoCD {...props} fotoMarco />),
  // Tabla contra sacos de arena y tablas de madera (dueño, 9-dic-2026, docs/cro.md › S7), diseño T4 compartido.
  "e-comparacion": ComparacionE,
  // Ficha de producto.
  "e-ficha": FichaE,
  "e-pila": PilaE,
  "e-beneficios": BeneficiosE,
  "e-video": VideoE,
  "e-resenas": ResenasE,
  "e-plegables": PlegablesE,
  "e-despues": DespuesE,
  "e-otros": OtrosE,
  // Páginas secundarias.
  "e-titulo": estiloE(TituloCD),
  "e-productos": estiloE(ProductosCD),
  "e-contacto": estiloE(ContactoCD),
  "e-historia": estiloE(HistoriaCD),
  // Desde el 8-dic-2026 E tiene su propia pieza de premios (tarjetas que se pasan de lado).
  "e-premios": PremiosE,
  "e-cita": estiloE(CitaCD),
  "e-blog": estiloE(BlogCD),
  "e-articulo": estiloE(ArticuloCD),
};

/** Cada pieza de E con sus letras y, menos el encabezado y el pie, con su degradado y su corte en
 *  diagonal (DisenoE.tsx y fondos-e.css, dueño 8-dic-2026). */
const SIN_FONDO = new Set(["e-encabezado", "e-pie"]);
export const PIEZAS_E: Record<string, ComponentType<PropsSeccion>> = Object.fromEntries(
  Object.entries(PIEZAS).map(([tipo, Pieza]) => [tipo, conDisenoE(Pieza, !SIN_FONDO.has(tipo))]),
);
