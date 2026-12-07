# Revisión de portada y ficha por versión (7-dic-2026)

El dueño dijo el 7-dic-2026 que la portada y la ficha de la compuerta repiten las mismas partes y que hay que
diferenciarlas. Esta revisión compara las dos páginas de cada versión de prueba contra la investigación
(`docs/investigacion-portada-y-producto.md`). **Solo revisa: no se cambió ninguna plantilla ni código.** El dueño
decide cada cambio después, versión por versión, en el chat de esa versión.

- Páginas: `/v/<v>` y `/v/<v>/products/compuerta-anti-inundaciones`, para b1, c1, d1, e1, f1 y g1. Se revisaron en
  celular (375 × 812) y en computadora (1280 × 800).
- Fuente de cada página: B a F salen de `contenido/tema/index.<v>.json` y `product.<v>.json`. G sale de
  `src/components/g/` (`PortadaG.tsx`, `FichaG.tsx`).
- Mapa: cada parte lleva su código (`B1-I5` es la 5.ª parte de la portada de B, contando el encabezado como la 1.ª;
  `B1-P2` es la 2.ª de la ficha) y el número del primer elemento de esa parte (`n`), sacado de
  `contenido/mapa-elementos.json`. G no tiene Mapa porque todavía no es plantilla.
- B se revisó al final, como estaba a las 10:13 del 7-dic, mientras el chat «Web 4» la rehacía. Sus números del Mapa
  de la ficha están viejos (ver B).

## La vara de medir (resumen de la investigación)

| | Portada | Ficha |
|---|---|---|
| Para qué sirve | Contar la historia y llevar a la ficha | Ayudar a decidir y comprar hoy |
| Partes | Barra de oferta · primera pantalla con promesa, una línea de cómo, video o foto real, estrellas, Shark Tank y «Ver la compuerta» · lo que está en juego · resultado · 3 pasos · objeciones con «aunque» · dónde se usa · 3 reseñas y «Ver las N» · familia de productos con «desde» · historia de Los Mochis · 3 a 5 preguntas y cierre | Galería · título, estrellas y Shark Tank · precio grande con tachado, %, meses y envío · tamaños y «¿Cómo medir?» · comprar y WhatsApp · garantía, pago seguro y devoluciones · qué trae la caja · 3 a 5 beneficios con prueba · video de instalación · todas las reseñas con barras · secciones que se abren · todas las preguntas · tapón «después» · barra fija de compra |
| Reseñas | 3 con foto y un botón a la ficha | Todas, con barras de estrellas |
| Preguntas | 3 a 5 de «¿funciona?» | Todas, con las de compra (pago, factura, envío) |
| Cierre | La temporada de lluvias | Elegir el tamaño hoy |

Una parte puede estar en las dos páginas solo si hace un trabajo distinto en cada una. Mucha gente entra directo a la
ficha desde Google o desde anuncios, así que la ficha también tiene que convencer sola.

## Calificación rápida

| Versión | Portada | Ficha | Lo que más se repite |
|---|---|---|---|
| B | Regular (casi bien) | Regular | Mismo antes y después al abrir las dos páginas; mismas 5 preguntas |
| C | Mal | Mal | 8 de 9 partes iguales en las dos páginas |
| D | Regular | Regular | Reseñas, preguntas, confianza, pagos y cierre iguales |
| E | Bien | Bien | Mismas reseñas, mismas preguntas y mismo título de cierre |
| F | Regular | Mal (para quien llega directo) | Casi nada; la portada hace el trabajo de la ficha |
| G | Regular (casi bien) | Bien | Nada; a la portada le faltan preguntas, objeciones y dónde se usa |

---

## B · Antes y después (`index.b1`, `product.b1`)

El chat «Web 4» ya la estaba separando: quitó de la ficha la comparación y los pasos, dejó 5 preguntas en la portada,
puso títulos distintos en reseñas y cierre, y agregó la familia en la portada y los accesorios en la ficha.

### Portada · Regular (casi bien) · 13.6 pantallas en celular

| Código | Parte | n | Nota |
|---|---|---|---|
| B1-I1 | Encabezado | 1 | Sin barra de oferta |
| B1-I2 | Primera pantalla «La solución definitiva contra inundaciones en México» | 19 | Completa. Estrellas, título, antes y después, «Proteger mi casa» a la ficha, chips y Shark Tank. Enlaces a Amazon y Mercado Libre (n277, n278) |
| B1-I3 | Reseñas «Más de 2,000 compuertas vendidas» | 46 | Pegada a la primera pantalla, 2.5 pantallas. Mazo completo (6 de 237 y «Ver más» carga más ahí mismo) |
| B1-I4 | «Adiós a los costales de arena» | 72 | Lo que está en juego y el resultado. Bien |
| B1-I5 | Beneficios «Hecha para que el agua no pase» | 85 | 6 beneficios, 3.3 pantallas en celular. Demasiado largo |
| B1-I6 | «3 pasos clave» | 104 | Bien. Trae tabla de tamaños y video de cómo medir |
| B1-I7 | Familia «Una compuerta para cada entrada» | sin número | Nueva. Texto «Se pone en 10 minutos, sin obras ni perforar» |
| B1-I8 | Preguntas «Antes de comprar, resuelva sus dudas» | 125 | 5 preguntas, todas también en la ficha. Doble espacio en el título |
| B1-I9 | Cierre «La temporada de lluvias no espera» | 142 | Punto «Lista en 10 minutos, sin obras» |
| B1-I10 | Pie | 151 | |

Falta: barra de oferta, «dónde se usa» e historia de Los Mochis (hoy solo en una línea del pie). La pista del antes y
después dice «← Desliza →» (de tú). Viene del código, en `Comparador.tsx`.

### Ficha · Regular · 7.8 pantallas en celular

| Código | Parte | n | Nota |
|---|---|---|---|
| B1-P1 | Encabezado | 1 | |
| B1-P2 | Ficha | 18 | Muy buena primera pantalla. En celular, precio $5,500 con $5,999 tachado, -8%, meses, medida y tamaños. En computadora, también «Añadir al carrito» y WhatsApp. Debajo, 4 chips y enlaces a Mercado Libre y Amazon (n99, n100) |
| B1-P3 | Reseñas «Así quedó en casa de nuestros clientes» | 104 | Otro título y otras primeras reseñas que en la portada. Sin barras de estrellas |
| B1-P4 | Preguntas frecuentes (9) | 164 | Bien, con factura, pago y qué incluye |
| B1-P5 | «Complete su protección» (tapón y plastilina) | sin número | Es el tapón «después». Bien |
| B1-P6 | Cierre «Elija su tamaño y proteja su casa hoy» | 185 | Bien, distinto al de la portada |
| B1-P7 | Pie | 194 | |

Más la barra fija «Elegir mi tamaño» en celular.

Lo que falta en la ficha:
- **Shark Tank** no aparece en ninguna parte de la ficha.
- **Aviso de garantía de la tienda.** Solo dice «1 año de garantía». El 4-dic estaba el aviso completo (n88), y el
  dueño pidió el mismo aviso en todas las versiones el 3-dic.
- Entre la caja de compra y las reseñas no hay nada. Faltan «Qué trae la caja», 3 beneficios con prueba, el video de
  instalación (hoy solo dentro de la galería) y «Medidas y materiales» en secciones que se abren.
- La primera foto de la galería es el mismo antes y después de la portada, con las mismas etiquetas. Por eso se
  sienten iguales.
- La pista de la galería dice «← Arrastra la línea →» (de tú). Está en `product.b1.json` (`drag_hint`) y en el código.
- Mapa viejo (visto el 4-dic). Las preguntas dicen B1-P6 y el cierre B1-P7, pero por posición ahora son B1-P4 y B1-P6.
  B1-P5 y B1-I7 no tienen números. Se arregla abriendo la página con `?mapa`.

### Los 3 cambios más importantes de B

1. Ficha. Poner Shark Tank y el aviso de garantía completo bajo la caja de compra.
2. Ficha. Antes de las reseñas, poner «Qué trae la caja», 3 beneficios con foto y el video de instalación (los
   beneficios que salen de la portada).
3. Portada. Dejar 3 reseñas con foto y el botón «Ver las 237 reseñas» hacia la ficha, después de los pasos, y
   beneficios más cortos (3 o 4).

Además: primera foto de la ficha con la compuerta sola; «sin modificaciones costosas» en lugar de «sin obras»;
«Deslice» en lugar de «Desliza» y «Arrastra». Lo de Amazon y Mercado Libre lo decide el dueño.

---

## C (`index.c1`, `product.c1`)

### Portada · Mal

| Código | Parte | n | Nota |
|---|---|---|---|
| C1-I2 | Primera pantalla «La solución definitiva contra inundaciones en México» | 2 | Carrusel de fotos. En celular, «Ver la compuerta» queda tapado por la barra fija de WhatsApp y Llamar. Sin precio |
| C1-I3 | Confianza «Más de 2,000 familias ya la tienen» | 15 | Igual en la ficha |
| C1-I4 | «Proteja su casa en 4 pasos sencillos» | 25 | Igual en la ficha |
| C1-I5 | Reseñas «¿Qué opinan nuestros clientes…?» | 60 | Mazo completo, igual en la ficha |
| C1-I6 | Ayuda «Y atender su problema de inundaciones» | 80 | Igual en la ficha |
| C1-I7 | «Pague como prefiera» | 85 | Igual en la ficha |
| C1-I8 | Preguntas «Lo que más nos preguntan» | 102 | 9 preguntas, iguales en la ficha |
| C1-I9 | Cierre «Que la próxima lluvia no le tome por sorpresa» | 125 | Igual en la ficha |

Falta toda la historia: lo que está en juego, resultado, objeciones, dónde se usa, familia de productos y Los Mochis.

### Ficha · Mal

| Código | Parte | n | Nota |
|---|---|---|---|
| C1-P2 | Ficha | | **Sin precio ni «Añadir al carrito» hasta elegir un tamaño**. Luego el precio sale bajo los botones, lejos del título |
| C1-P3 | Los mismos 4 pasos | 41 | Repetido |
| C1-P4 | Las mismas reseñas | 60 | Repetido |
| C1-P5 | La misma confianza | 79 | Repetido |
| C1-P6 | La misma ayuda | 90 | Repetido |
| C1-P7 | Los mismos pagos | 95 | Repetido |
| C1-P8 | Las mismas 9 preguntas | 112 | Solo cambia una palabra |
| C1-P9 | El mismo cierre | 135 | Repetido |

Falta: qué trae la caja, beneficios con prueba, video de instalación, secciones que se abren con medidas, tapón,
barra fija de compra y «¿Cómo medir?».

### Los 3 cambios más importantes de C

1. Ficha. Que se vea el precio grande ($5,500, todos los tamaños cuestan igual) y el botón de compra desde que abre la
   página, sin tener que elegir tamaño primero.
2. Ficha. Quitar los pasos, la confianza, la ayuda y los pagos repetidos, y poner lo que le falta (qué trae la caja,
   beneficios con prueba, video, medidas, tapón y barra fija).
3. Portada. Contar la historia (lo que está en juego, resultado, dónde se usa, familia, Los Mochis) con 3 reseñas y
   «Ver las 237 reseñas», y subir «Ver la compuerta» para que no lo tape la barra de abajo.

---

## D (`index.d1`, `product.d1`)

### Portada · Regular (es una ficha chica, sin historia)

| Código | Parte | n | Nota |
|---|---|---|---|
| D1-I2 | Primera pantalla «Detenga el paso de agua por su puerta, en minutos.» | 28 | Antes y después y chips. «Proteger ahora» queda abajo de la primera pantalla |
| D1-I3 | «Mida y toque su tamaño» | 320 | Elegir tamaño en la portada. Es trabajo de la ficha |
| D1-I4 | Confianza | 81 | Igual en la ficha |
| D1-I5 | Reseñas «Lo que dicen quienes ya la tienen» | 95 | Mazo completo, mismo título en la ficha |
| D1-I6 | «Las {n} dudas más comunes» | 133 | 7 preguntas, iguales en la ficha |
| D1-I7 | Pagos | 165 | Igual en la ficha |
| D1-I8 | Cierre «Proteja su casa antes de la próxima lluvia» | 182 | Mismo título en la ficha |

### Ficha · Regular

| Código | Parte | n | Nota |
|---|---|---|---|
| D1-P2 | Ficha | 27 | Bien. $5,500 con $5,999 tachado, -8%, meses, chips y tamaños. Pero la barra fija «Elegir mi tamaño» se ve desde el principio y tapa el título en celular, y la burbuja de WhatsApp también |
| D1-P3 | «Medidas y materiales» | 76 | Se abre en una ventana. Bien |
| D1-P4 | Reseñas | 80 | Mismo título que en la portada |
| D1-P5 | Las mismas 7 preguntas | 118 | La nota interna dice «12 dudas» pero son 7 |
| D1-P6 | La misma confianza | 150 | Repetido |
| D1-P7 | Otros productos | 164 | |
| D1-P8 | Los mismos pagos | 172 | Repetido |
| D1-P9 | Cierre | 189 | Mismo título que en la portada |

Falta: qué trae la caja, beneficios con prueba, video de instalación y el tapón «después» claro.

### Los 3 cambios más importantes de D

1. Portada. Quitar «Mida y toque su tamaño» y contar la historia (lo que está en juego, resultado, pasos, dónde se
   usa, Los Mochis), con «Proteger ahora» visible en la primera pantalla.
2. Ficha. Quitar la confianza y los pagos repetidos y poner qué trae la caja, beneficios con prueba y el video. Que la
   barra fija aparezca solo al bajar, sin tapar el título.
3. En las dos. Reseñas, preguntas y cierre con trabajos distintos (3 reseñas y botón en la portada; todas en la ficha;
   cierre de temporada contra cierre de «elija su tamaño»).

---

## E (`index.e1`, `product.e1`)

### Portada · Bien

| Código | Parte | n | Nota |
|---|---|---|---|
| E1-I1 | Barra de oferta | | Bien |
| E1-I2 | Primera pantalla «Que el agua se quede afuera» | 27 | Video, estrellas, «+2000 ventas», «Ver la compuerta». Falta la línea de cómo lo logra. **«Como lo viste en Shark Tank» está de tú** (`shark_text`) |
| E1-I3 | Lo que está en juego | 38 | Bien |
| E1-I4 | Resultado | 50 | Bien |
| E1-I5 | «Lista en 3 simples pasos» | 61 | Bien |
| E1-I6 | Objeciones | 76 | Bien |
| E1-I7 | Dónde se usa | 91 | Falta el acento en «¿Cuantos tienen…» |
| E1-I8 | Reseñas «Más de 2000 compuertas han protegido estos hogares» | 203 | **Mazo completo**, el mismo de la ficha (hasta oculta la misma reseña de 1 estrella) |
| E1-I9 | Familia «Elija lo que necesita» | 122 | Bien |
| E1-I10 | Fundador | 130 | Bien |
| E1-I11 | «Lo que más nos preguntan» | 139 | 5 preguntas |
| E1-I12 | Cierre «Las lluvias regresan cada año» | 155 | Mismo título en la ficha |

### Ficha · Bien

| Código | Parte | n | Nota |
|---|---|---|---|
| E1-P1 | Ficha | | Buena primera pantalla. Precio, meses, envío, tamaños y «¿Cómo medir?», garantías, Shark Tank bajo la caja y barra fija al bajar |
| E1-P2 | «Esto trae la caja» | 54 | Bien |
| E1-P3 | Beneficios | 75 | Bien |
| E1-P4 | Video | 99 | Bien |
| E1-P5 | Reseñas «Lo que dicen quienes ya la tienen» | 106 | Mismo mazo y mismos temas que la portada |
| E1-P6 | Secciones que se abren | 165 | Bien |
| E1-P7 | «Preguntas antes de comprar» | 177 | 6 preguntas; las 5 primeras son las de la portada |
| E1-P8 | Tapón «después» | 204 | El precio del paquete sale vacío |
| E1-P9 | Cierre | 213 | Mismo título que en la portada |

### Los 3 cambios más importantes de E

1. Portada. Reseñas en 3 con foto y «Ver las 237 reseñas» hacia la ficha.
2. Ficha. Cierre propio, por ejemplo «Elija su tamaño y proteja su casa hoy», y preguntas de compra (pago, factura,
   envío) que no estén en la portada.
3. Portada. «Como la vio en Shark Tank» (de usted), una línea de cómo se logra la promesa en la primera pantalla y el
   acento de «¿Cuántos?». Revisar el precio vacío del tapón (E1-P8).

---

## F (`index.f1`, `product.f1`)

F sigue el modelo de Bebbia: la portada es la página de venta y la ficha es solo un configurador.

### Portada · Regular (bien como página de venta, pero hace el trabajo de la ficha)

| Código | Parte | n | Nota |
|---|---|---|---|
| F1-I1 | Encabezado con «Comprar» y franja «Desde $5,500…» | 1 | En computadora el menú solo tiene anclas y «A la medida» |
| F1-I2 | Primera pantalla con «Desde $5,500» y meses | 21 | |
| F1-I3 | «Todo lo que necesita, en una caja» | 41 | |
| F1-I4 | Respaldo | 61 | |
| F1-I5 | Asesor (formulario de WhatsApp) | 67 | |
| F1-I6 | Reseñas | 85 | |
| F1-I7 | Pasos | 155 | |
| F1-I8 | Calculadora | 170 | |
| F1-I9 | Recorrido | 202 | |
| F1-I10 | Preguntas | 222 | 11 con buscador |
| F1-I11 | Cierre con precio | 245 | |
| F1-I12 | Franja de la XXL | 258 | |
| F1-I13 | Pie | 262 | |
| F1-I14 | Barra fija con precio | 284 | |

El precio sale unas 5 veces en la portada.

### Ficha · Mal para quien llega directo

| Código | Parte | n | Nota |
|---|---|---|---|
| F1-P2 | Configurador «Paso 1 de 3 ¿Cuánto mide su entrada?» | sin números | 1.6 pantallas. Solo un dibujo de puerta |

No tiene fotos del producto, estrellas, reseñas, Shark Tank, preguntas, menú ni pie. Quien llega desde Google o un
anuncio no encuentra ninguna prueba.

### Los 3 cambios más importantes de F

1. Ficha. Arriba del configurador, una foto real, estrellas con el número de reseñas y Shark Tank. Abajo, 3 reseñas y
   el aviso de garantía.
2. Ficha. Volver a poner el menú y el pie, para que quien llega directo pueda seguir.
3. Portada. Decidir si se queda como página de venta completa. Si se queda, bajar las veces que sale el precio y
   poner «Ver la compuerta» como paso a la ficha.

---

## G (`src/components/g/`)

G toma el encabezado y el pie de B (`MarcoG` usa `plantilla("portada.b1")`), así que los cambios de B también
cambian G.

### Portada · Regular (casi bien)

- La primera pantalla es la regla del nivel del agua «¿Hasta dónde llega el agua en su calle?» (`NivelAgua.tsx`). El
  agua sube sola a 35 cm al cargar, y solo entonces aparece «Ver la compuerta», unos 2 segundos después. En
  computadora el botón queda dentro de la primera pantalla. En celular queda justo debajo (a 1.1 pantallas), así que
  hay que bajar para verlo. Antes de que suba el agua no hay botón. Tampoco lo hay si la página se abre en una pestaña
  de fondo, porque ahí la animación no corre. (En una primera pasada lo medí con el panel oculto y parecía que el botón
  no salía; con la página a la vista sí sale.)
- Orden: regla, confianza (4.9 en 238 reseñas, Shark Tank), «La misma entrada, el mismo aguacero», 3 pasos, 3 reseñas
  con «Ver las 238 reseñas», «Elija según su entrada» con «Desde», «Hecha en Los Mochis, Sinaloa» y cierre «Las
  lluvias regresan cada año».
- Falta: barra de oferta propia, lo que está en juego, objeciones, dónde se usa y preguntas.
- «Ver las 238 reseñas» lleva a una ficha que dice 204. Una cuenta es la de toda la tienda y la otra la de la
  compuerta.
- Los otros productos llevan a las fichas de B (`EnlacesG`). Eso mezcla versiones en la prueba A/B.
- La historia usa todavía `oficina.jpg` (`PortadaG.tsx:288`), mientras llega la foto G21 o G22.

### Ficha · Bien

Galería de 8, título, estrellas y Shark Tank, caja de precio ($5,500, $5,999 tachado, «Ahorra 8%», 6 meses, envío
gratis), cinta para medir, «Agregar al carrito», WhatsApp, aviso de garantía y Mercado Pago. Luego vienen «Todo lo que
le llega en la caja», «Por qué se queda seca su casa» (3 beneficios con foto), el video «Véala puesta en un minuto»,
todas las reseñas con barras, «Los detalles» con 8 preguntas y la barra fija en celular.

- Falta: el tapón «después» y un cierre al final.
- Las reseñas ocupan 4.4 pantallas en celular.
- En computadora «Agregar al carrito» queda justo debajo de la primera pantalla (y = 820), aunque la columna se queda
  fija al bajar.
- No repite nada de la portada.

### Los 3 cambios más importantes de G

1. Portada. Que «Ver la compuerta» esté desde el principio (sin esperar a que suba el agua) y que en celular quede
   dentro de la primera pantalla.
2. Portada. Agregar 3 a 5 preguntas y «dónde se usa». Que los otros productos lleven a fichas de G (o que no salgan de
   G), y usar la misma cuenta de reseñas en las dos páginas.
3. Ficha. Agregar el tapón «después» y un cierre corto («Elija su tamaño y proteja su casa hoy»). Acortar las reseñas
   en celular con «Ver más».

---

## Lo que se repite en varias versiones

| Problema | Versiones |
|---|---|
| El mismo mazo completo de reseñas en portada y ficha | C, D, E (B a medias: mismo mazo, otro título y otras primeras) |
| Las mismas preguntas en las dos | C, D, E (5 de 6), B (5 de 9) |
| El mismo título de cierre | C, D, E |
| Los mismos bloques de confianza y pagos | C, D |
| Ficha sin precio visible al abrir | C |
| Ficha sin ninguna prueba | F |
| Botón de la portada fuera de la primera pantalla en celular | C (lo tapa la barra de abajo), G (sale a los 2 segundos, justo debajo) |
| Ficha sin Shark Tank ni aviso de garantía completo | B |
| Textos de tú | B («Desliza», «Arrastra la línea»), E («Como lo viste») |

`npm run textos` no encontró «← Arrastra la línea →» (`product.b1`, `drag_hint`) ni «Como lo viste en Shark Tank»
(`index.e1`, `shark_text`), y no revisa los textos fijos del código («← Desliza →» en `Comparador.tsx`). Conviene
mejorar el revisor.

## Qué hacer primero, en todas las versiones

1. **Reseñas.** En la portada, 3 con foto y «Ver las 237 reseñas» hacia `#resenas` de la ficha. El mazo completo, con
   barras de estrellas, solo en la ficha (B, C, D, E).
2. **Fichas que venden solas.** Precio y botón visibles al abrir (C), Shark Tank y el aviso de garantía completo
   (B), pruebas para quien llega directo (F). Después de la caja de compra van qué trae la caja, beneficios con prueba
   y video de instalación (B, C, D).
3. **Quitar de la ficha lo que es de la portada.** Pasos, confianza, ayuda y pagos repetidos (C, D). Y quitar de la
   portada lo que es de la ficha, como elegir tamaño (D).
4. **Un cierre para cada página.** Portada «la temporada de lluvias»; ficha «Elija su tamaño y proteja su casa hoy»
   (C, D, E; B ya lo tiene).
5. **Preguntas con trabajos distintos.** De 3 a 5 de «¿funciona?» en la portada. En la ficha, todas, con pago,
   factura y envío (C, D, E).
6. **Botón a la ficha visible en la primera pantalla de la portada, también en celular** (C, donde lo tapa la barra
   de abajo; G, donde sale a los 2 segundos y justo debajo).
7. **Textos de usted.** «Deslice», «Deslice la línea», «Como la vio en Shark Tank»; «sin modificaciones costosas» en
   lugar de «sin obras» (B, E).
