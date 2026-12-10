// Piezas nuevas de la versión A (dueño, 7-dic-2026: revisión de portada y ficha, docs/revision-portada-y-ficha.md).
// Las de antes siguen en registro.tsx; las nuevas viven aquí para no tocar más la lista que comparten las versiones.

import type { ComponentType } from "react";
import type { PropsSeccion } from "../registro";
import { CajaC } from "./CajaC";
import { BeneficiosC } from "./BeneficiosC";
import { VideoInstalacionC } from "./VideoInstalacionC";
import { DetallesC } from "./DetallesC";
import { FichaTecnicaC } from "./FichaTecnicaC";
import { TaponC } from "./TaponC";
import { ProblemaC } from "./ProblemaC";
import { ResultadoC } from "./ResultadoC";
import { ObjecionesC } from "./ObjecionesC";
import { UsosC } from "./UsosC";
import { CategoriasC } from "./CategoriasC";
import { ResenasCortasC } from "./ResenasCortasC";
import { FamiliaC } from "./FamiliaC";
import { ComparacionC } from "./ComparacionC";
import { TestimoniosC } from "./TestimoniosC";

export const PIEZAS_C: Record<string, ComponentType<PropsSeccion>> = {
  "c-caja": CajaC,
  "c-beneficios": BeneficiosC,
  "c-video": VideoInstalacionC,
  "c-detalles": DetallesC,
  "c-ficha-tecnica": FichaTecnicaC,
  "c-tapon": TaponC,
  "c-problema": ProblemaC,
  "c-resultado": ResultadoC,
  "c-objeciones": ObjecionesC,
  "c-usos": UsosC,
  "c-categorias": CategoriasC,
  "c-resenas-cortas": ResenasCortasC,
  "c-familia": FamiliaC,
  "c-comparacion": ComparacionC,
  "c-testimonios": TestimoniosC,
};
