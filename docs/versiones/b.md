# Versión B · hoja del chat «Web B – Diseño»

**Qué es.** La primera versión de prueba, la más cercana a la tienda de hoy, con antes y después. Sus partes son las
`landing-*`. **G toma el encabezado y el pie de B**: si B los cambia, también cambian en G (avisarle al chat de G).

**Direcciones.** `/v/b1` · `/v/b1/products/compuerta-anti-inundaciones` · Contacto, Nosotros, Blog y Productos en
`/v/b1/pages/…`, `/v/b1/blogs/blog`, `/v/b1/collections/all-products` · editor `/editor` (con `?mapa`).

**Archivos.** `contenido/tema/*.b1*.json` (13 plantillas) y `src/components/secciones/landing/`.

## Primero: CRO
Revisar la portada y la ficha contra `docs/cro.md` y enseñarle al dueño lo que falta, ordenado. En la revisión del
7-dic la portada salió «Regular (casi bien)» y la ficha «Regular» (`docs/revision-portada-y-ficha.md` › B). Desde
entonces la ficha ganó beneficios, video con controles, lo que trae la caja y el botón de Shark Tank.

## Pendientes
- CRO del 8-dic: el dueño todavía no elige cuáles de las 22 propuestas aplicar, ni contesta 5 preguntas (la tabla de
  tamaños y «Para su medida exacta» en la portada, Amazon y ML arriba, la barra de oferta en G, el horario y el nombre
  del fundador).
- Quedan emojis en títulos de B (👇🏻 en preguntas, 🤔 en «¿Su entrada mide más de 120 cm?»); la regla del 8-dic pide
  íconos, no emojis. Esperan a la ronda de CRO.

## Decisiones del dueño que no se regresan
- La portada usa el mismo muro de reseñas que la ficha (`dos_columnas`), con 4 elegidas y «Ver más» ahí mismo.
- Portada = empresa, ficha = producto (7-dic).
- Fondos «Cielo» (8-dic): celeste con luces suaves en cada parte, portada y ficha con su degradado, cierre azul con
  brillo, títulos en negritas con su palabra resaltada en azul (==así== en la plantilla). Nunca palabras ni textos en
  el fondo. Las letras de B se quedan (Archivo, Instrument Sans). Código: `versiones.css` › clase `fondos-cielo`, solo
  en `MarcoVersionB.tsx` (G tiene su marco y no cambia). Imágenes de las 3 propuestas en `docs/version-b/fondos/`.
- Frases descartadas en B también (8-dic): ni «sin obras», ni «hecha en Los Mochis», ni «vista en»; Shark Tank dice
  «Así como lo vio en». Los Mochis solo en la dirección, recoger en la oficina y «¿Dónde están?».

## Leer
`docs/administrador.md` › Versiones de la página para pruebas · `docs/revision-portada-y-ficha.md` › B.

## Bitácora (la más nueva arriba)
- 8-dic-2026. Fotos nuevas del empleado de unos 40 años (aprobadas por el dueño en «Web – Fotos comunes»). G22 en el
  primer bloque de Contacto y G21 en la cita de Nosotros. «Lista para poner» pasó a «lista para colocar» en portada y ficha.
- 8-dic-2026. El dueño eligió los fondos «Cielo» y quedaron en toda la portada, la ficha y las demás páginas de B.
  Palabra resaltada en 13 títulos. La página de propuestas se movió a `_para-borrar/2026-12-08/`.
- 8-dic-2026. Frases descartadas fuera de las 11 plantillas de B y de `landing/preguntas-banco.ts` (lo comparten C, G
  y llms.txt). «Los Mochis» bajó de 16 a 5. El texto del pie también cambió en G, que usa el pie de B.
- 8-dic-2026. Revisión de CRO de portada y ficha enseñada al dueño (22 propuestas, 5 preguntas).
- 8-dic-2026. Hoja creada al reordenar los chats.
