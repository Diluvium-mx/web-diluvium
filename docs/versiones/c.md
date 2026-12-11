# Versión C · hoja del chat «Web C – Diseño»

> **Letras nuevas (dueño, 9-dic-2026).** Es una de las 3 versiones de las pruebas en vivo (A, B y C). Esta versión antes se llamaba **E**. Lo escrito en esta hoja
> antes del 9-dic-2026 usa las letras viejas: B = hoy F, C = hoy A, D = hoy B, E = hoy C, F = hoy G, G = hoy H, y
> la «A» de antes (la tienda de hoy) es la 0. Tabla completa en `docs/sesiones.md` › Las versiones.

**Qué es.** La investigación de portada contra ficha puesta en práctica (`docs/investigacion-portada-y-producto.md`):
la portada cuenta la historia y la ficha ayuda a decidir. Aspecto de D, se le habla de usted, cada parte lleva solo
su título.

**Direcciones.** `/v/c1` · `/v/c1/products/compuerta-anti-inundaciones` · y sus 13 páginas · editor `/editor/c`.

**Archivos.** `contenido/tema/*.c1*.json` y `src/components/secciones/e/`. C usa partes de F (`landing/textos.ts`), A (`ListaResenasC`), B y
`cd/`: si cambia una, con una opción nueva que deje igual a las demás versiones.

## Primero: CRO
Revisar contra `docs/cro.md`. En la revisión del 7-dic la portada y la ficha salieron «Bien»
(`docs/revision-portada-y-ficha.md` › E). Es la que más se acerca a la lista: revisar qué falta todavía.

## Pendientes
- Premios (8-dic): ahora se pasan de lado en el celular. Falta ver si al dueño le basta así.
- Ficha (8-dic): ya ordenada debajo de la foto (precio, meses y envío en un recuadro; compra en 2 pasos con los tamaños en
  lista). Falta ver si al dueño le basta o quiere rehacer también lo de más abajo.
- Tapón (C1-P8) sin cambio: espera el precio del paquete compuerta y tapón.
- Empleado de 40 (G24, 8-dic): en `index.c1` va el de lentes (`g24-empleado-40-b-lentes-sin-fondo.png`) en el menú y en
  «No solo vendemos compuertas». No se usó el C (sin lentes) porque parece otra persona. Falta que el dueño lo confirme.
  El mismo señor sale en Contacto (G22, `page.contact.c1`) y en Nosotros (G21 con lentes, `page.nosotros.c1`).
- La propuesta 7 de la revisión de CRO (poner Los Mochis en el texto del fundador) se retira: el dueño pide mencionarlo lo
  menos posible.

## Decisiones del dueño que no se regresan
- Mapa 76 (8-dic-2026): debajo de «Funciona aunque nunca haya puesto algo así» va «Gírela usted», la compuerta en 3D
  que la persona coloca deslizando la llave (gato y luego los 5 tornillos), con la escena de la casa y la calle.
- Tercera vuelta (8-dic): en la primera pantalla «+2000 ventas» más grande y fotos de clientes a la derecha, sin crecer
  el renglón (Mapa 32). Sin etiqueta sobre la foto del antes y después (304). Las fotos que cambian solas se acercan o
  se alejan una sí y otra no (305-307). El recuadro de tamaños sale vacío hasta tocar uno (316). Sin la tarjeta de
  Shark Tank junto al fundador, basta con la de premios (134 → 318). Preguntas sin números (140-148). Recuadro de
  WhatsApp solo con «¿No está su duda?» al centro y el botón «Escríbala por WhatsApp» (296-298). Regla para todas las
  versiones: el botón después de una pregunta se lee como su respuesta.
- Letras y estilo (8-dic): Plus Jakarta Sans en títulos y Public Sans en texto, colores azul marino y acero, degradado
  en cada parte y nunca palabras grandes atrás (eso es solo de F). Estilo «Corte diagonal»: cada parte entra con un corte,
  una hacia un lado y la siguiente al revés; cada título lleva una palabra en azul subrayada (==así==).
  (`e/letras.ts`, `e/DisenoE.tsx`, `e/fondos-e.css`; envuelve cada pieza desde `e/registro.tsx`.)
- Portada nueva (8-dic, «demasiado parecida a C y D»): orden entrada, resultado, problema, usos, pasos, objeciones,
  empresa con Shark Tank, premios, reseñas, dudas y cierre. Cada parte con otra forma (antes y después con dos botones,
  foto a todo lo ancho con la cifra, fotos altas que se pasan de lado, línea de tiempo de pasos, franja azul de 4
  recuadros, Shark Tank como video grande, premios de lado, dudas numeradas y cierre sobre foto). Se quedan el menú de
  E y el video bajo la promesa. Shark Tank (Mapa 33) ya no va en la primera pantalla. Nada de emojis en los títulos.
- Subrayado (8-dic, Mapa 50): la palabra resaltada que tiene letras que bajan (g, j, p, q, y) lleva trazo de crayola
  debajo (`e/formatoE.tsx`); las demás, la raya derecha.
- Ficha (8-dic): lo que trae la caja va cerrado bajo la pregunta «¿Qué trae la compuerta anti-inundaciones?» y se abre
  ahí mismo.
- Encabezado (8-dic): el menú ya no es el botón azul de D; comparte el fondo blanco (tres rayas azules escalonadas y
  «Menú»). WhatsApp (Mapa 8) es solo el ícono verde con contorno delgado.
- Video de arriba (8-dic, Mapa 29): empieza solo con la música. Si el navegador no deja el sonido sin un toque, empieza
  callado y la música entra con el primer toque en la página (opción `conSonido` de VideoGaleria; C y D no la usan).
- Shark Tank (8-dic): la ventana ya no lleva foto, solo el video de YouTube que empieza al abrirla (fundador, premios y
  ficha).
- Problema (8-dic): fotos que cambian solas con desvanecimiento (g10, g11, g18a, g13), título con sombra y la palabra en
  amarillo (en todo lo oscuro de E el resaltado es amarillo), la fuente AMIS en un ícono «i» al final del dato.
- Usos (8-dic): las fotos ya no repiten «En su casa…»; solo el texto que explica.
- Tamaños de la portada (8-dic, Mapa 286–290): tocar uno lo marca y en el hueco de abajo sale «Eligió la compuerta…»
  con «Ver mi compuerta». Paso 3 «Llega a casa lista para colocar» (nunca «para poner»).
- `shark_text` «Así como lo vio en Shark Tank México» en `index.c1` y `product.c1`.
- La reseña de 1 estrella no se muestra (pieza `hidden_review`); las barras y el total siguen contando las publicadas.
- Reseñas de la portada: abre con 3 y «Ver las {n} reseñas» sigue ahí mismo de 10 en 10.
- Portada sin productos (7-dic): después de reseñas siguen premios y fundador. Desde el 8-dic sin flechas de paso entre
  partes (se quitó también «¿Y quién está detrás de Diluvium?»).
- Nunca «sin obra(s)», «hecha en Los Mochis» ni «vista en…». Los Mochis solo en la dirección y en recoger en tienda
  (hoy 3 veces).

## Leer
`docs/administrador.md` › Versión C1 · `docs/investigacion-portada-y-producto.md` · nota vieja
`docs/versiones/notas/version-e-entrega-2026-12-01.md`.

## Bitácora (la más nueva arriba)
- 11-dic-2026 noche (dueño): «Filtraciones ligeras» vuelve a llevar 3 piezas, en este orden: video de la filtración,
  N2 (Mini colocada, prueba con lodo, encuadre «50% 85%») y N1 (botas en el agua, «50% 68%»). Campo nuevo del bloque
  «orden» = «video-primero» en `e/UsosE.tsx`; estándar y amplia siguen igual. Archivos `e/UsosE.tsx`, `index.c1`.
  Capturas 91.
- 11-dic-2026 noche: estándar con fotos reales (E1 sin compuerta, E2 con compuerta; Coordinación). E2 es cuadrada:
  encuadre «50% 100%» para que el fundido solo cubra el escalón y la compuerta se vea entera. Archivo `index.c1`.
  Capturas 90.
- 11-dic-2026: el dueño aprobó como definitiva la ventana del regalo (cd/regalo, común a A, B y C) con la ubicación,
  el pronóstico de Conagua, las 5 guías y las ofertas sin fechas. C ya la tiene por la pieza común; nada propio cambió.
- 11-dic-2026 noche (dueño): en las categorías ya no hay corte recto entre la imagen y el azul; un fundido corto al azul
  en la orilla de abajo de la imagen (de lado en la tableta), solo sobre el piso, y el título sube sobre lo fundido. La
  compuerta sigue a la vista y el botón no tapa la imagen. Archivo `e/UsosE.tsx`. Capturas 89.
- 11-dic-2026 noche (dueño, igual que A): «Filtraciones ligeras» ya no lleva fotos, solo el video del agua que entra
  por debajo de la puerta (filtraciones-puerta.mp4, encuadre «50% 30%»); con una sola imagen el ciclo no cambia y el
  video corre en bucle. Archivos `e/UsosE.tsx` (el video del ciclo toma «focal_video»), `index.c1`. Capturas 88.
- 11-dic-2026 noche: la Mini ya tiene su foto sin compuerta (N1, cuadrada; Coordinación). En la tarjeta 4:3 va con
  encuadre «50% 68%» para que se vean el agua con hojas y las botas. Archivo `index.c1`. Captura 87.
- 11-dic-2026 noche: categorías con las fotos aprobadas (E1→G20b estándar, M1→M2 amplia; Coordinación). Las fotos
  son horizontales y la compuerta va en la parte de abajo, que el texto encima tapaba: ahora cada tarjeta lleva la foto
  arriba en 4:3 (casi sin recorte) y el texto debajo en el azul; en la tableta, de lado. La Mini con encuadre
  «50% 75%» para que se vea la compuerta. Archivos `e/UsosE.tsx`, `index.c1`. Capturas 86.
- 11-dic-2026 («Ventana del correo», por Coordinación): el aviso «Tiene un regalo» ahora sale al llegar al formulario
  de correo (#correo), igual en A, B y C. En esta Mac sale cada vez (también en el editor, nunca con «?mapa»; con
  «?publico» se porta como la página publicada); publicada, una vez por persona. Cambio en cd/regalo/VentanaRegalo.tsx y
  docs/cro.md › S9; C no cambió nada propio.
- 11-dic-2026 tarde (dueño, por Coordinación): «más de 2,000» en todas las versiones. Portada «Más de 2,000 ventas»
  (en celulares de menos de 400 px el renglón va un poco más chico y sin las fotos de clientes, para que no se salga),
  título de reseñas «Más de 2,000 compuertas» y «Más de 2,000 compuertas vendidas» en las reseñas de la portada y las
  fichas. Botón de la Mini en categorías «Proteger mi entrada de filtraciones», como los otros dos. Archivos
  `e/UsosE.tsx`, `e/EntradaE.tsx`, `e/ResenasE.tsx` (comentario), `index.c1`, `product.c1`, `product.c1.medida-especial`,
  `product.c1.tapon-inflable`. Captura 85.
- 11-dic-2026 tarde (dueño, por Coordinación), portada de C: (1) categorías con 3 lugares, el tercero la Mini
  («Filtraciones ligeras», «Hasta 20 cm de agua», a /products/mini-compuerta); cada tarjeta es el ciclo común
  cd/CicloEntradaCD (sin compuerta, con compuerta y video, campos como A: image_sin, image_con, video_hosted, poster),
  en la computadora en fila y el video de estándar o amplia debajo, con las fotos de hoy hasta que lleguen las de
  «Fotos comunes»; (2) en los 3 pasos una luz amarilla corre por la línea siguiendo al dedo y cada número se enciende al
  alcanzarlo (e/PasosLuzE.tsx); (3) el formulario de correo sin el texto de baja y privacidad («nota»: falso; en la
  ventana ese texto sale solo después de dejar el correo); (4) la foto del correo (443) ahora es G22 en un marco dentro
  de la tarjeta (opción «fotoMarco» de cd/CorreoCD.tsx), ya no el recorte de G24 igual que la 128. Archivos
  `e/UsosE.tsx`, `e/PasosE.tsx`, `e/PasosLuzE.tsx` (nuevo), `e/registro.tsx`, `cd/CorreoCD.tsx` (solo «fotoMarco»),
  `contenido/tema/index.c1.json`. Capturas 84.
- 11-dic-2026 (dueño, por Coordinación): la cifra es 2,000 compuertas vendidas (C ya decía «+2000 ventas» en la portada
  y «+2,000 compuertas vendidas» en las reseñas, se queda así). Sin contador debajo del botón de reseñas; el botón dice
  «Ver más reseñas» en la portada y en las fichas (antes «Ver 10 reseñas más»).
- 11-dic-2026 (dueño en el chat de A, por Coordinación, ficha de las 3 versiones): (1) las reseñas van justo después de
  la caja de compra en la compuerta, la hecha a la medida y el tapón; (2) C ya no tenía barras de estrellas y ahora
  tampoco muestra el título «Lo que más dicen»; (3) los temas corren deslizándose justo debajo de la calificación;
  (6) la ficha técnica se contrae, cerrada al abrir, con el mismo botón redondo de «¿Qué trae la compuerta…?» (336);
  (7) 6 preguntas antes de comprar (se sumó «¿Cuándo me llega?» en la compuerta y el tapón, y «¿Cómo pago?» en la hecha
  a la medida); (8) sin la parte del tapón en la ficha de la compuerta. Esperan al dueño la cifra de compuertas vendidas
  («+2,000» sigue igual) y el contador debajo de «Ver más reseñas» (no se colocó). Archivos `e/ResenasE.tsx`,
  `e/PlegablesE.tsx`, `product.c1.json`, `product.c1.medida-especial.json`, `product.c1.tapon-inflable.json`. Capturas 83.
- 10-dic-2026 en la noche, revisión de Coordinación: (1) la sombra de la tabla de comparación ya no se corta en la
  orilla con «Una compuerta para cada tipo de entrada» (`ComparacionE`, más aire abajo, como B arriba de 531); se
  revisaron con una medición todas las sombras de tarjetas, tablas y fotos en la portada y las 7 fichas, celular y
  computadora, y ninguna más llega a la orilla de su parte (captura 81). (2) Los tres fondos propuestos ahora se ven de
  un vistazo: ondas más gruesas y fuertes, olas arriba y abajo de cada parte con azules más hondos, cantera a todo un lado
  de cada parte (capturas 82). (3) La ficha de C trae «Pedirla a la medida» y «Elegir la Mini Compuerta» de fábrica. (4) El
  cierre de la portada dice «Proteja su hogar con la solución definitiva» (de usted).
- 10-dic-2026 en la noche, después (dueño, por Coordinación): **botones que dicen la acción**. Portada «Proteger mi
  entrada estándar» y «Proteger mi entrada amplia»; tabla del paso 2 «Elegir la Chica» (cambia con el renglón) y «Pedirla
  a la medida»; accesorios «Pídala aquí» y cierre «Evite inundaciones»; mini «Elija la estándar de 50 cm»; ayuda para
  medir «Pedirla a la medida» y «Elegir la Mini Compuerta»; tapón «Proteger también la coladera»; tarjetas de productos
  «Comprar». Ya no queda ningún «Ver la compuerta», «Ver mi compuerta», «Ver la hecha», «Ver la Mini», «Ver el tapón» ni
  «Ver producto» en C. Capturas 80.
- 10-dic-2026 en la noche (dueño, por Coordinación): (1) **sin gotas en C** (son solo de B); se quitaron de
  `e/fondos-e.css`. Antes de las gotas C llevaba el corte en diagonal con la raya azul, que es justo un corte entre
  partes, así que no se regresó; se quedan los brillos azules suaves. (2) **Ninguna unión con corte**, portada y fichas,
  celular y computadora: las partes oscuras y el pie pasan de lo claro al azul marino en un degradado más largo y con
  pasos suaves (`--e-largo`), el brillo azul ya no empieza con orilla recta, y las fotos de fondo de «Una sola lluvia
  fuerte» y del cierre se desvanecen igual (`.e-foto-funde`). Capturas antes y después en
  `notas/capturas-e-8dic/78-juntas/`. (3) **Propuestas de dibujos de fondo** en `/editor/propuestas-c-fondos`: C-F1
  ondas en el agua, C-F2 olas en capas con brillo, C-F3 cantera de la entrada. Cada una es una hoja encima de la página
  de verdad (`fondos.ts`); la página no cambia hasta que el dueño elija. Capturas 79.
- 10-dic-2026 (dueño, directo en este chat): el paso 2 de la portada ya no lleva la foto de la cuadrícula; lleva la tabla
  de tamaños que se toca (`e/TablaTamanosE.tsx`). Al elegir un renglón se despliega la compuerta chica a la escala de
  ese tamaño, con la flecha del ancho como el dibujo del paso 1, y «Ver mi compuerta» lleva a la ficha de C con ese
  tamaño ya elegido (`?variant=`). «Más de 120 cm» lleva a la hecha a la medida. La caja compartida `cd/CompraCD` ganó la
  opción `tamanoDesdeEnlace` (sin ella, A y B siguen igual), encendida en `FichaE`. Las variantes del dibujo del paso 3
  las hace Fotos comunes. Captura 77.
- 10-dic-2026, paso 1 de la portada con el dibujo D1-B aprobado (`d1b-c-medir-ancho-dibujo.webp`, en lugar de
  `puerta_buena.jpg`). El tamaño de las fotos de los pasos en `PasosE.tsx` ahora pide la medida real (más nítidas). Captura 76.
- 10-dic-2026, video de diseño con 3 trucos. (3) Letras más juntas en los títulos de portada y ficha (`fondos-e.css`):
  h1 y h2 de cada parte en -0.035em; h2 chicos (20 a 24 px), h3 y h4 en -0.015em; nunca texto, botones ni etiquetas.
  (1) y (2) cambian la entrada: propuestas en `/editor/propuestas-c-portada` (P1 la compuerta recortada delante del
  título, P2 la puerta de pino con la pared azul alargada). Falta una foto horizontal con pared lisa o cielo para P2.
  La entrada de la portada no cambia hasta que el dueño elija. Correcciones de la ficha: Mini con «Alto 30 cm» (lo dice
  el nombre en la tienda) y sin peso en la hecha a la medida (no estaba confirmado). Capturas 73 y 74.
  Luego, P1 en la computadora (desde 1200 px) va con el título a la izquierda y la compuerta a la derecha, para que el
  botón se vea sin bajar. Las tarjetas «Entradas estándar» y «Entradas amplias» de la portada llevan un velo oscuro desde
  la orilla del texto (`UsosE.tsx`), con el texto abajo en el celular. Capturas 75.
  El dueño se quedó con la entrada de hoy: P1 y P2 no entran y la página de propuestas se movió a
  `_para-borrar/2026-12-10/propuestas-c-portada`.
- 10-dic-2026, ficha técnica T1 (la eligió el dueño para las tres versiones). En `e/PlegablesE.tsx` el pliegue «Ficha
  técnica» ya no se pliega: va arriba de «Descripción, envío…», siempre abierto, como tabla de dos columnas en una tarjeta
  blanca (ícono y dato a la izquierda, valor a la derecha; en el celular el valor debajo). El ícono sale del nombre del
  dato, sin campo nuevo. Datos nuevos del dueño (`docs/cro.md` › 10-dic): estándar con 16 renglones en el orden pedido
  (alto 60 cm, funda y marco negros, caja y peso con caja de 13 a 16 kg; se quitó «Alrededor de 13 kg» y «Hecha en»);
  Mini detiene 20 cm, caja y peso con caja de 10 a 15 kg, sin alto (se quitó el «30 cm»); hecha a la medida detiene
  50 cm, alto 60 cm, negra, 30 días, sin caja. Tapón y accesorios sin datos nuevos, solo la tabla nueva. La página de
  propuestas pasó a `_para-borrar/2026-12-10/`. Capturas 72 en `notas/capturas-e-8dic/`.
- 10-dic-2026, cambios del dueño para las tres versiones (`docs/cro.md` › 10-dic). (1) **Caja de compra** (C1-P1): pasó a
  la pieza compartida `cd/CompraCD.tsx`; `e/CompraE.tsx` solo la vuelve a exportar (la copia vieja está en
  `_para-borrar/2026-12-10/`). C se ve igual porque sin la opción «clases» la pieza usa los colores de C; A y B pasan los
  suyos con `clases` (botón, botón secundario, número del paso, renglón elegido, punto, enlace, círculo del ícono) y
  pueden quitar los logos con `pagos={false}`. «Más de 120 cm» ya no sale a otra página: se abre ahí mismo, con
  movimiento, la misma respuesta que cuando se escribe más de 120 cm (con su botón a la hecha a la medida). Íconos
  nuevos de garantía, pago y devolución (`IconoCompra`) y, debajo, los logos de pago de `pago/Iconos` (Visa, Mastercard,
  American Express, Mercado Pago, PayPal). **OXXO falta** en `pago/Iconos`; no se dibujó, se le avisó a Coordinación.
  La línea del pago es «Pago seguro con tarjeta o PayPal» (la hecha a la medida, «…, PayPal o transferencia»).
  (2) **Botón de la portada** «Evite inundaciones» (antes «Ver la compuerta», arriba y en el cierre). El latido y el
  reflejo vienen de la clase compartida `boton-brillo` de B, que ya trae BOTON_D; en C se suma una sombra más honda y
  que suba al pasar el ratón (`fondos-e.css`). (3) **Letras**: las dos páginas ya usaban Plus Jakarta Sans y Public
  Sans; en la ficha el precio, los tamaños, «Más de 120 cm», la calificación y la barra iban en 700 o 900 y el precio
  tachado en la letra de títulos. Ahora 800 como los títulos de la portada, y el tachado en Public Sans (`fondos-e.css`).
  (4) **Ficha técnica**: 3 propuestas en `/editor/propuestas-c-ficha-tecnica` (C1 tabla siempre abierta, C2 tarjetas y
  los 5 tamaños, C3 las tres medidas en grande en el azul), solo con datos de la tienda y la lista de los que faltan (peso
  de 13 kg sin confirmar). (5) **Fondos sin cortes**: se quitó el corte en diagonal y la raya azul. Los fondos claros
  empiezan y terminan en el mismo azul muy claro, los oscuros se funden arriba y abajo dentro de una orilla
  transparente, la foto del cierre se desvanece y el pie sale del fondo sin la raya amarilla. Gotas de agua suaves
  encima. (6) **Garantía**: lo general dice «Garantía en todos los productos»; cada ficha su garantía real (estándar y
  Mini 1 año, hecha a la medida 30 días, tapón 3 meses). No se tocaron las fotos de los 3 pasos ni el correo. Capturas
  68 a 70 en `notas/capturas-e-8dic/`.
- 9-dic-2026, S7 en la portada. Es la tabla «¿Por qué una compuerta?» con el diseño T4 «Noche» que eligió el dueño:
  la pieza compartida `cd/TablaComparacionCD`, sin tocarla, envuelta en `e/ComparacionE.tsx`, con el tipo nuevo
  `e-comparacion` y su etiqueta en `esquema-secciones.py`. Va en `e_comparacion_portada`, justo después de «el
  problema». Ahí ya se ven los costales que dejan pasar el agua, y la tabla responde por qué una compuerta antes de
  las categorías. Tiene los mismos datos que A. Sacos de arena y tablas de madera llevan foto grande y sin nombre
  escrito, con lupa chica. Hay 5 renglones en la columna de la izquierda, también en el celular. Fondo blanco con el
  corte de C. Capturas `notas/capturas-e-8dic/67-*`. Ya están los 10 de S1 a S10.
- 9-dic-2026, regla del dueño: en cada sección con varias fotos va primero la que más hace sentir el mensaje. En «el
  problema» (`e/ProblemaE.tsx`) la sala después de la inundación (Mapa 43) sigue primero. Después van el agua entrando
  por la puerta (ahora Mapa 305), los costales (306) y al final la calle inundada (307), que antes iba segunda. Lo demás
  ya cumplía y no se movió. La galería de la ficha abre con la compuerta en una puerta y sigue con el video del agua.
  Los premios abren con Shark Tank. Categorías, pasos, beneficios y lo que trae la caja dicen cada uno algo distinto.
- 9-dic-2026, S2 y S8 en la portada con las piezas compartidas de A. S2: hasta abajo de la primera pantalla
  (`e/EntradaE.tsx`), la franja de logos (`cd/FranjaLogosCD`) en azul marino de C con 0.55 de fuerza, sin título ni
  recuadro. Los 14 logos son piezas «logo» de `e_entrada`, copiadas de A. S8: en las reseñas de la portada
  (`e/ResenasE.tsx`), debajo de la calificación, los videos de clientes que avanzan solos y se deslizan
  (`cd/CarruselVideosCD`), con flechas blancas y esquinas como las de C. Los 11 videos son piezas «video» de
  `e_resenas_portada`, copiadas de A. En la ficha no salen porque su sección no trae videos. Lista de secciones y tipos
  del administrador al día. Solo falta S7, la tabla, que espera la elección del dueño. Capturas
  `notas/capturas-e-8dic/66-*`.
- 9-dic-2026, S9 en la portada. El formulario de correo con su ventana es la pieza compartida de B (`cd/CorreoCD`),
  registrada como `e-correo` con el estilo de D (`e/registro.tsx`, etiqueta en `herramientas/esquema-secciones.py`,
  `npm run admin:esquema` y `admin:generar`). Va en `e_correo_portada`, con los mismos textos que en B, antes del
  cierre. La ventana sale a los 20 segundos o a media página, una vez por persona, y en el celular es tarjeta desde
  abajo. Capturas `notas/capturas-e-8dic/65-*`.
- 9-dic-2026, lo que siempre lleva la portada (cro.md › S1 a S10, OK del dueño). S10: los tips del blog hasta abajo
  de la portada, antes del pie, con la pieza compartida nueva `cd/TipsBlogCD.tsx` (A y B la usan con su estilo). Toma
  sola las 3 notas más nuevas de `contenido/blog.json`, cada una con foto, título y «Leer el consejo», y «Ver todos los
  consejos» al blog. En C va dentro de `e/PieE.tsx` con el fondo y el corte de C. S4: «En su casa, su cochera o su
  negocio» cambia por las categorías (`e_categorias`, tipo `e-usos`, `e/UsosE.tsx`). Lleva el video «¿Tu entrada es
  estándar o amplia?» (fijo en código, sin sonido) y dos tarjetas. «Entradas estándar» (de 69 a 120 cm) lleva a la
  compuerta y «Entradas amplias» (de 121 a 250 cm) a la XXL a la medida. Las direcciones van fijas por el nombre de la
  pieza. La sección vieja está en `_para-borrar/2026-12-09/`. «Lista en 3 pasos» ya no tiene los botones de tamaños:
  el paso 2 muestra la foto de 4 puertas con la compuerta (8.jpg). Faltan S2, S7 y S8 de A y S9 de B, que se agregan
  cuando avisen. Capturas `notas/capturas-e-8dic/63-*` y `64-*`.
- 9-dic-2026, revisión de ventas (dueño aprobó las 5 mejoras). Portada: «Funciona aunque nunca haya puesto algo así» y
  «Lo que más nos preguntan» son una sola parte (`e_dudas_portada`, franja azul marino: título, «Gírela usted» y la
  lista; `e_objeciones` salió de la plantilla, copia en `_para-borrar/2026-12-09/`). Junto al WhatsApp de las dudas,
  «Llamar al (668) 241 9579» y el horario en dos renglones (cro.md I6; textos fijos en `e/DudasE.tsx`). En compu, el
  texto y las estrellas de la primera pantalla se juntan junto al video (`e/EntradaE.tsx`). Sin 3D, «Gírela usted»
  muestra la foto g18b y cómo se coloca, sin aviso de falla. El botón del menú junto al empleado pide ayuda para el
  tamaño (`e/EncabezadoE.tsx`, mensaje fijo). Reseñas sin la cifra exacta: botones «Ver más reseñas» y «Ver 10 reseñas
  más», visor «Reseña {n}», y {resenas} dice «más de 200» (`e/comun.tsx`). Capturas `notas/capturas-e-8dic/62-*`.
- 9-dic-2026, Mapa 310. El recuadro del ícono «i» (la fuente del dato de 157 mil pesos) sale debajo del texto y no
  encima (`e/FuenteE.tsx`). En celular, al abrirlo, el bloque deja espacio debajo para que la orilla inclinada de la
  parte siguiente no lo tape (`e/ProblemaE.tsx`). Capturas `notas/capturas-e-8dic/61-*`.
- 8-dic-2026, Mapa 76 aprobado. El dueño aprobó «Gírela usted» en 3D y ya está en la portada de E: `e/ObjecionesE.tsx`
  muestra el título y debajo `e/GirelaE.tsx` (escena en `e/escena-compuerta.ts`, con three 0.186.1). Los 4 recuadros
  «objection» siguen en el administrador pero ya no salen. La página de propuestas se movió a
  `_para-borrar/2026-12-08/propuestas-e-facil/`.
- 8-dic-2026, Mapa 76, cuarta vuelta del 3D. Paredes de los lados de la sala (la derecha con el mueble, un cuadro y un
  reloj); solo se ven desde adentro para no estorbar al girar la cámara. Luz desde la izquierda para que la pared no se
  vea blanca. El agua de la calle se mueve más rápido, con olas más marcadas y más reflejo. Capturas
  `notas/capturas-e-8dic/59-*`.
- 8-dic-2026, Mapa 76, tercera vuelta del 3D. Ícono de la llave al revés (boca abierta arriba, estrella abajo). Pared
  verde salvia y piso de duela para que la compuerta resalte. Por fuera se quitó la franja café, hay otra ventana y una
  maceta colgada. Puerta de madera abierta pegada a la pared izquierda. Al fondo, una sala con sillón, mesa, cuadro,
  lámpara y una cortina que se mueve. En la calle flotan hojas, una botella y una rama, y el árbol se mece. Capturas
  `notas/capturas-e-8dic/58-*`.
- 8-dic-2026, Mapa 76, segunda vuelta del 3D. La llave del deslizador ahora es un ícono pequeño, de pie y sencillo,
  dentro de un botón redondo. El paso y la llave van encima del modelo para que en el celular todo quepa en la pantalla
  y se vea la compuerta mientras se desliza. La indicación ahora dice «Arrastre la llave hacia la derecha», con flechas.
  Escena ambientada con un mueble con lámpara y un cuadro por dentro, la fachada con ventana de herrería y farol por
  fuera, y la calle con árbol, poste y casas de enfrente bajo un cielo nublado. Capturas `notas/capturas-e-8dic/57-*`.
- 8-dic-2026, Mapa 76 en 3D. La compuerta se copió de la foto «¿Qué incluye el paquete?»: marco de dos mitades, gato de
  rombo vertical, 5 tornillos abajo que bajan la barra contra el piso, etiqueta, y por fuera la funda con el logo. La
  llave es la matraca combinada de la caja, igual en el ícono del deslizador. Las otras 3 opciones y el dibujo 2D se
  movieron a `_para-borrar/2026-12-08/propuestas-e-facil-opciones-2d/`. Capturas `notas/capturas-e-8dic/56-*`.
- 8-dic-2026, tercera vuelta. Cambios de arriba en `EntradaE`, `AntesDespuesE`, `FotosProblemaE`, `TamanosE`,
  `FundadorE` y `DudasE`, más «whatsapp_text» en index.c1 y product.c1 (administrador al día). Pendiente que el dueño
  elija qué va debajo de Mapa 76. Capturas `notas/capturas-e-8dic/53-*`.
- 8-dic-2026. Segunda vuelta de la portada nueva y la ficha (ver Decisiones del 8-dic). Piezas nuevas `FotosProblemaE`,
  `FuenteE` y `TamanosE`; `CompraE` con dos pasos y lista de tamaños. Textos nuevos solo con su valor fijo (nada nuevo
  en el administrador). Los números del mapa se recalculan solos al abrir la pestaña Mapa. Capturas
  `capturas-e-8dic/44-*` a `48-*`.
- 8-dic-2026. Portada de E rehecha para que no se parezca a C ni a D (ver Decisiones). Piezas nuevas `AntesDespuesE`
  y `PremiosE`; rehechas ResultadoE, ProblemaE, UsosE, PasosE, ObjecionesE, FundadorE, DudasE y CierreE con los mismos
  campos (nada nuevo en el administrador). La comparación que se desliza se probó y se cambió por botones porque las
  fotos g18a y g18b no tienen el mismo encuadre (`_para-borrar/2026-12-08/e-deslizar/`). Capturas
  `capturas-e-8dic/40-*` a `43-*`.
- 8-dic-2026. El dueño eligió el estilo 3 «Corte diagonal», con cortes alternados. Puesto en todas las partes de E
  (también las páginas secundarias, menos encabezado y pie), una palabra en azul en cada título de portada y ficha, y la
  caja de la ficha desplegable con la pregunta. Propuestas movidas a `_para-borrar/2026-12-08/`. C y D sin cambios.
  Capturas `capturas-e-8dic/30-*` a `34-*`.
- 8-dic-2026. El dueño eligió las letras de «Agua clara» con los colores de «Acero» y sin palabras al fondo. Se quitaron
  las otras letras y se hicieron tres estilos nuevos con esa base. Capturas `capturas-e-8dic/20-*` y `21-*`.
- 8-dic-2026. Cambios generales del dueño. Fuera las 6 flechas de paso de la portada (Mapa 197 a 202); la ficha no
  tenía. Menú (Mapa 26): la caja verde de WhatsApp con aire, el icono junto al texto y sin cortes feos a 375 y 320; un
  producto por renglón en celulares de menos de 360. Empleado más grande en el menú y en FundadorE. Textos: «Así como lo
  vio en Shark Tank México» en la ficha, sin «hecha en Los Mochis», Los Mochis de 11 a 3. Página de propuestas de letras
  y fondos lista (`/editor/propuestas-e-fondos`, piezas en `secciones/e/letras.ts`, `DisenoE.tsx` y `fondos-e.css`);
  ninguna pareja repite las de B, F ni las propuestas de C y D. Capturas `capturas-e-8dic/10-*` y `11-*`.
- 8-dic-2026. Revisión de CRO de portada y ficha (celular y computadora): 25 de 32 en Sí, 7 a medias, ninguno en
  No. Calificación completa en `docs/versiones/notas/cro-e-2026-12-08.md` y capturas «hoy contra propuesta» en
  `docs/versiones/notas/capturas-e-8dic/`. Nada cambiado. Se le enseñaron al dueño 8 propuestas y los 3 pendientes;
  espera su respuesta.
- 8-dic-2026. Hoja creada al reordenar los chats.
