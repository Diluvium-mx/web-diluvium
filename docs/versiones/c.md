# Versión C · hoja del chat «Web C – Diseño»

**Qué es.** Portada y ficha pensadas para el cliente ideal de Diluvium (40 a 60 años, casi todos en el celular),
con lo aprendido de andafacil.com. Encabezado blanco con «Menú» escrito, elegir tamaño escribiendo la medida, te
atiende una persona.

**Direcciones.** `/v/c1` · `/v/c1/products/compuerta-anti-inundaciones` · y sus 13 páginas · editor `/editor/c`.

**Archivos.** `contenido/tema/*.c1*.json` y `src/components/secciones/c/`. Ojo: `c/ListaResenasC.tsx` y `cd/` también
los usan D y E.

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
| I1 | A medias | C1-I1 | WhatsApp no está en la barra de arriba (solo dentro del menú; en celular, en la barra de abajo) |
| I2 | No | C1-I1 | Barra delgada de la oferta |
| I3 | A medias | C1-I2 | «más de 200 reseñas» en vez del total; pocas fotos con agua; en celular no se asoma la parte siguiente y el botón de WhatsApp queda bajo la barra |
| I4 | A medias | C1-I2 | El botón verde de WhatsApp pesa igual que el naranja |
| I5 | A medias | C1-I8 | Pantalla 8 de 15 en celular; abre con 5 |
| I6 | A medias | C1-I10, C1-I14 | Falta el horario |
| I7, I8, I10, I12, I13, I14 | Sí | C1-I3, I4, I6, I11-I12, I7 | I6 repite las 4 primeras preguntas de I11 |
| I9 | A medias | C1-I5 | 4 pasos de uso, no los 3 de cómo trabaja Diluvium |
| I11 | A medias | C1-I9, C1-I10 | Falta el fundador y el taller |
| I15 | A medias | varias | Sin `data-evento` en Mercado Libre, Amazon y el pie |
| P1 | A medias | C1-P2 | Falta un video en la galería |
| P2-P9, P11, P14-P17 | Sí | C1-P2-P6, P9, P10 | P8: arriba 238 y la lista 237 |
| P10 | A medias | C1-P4 | 3 de 4 beneficios sin prueba |
| P12 | A medias | C1-P7 | Falta «Descripción»; «Garantía» sin el texto aprobado completo |
| P13 | A medias | C1-P8 | Falta «¿Es seguro pagar aquí?»; «¿Qué garantía tiene?» con otro texto (también C1-I11) |

Capturas marcadas para el dueño en la carpeta de notas de los chats (`web-c-cro-2026-12-08/`). Espera su OK.

## Pendientes
- La portada todavía tiene partes que parecen del producto: «Antes y después», «Dudas resueltas» y «Dónde se pone».
  Preguntarle al dueño con la lista de CRO, parte por parte («¿esto es la empresa o el producto?»).
- El recorte del empleado joven (`c1-ayuda-empleado-celular-sin-fondo.png`, en `index.c1` y 6 fichas `product.c1.*`)
  ya se ve más grande (8-dic). La foto se cambia cuando «Web – Fotos comunes» pase la ruta del empleado de unos 40 años
  que apruebe el dueño.

## Decisiones del dueño que no se regresan
- Portada = empresa (7-dic). C1-I9 es «Reconocimientos y premios», sin el video de Shark Tank.
- Nunca «sin obra», «hecha en Los Mochis» ni «vista en…» (8-dic). Shark Tank va como «Así como lo vio en Shark Tank
  México». Los Mochis solo queda en Contacto (la dirección y recoger en la oficina).
- Las notas de fuente no se leen en la pantalla: van detrás de un botón redondo «i» que abre una ventana chica con
  «Cerrar» (8-dic). Hoy solo hay una, la de AMIS en C1-I3 (`NotaFuenteC`).
- C cambia sus letras y ninguna parte se queda en texto sobre blanco liso (8-dic, ejemplo F).
- Letras y fondos elegidos (8-dic): fondos de «Nivel del agua» (el agua sube por abajo de cada parte con olas,
  sin textos ni palabras en el fondo, 6 partes en azul hondo para alternar: I3, I6, I9, P4, P7, P9) con las letras de
  «Acero» (Barlow Semi Condensed en títulos, Barlow en textos). En cada título una parte va en otro color (`==así==`),
  azul en lo claro y azul cielo en lo oscuro; «inundaciones» de I2 en naranja (#d97706, un poco más hondo que el del
  botón para que se lea sobre lo claro). Todo en `c/letras.ts`, `c/fondos-c.css` y `c/DisenoC.tsx` (contenedor solo de
  las piezas «c-…»; D y E no cambian). Las otras dos opciones y la página de propuestas se movieron a
  `_para-borrar/2026-12-08/`.

## Leer
`docs/administrador.md` › Versión C1 · `docs/estudio-andafacil.md` · `docs/revision-portada-y-ficha.md` › C ·
`docs/version-c/` · nota vieja `docs/versiones/notas/version-c-f-portada-ficha-2026-12-07.md`.

## Bitácora (la más nueva arriba)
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
