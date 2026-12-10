// Piezas propias de la versión B (25-nov-2026): portada, ficha, asistente para elegir el tamaño, reseñas por páginas,
// las 12 dudas, confianza, ficha técnica, otros productos, encabezado, pie y WhatsApp flotante. Desde el 7-dic-2026,
// también la historia de la portada (HistoriaD) y las partes nuevas de la ficha (FichaExtrasD). Desde el 8-dic-2026
// (rediseño para que D sea distinta de C), las partes nuevas de la portada (PortadaPartesD) y de la ficha (FichaPartesD).

import type { ComponentType } from "react";
import type { PropsSeccion } from "../registro";
import { EncabezadoD } from "./EncabezadoD";
import { PortadaD } from "./PortadaD";
import { AsistenteD } from "./AsistenteD";
import { MedirD } from "./MedirD";
import { FichaD } from "./FichaD";
import { ResenasD } from "./ResenasD";
import { DudasD } from "./DudasD";
import { ConfianzaD } from "./ConfianzaD";
import { EspecificacionesD } from "./EspecificacionesD";
import { OtrosD } from "./OtrosD";
import { PagosD } from "./PagosD";
import { CierreD } from "./CierreD";
import { PieD } from "./PieD";
import { BarraD } from "./BarraD";
import { ObjecionesD, PasosD, ProblemaD, ResultadoD, UsosD } from "./HistoriaD";
import { BeneficiosD, DespuesD, PilaD, VideoD } from "./FichaExtrasD";
import { AcompanaD, AsesorD, CategoriasD, ConfiarD, PromesasD, ReciboD } from "./PortadaPartesD";
import { ComparacionD } from "./ComparacionD";
import { CajaD, FuerteD, TamanoD, TotalD } from "./FichaPartesD";
import { PIEZAS_CD } from "../cd/registro";
import { conDisenoD } from "./DisenoD";

const PROPIAS: Record<string, ComponentType<PropsSeccion>> = {
  "d-encabezado": EncabezadoD,
  "d-portada": PortadaD,
  "d-asistente": AsistenteD,
  "d-medir": MedirD,
  "d-ficha": FichaD,
  "d-resenas": ResenasD,
  "d-dudas": DudasD,
  "d-confianza": ConfianzaD,
  "d-especificaciones": EspecificacionesD,
  "d-otros": OtrosD,
  "d-pagos": PagosD,
  "d-cierre": CierreD,
  "d-pie": PieD,
  "d-barra": BarraD,
  "d-problema": ProblemaD,
  "d-resultado": ResultadoD,
  "d-pasos": PasosD,
  "d-objeciones": ObjecionesD,
  "d-usos": UsosD,
  "d-pila": PilaD,
  "d-beneficios": BeneficiosD,
  "d-video": VideoD,
  "d-despues": DespuesD,
  "d-promesas": PromesasD,
  "d-recibo": ReciboD,
  "d-acompana": AcompanaD,
  "d-confiar": ConfiarD,
  "d-asesor": AsesorD,
  "d-categorias": CategoriasD,
  "d-comparacion": ComparacionD,
  "d-total": TotalD,
  "d-tamano": TamanoD,
  "d-caja": CajaD,
  "d-fuerte": FuerteD,
};

// Letras y fondos de D (dueño, 8-dic-2026): cada pieza propia va con las letras de D, y las compartidas de cd/ que usa D
// (d-titulo, d-premios…) también, con su fondo con diseño puesto desde afuera (DisenoD.tsx). Van después de PIEZAS_CD en
// el registro general, así que estas ganan.
export const PIEZAS_D: Record<string, ComponentType<PropsSeccion>> = {
  ...Object.fromEntries(Object.entries(PIEZAS_CD).filter(([tipo]) => tipo.startsWith("d-")).map(([tipo, Pieza]) => [tipo, conDisenoD(Pieza, true)])),
  ...Object.fromEntries(Object.entries(PROPIAS).map(([tipo, Pieza]) => [tipo, conDisenoD(Pieza)])),
};
