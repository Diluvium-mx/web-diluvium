// Versiones de la portada para las pruebas A/B (/v/<versión>). Aquí se arma y se revisa cada versión antes de que el
// dueño apruebe cuál va a la prueba real en Shopify. Nunca se indexan (metadatos, robots.txt y X-Robots-Tag).
//
// El contenido de cada versión vive en contenido/tema/index.<versión>.json y se edita en el administrador (Diseño de
// páginas › Plantillas › «Portada · versión …»).
// Dueño, 9-dic-2026: solo 3 versiones entran a las pruebas en vivo, A1, B1 y C1 (antes C1, D1 y E1). La 0 es la
// portada de hoy, sin cambios y fuera de las pruebas (antes «A»). F1, G1 y H1 (antes B1, F1 y G1) quedan en pausa.
// Para agregar una versión: docs/administrador.md › «Versiones de la portada».

import type { NombrePlantilla } from "@/lib/contenido";

export type Version = {
  /** Lo que va en la dirección: /v/<clave>. */
  clave: string;
  /** Lo que se manda a Clarity como «version» (0, A1, B1, C1…). */
  etiqueta: string;
  nombre: string;
  plantilla: NombrePlantilla;
  /** Ficha nueva de la compuerta de esta versión (/v/<clave>/products/compuerta-anti-inundaciones). La A usa la de hoy. */
  ficha?: NombrePlantilla;
  /** Ficha de cada uno de los demás productos en esta versión (23-nov-2026). Los que no están aquí usan «ficha». */
  fichas?: Partial<Record<string, NombrePlantilla>>;
  /** Las demás páginas de la versión (23-nov-2026): /v/<clave>/pages/contact, /pages/nosotros, /blogs/blog,
   *  /blogs/blog/<artículo> y /collections/all-products. La A no las tiene: sus enlaces van a la tienda de hoy. */
  paginas?: { contacto: NombrePlantilla; nosotros: NombrePlantilla; blog: NombrePlantilla; articulo: NombrePlantilla; coleccion: NombrePlantilla };
  /** Qué cambia en la ficha del producto (para la página /v). */
  cambiaFicha: string;
  recomendada?: boolean;
  /** En pausa (dueño, 9-dic-2026): se conserva, pero no entra en las pruebas ni se trabaja. */
  pausada?: boolean;
  /** La portada de hoy (versión 0): sirve de referencia y no entra en las pruebas en vivo. */
  fueraDePrueba?: boolean;
  /** Para la página /v: qué cambia, qué prueba y sus pros y contras (de la maqueta del 28-oct-2026). */
  cambia: string;
  prueba: string;
  aFavor: string;
  enContra: string;
};

/** Productos que tienen ficha propia en las versiones. Los enlaces a ellos dentro de una versión se quedan en la versión.
 *  La compuerta va primero (es la ficha que se prueba); los demás se agregaron el 23-nov-2026 con sus páginas de B1. */
export const PRODUCTOS_VERSION = [
  "compuerta-anti-inundaciones",
  "compuerta-anti-inundaciones-hecha-a-la-medida",
  "mini-compuerta",
  "tapon-inflable-anti-inundaciones",
  "funda-de-repuesto-compuerta-anti-inundaciones",
  "accesorio-tira-de-hule-de-repuesto",
  "accesorio-plastilina-de-secado-rapido",
];

/** Páginas de la tienda que tienen su versión en las versiones con «paginas» (para que los enlaces no se salgan). */
export const PAGINAS_VERSION: Record<string, keyof NonNullable<Version["paginas"]>> = {
  "/pages/contact": "contacto",
  "/pages/nosotros": "nosotros",
  "/blogs/blog": "blog",
  "/collections/all-products": "coleccion",
};

/** Nombre del experimento en Clarity («experiment»). */
export const EXPERIMENTO = "landing-b";

export const VERSIONES: Version[] = [
  {
    clave: "0",
    etiqueta: "0",
    nombre: "La página de hoy",
    fueraDePrueba: true,
    plantilla: "portada",
    cambiaFicha: "Nada: es la página de producto de hoy (la galería llena la primera pantalla del celular).",
    cambia: "Nada: es la portada actual, con las 2 barras de arriba, el carrusel de logos y el de reseñas.",
    prueba: "No entra en las pruebas en vivo; queda como referencia.",
    aFavor: "Es la que hoy vende.",
    enContra: "El precio aparece hasta la 4.ª pantalla del celular.",
  },
  {
    clave: "f1",
    etiqueta: "F1",
    nombre: "Antes y después",
    plantilla: "portada.f1",
    pausada: true,
    ficha: "producto.f1",
    fichas: {
      "compuerta-anti-inundaciones-hecha-a-la-medida": "producto.f1.medida",
      "mini-compuerta": "producto.f1.mini",
      "tapon-inflable-anti-inundaciones": "producto.f1.tapon",
      "funda-de-repuesto-compuerta-anti-inundaciones": "producto.f1.funda",
      "accesorio-tira-de-hule-de-repuesto": "producto.f1.tira",
      "accesorio-plastilina-de-secado-rapido": "producto.f1.plastilina",
    },
    paginas: { contacto: "contacto.f1", nosotros: "nosotros.f1", blog: "blog.f1", articulo: "articulo.f1", coleccion: "coleccion.f1" },
    cambiaFicha: "Página de producto nueva. La primera foto de la galería es el antes y después que se arrastra.",
    cambia: "Una foto que se desliza con el dedo: de un lado la entrada con costales y del otro la misma entrada con la compuerta.",
    prueba: "Que ver el resultado real, y tocarlo, convence más que leerlo.",
    aFavor: "Muestra la realidad sin video, se mueve con la mano y usa material propio.",
    enContra: "Si la foto de «antes» no se entiende rápido, pierde fuerza.",
  },
];

VERSIONES.push({
  clave: "a1",
  etiqueta: "A1",
  nombre: "Clara y con ayuda",
  plantilla: "portada.a1",
  ficha: "producto.a1",
  fichas: {
    "compuerta-anti-inundaciones-hecha-a-la-medida": "producto.a1.medida",
    "mini-compuerta": "producto.a1.mini",
    "tapon-inflable-anti-inundaciones": "producto.a1.tapon",
    "funda-de-repuesto-compuerta-anti-inundaciones": "producto.a1.funda",
    "accesorio-tira-de-hule-de-repuesto": "producto.a1.tira",
    "accesorio-plastilina-de-secado-rapido": "producto.a1.plastilina",
  },
  paginas: { contacto: "contacto.a1", nosotros: "nosotros.a1", blog: "blog.a1", articulo: "articulo.a1", coleccion: "coleccion.a1" },
  cambiaFicha: "Ficha para 40-60 años: fotos grandes con flechas, las puertas dibujadas a su tamaño para elegir el tuyo, la fecha en que llegaría y WhatsApp o llamar siempre a la mano.",
  cambia: "Pensada para el cliente ideal (40 a 60 años, en el celular): fondo claro, letra y botones grandes, nada que se mueva solo, «Te atiende una persona», confianza (Shark Tank, Mercado Libre, Amazon) y barra fija de WhatsApp y teléfono.",
  prueba: "Que una página fácil de leer y con ayuda humana a la mano convenza más a quien de verdad compra.",
  aFavor: "Se lee sin lentes, se compra desde la portada y siempre hay a quién preguntar.",
  enContra: "Es más larga; está en revisión.",
});

// Versión B (25-nov-2026): basada en cómo vende andafacil.com (docs/estudio-andafacil.md), sin el recuadro «Lo que ves es
// lo que pagas» ni la calculadora de pagos (dueño). Se le habla de «tú».
VERSIONES.push({
  clave: "b1",
  etiqueta: "B1",
  nombre: "Le guía paso a paso",
  plantilla: "portada.b1",
  ficha: "producto.b1",
  fichas: {
    "compuerta-anti-inundaciones-hecha-a-la-medida": "producto.b1.medida",
    "mini-compuerta": "producto.b1.mini",
    "tapon-inflable-anti-inundaciones": "producto.b1.tapon",
    "funda-de-repuesto-compuerta-anti-inundaciones": "producto.b1.funda",
    "accesorio-tira-de-hule-de-repuesto": "producto.b1.tira",
    "accesorio-plastilina-de-secado-rapido": "producto.b1.plastilina",
  },
  paginas: { contacto: "contacto.b1", nosotros: "nosotros.b1", blog: "blog.b1", articulo: "articulo.b1", coleccion: "coleccion.b1" },
  cambiaFicha: "Ficha tipo tienda grande: precio enorme, asistente de 3 pasos para elegir el tamaño, galería con «Ampliar», ficha técnica, «Las 12 dudas más comunes» y todas las reseñas por páginas.",
  cambia: "Una tienda que te guía: franja de avisos arriba, asistente para elegir el tamaño, Shark Tank, dónde más nos encuentras (Mercado Libre y Amazon), todas las reseñas con filtros y WhatsApp flotante en todas las páginas.",
  prueba: "Que guiar paso a paso y mostrar toda la confianza de una tienda grande convenza más que una página corta.",
  aFavor: "Resuelve las dudas sin salir de la página y elige el tamaño por ti.",
  enContra: "Tiene mucho contenido; está en revisión.",
});

// Versión C (1-dic-2026): pone en práctica docs/investigacion-portada-y-producto.md. La portada cuenta la historia y la
// ficha ayuda a decidir; toma lo mejor de B, C y D. Se le habla de «usted».
VERSIONES.push({
  clave: "c1",
  etiqueta: "C1",
  nombre: "Cuenta la historia y luego decide",
  plantilla: "portada.c1",
  ficha: "producto.c1",
  fichas: {
    "compuerta-anti-inundaciones-hecha-a-la-medida": "producto.c1.medida",
    "mini-compuerta": "producto.c1.mini",
    "tapon-inflable-anti-inundaciones": "producto.c1.tapon",
    "funda-de-repuesto-compuerta-anti-inundaciones": "producto.c1.funda",
    "accesorio-tira-de-hule-de-repuesto": "producto.c1.tira",
    "accesorio-plastilina-de-secado-rapido": "producto.c1.plastilina",
  },
  paginas: { contacto: "contacto.c1", nosotros: "nosotros.c1", blog: "blog.c1", articulo: "articulo.c1", coleccion: "coleccion.c1" },
  cambiaFicha: "Ficha que decide: precio grande junto a la foto con el de antes tachado y su porcentaje, meses con el pago de cada mes, tamaños con «¿Cómo medir?», garantía junto al botón, la pila de lo que recibe, todas las reseñas con barras, secciones plegables y barra fija de compra.",
  cambia: "Portada que cuenta la historia, casi sin precio: la promesa con un video real, lo que está en juego, el resultado, 3 pasos, dudas con «aunque», dónde se usa, 3 reseñas, los productos y la nota de Los Mochis. Cada parte deja una pregunta que la siguiente contesta.",
  prueba: "Que separar el trabajo de cada página (la portada lleva a la compuerta y la ficha cierra la venta) venda más que hacer todo en las dos.",
  aFavor: "Sigue lo que hacen los temas oficiales de Shopify y lo que piden Baymard, NN/g y Hormozi.",
  enContra: "Es nueva; está en revisión.",
});

// Versión G (4-dic-2026): replica cómo vende bebbia.com (docs/estudio-bebbia.md), contada con la compuerta. La ficha es
// el configurador por pasos y sirve para todos los productos (no lleva «fichas»). Se le habla de «usted».
VERSIONES.push({
  clave: "g1",
  etiqueta: "G1",
  nombre: "Como Bebbia, paso a paso",
  plantilla: "portada.g1",
  pausada: true,
  ficha: "producto.g1",
  cambiaFicha: "La ficha es un configurador como el de Bebbia: barra de avance con el producto y el precio, y una pregunta por pantalla (cuánto mide su entrada, su tamaño, revisar y añadir al carrito).",
  cambia: "Portada con el orden de Bebbia: promesa con precio y meses, la compuerta con puntos que se tocan, Shark Tank, un formulario que abre WhatsApp, reseñas, 3 pasos, una calculadora de lo que cuesta cada temporada, el recorrido del agua capa por capa, preguntas con buscador y barra flotante.",
  prueba: "Que una página clara de servicio, con calculadora y una pregunta a la vez para comprar, convenza más que una tienda larga.",
  aFavor: "Copia la forma de vender de una marca grande que vende por anuncios, con cuentas y pasos que guían.",
  enContra: "Es nueva; está en revisión. Sus páginas de Contacto, Nosotros y Blog son las de la tienda.",
});

// Orden en la página /v: primero las 3 de las pruebas en vivo, luego la de hoy y al final las que están en pausa.
const ORDEN = ["a1", "b1", "c1", "0", "f1", "g1"];
VERSIONES.sort((x, y) => ORDEN.indexOf(x.clave) - ORDEN.indexOf(y.clave));

export function version(clave: string): Version | undefined {
  return VERSIONES.find((v) => v.clave === clave);
}

/** Ficha de un producto dentro de una versión F (la propia del producto o, si no tiene, la de la compuerta). */
export function fichaDe(v: Version, producto: string): NombrePlantilla | undefined {
  return v.fichas?.[producto] ?? v.ficha;
}
