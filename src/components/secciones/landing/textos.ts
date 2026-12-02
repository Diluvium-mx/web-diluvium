// Textos editables con datos adentro: «Viendo {n} de {total} reseñas» → «Viendo 12 de 238 reseñas». Sin dependencias:
// sirve en las piezas del teléfono y en las del servidor.

export const conValores = (t: string, valores: Record<string, string | number>) =>
  t.replace(/\{(\w+)\}/g, (todo, k: string) => (k in valores ? String(valores[k]) : todo));

// Textos de siempre de las piezas de B1 (los que estaban fijos en el código). Van aquí, en un archivo común, porque las
// partes del servidor (que leen la plantilla) y las del teléfono (que los muestran) los usan las dos.

export type TextosCarrito = {
  titulo: string;
  agregado: string;
  envio: string;
  gratis: string;
  total: string;
  nota: string;
  pagar: string;
  seguir: string;
  quitar: string;
  vacio: string;
  vacioBoton: string;
};
export const TEXTOS_CARRITO: TextosCarrito = {
  titulo: "Su carrito",
  agregado: "Se agregó a su carrito",
  envio: "Envío",
  gratis: "Gratis",
  total: "Total",
  nota: "IVA incluido · hasta 6 meses sin intereses",
  pagar: "Pagar ahora",
  seguir: "Seguir viendo",
  quitar: "Quitar",
  vacio: "Su carrito está vacío.",
  vacioBoton: "Ver la compuerta",
};

export type TextosMuro = { verMas: string; viendo: string; leerMas: string; resena: string; anterior: string; siguiente: string; verSeisMas: string };
export const TEXTOS_MURO: TextosMuro = {
  verMas: "Ver más",
  viendo: "{n} de {total} reseñas",
  leerMas: "… Mostrar más",
  resena: "Reseña {n} de {total}",
  anterior: "Anterior",
  siguiente: "Siguiente",
  verSeisMas: "Ver 6 más",
};

/** Tarjeta «¿Ya tienes tu compuerta?» del muro de reseñas y su ventana para escribir una (24-nov-2026). Cada texto se
 *  edita en la pestaña Textos (clave entre paréntesis en Resenas.tsx). */
export type TextosResenaNueva = {
  invitarTitulo: string;
  invitarTexto: string;
  invitarBoton: string;
  titulo: string;
  calificacion: string;
  comentario: string;
  comentarioEjemplo: string;
  fotos: string;
  nombre: string;
  enviar: string;
  gracias: string;
  graciasTexto: string;
};

export const TEXTOS_RESENA_NUEVA: TextosResenaNueva = {
  invitarTitulo: "¿Ya tiene su compuerta Diluvium?",
  invitarTexto: "Cuéntenos cómo le fue, su reseña ayuda a otras familias.",
  invitarBoton: "Escribir mi reseña",
  titulo: "Escriba su reseña",
  calificacion: "Su calificación",
  comentario: "Su comentario",
  comentarioEjemplo: "¿Cómo le fue con su compuerta?",
  fotos: "Agregue fotos de su compuerta instalada",
  nombre: "Su nombre",
  enviar: "Enviar mi reseña",
  gracias: "¡Gracias por su reseña!",
  graciasTexto: "La revisamos y aparecerá en la página muy pronto.",
};

/** Textos fijos de la compra que se editan en la pestaña Textos (con su valor de siempre). El recuadro de la medida
 *  (Producto 63 a 387) se rehízo el 30-nov-2026 con el diseño M4 que eligió el dueño (franja de color con foto) y, para
 *  la entrada muy angosta, el M2 (pregunta con botón). {cm} = la medida que escribió; {tamano}; {medidas} = el rango del tamaño («91 a 100 cm»). */
export type TextosCompra = {
  placeholder: string;
  teQueda: string;
  teQuedaDetalle: string;
  masAncha: string;
  masAnchaDetalle: string;
  masAnchaEnlace: string;
  mini: string;
  miniDetalle: string;
  miniEnlace: string;
  masAngosta: string;
  masAngostaDetalle: string;
  masAngostaEnlace: string;
  agotado: string;
  whatsapp: string;
  /** Mensaje ya escrito del botón de WhatsApp de la entrada muy angosta ({cm} = la medida que escribió). */
  mensajeAngosta: string;
};
export const TEXTOS_COMPRA: TextosCompra = {
  placeholder: "Ej. 95",
  teQueda: "Para su entrada de {cm} cm, la {tamano}",
  teQuedaDetalle: "De {medidas}.",
  masAncha: "Su entrada necesita una compuerta hecha a su medida",
  masAnchaDetalle: "Su entrada es más ancha que los tamaños estándar.",
  masAnchaEnlace: "Ver la hecha a la medida",
  mini: "Para su entrada, la Mini Compuerta",
  miniDetalle: "Su entrada es más angosta que la estándar. La Mini mide 30 cm de alto.",
  miniEnlace: "Ver la Mini Compuerta",
  masAngosta: "¿Su entrada mide {cm} cm?",
  masAngostaDetalle: "Es más angosta que nuestra compuerta más chica.",
  masAngostaEnlace: "Revisar mi caso por WhatsApp",
  agotado: "Agotado",
  whatsapp: "Pregúntenos por WhatsApp",
  mensajeAngosta: "Hola, mi entrada mide {cm} cm, ¿qué compuerta me recomiendan?",
};

export type TextosComoMedir = {
  tituloVideo: string;
  botonPasos: string;
  tituloPasos: string;
  botonVolver: string;
  pasos: [string, string, string];
  columnas: [string, string];
  tocaParaOir: string;
};
export const TEXTOS_COMO_MEDIR: TextosComoMedir = {
  tituloVideo: "¿Cómo medir su entrada?",
  botonPasos: "Ver pasos clave",
  tituloPasos: "3 pasos clave",
  botonVolver: "Volver al video",
  pasos: ["Mida el ancho de su entrada", "Elija su tamaño", "Recíbala y colóquela"],
  columnas: ["Tamaño", "Ancho de entrada"],
  tocaParaOir: "Toque para oír",
};
