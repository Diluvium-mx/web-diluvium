# Versión G · hoja del chat «Web G – Diseño»

> **Letras nuevas (dueño, 9-dic-2026).** **En pausa:** no se trabaja hasta que el dueño la reactive. Esta versión antes se llamaba **F**. Lo escrito en esta hoja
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

**Qué es.** Replica cómo vende bebbia.com, contada con la compuerta. La ficha es un configurador (una sola plantilla
para los 7 productos).

**Direcciones.** `/v/g1` · `/v/g1/products/<producto>` · editor `/editor/g`. Solo existen `index.g1.json` y
`product.g1.json`.

**Archivos.** `contenido/tema/index.g1.json`, `product.g1.json` y `src/components/secciones/f/`. El panel del carrito es
el de B.

## Primero: CRO
Revisar contra `docs/cro.md`. En la revisión del 7-dic la portada salió «Regular (bien como página de venta, pero
hace el trabajo de la ficha)» y la ficha «Mal para quien llega directo» (`docs/revision-portada-y-ficha.md` › F). El
7-dic la caja, «capa por capa» y la franja de la hecha a la medida pasaron a la ficha.

### Revisión de CRO del 8-dic-2026 (celular 375 × 812 y computadora 1280 × 800)
Hojas marcadas (fuera de git): `docs/versiones/notas/f-cro-portada-2026-12-08.jpg` y `f-cro-ficha-2026-12-08.jpg`.
Códigos de hoy. Portada G1-I1 encabezado · I2 entrada · I3 respaldo · I4 asesor · I5 reseñas · I6 quiénes somos ·
I7 pasos · I8 calculadora · I9 preguntas · I10 cierre · I11 pie · I12 barra. Ficha G1-P1 encabezado · P2 foto y
reseñas · P3 configurador · P4 caja · P5 capa por capa · P6 reseñas y garantía · P7 franja XXL · P8 pie (P4, P5 y P7
solo en la compuerta).

**Portada (2 de 15 en Sí).**
| # | Calificación | Dónde y qué falta |
|---|---|---|
| I1 | No | G1-I1 tiene «Comprar» y no tiene WhatsApp |
| I2 | A medias | G1-I1 franja en 2 renglones en el celular, letra de 15 px |
| I3 | A medias | G1-I2 con precio. Estrellas debajo de la foto (fuera de la primera pantalla en el celular). «Vista en Shark Tank» es solo texto. La foto no muestra agua. El botón dice «Elegir mi tamaño» |
| I4 | A medias | 5 textos distintos para el mismo botón (Comprar, Elegir mi tamaño, Comprar en línea, Proteger mi casa) |
| I5 | A medias | G1-I5 sale en la 4.ª pantalla, sin fotos de clientes ni «Ver las N reseñas» |
| I6 | A medias | G1-I4 abre WhatsApp. Sin horario. El teléfono solo en el pie |
| I7 | No | G1-I8 calculadora en su lugar, con precio |
| I8 | No | El antes y después está en la ficha (G1-P5) |
| I9 | Sí | G1-I7 |
| I10 | No | |
| I11 | Sí | G1-I3 y G1-I6 |
| I12 | A medias | G1-I9 tiene 11 preguntas, también de compra (pago, envío, factura). G1-I10 cierre bien |
| I13 | No | |
| I14 | Sin medir | Se mide en la copia de prueba |
| I15 | A medias | Sin medición en el WhatsApp de G1-I4, «Ver el programa» de G1-I3 y «Conozca nuestra historia» |

**Ficha (1 de 17 en Sí).**
| # | Calificación | Dónde y qué falta |
|---|---|---|
| P1 | A medias | G1-P2 una sola foto (chica en la compu), sin galería, sin referencia de tamaño ni video |
| P2 | A medias | El título solo sale chico en la barra del configurador. En Mini y tapón las estrellas son las de toda la tienda |
| P3 | A medias | Precio grande hasta el paso 3. Sin porcentaje |
| P4 | A medias | Botones de tamaño bien. «¿Cómo medir?» es el paso 1, sin video |
| P5 | Sí | «Añadir al carrito» y WhatsApp debajo |
| P6 | A medias | Garantía y pago seguro sí. Falta devoluciones |
| P7 | No | |
| P8 | A medias | G1-P6 solo 3 reseñas, sin barras por estrellas |
| P9 | A medias | Sí en la compuerta (paso 3 y G1-P4). No en los demás productos |
| P10 | A medias | G1-P4 4 beneficios con icono, sin foto ni prueba |
| P11 a P13 | No | Sin video, sin secciones que se abren, sin preguntas |
| P14 | A medias | Shark Tank sí, «Hecha en México» no |
| P15 y P16 | No | |
| P17 | A medias | Falta `elige_tamano` |

Otros. En el tapón el paso de tamaños dice «Cada tamaño se abre para varias medidas».

## Pendientes
- Página del producto: falta la barra fija de compra y un video en la galería.
- Portada: las reseñas no llevan fotos de clientes.
- «No perfora su puerta» (ficha) sigue pendiente de la decisión del dueño. La entrada ya no dice «sin perforar».
- `npm run typecheck` marca errores solo en `.next/types/` (archivos viejos de una construcción que todavía nombran
  la página de propuestas). Se quitan solos en la siguiente construcción.
- El punto «Gato mecánico» de la caja todavía dice «sin perforar» (revisar con el dueño).
- Faltan Contacto, Nosotros, Blog y Productos de F (hoy sus enlaces van a las páginas de la tienda).
- Frases nuevas por revisar con el dueño.
- Falta la migración de la base del administrador para las secciones nuevas de F (nota del 7-dic).

## Leer
`docs/administrador.md` › Versión G1 · `docs/estudio-bebbia.md` · nota vieja
`docs/versiones/notas/version-c-f-portada-ficha-2026-12-07.md`.

## Bitácora (la más nueva arriba)
- 9-dic-2026 (segunda tanda, con el OK del dueño). Ficha: galería de hasta 8 fotos con miniaturas (`GaleriaF.tsx`,
  la foto de la plantilla primero y luego las del catálogo; sirve para los 7 productos), nombre del producto grande
  arriba de las estrellas, 3 reseñas más con «Ver más reseñas» (`ConfianzaF`) y preguntas de la compuerta
  (`f_preguntas_ficha`, solo en la compuerta, 5 a la vista).
- 9-dic-2026. El dueño sacó a F de la pausa y pidió corregir las reglas y aplicar el diseño recomendado.
  - **Fondos, sin palabras.** `claseFondoF` queda con «cielo», «brillo» (luces azules, ola y puntos) y «marino» (azul
    marino con luces). Portada: respaldo brillo, reseñas marino, pasos brillo, preguntas cielo, cierre brillo. Ficha:
    caja brillo y reseñas con garantía brillo (fijo en `ConfianzaF`). Se quitó la palabra «diluvium» de la entrada y
    las opciones con palabra. La página de propuestas está en `_para-borrar/2026-12-09/` (con su línea en LISTA.md).
  - **Portada solo de la empresa.** Sin precio, meses ni pago en la entrada. La calculadora pasó a la ficha de la
    compuerta (después de las reseñas, `f_calculadora_ficha`; `CalculadoraF` sale solo en la compuerta). La barra de
    abajo ya no lleva precio. Los botones de la portada dicen «Ver la compuerta» (en el encabezado «Compuerta», para
    que quepa en el celular).
  - **Reglas.** Horario en dos renglones en «Le contestamos por WhatsApp» (`card_status`). Sin renglón chico bajo
    «1 año de garantía» ni «Sin compromiso de compra» repetido. Franja en un renglón («Envío gratis y hasta 6 meses
    sin intereses»). Preguntas: «No encontramos esa pregunta.» y «Escríbala por WhatsApp». Premios en una fila que se
    desliza en el celular. Imágenes en `docs/version-g/fondos/*-aplicado-2026-12-09.jpg`.
- 9-dic-2026. Revisión de F contra las reglas nuevas (pedido del dueño), sin cambios en la página. Fuera de regla:
  la cifra exacta de reseñas (entrada, G1-I5 y G1-P2, por `{resenas}`), la palabra de fondo «diluvium» de la entrada y
  las opciones A y B de fondos (llevan palabra de fondo; solo C la cumple), falta el horario, y el renglón chico bajo
  «Le contestamos por WhatsApp» y «1 año de garantía». Lista entregada al dueño, esperando su OK.
- 8-dic-2026. El dueño deja los fondos de F en pausa (ahora importan B, C, D y E). No se aplica ninguna opción; la
  página de propuestas se queda como está.
- 8-dic-2026. Frases corregidas (pedido general del dueño). Shark Tank queda «Así como lo vio en Shark Tank México» en
  la insignia de la entrada y en la ficha; el respaldo dice «hecha en México»; el pie de portada y ficha ya no dice Los
  Mochis (solo queda en quiénes somos). `npm run textos -- f1` en orden. Propuestas de fondos hechas (arriba, en
  Pendientes), esperando la elección del dueño.
- 8-dic-2026. Revisión de CRO de portada y ficha (arriba). Se le enseñó al dueño la lista con propuestas. Sin cambios
  en la página hasta su OK. Las fotos propuestas ya están aprobadas en otras versiones, no hacen falta fotos nuevas.
- 8-dic-2026. Hoja creada al reordenar los chats.
