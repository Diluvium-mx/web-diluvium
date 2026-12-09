# Versión A · hoja del chat «Web A – Diseño»

> **Letras nuevas (dueño, 9-dic-2026).** Es una de las 3 versiones de las pruebas en vivo (A, B y C). Esta versión antes se llamaba **C**. Lo escrito en esta hoja
> antes del 9-dic-2026 usa las letras viejas: B = hoy F, C = hoy A, D = hoy B, E = hoy C, F = hoy G, G = hoy H, y
> la «A» de antes (la tienda de hoy) es la 0. Tabla completa en `docs/sesiones.md` › Las versiones.

**Qué es.** Portada y ficha pensadas para el cliente ideal de Diluvium (40 a 60 años, casi todos en el celular),
con lo aprendido de andafacil.com. Encabezado blanco con «Menú» escrito, elegir tamaño escribiendo la medida, te
atiende una persona.

**Direcciones.** `/v/a1` · `/v/a1/products/compuerta-anti-inundaciones` · y sus 13 páginas · editor `/editor` o `/editor/a`.

**Archivos.** `contenido/tema/*.a1*.json` y `src/components/secciones/c/`. Ojo: `c/ListaResenasC.tsx` y `cd/` también
los usan B y C.

## Primero: CRO
Revisar contra `docs/cro.md`. En la revisión del 7-dic la portada y la ficha salieron «Mal»
(`docs/revision-portada-y-ficha.md` › C). El mismo día se quitaron los productos de la portada y entraron los premios.

### Revisión del 8-dic-2026 (celular 375 × 812 y compu 1280 × 800, solo mirando)
Mapa de la portada: I1 encabezado · I2 primera pantalla · I3 lo que está en juego · I4 antes y después · I5 así
funciona · I6 dudas resueltas · I7 dónde se pone · I8 reseñas · I9 premios · I10 quiénes somos · I11 preguntas ·
I12 cierre · I13 pie · I14 barra del celular. Ficha: P1 encabezado · P2 ficha · P3 caja · P4 beneficios · P5 video ·
P6 reseñas · P7 medidas y materiales · P8 preguntas · P9 tapón · P10 cierre · P11 pie.

| CRO | Calificación | Mapa | Qué falta |
|---|---|---|---|
| I1 | A medias | A1-I1 | WhatsApp no está en la barra de arriba (solo dentro del menú; en celular, en la barra de abajo) |
| I2 | No | A1-I1 | Barra delgada de la oferta |
| I3 | A medias | A1-I2 | «más de 200 reseñas» en vez del total; pocas fotos con agua; en celular no se asoma la parte siguiente y el botón de WhatsApp queda bajo la barra |
| I4 | A medias | A1-I2 | El botón verde de WhatsApp pesa igual que el naranja |
| I5 | A medias | A1-I8 | Pantalla 8 de 15 en celular; abre con 5 |
| I6 | A medias | A1-I10, A1-I14 | Falta el horario |
| I7, I8, I10, I12, I13, I14 | Sí | A1-I3, I4, I6, I11-I12, I7 | I6 repite las 4 primeras preguntas de I11 |
| I9 | A medias | A1-I5 | 4 pasos de uso, no los 3 de cómo trabaja Diluvium |
| I11 | A medias | A1-I9, A1-I10 | Falta el fundador y el taller |
| I15 | A medias | varias | Sin `data-evento` en Mercado Libre, Amazon y el pie |
| P1 | A medias | A1-P2 | Falta un video en la galería |
| P2-P9, P11, P14-P17 | Sí | A1-P2-P6, P9, P10 | P8: arriba 238 y la lista 237 |
| P10 | A medias | A1-P4 | 3 de 4 beneficios sin prueba |
| P12 | A medias | A1-P7 | Falta «Descripción»; «Garantía» sin el texto aprobado completo |
| P13 | A medias | A1-P8 | Falta «¿Es seguro pagar aquí?»; «¿Qué garantía tiene?» con otro texto (también A1-I11) |

Capturas marcadas para el dueño en la carpeta de notas de los chats (`web-c-cro-2026-12-08/`). Espera su OK.

## Pendientes
- Los 7 videos nuevos de clientes reales ya se ven en la portada, pero siguen en `public/media/admin/resenas-c/` (fuera
  de git, origen en `origen.txt`). Antes de subirlos al repositorio público el dueño confirma que pueden ser públicos;
  mientras, en la copia publicada esos 7 no cargarían.
- La portada todavía tiene partes que parecen del producto: «Antes y después», «Dudas resueltas» y «Dónde se pone».
  Preguntarle al dueño con la lista de CRO, parte por parte («¿esto es la empresa o el producto?»).

## Decisiones del dueño que no se regresan
- Portada = empresa (7-dic). A1-I9 es «Reconocimientos y premios», sin el video de Shark Tank.
- Nunca «sin obra», «hecha en Los Mochis» ni «vista en…» (8-dic). Shark Tank va como «Así como lo vio en Shark Tank
  México». Los Mochis solo queda en Contacto (la dirección y recoger en la oficina).
- Las notas de fuente no se leen en la pantalla: van detrás de un botón redondo «i» que abre una ventana chica con
  «Cerrar» (8-dic). Hoy solo hay una, la de AMIS en A1-I3 (`NotaFuenteC`).
- C cambia sus letras y ninguna parte se queda en texto sobre blanco liso (8-dic, ejemplo F).
- Letras y fondos elegidos (8-dic): fondos de «Nivel del agua» (el agua sube por abajo de cada parte con olas,
  sin textos ni palabras en el fondo, 6 partes en azul hondo para alternar: I3, I6, I9, P4, P7, P9) con las letras de
  «Acero» (Barlow Semi Condensed en títulos, Barlow en textos). En cada título una parte va en otro color (`==así==`),
  azul en lo claro y azul cielo en lo oscuro; «inundaciones» de I2 en naranja (#d97706, un poco más hondo que el del
  botón para que se lea sobre lo claro). Todo en `c/letras.ts`, `c/fondos-c.css` y `c/DisenoC.tsx` (contenedor solo de
  las piezas «c-…»; D y E no cambian). Las otras dos opciones y la página de propuestas se movieron a
  `_para-borrar/2026-12-08/`.

- Encabezado y menú (8-dic): barra blanca con las tres rayas solas a la izquierda (sin recuadro ni «Menú» escrito),
  logo al centro, WhatsApp solo con su ícono verde (sin círculo) y carrito; arriba la oferta en azul. El menú lleva el
  orden de la opción 3 (páginas con ícono, productos con foto, repuestos, el empleado con WhatsApp y el teléfono) con
  los colores de la opción 1 (blanco, renglones azul claro, barra azul marino arriba). `c/EncabezadoCNuevo.tsx`, con
  las piezas «link» copiadas de E en `index.a1` y `product.a1`.

## Leer
`docs/administrador.md` › Versión A1 · `docs/estudio-andafacil.md` · `docs/revision-portada-y-ficha.md` › C ·
`docs/version-a/` · nota vieja `docs/versiones/notas/version-c-f-portada-ficha-2026-12-07.md`.

## Bitácora (la más nueva arriba)
- 9-dic-2026. Reseñas: primero salen todas las que traen foto (92) y al final las de puro texto. Va en la portada, en la ficha y al elegir un tema.
- 9-dic-2026. Reseñas (528, «Ver 10 reseñas más»). Al tocarlo, la página ya no se mueve. Las 10 nuevas se abren hacia abajo y al final vuelve a salir el botón. Antes la vista seguía al botón y las reseñas parecían salir hacia arriba. Va en la portada y en la ficha.
- 9-dic-2026. Mejoras de la revisión de ventas, que aprobó el dueño.
  - Reseñas sin la cifra exacta: siempre «más de 200 reseñas». Los botones de temas y las barras de estrellas van sin número, y los otros productos llevan solo las estrellas.
  - Ficha: la fecha de llegada pasó debajo del botón, la foto grande es cuadrada en el celular y los tamaños son más bajos. Así los tamaños se ven en la primera pantalla. Shark Tank entró como cuarta tarjeta de «Hecha para que el agua se quede afuera», con foto chica a un lado en el celular. La ficha pasó de 12.8 a 12 pantallas.
  - Portada: los 4 pasos van de dos en dos en el celular (de más de 2 pantallas a 0.9). Videos, reseñas y logos quedaron en una sola parte con el título «No necesita confiar en nosotros. Confíe en ellos.». La portada pasó de 13.5 a 12.5 pantallas.
  - El menú de C no tiene «¿No sabe cuál necesita? Le decimos cuál» (ese es de D); su botón «Escríbanos por WhatsApp» manda un mensaje general, que sigue a su texto.
- 9-dic-2026. En los videos de clientes de la portada se quitaron «Toque a un cliente para ver su video» (615) y «11 clientes reales contando cómo les fue» (638).
- 8-dic-2026. El dueño eligió en la portada la opción 3 de «Antes y después» (fotos lado a lado de orilla a orilla, más altas) y la opción 2 de los videos de clientes (corren solos de lado; al tocar uno se abre grande). Ya son 11 videos, con lo que dura cada uno. Se quitaron las otras opciones, la foto con barra y la mano que enseñaba a deslizar (a `_para-borrar/2026-12-08/`). También se quitó el lema debajo del premio de Shark Tank en Nosotros.
- 8-dic-2026. Las fotos reales P1 a P4 (aprobadas por el dueño, todavía fuera de git) van en «Lo que está en juego» de la portada y en Nosotros, en lugar de G10 y G11. Se deslizan, 1 de 4.
- 8-dic-2026, regla del dueño «el botón responde a lo que va antes».
  - «¿Tiene otra pregunta?» lleva el botón «Escríbala por WhatsApp» (portada, ficha, Contacto y las fichas con preguntas).
  - «¿Su entrada mide menos de 69 cm?» lleva «Pídala a su medida por WhatsApp». El cuadro de las entradas anchas dice «¿Mide más de 120 cm? Pídala a su medida por WhatsApp» (124 en la mini).
  - En la ventana «¿Cómo medir su entrada?», el botón dice «Véalo en 3 pasos» (`steps_button`, solo C).
- 8-dic-2026, tercera vuelta del dueño.
  - El paso 1 (29) dice «Anuncian lluvia fuerte».
  - La mano que enseña a deslizar los videos de clientes ganó la opción 3 (a la derecha, encima de los videos). Las otras dos se quitaron y `/editor/propuestas-c-portada-2` se movió a `_para-borrar/2026-12-08/`.
  - El empleado de 40 años es el mismo señor de lentes en toda la versión. G24 (`g24-empleado-40-b-lentes-sin-fondo.png`) va en la portada, el menú y las 7 fichas. G22 va en Contacto y G21 en Nosotros (fotos que no van a git).
  - «Medidas y materiales» de la ficha: el dueño eligió la propuesta 2. Es la foto de la compuerta con 4 puntos que explican cada parte, los datos en números grandes y las 3 promesas (`c/PartesC.tsx`; datos, promesas y foto se editan en `c_detalles_producto`). Los 4 apartados viejos, las otras 2 propuestas y su página se movieron a `_para-borrar/2026-12-08/`.
- 8-dic-2026, segunda vuelta del dueño.
  - Portada:
    - Las fotos del problema (414) ya no giran: se ven una por una, completas y de orilla a orilla, con flechas 600 y 601 o deslizando (FotosDeslizablesC). Nosotros usa lo mismo.
    - «157 mil pesos» (415) va en rojo.
    - Antes y después (420, 422) más grandes, en el mismo lugar y sin recortar los lados.
  - Ficha:
    - 411 en el mismo verde que la fecha de 413.
    - Sale «Pregúntenos por WhatsApp» (24) de todas las fichas C.
    - Garantía y pago seguro al centro.
    - La caja ahora dice «¿Qué trae su compuerta anti-inundaciones?» (437).
    - Los pasos (538, 541, 544) van con números naranjas unidos por una línea.
    - La ventana de Shark Tank (567) solo tiene el video, grande, y empieza sola al abrirse (VentanaSharkTank con «reproducir»; las otras versiones siguen igual).
- 8-dic-2026. Encargo del dueño (portada, ficha y demás páginas).
  - La foto del problema (I3 #414) y la de Nosotros pasan a un carrusel con flechas, igual al de arriba (CarruselGiratorioC con `flechas`).
  - La comparación (I8) queda antes de I6.
  - En la ficha:
    - la manita (276) se desvanece;
    - Shark Tank sale de la ficha (405) y queda en su propia sección `c_shark_producto`;
    - salen los textos de confianza (30, 36), «Lo que recibe» (436), los textos de cada pieza de la caja (441, 444, 447…) y «Le contesta una persona» (132);
    - la foto del cierre (280) se desvanece hacia el recuadro azul.
  - En todas las páginas C salen los textos chicos de arriba de los títulos y los de ayuda.
  - En Nosotros sale el texto 1.
- 8-dic-2026. Encabezado y menú nuevos en la portada y la ficha, como eligió el dueño (ver Decisiones). El encabezado
  viejo y las otras dos opciones se movieron a `_para-borrar/2026-12-08/encabezado-c/`. La página de propuestas ya
  solo tiene fotos y videos.
- 8-dic-2026. Portada simplificada por el dueño. Ya no hay textos chicos arriba de los títulos y los títulos son más
  grandes. Sale el WhatsApp de la primera pantalla (ya está en la barra de abajo) y salen «Dudas resueltas» (I6),
  Shark Tank, Mercado Libre y Amazon de «Quiénes somos». Entran la tabla «¿Por qué una compuerta?» (contra sacos de
  arena y tablas de madera) y «Confíe en ellos» (4 videos de clientes y logos de empresas que corren solos), las dos
  donde estaban los premios. Los premios van después en Nosotros o Contacto. Las tarjetas de «Dónde se pone» llevan
  el texto sobre la foto. El sello del cierre es un escudo con palomita en vez del emoji. Cada parte termina con dos
  olas. Se revisó en el celular.
- 8-dic-2026. Quitadas las palabras grandes del fondo (el dueño no las quiere en ninguna parte).
- 8-dic-2026. El dueño eligió fondos «Nivel del agua» con letras «Acero» y «inundaciones» en naranja. Puesto en
  todas las partes de C (portada, ficha y páginas de adentro), títulos con su parte de color, plantillas de portada y
  ficha recargadas en el administrador y bajada solo C. Revisado en celular y compu; D, E, B y F sin cambios.
- 8-dic-2026. Cambios generales del dueño: la fuente de AMIS pasó detrás de la «i»; el recorte del empleado, más
  grande; fuera las frases descartadas y Los Mochis de 18 a 2. Plantillas de C recargadas en el administrador (antes se
  comparó todo: el administrador ya tenía las secciones nuevas de C, así que no hacía falta otra migración) y bajada solo
  C. Página de propuestas de letras y fondos lista; espera la elección del dueño.
- 8-dic-2026. Revisión de CRO de portada y ficha (arriba). Propuestas enseñadas al dueño; nada cambiado.
- 8-dic-2026. Hoja creada al reordenar los chats.
