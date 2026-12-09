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
- Garantía y bonos: espera la palabra del dueño (hoy 1 año, sin bonos).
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
