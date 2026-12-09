# CRO de la portada y la ficha (8-dic-2026)

Prioridad del dueño (8-dic-2026): cada portada y cada ficha de producto deben tener todo lo que hace que la gente
compre. Hoy a varias versiones les faltan partes. Esta es la lista con la que cada chat de diseño revisa su versión
**antes de cualquier otro cambio**.

Se basa en `docs/investigacion-portada-y-producto.md` (Hormozi, Baymard, NN/g, Oli Gardner, temas de Shopify) y en
`docs/revision-portada-y-ficha.md` (la revisión del 7-dic). Si algo de aquí choca con una decisión del dueño, gana la
decisión del dueño (abajo).

## Cómo se usa

1. El chat de diseño abre su portada y su ficha en celular (375 × 812) y en computadora (1280 × 800), con capturas
   sin tocar el editor (Chrome sin ventana contra `localhost:3100`).
2. Califica cada punto de las dos tablas: **Sí** · **A medias** (dice qué falta) · **No** · **No aplica** (dice por
   qué). Cada punto con su código del Mapa (`?mapa`), por ejemplo «A1-I3» o «A1-P2».
3. Le enseña al dueño la lista ordenada: primero lo de prioridad 1 que falta, luego 2 y 3. Para cada falta, qué
   propone poner y con qué texto o foto.
4. Con el OK del dueño lo aplica, corre `npm run textos -- <v>1`, `npm run typecheck` y el lint de sus archivos, y
   anota en su hoja (`docs/versiones/<v>.md`) qué quedó en Sí.

Prioridad 1 = sin esto se pierde la venta o la confianza. 2 = convence. 3 = pulido.

## Decisiones del dueño que mandan sobre la lista

- **Portada = la empresa, ficha = el producto** (7-dic-2026). La portada muestra quién es Diluvium, por qué confiar y
  qué logra para la gente, y lleva a la ficha. El producto con precio, tamaños y caja va en la ficha. Antes de poner
  algo se pregunta «¿esto es la empresa o el producto?». Si una parte de CRO de la portada parece de producto, se le
  propone al dueño con esa pregunta y él decide.
- **Precio** con los $5,999 tachados junto a los $5,500, siempre. Sin urgencia de precio ni contadores (no hay fecha
  límite). Solo la urgencia real de la temporada de lluvias.
- **Garantía** con el texto de la tienda de hoy (decisión del 3-dic-2026), igual en todas las versiones.
  «Le queda o se la cambiamos» ya no va. La política de devoluciones no se toca.
- **Bonos con nombre y valor** y **precio del paquete compuerta y tapón**: esperan la palabra del dueño. No se
  inventan.
- Textos de **usted**, sin «:» ni «·». Botones de WhatsApp con mensaje completo que termina en pregunta.
- **El botón responde a lo que va antes** (dueño, 8-dic-2026, en E; todas las versiones). Si una pregunta o un
  renglón clave va seguido de un botón, enlace u opción, el botón se lee como su respuesta y sigue su intención, sin un
  renglón de explicación en medio. Ejemplo «¿No está su duda?» → «Escríbala por WhatsApp» (no «Preguntar por WhatsApp»).
- **Íconos, nunca emojis** (dueño, 8-dic-2026, todas las versiones). Un símbolo (garantía, envío, pago, premios) va
  dibujado y grande, nunca 👇 🏆 🤔 😉, tampoco en títulos. Nada de sellos redondos con texto girando. `npm run textos` marca
  los emojis (© y las flechas sí se permiten).
  - **Si el emoji indicaba algo, en su lugar exacto va un ícono dibujado con la misma intención** (dueño, 8-dic-2026,
    en B). «Preguntas frecuentes 👇🏻» lleva una flecha en círculo (abajo en celular, a la derecha en computadora, hacia
    las preguntas); «¿Su entrada mide más de 120 cm? 🤔» un globo con «?»; «🏆 Reconocimientos» un trofeo dorado. En
    las plantillas se escribe `[icono-abajo]`, `[icono-duda]` o `[icono-trofeo]` y lo dibuja `formato()`
    (`landing/formato.tsx`, dibujos en `landing/iconos-dibujados.tsx`). Un emoji de adorno (😉) solo se quita.
- **Reglas del 8-dic-2026 dadas en D, para todas las versiones** (`npm run textos` marca las tres últimas):
  - **Sin subtextos que repitan el título.** Una tarjeta con ícono y título corto lleva solo eso, sin el renglón de
    explicación debajo (así quedó «Lo que Diluvium le promete» en D).
  - **Sin la foto `oficina.jpg`** (el equipo en la oficina) en ninguna versión. Va el empleado de unos 40 años aprobado
    (G21, G22 o G24).
  - **Frase descartada** «¿Tiene una duda? Le contesta alguien del equipo de Diluvium, no un robot.» y sus variantes.
  - **Horario completo y en dos renglones**, sin cortes en el celular. «Lunes a viernes de 9:00 AM a 6:00 PM» y
    «Sábado de 9:00 AM a 1:00 PM». Nunca «de 9 a 6».
- **«Colocar», nunca «poner»** (dueño, 9-dic-2026, en B1-I6.3, todas las versiones). Toda la familia va con «colocar».
  «la pone» → «la coloca», «se pone» → «se coloca», «Ponga» → «Coloque», «puesta» → «colocada», «Fácil de poner» →
  «Fácil de colocar». También en los textos de las fotos. Solo quedan fuera las reseñas de clientes y las palabras
  internas de los filtros. Los mensajes de WhatsApp tampoco llevan «:». Cada uno es una pregunta completa.
  `npm run textos` marca las dos cosas.
- **Nunca la cifra exacta de reseñas** (dueño, 9-dic-2026, todas las versiones). Se dice «más de 200 reseñas» (hay 238;
  «más de 250» solo cuando de verdad pasen de 250). Nunca «238 reseñas», «Ver las 238 reseñas», «Viendo 12 de 238» ni
  números en los filtros: las reseñas se ven de 10 en 10 o según el filtro, y una cifra exacta acaba sin coincidir.
  Un producto con pocas reseñas propias lleva solo las estrellas, sin el número. La copia de la tienda en vivo no se
  toca. `npm run textos` marca la cifra si está en una plantilla.
- **Frases descartadas** (8-dic-2026, todas las versiones, también B): «sin obra» o «sin obras ni taladro»,
  «hecha en Los Mochis» y «vista en…». Los Mochis se menciona lo menos posible. Para Shark Tank, la frase aprobada
  en E es «Así como lo vio en Shark Tank México». Tampoco «para poner» ni «para ponerla»: mejor «para colocar»
  (dueño, 8-dic-2026, en E; p. ej. «Llega a casa lista para colocar»). `npm run textos` lo marca.
- **Fondos con diseño** (8-dic-2026). Ninguna parte es solo texto sobre blanco. Cada una lleva un fondo pensado
  (color, degradado, formas, olas, luces), como en F, que es el ejemplo de colores y negritas. **Nunca textos ni
  palabras en el fondo** (dueño, 8-dic-2026, en C, D y E: «descarta el colocar textos o palabras en el fondo»). C, D y E cambian además sus
  letras por unas profesionales y que vayan con el producto. B conserva sus letras y recibe propuestas de fondo.
  Primero se proponen 2 o 3 opciones en una página `/editor/propuestas-<v>-<tema>` y se aplica la que elija el dueño.
  Orden del dueño (8-dic-2026): primero B, C, D y E. El diseño de F y G queda en pausa hasta que él lo pida.
- Cliente ideal de 40 a 60 años, casi todos en el celular: letra de 16 px o más, botones de 44 px o más de alto,
  nada que dependa de pasar el ratón por encima.

## Portada (trabajo: que confíe en Diluvium y toque «Ver la compuerta»)

| # | Prioridad | Qué debe tener |
|---|---|---|
| I1 | 1 | Barra de arriba con logo, menú, WhatsApp y carrito. Sin «Comprar» en la barra. |
| I2 | 1 | Barra delgada con la oferta real (envío gratis a todo México, hasta 6 meses sin intereses). |
| I3 | 1 | Primera pantalla con la promesa en una frase, una línea de cómo se cumple, foto o video real de la compuerta deteniendo agua, estrellas con el número de reseñas, sello de Shark Tank (abre su video) y un botón principal «Ver la compuerta». En el celular se asoma la parte siguiente. |
| I4 | 1 | Un solo botón principal por pantalla, siempre a la ficha. Los demás enlaces se ven secundarios. |
| I5 | 1 | Prueba social cerca de arriba: 3 reseñas cortas con foto y «Ver las N reseñas» (abre más ahí mismo o lleva a la ficha). |
| I6 | 1 | Contacto con una persona a la vista: WhatsApp y teléfono, con horario. |
| I7 | 2 | Lo que está en juego: qué pierde una casa inundada, con foto real y un dato con fuente, sin asustar de más. |
| I8 | 2 | El resultado: «adentro todo sigue seco», con demostración o antes y después real. |
| I9 | 2 | Cómo trabaja Diluvium en 3 pasos (mida, llega en 3 a 5 días, se pone en minutos). |
| I10 | 2 | Respuestas a las dudas grandes con «aunque» (aunque nunca haya instalado nada, aunque su entrada sea irregular). |
| I11 | 2 | Quién está detrás: el fundador, el taller, Shark Tank y premios (Los Mochis, lo menos posible). |
| I12 | 2 | De 3 a 5 preguntas de «¿funciona?» y un cierre con la temporada de lluvias y el botón a la ficha. |
| I13 | 3 | Dónde se usa (casa, cochera, negocio) con fotos que informen. |
| I14 | 3 | Carga rápida en celular: la primera foto o video pesa poco y no salta nada al cargar. |
| I15 | 3 | Cada botón lleva su `data-evento` para Clarity (ver `docs/administrador.md` › Medición). |
| I16 | 2 | Cada parte con fondo diseñado y letras que se vean profesionales, nunca solo texto sobre blanco. |

## Ficha (trabajo: que elija su tamaño y compre hoy, o pregunte por WhatsApp)

Mucha gente entra directo a la ficha desde Google o desde anuncios. La ficha tiene que convencer sola.

| # | Prioridad | Qué debe tener |
|---|---|---|
| P1 | 1 | Galería que abre con la compuerta puesta en una puerta real. Incluye una foto con referencia de tamaño y un video. |
| P2 | 1 | Título, estrellas con el número de reseñas (al tocarlas baja a las reseñas) y sello de Shark Tank. |
| P3 | 1 | Precio grande pegado a la foto, con el de antes tachado, el porcentaje, los meses sin intereses con su cantidad y «Envío gratis, llega en 3 a 5 días hábiles». |
| P4 | 1 | Tamaños con botones grandes y «¿Cómo medir?» al lado (abre la guía o el video con controles). |
| P5 | 1 | Botón de comprar a todo lo ancho, del color más llamativo, y debajo «¿Dudas? Escríbanos por WhatsApp». |
| P6 | 1 | Junto al botón, en una línea cada uno, la garantía, el pago seguro con Mercado Pago y las devoluciones. |
| P7 | 1 | Barra fija de compra abajo que aparece cuando el botón principal sale de la pantalla. |
| P8 | 1 | Todas las reseñas, con barras por estrellas y fotos de clientes. |
| P9 | 2 | Lo que trae la caja, en una lista con foto. |
| P10 | 2 | De 3 a 5 beneficios, cada uno con su imagen y su prueba. |
| P11 | 2 | Video «Así se pone», con controles. |
| P12 | 2 | Secciones que se abren con descripción, ficha técnica, qué incluye, envío y devoluciones, y garantía. |
| P13 | 2 | Todas las preguntas, también las de compra (cómo pago, es seguro, factura, envío, cambios). |
| P14 | 2 | Respaldo corto para quien llega directo, Shark Tank y hecha en México. |
| P15 | 3 | Lo que va a necesitar después, el tapón de coladera (y el paquete cuando el dueño dé su precio). |
| P16 | 3 | Cierre «Elija su tamaño hoy» con el botón que sube a los tamaños. |
| P17 | 3 | Carga rápida y cada botón con su `data-evento` (`elige_tamano`, `agrega_carrito`, `toca_whatsapp`…). |
| P18 | 2 | Cada parte con fondo diseñado y letras que se vean profesionales, nunca solo texto sobre blanco. |

## Lo que no se hace

- Ventanas que saltan solas. Solo las que la persona abre (Shark Tank, «¿Cómo medir?», ficha técnica) y con un
  «Cerrar» grande.
- Contadores, «quedan 3», precios que cambian o reseñas inventadas.
- Repetir la misma parte en portada y ficha haciendo el mismo trabajo.
- Notas largas en la pantalla (fuentes de un dato, aclaraciones). Van detrás de un botón redondo con una «i» que abre
  la nota en una ventana chica (pedido del dueño en C, 8-dic-2026).
