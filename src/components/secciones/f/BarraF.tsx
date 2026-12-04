// Sección «f-barra»: la barra flotante de abajo (BarraFCliente). Aquí se rellenan los textos con el precio del catálogo.

import type { PropsSeccion } from "../registro";
import { texto } from "@/lib/contenido";
import { rellenarF } from "./comun";
import { BarraFCliente } from "./BarraFCliente";

export function BarraF({ seccion }: PropsSeccion) {
  const a = seccion.ajustes;
  const t = (clave: string) => rellenarF(texto(a, clave));
  return (
    <BarraFCliente
      tipo={seccion.tipo}
      price_text={t("price_text")}
      before_text={t("before_text")}
      text={t("text")}
      button_link={texto(a, "button_link")}
      button_text={texto(a, "button_text")}
      close_text={texto(a, "close_text")}
    />
  );
}
