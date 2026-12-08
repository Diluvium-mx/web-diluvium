# Versión F · hoja del chat «Web F – Diseño»

**Qué es.** Replica cómo vende bebbia.com, contada con la compuerta. La ficha es un configurador (una sola plantilla
para los 7 productos).

**Direcciones.** `/v/f1` · `/v/f1/products/<producto>` · editor `/editor/f`. Solo existen `index.f1.json` y
`product.f1.json`.

**Archivos.** `contenido/tema/index.f1.json`, `product.f1.json` y `src/components/secciones/f/`. El panel del carrito es
el de D.

## Primero: CRO
Revisar contra `docs/cro.md`. En la revisión del 7-dic la portada salió «Regular (bien como página de venta, pero
hace el trabajo de la ficha)» y la ficha «Mal para quien llega directo» (`docs/revision-portada-y-ficha.md` › F). El
7-dic la caja, «capa por capa» y la franja de la hecha a la medida pasaron a la ficha.

### Revisión de CRO del 8-dic-2026 (celular 375 × 812 y computadora 1280 × 800)
Hojas marcadas (fuera de git): `docs/versiones/notas/f-cro-portada-2026-12-08.jpg` y `f-cro-ficha-2026-12-08.jpg`.
Códigos de hoy. Portada F1-I1 encabezado · I2 entrada · I3 respaldo · I4 asesor · I5 reseñas · I6 quiénes somos ·
I7 pasos · I8 calculadora · I9 preguntas · I10 cierre · I11 pie · I12 barra. Ficha F1-P1 encabezado · P2 foto y
reseñas · P3 configurador · P4 caja · P5 capa por capa · P6 reseñas y garantía · P7 franja XXL · P8 pie (P4, P5 y P7
solo en la compuerta).

**Portada (2 de 15 en Sí).**
| # | Calificación | Dónde y qué falta |
|---|---|---|
| I1 | No | F1-I1 tiene «Comprar» y no tiene WhatsApp |
| I2 | A medias | F1-I1 franja en 2 renglones en el celular, letra de 15 px |
| I3 | A medias | F1-I2 con precio. Estrellas debajo de la foto (fuera de la primera pantalla en el celular). «Vista en Shark Tank» es solo texto. La foto no muestra agua. El botón dice «Elegir mi tamaño» |
| I4 | A medias | 5 textos distintos para el mismo botón (Comprar, Elegir mi tamaño, Comprar en línea, Proteger mi casa) |
| I5 | A medias | F1-I5 sale en la 4.ª pantalla, sin fotos de clientes ni «Ver las N reseñas» |
| I6 | A medias | F1-I4 abre WhatsApp. Sin horario. El teléfono solo en el pie |
| I7 | No | F1-I8 calculadora en su lugar, con precio |
| I8 | No | El antes y después está en la ficha (F1-P5) |
| I9 | Sí | F1-I7 |
| I10 | No | |
| I11 | Sí | F1-I3 y F1-I6 |
| I12 | A medias | F1-I9 tiene 11 preguntas, también de compra (pago, envío, factura). F1-I10 cierre bien |
| I13 | No | |
| I14 | Sin medir | Se mide en la copia de prueba |
| I15 | A medias | Sin medición en el WhatsApp de F1-I4, «Ver el programa» de F1-I3 y «Conozca nuestra historia» |

**Ficha (1 de 17 en Sí).**
| # | Calificación | Dónde y qué falta |
|---|---|---|
| P1 | A medias | F1-P2 una sola foto (chica en la compu), sin galería, sin referencia de tamaño ni video |
| P2 | A medias | El título solo sale chico en la barra del configurador. En Mini y tapón las estrellas son las de toda la tienda |
| P3 | A medias | Precio grande hasta el paso 3. Sin porcentaje |
| P4 | A medias | Botones de tamaño bien. «¿Cómo medir?» es el paso 1, sin video |
| P5 | Sí | «Añadir al carrito» y WhatsApp debajo |
| P6 | A medias | Garantía y pago seguro sí. Falta devoluciones |
| P7 | No | |
| P8 | A medias | F1-P6 solo 3 reseñas, sin barras por estrellas |
| P9 | A medias | Sí en la compuerta (paso 3 y F1-P4). No en los demás productos |
| P10 | A medias | F1-P4 4 beneficios con icono, sin foto ni prueba |
| P11 a P13 | No | Sin video, sin secciones que se abren, sin preguntas |
| P14 | A medias | Shark Tank sí, «Hecha en México» no |
| P15 y P16 | No | |
| P17 | A medias | Falta `elige_tamano` |

Otros. En el tapón el paso de tamaños dice «Cada tamaño se abre para varias medidas».

## Pendientes
- **Fondos, en pausa (decisión del dueño del 8-dic-2026, esperando su elección).** El dueño deja el diseño de F para
  después; ahora importan B, C, D y E. No se aplica ninguna opción y F se ve igual que hoy. Propuestas en
  `localhost:3100/editor/propuestas-f-fondos` (imágenes en `docs/version-f/fondos/`) para las partes que eran texto
  sobre blanco: portada F1-I3 respaldo, I5 reseñas, I7 pasos e I9 preguntas; ficha F1-P4 caja y P6 reseñas y garantía. A degradado y palabra de fondo, B azul marino, C luces
  azules y ola. Al elegir, se pone su valor en «fondo» (`degradado`, `marino` o `brillo`) en las plantillas, se quita
  el código de las otras dos y la carpeta de propuestas se mueve a `_para-borrar/<fecha>/`. F1-P6 (`f-confianza`) no
  tiene «fondo» en el administrador: la opción elegida se deja fija en su pieza.
- La portada todavía muestra el precio arriba, la calculadora y la barra de abajo. Preguntarle al dueño con la lista
  de CRO («¿esto es la empresa o el producto?»).
- La entrada y el paso «Se gira con la mano» todavía dicen «sin perforar».
- En el celular la franja ocupa 2 renglones.
- Faltan Contacto, Nosotros, Blog y Productos de F (hoy sus enlaces van a las páginas de la tienda).
- Frases nuevas por revisar con el dueño.
- Falta la migración de la base del administrador para las secciones nuevas de F (nota del 7-dic).

## Leer
`docs/administrador.md` › Versión F1 · `docs/estudio-bebbia.md` · nota vieja
`docs/versiones/notas/version-c-f-portada-ficha-2026-12-07.md`.

## Bitácora (la más nueva arriba)
- 8-dic-2026. El dueño deja los fondos de F en pausa (ahora importan B, C, D y E). No se aplica ninguna opción; la
  página de propuestas se queda como está.
- 8-dic-2026. Frases corregidas (pedido general del dueño). Shark Tank queda «Así como lo vio en Shark Tank México» en
  la insignia de la entrada y en la ficha; el respaldo dice «hecha en México»; el pie de portada y ficha ya no dice Los
  Mochis (solo queda en quiénes somos). `npm run textos -- f1` en orden. Propuestas de fondos hechas (arriba, en
  Pendientes), esperando la elección del dueño.
- 8-dic-2026. Revisión de CRO de portada y ficha (arriba). Se le enseñó al dueño la lista con propuestas. Sin cambios
  en la página hasta su OK. Las fotos propuestas ya están aprobadas en otras versiones, no hacen falta fotos nuevas.
- 8-dic-2026. Hoja creada al reordenar los chats.
