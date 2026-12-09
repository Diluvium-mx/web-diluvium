// Versión H (4-dic-2026): prueba fija de un acomodo nuevo de la portada y la ficha de la compuerta, con las mismas
// letras y colores de la tienda (dueño, 4-dic-2026). Todavía no se edita en el administrador: si el dueño la aprueba,
// se pasa a secciones como las demás versiones.
//
// Las dos piezas nuevas tienen su opción sencilla lista para cambiarla (pedido del dueño). Se cambia aquí, o para
// verla sin tocar nada, con la dirección:
//   /v/h1?entrada=sencilla                                      portada sin el nivel del agua
//   /v/h1/products/compuerta-anti-inundaciones?selector=botones  ficha con botones de tamaño en vez de la cinta

export type Entrada = "nivel" | "sencilla";
export type Selector = "cinta" | "botones";

export const ENTRADA: Entrada = "nivel";
export const SELECTOR: Selector = "cinta";

export function entradaDe(valor: string | string[] | undefined): Entrada {
  return valor === "sencilla" || valor === "nivel" ? valor : ENTRADA;
}

export function selectorDe(valor: string | string[] | undefined): Selector {
  return valor === "botones" || valor === "cinta" ? valor : SELECTOR;
}

/** Propuestas de fondos (dueño, 8-dic-2026; fondosG.tsx y /editor/propuestas-g-fondos). Sin «fondo» en la dirección,
 *  G se ve como hoy. Se quita cuando el dueño elija. */
export type Fondo = "hoy" | "f1" | "f2" | "f3";

export function fondoDe(valor: string | string[] | undefined): Fondo {
  return valor === "f1" || valor === "f2" || valor === "f3" ? valor : "hoy";
}

/** Dirección de la versión H. */
export const BASE_G = "/v/h1";
export const FICHA_G = `${BASE_G}/products/compuerta-anti-inundaciones`;

/** WhatsApp de la tienda (el mismo de F1). */
export const WHATSAPP = "https://api.whatsapp.com/send?phone=526682419579";

/** Lo que aguanta cada compuerta (catálogo de la tienda). */
export const ALTO_COMPUERTA = 50;
export const ALTO_MINI = 30;

/** Aviso de garantía de la tienda de hoy, igual en todas las versiones (dueño, 3-dic-2026). */
export const GARANTIA =
  "1 año de garantía. Por defectos de fábrica. Si algo falla, le ayudamos. Y si no le convence, tiene 1 año para devolverla en su estado original y sin daños.";
