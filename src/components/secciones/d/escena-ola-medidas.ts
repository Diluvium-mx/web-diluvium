// Medidas de la escena de la primera pantalla de B (d/escena-ola.ts), aparte para que la página las use sin cargar three.

/** Lo que el lienzo sobresale de la caja de las fotos, en anchos de la caja. */
export const LIENZO = { izquierda: 0.12, derecha: 0.2, arriba: 0.06, abajo: 0.24 };
/** En celular el cuadro sobresale más a la izquierda, hasta pasar la orilla de la pantalla (la caja mide 280 px y queda
 *  centrada), para que el agua salga de la orilla sin difuminado (dueño, 10-dic-2026). Lo que pasa de la orilla se corta. */
export const LIENZO_CEL = { ...LIENZO, izquierda: 0.36 };
/** Dónde va cada foto dentro de la caja (cuadrada), en fracciones de su ancho. Si cambian las fotos, solo cambia aquí. */
export const FOTOS = {
  funda: { x: 0.08, y: 0.15, w: 0.82, h: 0.82 / (1400 / 1036) },
  compuerta: { x: 0.08, y: 0.32, w: 0.84, h: 0.84 / (1400 / 927) },
};
/** Tiempos de la animación, en segundos desde que empieza el video (dueño, 10-dic-2026: que arranque luego, sin tiempo
 *  muerto; después del golpe de la ola la compuerta gira de frente enseñando la funda y sube hasta quedar exacta en
 *  la funda de la foto final; ahí se vuelve esa foto sin que se note y la compuerta aparece enfrente. Nunca se
 *  vuelve a voltear a la vista de atrás). La escena (escena-ola.ts) lee de aquí. Si cambian, volver a grabar el video
 *  con npm run render:hero-b. */
export const FASES = {
  /** El lienzo 3D aparece sobre la foto (con la foto real pegada encima: no se nota). */
  lienzoEntra: [0, 0.05],
  /** La foto de la página (y su sombra) se va debajo del lienzo. */
  fotoSale: [0.05, 0.25],
  /** El modelo 3D aparece debajo de la foto pegada. */
  modeloEntra: [0.2, 0.55],
  /** Inicio: la foto pegada se desvanece y queda el modelo 3D (lo que se ve del cambio de foto a 3D). */
  fotoAModelo: [0.25, 0.85],
  /** Gira a tres cuartos y baja al piso. */
  giroAlPiso: [0.25, 1.6],
  /** La ola llega por la izquierda. */
  ola: [1.6, 2.4],
  /** Choca, salpica y se calma. */
  choque: [2.4, 3.6],
  /** El agua se va. */
  aguaSeVa: [3.6, 4.2],
  /** Se levanta del piso y sigue girando a nuestra derecha hasta quedar de frente: enseña la funda con el logo. */
  giroAlFrente: [3.7, 5.1],
  /** De frente, sube un poco hasta quedar exacto en el lugar y tamaño de la funda de la foto final. */
  subeArriba: [4.85, 5.35],
  /** La foto real de la funda aparece pegada sobre la funda 3D, que ya está quieta en el mismo lugar (no se nota). */
  modeloAFoto: [5.35, 5.75],
  /** La foto de la funda de la página aparece debajo del 3D, en el mismo lugar. */
  fundaEntra: [5.55, 5.75],
  /** El modelo 3D se va debajo de la foto pegada. */
  modeloSale: [5.75, 5.9],
  /** El lienzo 3D se va (debajo ya está la misma foto de la funda). */
  lienzoSale: [5.85, 6.0],
  /** Un solo desvanecido en cuanto termina de subir: la compuerta de la foto final aparece despacio enfrente de la
   *  funda (va encima del lienzo); a la vez, debajo, la funda 3D se vuelve su foto sin que se note. */
  compuertaEntra: [5.35, 6.05],
} as const satisfies Record<string, readonly [number, number]>;
export const DURACION = 6.3;
/** La ola y el agua se escribieron con otros segundos; esto los corre para que caigan en FASES.ola. */
export const DESFASE_AGUA = 1.4;

/** Las dos fotos. Si el dueño las cambia: nuevas fotos aquí (y su proporción en FOTOS) y volver a grabar el video con
 *  npm run render:hero-b (herramientas/render-hero-b.mjs). */
export const FOTO_FUNDA = "/media/hero-b/funda-sola.png";
export const FOTO_COMPUERTA = "/media/hero-b/compuerta-por-detras.png";

/** El video grabado de la escena y sus dos fotos quietas: «inicio», el primer cuadro (solo la compuerta por detrás), la
 *  que se ve al cargar; «quieta», el último (la funda atrás y la compuerta enfrente), la que queda al terminar (dueño,
 *  10-dic-2026). El cuadro del video es el del lienzo: la caja de las fotos más lo que sobresale (LIENZO). */
export const VIDEO_HERO = {
  inicio: "/media/hero-b/hero-b-inicio.webp",
  quieta: "/media/hero-b/hero-b-quieta.webp",
  inicioCel: "/media/hero-b/hero-b-inicio-cel.webp",
  quietaCel: "/media/hero-b/hero-b-quieta-cel.webp",
  compu: { webm: "/media/hero-b/hero-b-compu.webm", mov: "/media/hero-b/hero-b-compu.mov" },
  cel: { webm: "/media/hero-b/hero-b-cel.webm", mov: "/media/hero-b/hero-b-cel.mov" },
};
