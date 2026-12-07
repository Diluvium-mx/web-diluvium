// Piezas de la versión F (4-dic-2026): la que replica cómo vende bebbia.com, contada con la compuerta
// (docs/estudio-bebbia.md). La portada sigue el orden de Bebbia y la ficha es su configurador por pasos.

import type { ComponentType } from "react";
import type { PropsSeccion } from "../registro";
import { EncabezadoF } from "./EncabezadoF";
import { EntradaF } from "./EntradaF";
import { EquipoF } from "./EquipoF";
import { RespaldoF } from "./RespaldoF";
import { AsesorF } from "./AsesorF";
import { ResenasF } from "./ResenasF";
import { PasosF } from "./PasosF";
import { CalculadoraF } from "./CalculadoraF";
import { RecorridoF } from "./RecorridoF";
import { PreguntasF } from "./PreguntasF";
import { CierreF } from "./CierreF";
import { FranjaF } from "./FranjaF";
import { PieF } from "./PieF";
import { BarraF } from "./BarraF";
import { FichaF } from "./FichaF";
import { PruebaF } from "./PruebaF";
import { ConfianzaF } from "./ConfianzaF";
import { EmpresaF } from "./EmpresaF";

export const PIEZAS_F: Record<string, ComponentType<PropsSeccion>> = {
  "f-encabezado": EncabezadoF,
  "f-entrada": EntradaF,
  "f-equipo": EquipoF,
  "f-respaldo": RespaldoF,
  "f-asesor": AsesorF,
  "f-resenas": ResenasF,
  "f-pasos": PasosF,
  "f-calculadora": CalculadoraF,
  "f-recorrido": RecorridoF,
  "f-preguntas": PreguntasF,
  "f-cierre": CierreF,
  "f-franja": FranjaF,
  "f-pie": PieF,
  "f-barra": BarraF,
  "f-configurador": FichaF,
  "f-prueba": PruebaF,
  "f-confianza": ConfianzaF,
  "f-empresa": EmpresaF,
};
