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
- Tabla «¿Por qué una compuerta?» (9-dic): diseño T4 «Noche», con fotos grandes sin nombre escrito. Los textos de lo que se
  compara van siempre en su columna de la izquierda, nunca como píldoras encima de los renglones. `cd/TablaComparacionCD`.
- Correo sin aviso de privacidad (9-dic). El formulario de correo de la portada (A1-I9) y su ventana van sin el enlace
  al aviso de privacidad ni el texto para darse de baja. El aviso de privacidad solo queda en el pie. No proponerlo de nuevo.

## Leer
`docs/administrador.md` › Versión A1 · `docs/estudio-andafacil.md` · `docs/revision-portada-y-ficha.md` › C ·
`docs/version-a/` · nota vieja `docs/versiones/notas/version-c-f-portada-ficha-2026-12-07.md`.

## Bitácora (la más nueva arriba)
- 11-dic-2026, noche (dueño, en el chat de A).
  - Categorías: «Filtraciones ligeras» ya no tiene fotos. Solo lleva el video del agua que entra por debajo de la puerta (public/media/videos/filtraciones-puerta.mp4, recortado a cuadro del original vertical del dueño, «water on door vid.mp4»; foto del primer cuadro filtraciones-puerta.jpg; focal_video «50% 30%»).
  - Las tarjetas ya no ponen el título y el botón encima de la imagen. Las imágenes en movimiento van arriba y la franja oscura con el título y el botón va abajo, para que nada tape la compuerta ni el agua. Toda la tarjeta lleva al producto. Proporción cuadrada en el celular y 4:5 en la computadora. focal_con «50% 90%» en estándar y amplia.
  - Después (Coordinación, con captura del dueño de la 1220): la orilla de abajo de la imagen se desvanece al color de la franja (degradado de 44 px en el celular y 52 px en la computadora), y el título sube sobre esa parte, sin corte recto. La compuerta y el agua siguen a la vista. Capturas en notas/a-categorias-degradado-375 y -1280.
  - Tarjetas con la franja corta (A-T1, elegida por el dueño el 11-dic en la noche entre 4 propuestas). Abajo van el título y la medida («De 69 a 120 cm de ancho», «De 121 a 250 cm de ancho», «Hasta 20 cm de agua», campo text de cada tarjeta) y a la derecha un botón redondo naranja con flecha y brillo. Toda la tarjeta es el enlace, con el texto del botón como nombre accesible, y la tarjeta es más alta (4/5 en el celular, 3/4 en la computadora) para que la imagen se vea más grande. Capturas en notas/a-categorias-T1-aplicada-375 y -1280. Las propuestas se movieron a _para-borrar.
  - Estándar con fotos reales (Coordinación, 11-dic en la noche): e1-…-sin-compuerta-real (colocando la plastilina en una entrada de cantera) y e2-…-con-compuerta-real (puerta roja). La de antes va con focal_sin «62% 50%» para que la mano y el umbral no queden en la orilla, y la de después no necesita encuadre. alt_sin ya describe la foto nueva. Capturas en notas/a-estandar-fotos-reales-375 y -1280.
  - Filtraciones ligeras con tres piezas en el orden del dueño (11-dic en la noche): primero el video del agua, después N2 (mini-prueba-lodo-6738.jpg, la Mini colocada en la prueba con lodo, focal_con «50% 75%» para que la Mini quede arriba de la franja) y al final N1 (n1-categorias-mini-sin-compuerta-real.webp, botas en el agua con hojas). El orden va en el campo nuevo «orden» del bloque («video-primero», el mismo nombre que C), que lee visualesDe en c/CategoriasC.tsx. Sin ese campo el orden es el de siempre (sin, con, video). Capturas en notas/a-filtraciones-N2-375 y -1280.
  - Antes y después (A1-I4): 419 «Mientras llueve afuera. Adentro todo sigue seco.», 425 «Sello hermético en todo el contorno», 426 «Instale en 10 minutos, quítela en 5.» (textos del dueño; el 426 pasado a usted con su OK).
- 11-dic-2026, tarde (Coordinación). Ventana del correo («Tiene un regalo»), igual en las tres versiones. Sale al llegar al formulario #correo. En esta Mac sale cada vez, también en el editor, y nunca con ?mapa; con ?publico se porta como en la página publicada. Publicada, sale una sola vez por persona. El cambio está en cd/regalo/VentanaRegalo.tsx y en docs/cro.md S9.
  - Aprobada por el dueño como final el 11-dic-2026 para A, B y C. Pide la ubicación, muestra el pronóstico de Conagua, da las 5 guías y las ofertas sin fechas. A la toma de la pieza común cd/regalo y aquí no cambia nada.
- 11-dic-2026, tarde (dueño, por Coordinación). Categorías (A1-I7). La tercera tarjeta ahora es «Filtraciones ligeras», con el renglón «Hasta 20 cm de agua» y el botón «Proteja su entrada de filtraciones». El texto 1215 dice «Elija su modelo según el tamaño de su entrada y cuánta agua le llega.». Cada tarjeta es un ciclo de la misma entrada, primero sin compuerta, luego con compuerta y al final el video. Lo hace la pieza compartida cd/CicloEntradaCD (B y C la usan con su forma). Campos de cada tarjeta: image_sin, image_con, video_hosted, poster y text; si no traen fotos, se usa mobile_image. Las fotos son provisionales mientras Fotos comunes prepara las buenas. Por ahora el «sin compuerta» es Frame_623 y Frame_624, la Mini no tiene. Videos (Coordinación, 11-dic): los cortes de 1a729650 para estándar y amplia, y el 97ace9cb, la prueba con lodo, para la Mini.
- 11-dic-2026, después. El dueño decidió por Coordinación, para las tres versiones: «más de 2,000 compuertas vendidas» en portada y ficha, y «Ver más reseñas» sin contador (sigue la regla de no dar la cifra exacta). En A se quitó show_count de las plantillas; la opción «contador» queda en ListaResenasC sin usarse.
- 11-dic-2026. Cambios del dueño en el chat de A. Ninguna propuesta de fondo le gustó: A se queda con el fondo de hoy (las propuestas, en _para-borrar/2026-12-11/).
  - Portada. Los pasos 28, 32, 36 y 40 se encienden siguiendo el dedo al bajar y al subir (c/PasosAvanceC.tsx), ya no con animación fija. Categorías (1215) con 3 modelos, estándar, amplia y reducida. El video «¿Su entrada es estándar o amplia?» (1216-1217) se quitó y en su lugar va la tarjeta de la Mini (foto real mini-prueba-lodo-6738.jpg; el dueño puede pedir otra). 487 dice «más de 2,000 compuertas vendidas». 528 dice «Ver más reseñas» con «5 de 237» chico abajo. 538 dice «1 año de garantía en todos los productos», en dos renglones bajo el escudo. El menú «Productos» (1236) abre cerrado.
  - Ficha. Lupa arriba a la derecha de la foto grande (1), que la abre en grande con «Anterior» y «Siguiente». Sin el botón «¿Mide más de 120 cm?» (603); quien escribe más de 120 en «¿Cuánto mide su entrada?» sigue viendo la opción por WhatsApp. Garantía, pago seguro y logos de pago centrados (29, 35, 604-609). Reseñas justo después de la ficha (también en la hecha a la medida), sin barras ni «Lo que más dicen», con «más de 1,000 compuertas vendidas» (así lo pidió; en la portada dijo 2,000) y «Ver más reseñas» con contador. Ficha técnica que se contrae, como 336 de C. 6 preguntas (se quitaron factura, cómo pago y qué incluye). Sin la sección del tapón (P10).
  - Ventana del correo. Sí sale en A; sale una sola vez por navegador, nunca con ?mapa y se esconde junto al formulario de la portada (I9). Pedidos de todas las versiones, avisados a Coordinación.
  - Pieza compartida cd/CompraCD con dos opciones nuevas que solo usa A (sinBotonMasAncha, centrado).
- 10-dic-2026. Cambios del dueño por Coordinación (docs/cro.md › Decisiones del dueño › 10-dic).
  - Botones principales (13 «Proteja su entrada», el del cierre, «Añadir al carrito», «Elegir mi tamaño» y los del carrito, todos con BOTON_C). Ya no llevan la flecha escrita y tienen brillo y movimiento (c/fondos-c.css › boton-brillo-c). Una franja de luz los cruza cada 4 s y crecen un poco. Al pasarles encima se levantan. No se mueven si la persona pidió menos movimiento. Además se quitó la flecha de «Ver las reseñas». El botón de B (295) no tiene ese movimiento en el código, así que en A se hizo nuevo con el estilo de A.
  - Garantía (corregida por el dueño el mismo día). Las líneas generales dicen «Garantía en todos los productos», sin plazo: sello 538, franjas del pie, textos del cierre, la pregunta de la portada y los valores por defecto de CierreC y DetallesC. Cada producto dice su garantía real de la tienda de hoy: la estándar y la Mini 1 año, la hecha a la medida 30 días y el Tapón 3 meses. Nunca subir una garantía sin el OK del dueño.
  - Fondos. Ya pasaban de una parte a otra con olas, sin cortes rectos, en portada y ficha. Se agregaron gotas de agua muy suaves en las partes azul marino, nunca burbujas. Las letras ya eran las mismas dos en portada y ficha (Barlow Semi Condensed y Barlow).
  - Ficha técnica. El dueño eligió la T1 de B para las tres versiones. Sección nueva «c-ficha-tecnica» (c/FichaTecnicaC.tsx), una tabla siempre abierta en tarjeta blanca, ícono y nombre a la izquierda, valor a la derecha, cada renglón es una pieza «spec» que se cambia en el administrador. Va en las 7 fichas de A (estándar con 16 renglones, debajo de «Medidas y materiales»; mini, hecha a la medida, tapón, funda, tira y plastilina debajo de la caja de compra), solo con datos de la tienda y los del dueño (docs/cro.md › 10-dic). Sin el peso de la compuerta sola, solo «Peso con caja». «Medidas y materiales» ya no repite los datos cortos y DetallesC no tiene peso por defecto. Las propuestas F1-F3 se movieron a _para-borrar/2026-12-10/.
  - Letras más juntas en los títulos (dueño, 10-dic, truco 3 del video de diseño). En c/fondos-c.css, h1, h2 y .titulo-version a -0.02em y h3 y h4 a -0.01em, en portada y fichas. El texto, los botones y las etiquetas quedan igual. Revisado en celular 375 y computadora, las letras y acentos no se tocan.
- **Portada (10-dic-2026):** se probaron dos propuestas de portada, el recorte de la compuerta encima del título y una foto con aire. El dueño se quedó con la portada actual. La página de propuestas se movió a `_para-borrar/2026-12-10/`. El espacio entre letras más junto en los títulos se queda.
  - Caja de compra. Las fichas de A usan la caja compartida de C (cd/CompraCD) con los colores de A (CLASES_A en c/FichaC.tsx) y el brillo en «Añadir al carrito». «Más de 120 cm» se abre ahí mismo, cada producto muestra su garantía real y van los logos de Visa, Mastercard, Amex, Mercado Pago y PayPal (OXXO espera al dueño). El precio grande y los meses siguen arriba, fijos en el precio más bajo. Sin el botón de WhatsApp debajo (decisión del 8-dic). Lleva «¿Cuánto mide su entrada?» (Mapa 36): al escribir 95 elige la Mediana y con más de 120 abre la respuesta. En la estándar, el botón de «Más de 120 cm» dice «Pedirla por WhatsApp», con su ícono, y abre WhatsApp (opción masAnchaWhatsapp de CompraCD). La caja vieja (c/CompraC.tsx) está en _para-borrar/2026-12-10/compra-a-antes. El correo (A1-I9) no se toca. La foto del paso 1 sigue con el chat de fotos de A.
- 9-dic-2026. Lo que siempre lleva la portada (S1 a S10 de docs/cro.md).
  - S2. Los logos de las empresas pasaron a la primera pantalla, hasta abajo, sin «Empresas que ya la usan» y sin recuadro blanco. Todos van en el azul marino de A («logos_color» en la portada) y avanzan solos. Es la pieza compartida cd/FranjaLogosCD.
  - S8. Los videos de clientes avanzan solos y además se deslizan con el dedo. Las flechas de atrás y adelante están siempre a la vista. Es la pieza compartida cd/CarruselVideosCD.
  - S4. «Compuertas para cada tipo de entrada» (c-categorias) reemplaza a «En su casa, su cochera o su negocio» (la sección vieja está en _para-borrar/2026-12-09). Lleva el video «¿Tu entrada es estándar o amplia?», «Entradas estándar» que lleva a la compuerta y «Entradas amplias» que lleva a la XXL a la medida.
  - S7. La tabla es el diseño T4 «Noche» que eligió el dueño (ver la línea «Tabla (540)» más abajo). Es la pieza cd/TablaComparacionCD.
  - S9. El formulario de correo con su ventana (c-correo, pieza de B) reemplaza a «Diluvium es una empresa mexicana» (Mapa 78, c_ayuda_portada, guardada en _para-borrar/2026-12-09). Se queda la foto G24 del empleado.
  - Foto principal, la más fuerte (regla del dueño, 9-dic). En «el problema», la sala al día siguiente (613) pasa a ser la principal y la calle (414) queda 4.ª. En la galería de la primera pantalla van primero las fotos con el agua detenida (antes 2.ª, 11.ª y 13.ª), luego la puerta de herrería y las demás en su orden.
  - S10. Los tips del blog (cd/TipsBlogCD, pieza de C) van hasta abajo de la portada, antes del pie (en c/PieC, solo en c_pie_portada).
- 9-dic-2026. Cambios que pidió el dueño en la portada.
  - Categorías (I7). El video empieza con sonido, como el de la primera pantalla de C. En el celular las 3 tarjetas se ven juntas (2 arriba y 1 abajo). En la computadora sigue igual.
  - Videos de clientes (debajo de 487). En la computadora se paran mientras el ratón está encima y siguen en cuanto se quita. En el celular, al tocar uno se abre y al dejar el dedo apretado se paran hasta soltarlo. El botón 528 «Ver 10 reseñas más» es más chico y fino (opción «botonFino» de c/ListaResenasC, solo en A).
  - Correo (I9). Se quitaron el aviso de privacidad (1228) y el horario (1229 a 1231). El regalo ya no se dice en el texto (1223) ni en el botón (1227, ahora «Avísenme»). La ventana con el regalo sale al llegar a esa parte («popup_on_arrival», «nota» y «popup_button_text», ajustes nuevos y opcionales de cd/CorreoCD).
  - Se quitó la barra de abajo de WhatsApp y Llamar (152 y 153), porque WhatsApp ya está arriba (578). Guardada en _para-borrar/2026-12-09.
  - Menú (576). «Productos» (588) es un renglón más, justo debajo de «Inicio» (584), y al tocarlo se abren o cierran las fotos de los productos. La foto del empleado en «Escríbanos por WhatsApp» (583) se pide a mejor calidad y más cerca de la cara. Las fotos de los productos también se piden más grandes.
  - Pasos (I5). El dueño eligió la propuesta P2: «Cómo se coloca su compuerta, en 4 pasos», en fila sobre una línea de ola como los de G («diseno: fila», opción nueva de c/HistoriasC). 1. Mida el ancho de su entrada y pídala (dibujo de la puerta con el ancho). 2. Colóquela cuando llueva. 3. Retiene el agua. 4. Guárdela en un lugar seguro. La página de propuestas está en _para-borrar/2026-12-09.
  - Pasos (I5), animación. Una luz naranja recorre la línea del 1 al 4 (Mapa 28, 32, 36 y 40) y cada número se enciende al llegar, una vuelta cada 6 s. En el celular baja por la línea de lado. No se mueve si la persona pidió menos movimiento en su equipo. La foto del paso 1 (Mapa 27) será una de alguien midiendo la entrada con cinta métrica: la está haciendo el chat «Web A – Fotos» (5 variantes). Se descartó la idea del noticiero o el mapa.
  - Tabla (540). Ninguna de T1 a T3 convenció; en la segunda ronda el dueño eligió T4 «Noche». La tabla va en azul marino y la columna de Diluvium es una tarjeta blanca con el logo. Las fotos de los sacos y de las tablas son grandes, a todo lo ancho de su columna, sin el nombre escrito y con una lupa chica. Los textos de lo que se compara van como en la tabla de antes, en su columna de la izquierda. En el celular las fotos pasaron de 60 × 45 a 82 × 109. Ya está en la portada. Las otras opciones y su página de propuestas están en _para-borrar/2026-12-09.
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
- **Portada (10-dic-2026, dueño):** «Ver todos los consejos» va solo abajo de las tarjetas, centrado, con el mismo botón fino de «Ver 10 reseñas más» (`cd/TipsBlogCD` › `botonFino`). Foto G26 de la cinta métrica en el paso 1 (Mapa 27). Franja de logos que nunca se detiene (ni con cursor, ni con dedo, ni con el aviso de menos movimiento), logos más grandes y más juntos, uno arriba y el siguiente abajo (`cd/FranjaLogosCD` › `sinPausa`, `intercalado`). En el celular y la tableta el agua azul empieza a media altura del botón de Shark Tank, para que su orilla no cruce el texto (`.ola-portada-c` en `fondos-c.css`). Plantilla recargada en el administrador y exportada (10-dic).
- **Fondos y botones (10-dic-2026 noche, dueño por Coordinación):** sin las gotas en las partes hondas (vuelve el degradado azul de antes). Sin cortes rectos entre partes: en el celular el agua de la portada llega a su azul más hondo antes del final, la última parte y los consejos del blog terminan en olas (azul marino antes del pie) (`fondos-c.css`). Propuestas de dibujos de fondo en `/editor/propuestas-a-fondos` (A-F1 plano, A-F2 curvas de nivel, A-F3 corrientes en raya), sin aplicar. Botones que dicen la acción: «Proteja su entrada estándar» y «Proteja su entrada amplia» (categorías), «Proteja su entrada» (carrito vacío), «Elegir la Mini Compuerta» y «Pedirla a la medida» (ayuda de medida), «Proteger también la coladera» (tapón), «Comprar» (tarjetas de productos, sin flecha escrita). Plantillas recargadas y exportadas.
- **Revisión de Coordinación (10-dic-2026 noche):** en el celular las dos tarjetas de categorías van una debajo de otra, a todo lo ancho, y cada botón cabe en un renglón (`CategoriasC.tsx`). Las propuestas de fondo A-F1, A-F2 y A-F3 se ven a primera vista, en partes claras y azul marino; los anillos de curvas de nivel tienen su centro en la orilla de cada parte para que también se vean en el celular. Capturas en `docs/versiones/notas/a-revision-10dic/`.
