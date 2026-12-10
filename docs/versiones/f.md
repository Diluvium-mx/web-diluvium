# Versión F · hoja del chat «Web F – Diseño»

> **Letras nuevas (dueño, 9-dic-2026).** **En pausa:** no se trabaja hasta que el dueño la reactive. Esta versión antes se llamaba **B**. Lo escrito en esta hoja
> antes del 9-dic-2026 usa las letras viejas: B = hoy F, C = hoy A, D = hoy B, E = hoy C, F = hoy G, G = hoy H, y
> la «A» de antes (la tienda de hoy) es la 0. Tabla completa en `docs/sesiones.md` › Las versiones.
>
> **Portada, lo que siempre lleva (dueño, 9-dic-2026).** Al retomar esta versión, su portada debe tener las 10 partes de
> `docs/cro.md` › «Lo que siempre lleva la portada» (S1 a S10). Mientras siga en pausa no se toca nada.

> **La foto más fuerte va primero (dueño, 9-dic-2026).** Al retomar esta versión, en cada parte con varias fotos la primera es la que hace sentir el mensaje con más fuerza (`docs/cro.md` › «Decisiones del dueño»).
>
> **Tablas de comparación con fotos grandes (dueño, 9-dic-2026).** Al retomar esta versión, las fotos de las otras opciones (sacos, tablas) van a todo lo ancho de su columna, sin el nombre escrito y sin la lupa grande. Lo que se compara va en su columna de la izquierda, como en la tabla de hoy, nunca como píldoras (`docs/cro.md` › «Decisiones del dueño»).
>
> **Cambios del dueño del 10-dic-2026.** Al retomar esta versión, aplicar la lista de ese día en `docs/cro.md` › «Decisiones del dueño». Incluye caja de compra de C, logos de pago, botones con movimiento, ficha técnica, fondos sin cortes con gotas y garantía en todos los productos.

**Qué es.** La primera versión de prueba, la más cercana a la tienda de hoy, con antes y después. Sus partes son las
`landing-*`. **H toma el encabezado y el pie de F**: si F los cambia, también cambian en H.

**Direcciones.** `/v/f1` · `/v/f1/products/compuerta-anti-inundaciones` · Contacto, Nosotros, Blog y Productos en
`/v/f1/pages/…`, `/v/f1/blogs/blog`, `/v/f1/collections/all-products` · editor `/editor/f` (con `?mapa`).

**Archivos.** `contenido/tema/*.f1*.json` (13 plantillas) y `src/components/secciones/landing/`.

## Primero: CRO
Revisar la portada y la ficha contra `docs/cro.md` y enseñarle al dueño lo que falta, ordenado. En la revisión del
7-dic la portada salió «Regular (casi bien)» y la ficha «Regular» (`docs/revision-portada-y-ficha.md` › B). Desde
entonces la ficha ganó beneficios, video con controles, lo que trae la caja y el botón de Shark Tank.

## Pendientes
- Portada (9-dic): el dueño elige el centro (M1 a M4) y la división (O1 a O4) en `/editor/propuestas-b-portada`. Foto 292 de Fotos comunes.
- CRO del 8-dic: el dueño todavía no elige cuáles de las 22 propuestas aplicar, ni contesta 5 preguntas (la tabla de
  tamaños y «Para su medida exacta» en la portada, Amazon y ML arriba, la barra de oferta en G, el horario y el nombre
  del fundador).

## Decisiones del dueño que no se regresan
- La portada usa el mismo muro de reseñas que la ficha (`dos_columnas`), con 4 elegidas y «Ver más» ahí mismo.
- Portada = empresa, ficha = producto (7-dic).
- Fondos «Cielo» (8-dic): celeste con luces suaves en cada parte, portada y ficha con su degradado, cierre azul con
  brillo, títulos en negritas con su palabra resaltada en azul (==así== en la plantilla). Nunca palabras ni textos en
  el fondo. Las letras de B se quedan (Archivo, Instrument Sans). Código: `versiones.css` › clase `fondos-cielo`, solo
  en `MarcoVersionB.tsx` (G tiene su marco y no cambia). Imágenes de las 3 propuestas en `docs/version-f/fondos/`.
- Frases descartadas en B también (8-dic): ni «sin obras», ni «hecha en Los Mochis», ni «vista en»; Shark Tank dice
  «Así como lo vio en». Los Mochis solo en la dirección, recoger en la oficina y «¿Dónde están?».

## Leer
`docs/administrador.md` › Versiones de la página para pruebas · `docs/revision-portada-y-ficha.md` › B.

## Bitácora (la más nueva arriba)
- 9-dic-2026. «Colocar», nunca «poner» (regla del dueño para todas): 32 lugares de B (plantillas, textos de fotos y preguntas-banco). Los 3 WhatsApp de repuestos con su propia pregunta, sin «:». La descripción de la funda y la tira (del catálogo) se corrige solo en B («su compuerta», «expandirla», «cambiarla»; Ficha.tsx). «primer lugar para Diluvium» en Nosotros. `npm run textos -- b1` en orden.
- 9-dic-2026. Portada. La tabla de tamaños de «Cómo funciona» (Mapa 184) ya no lleva a la ficha, al tocar un tamaño se abre abajo la compuerta con «Eligió la Chica», «De 79 a 90 cm.» y el botón «Ver la compuerta Chica», como el resultado de la medida en la ficha (PasosMedir, Sello de CompraFicha). «+200 reseñas» de la ficha se queda así (dueño). Foto 292 (Quiénes somos) encargada a Fotos comunes. Propuestas en `/editor/propuestas-b-portada`. Centro de la primera pantalla en lugar del antes y después, M1 mapa de México, M2 casa tranquila de noche, M3 reseñas que cambian solas, M4 la gente de Diluvium (G24). División entre partes, O1 marea en capas, O2 ola de puntos, O3 loma con filo naranja, O4 corte inclinado (Olas.tsx, «FormaPropuesta»). Imágenes en `docs/version-f/portada-propuestas/`. Falta que el dueño elija.
- 9-dic-2026. Revisión de ventas del 8-dic (aprobada por el dueño). Ficha con «Envío gratis, llega en 3 a 5 días» junto al
  precio (nota del precio en renglones). Botón bajo la compra «¿Dudas? Escríbanos por WhatsApp» en todas las fichas de B.
  Contacto, mensaje de «¿Realizan envíos a todo México?» pregunta si llega a su ciudad. Shark Tank ya estaba en la ficha
  (7-dic). Reseñas sin cifra exacta, «Más de 200 reseñas» abajo del muro, «Reseña 7» sin total y la hecha a la medida
  solo con su calificación y estrellas.
- 8-dic-2026. Horario completo en dos renglones (Contacto pregunta 6 y `landing/preguntas-banco.ts`, que también leen G y
  llms.txt). Las tarjetas de preguntas de B respetan los renglones de cada respuesta. Amazon y Mercado Libre con el nombre
  más grande (en la portada solo en computadora, en el celular no cabían en un renglón). «Tira de hule» ya no repite el
  título («Evita que el agua se cuele por las orillas.»).
- 8-dic-2026. El dueño pidió un ícono dibujado justo donde estaba cada emoji. Flecha en los títulos de preguntas de
  portada y ficha (abajo en celular, a la derecha en computadora), globo con «?» después de «¿Su entrada mide más de 120
  cm?» y trofeo dorado antes de «Reconocimientos y premios». Se ponen con la marca `[icono-abajo]`, `[icono-duda]` o
  `[icono-trofeo]` en el texto (`landing/formato.tsx`, dibujos en `landing/iconos-dibujados.tsx`).
- 8-dic-2026. Sin emojis en B (regla «Íconos, no emojis»). Fuera 👇🏻 de los títulos de preguntas, 🤔 de «¿Su entrada mide
  más de 120 cm?» y 🏆 de «Reconocimientos y premios». `landing/Preguntas.tsx` ya no cambia la mano 👇 por 👉.
- 8-dic-2026. Regla «el botón responde a lo que va antes». Cierre de las 13 plantillas «¿Otra duda? Escríbala por
  WhatsApp.». Tarjeta de reseñas «Su reseña ayuda a otras familias», «¿Ya tiene su compuerta Diluvium?» y botón «Cuéntenos
  cómo le fue». Entrada más angosta que la Mini «¿Quiere que revisemos su caso?» y «Sí, revisar mi caso por WhatsApp».
  «¿Su entrada mide más de 120 cm?» sin enlace se dejó igual (decisión del dueño del 21-nov).
- 8-dic-2026. Fotos nuevas del empleado de unos 40 años (aprobadas por el dueño en «Web – Fotos comunes»). G22 en el
  primer bloque de Contacto y G21 en la cita de Nosotros. «Lista para poner» pasó a «lista para colocar» en portada y ficha.
- 8-dic-2026. El dueño eligió los fondos «Cielo» y quedaron en toda la portada, la ficha y las demás páginas de B.
  Palabra resaltada en 13 títulos. La página de propuestas se movió a `_para-borrar/2026-12-08/`.
- 8-dic-2026. Frases descartadas fuera de las 11 plantillas de B y de `landing/preguntas-banco.ts` (lo comparten C, G
  y llms.txt). «Los Mochis» bajó de 16 a 5. El texto del pie también cambió en G, que usa el pie de B.
- 8-dic-2026. Revisión de CRO de portada y ficha enseñada al dueño (22 propuestas, 5 preguntas).
- 8-dic-2026. Hoja creada al reordenar los chats.
