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
- **La foto más fuerte va primero** (dueño, 9-dic-2026, todas las versiones). En cada parte con varias fotos, la
  primera es la que hace sentir el mensaje con más fuerza. Las que dicen lo mismo con menos fuerza van en 3.º o 4.º
  lugar, nunca primero. Ejemplo en A, «el problema»: la sala al día siguiente de la inundación (Mapa 613) va primero
  y la calle inundada (Mapa 414) pasa al 3.º o 4.º lugar, porque una calle cualquiera no pega como el daño dentro de
  una casa como la del cliente.
- **Tablas de comparación con fotos grandes** (dueño, 9-dic-2026, todas las versiones). En toda tabla que compara
  la compuerta con otras opciones (sacos de arena, tablas de madera), la foto de cada opción va grande, a todo lo ancho
  de su columna, como el logo de Diluvium. El nombre de la opción no se escribe, porque la foto ya se entiende, y no
  lleva la lupa grande. La foto sigue abriéndose en grande al tocarla.
  Lo que se compara (Se usa muchas veces, Se coloca rápido…) va siempre como en la tabla de hoy, en su columna de
  la izquierda, también en el celular, nunca como píldoras encima de los renglones. Solo cambian las fotos y el color.
- **Cambios del dueño del 10-dic-2026 (todas las versiones, cada una con su estilo).**
  - **Caja de compra de la ficha.** La de C (Mapa C1-P1, de «¿Cuánto mide su entrada?» al botón de WhatsApp) va en
    las tres fichas. «Más de 120 cm» (344) ya no lleva a otra página. Al tocarlo se abre ahí mismo la respuesta,
    con movimiento, como cuando se escribe una medida de más de 120 cm. Los íconos y textos de la garantía y del
    pago (45, 46) se rehacen.
  - **Logos de pago** en las tres fichas, solo los que se aceptan hoy (Visa, Mastercard, American Express, Mercado
    Pago, OXXO por Mercado Pago y PayPal; `docs/sitio-actual/inventario.md`).
  - **Botones principales** como el de B (295), con movimiento y brillo, sin flechas escritas como texto. Textos de la
    portada: A «Proteja su entrada», B «Proteger ahora», C «Evite inundaciones». La portada habla de la empresa, así
    que el botón se entiende sin conocer la marca.
  - **Letras.** Dos por versión, una para títulos y otra para textos, las mismas en la portada y en la ficha. Solo
    cambian negrita y tamaño.
  - **Ficha técnica** siempre en la ficha de producto. Primero 2 o 3 propuestas por versión para que el dueño elija.
    **Elegida T1** (dueño, 10-dic): la tabla clara de dos columnas, siempre abierta, de B. Va en las tres versiones, cada
    una con sus letras y colores. Datos que dio el dueño ese día:
    - La compuerta estándar mide 60 cm de alto. La hecha a la medida también dice 60 cm en la tienda.
    - La funda y el marco son negros.
    - La estándar y la hecha a la medida detienen hasta 50 cm de agua. La Mini detiene hasta 20 cm y mide 30 cm de alto
      (título de la Mini en la tienda).
    - Caja de la estándar (los 5 tamaños de la tienda, de Envia). Unos 66 cm de alto y 14 cm de ancho, de 70 a 114 cm de
      largo según el tamaño. Pesa de 13 a 16 kg con la caja.
    - Caja de la Mini. Unos 35 cm de alto y 14 cm de ancho, de 80 a 120 cm de largo según el tamaño. Pesa de 10 a 15 kg
      con la caja.
    - El dueño pidió la caja en general, no tamaño por tamaño. La hecha a la medida no lleva caja (cambia en cada pedido).
    - El «alrededor de 13 kg» de la compuerta sola no está confirmado. Se quita y se dice el peso con la caja. Igual el
      «de 16 a 17 kg» de la hecha a la medida, que no sale de la tienda.
  - **Video de diseño del dueño** (10-dic, tres trucos para la portada, en A, B y C).
    - Letras de los títulos más juntas (títulos grandes y de sección, en portada y ficha). Nunca el texto normal, los
      botones ni las etiquetas chicas.
    - Algo encima del título (el recorte real de la compuerta delante de las letras grandes, sin tapar palabras).
    - Fotos con aire (cielo, pared lisa o degradado), con el texto sobre la parte tranquila y nunca sobre una parte
      llena de cosas.
    - Las letras se aplican directo. Los otros dos cambian la parte de arriba de la portada y van primero en una página
      de propuestas de cada versión (`/editor/propuestas-a-portada`, `-b-`, `-c-`), hasta que el dueño elija.
    - **Elección del dueño (10-dic).** A y C se quedan con su primera pantalla de hoy (las letras juntas sí se quedan).
      B cambia a su P1 «Encima del título», pero con una animación que corre sola al
      cargar, como video, hecha con la compuerta 3D de C1-I8 («Gírela usted», `e/escena-compuerta.ts`). Empieza con la
      foto recortada, pasa a 3D, gira para verse de lado y se desliza hasta un piso imaginario sobre el fondo de B.
      Una ola llega por la izquierda y la compuerta la detiene. Al final la compuerta gira hacia la derecha y enseña la
      funda, va al lugar y tamaño del recorte de P1 y se desvanece en dos fotos reales encimadas: la funda sola atrás y
      la compuerta vista por detrás adelante (como `recorte-compuerta.png`), para que se sientan dos piezas distintas.
      Fotos separadas en la Mac del dueño: «Compuerta sin fondo.png» (compuerta por detrás, ya sin fondo) en Escritorio ›
      Diluvium › 2. Imágenes compuerta, y la funda sola de la tienda (`media/products/6.Funda1.1_…png`, fondo blanco que
      se quita en la Mac, sin IA). El dueño confirmó la idea el 10-dic y **aprobó la animación** el mismo día («Me
      gusta, síguele»). En la portada de B va como video con fondo transparente (WebM y HEVC), sin cargar three, con la
      foto quieta primero y al final. **Colocado en `/v/b1` el 10-dic** (`d/HeroAnimadoD.tsx`, `d/VideoHeroD.tsx`, ajuste
      `diseno: animada`). Si cambian las dos fotos, se vuelve a sacar con `npm run render:hero-b` (fuente
      `d/escena-ola.ts` y `d/escena-ola-medidas.ts`). La página de propuestas se movió a `_para-borrar`.
  - **Fondos sin cortes.** Donde termina una parte y empieza otra, el fondo sigue su movimiento, sin líneas rectas ni
    saltos de color. Gotas de agua en lugar de burbujas.
  - **Garantía** (corregido por el dueño el mismo día). Lo general (franjas, sellos, portada, preguntas de la tienda)
    dice «Garantía en todos los productos», sin decir cuánto tiempo. La página de cada producto dice su garantía real
    de hoy. La compuerta estándar da 1 año, la hecha a la medida 30 días y el tapón inflable 3 meses. Nunca se sube una
    garantía sin el OK del dueño.
  - **Ventana del correo.** Se trabaja aparte con muchas propuestas, y la que elija el dueño va en las tres.
- Cliente ideal de 40 a 60 años, casi todos en el celular: letra de 16 px o más, botones de 44 px o más de alto,
  nada que dependa de pasar el ratón por encima.

## Lo que siempre lleva la portada (dueño, 9-dic-2026)

Vale para todas las versiones, también las que están en pausa (F, G y H la aplican cuando se retomen). El orden y el
estilo los decide cada versión, pero ninguna portada puede quedarse sin estas partes. Si la versión ya tiene una, se
queda. Si le falta, se agrega. Si una parte que ya tiene repite una de estas, **no se quita**: el chat se la enseña al
dueño y él decide. Estas partes las pidió el dueño en la portada, así que aquí mandan sobre «Portada = la empresa».

**Al día (9-dic-2026, noche):** A, B y C ya tienen las 10 partes, revisadas en celular y computadora. F, G y H las
agregan cuando se retomen. Falta la guía de regalo en PDF antes de que la ventana del correo salga al público.

| # | Qué lleva siempre | Cómo |
|---|---|---|
| S1 | Primera pantalla que impacte | Texto, foto o video fuerte desde el primer vistazo. |
| S2 | Logos de las empresas con las que ha trabajado Diluvium | Franja que avanza sola de lado a lado con todos los logos de la tienda de hoy (los de A1-I8), parte de la primera pantalla. **Sin título ni texto**: en A se quita «Empresas que ya la usan» (Mapa 900). Solo el logo, **sin recuadro blanco**, y todos del mismo tono sobre el fondo para que se vea ordenado. Las imágenes ya vienen sin fondo. **Nunca se detiene** (dueño, 10-dic): ni al pasar el ratón, ni al tocarla, ni con «Reducir movimiento» (`sinPausa` en `cd/FranjaLogosCD.tsx`, en las tres versiones). |
| S3 | Video de Shark Tank | Se abre en su ventana (`landing/VentanaSharkTank`). |
| S4 | Categorías de compuertas | Como la tienda de hoy (portada 0, «Compuertas para cada tipo de entrada»): el video «¿Tu entrada es estándar o amplia?», «Entradas estándar» lleva a la compuerta y «Entradas amplias» a la XXL a la medida. Con el estilo de cada versión y textos de usted. |
| S5 | Partes con íconos | Como ya las hay, sin abusar. |
| S6 | Foto de antes y después de la compuerta | Real, en la misma entrada. |
| S7 | Tabla de comparación | La de A1-I6 (compuerta contra sacos de arena y tablas de madera), **rediseñada** con todos sus datos: las fotos de los sacos y de las tablas se amplían al tocarlas, color nuevo y el logo de Diluvium bien visible dentro de la tabla. **Elegida por el dueño el 9-dic-2026: T4 «Noche»**, ya en A. Fondo azul marino, la columna de Diluvium como tarjeta blanca con el logo, las fotos de los sacos y de las tablas grandes, sin nombre escrito y con lupa chica, y lo que se compara en su columna de la izquierda. La base es la pieza compartida `cd/TablaComparacionCD.tsx`. B y C la toman con su estilo. |
| S8 | Videos de reseñas de clientes | Como en A (debajo del Mapa 487). Avanzan solos y además se deslizan con el dedo, con flechas de atrás y adelante siempre a la vista. |
| S9 | Formulario para correos y ventana que lo invita | El formulario de la tienda de hoy («¡Hola!», casi al final de la portada 0), con la foto del empleado de unos 40 años aprobado (G21, G22 o G24), nunca la de hoy. En A va en la parte de la foto del Mapa 78 (A1-I9). Sirve para el email marketing. Además, una ventana que aparece con animación e invita a dejar el correo para recibir una guía de regalo en PDF, descuentos y ofertas de temporada, avisos de lluvia y más guías. Al enviar dice que puede darse de baja cuando quiera y enlaza la Política de privacidad. Los correos se guardan en el administrador. Mandarlos necesita un servicio de correo (paso 3, con OK del dueño). **Elegida el 10-dic:** R2 «Toque y ábralo», aviso chico sin tache y tira animada de regalos (A historias, B y C cajas), con la temporada de lluvias de su estado. Código en `cd/regalo/` y `CorreoCD.tsx`. **Cambios del dueño (11-dic):** sale la ciudad o el estado de quien visita (Cloudflare con la zona horaria; la ciudad solo si es de ese estado) y nada más. Solo si no se sabe dónde vive (otro país, red privada o sin datos) sale «Lluvias en México» con «¿En qué estado vive? Elíjalo», que abre una lista propia con el diseño de cada versión y buscador, nunca la del teléfono. En esta Mac la ubicación de prueba es Los Mochis, Sinaloa, para verla como la verá la gente. «Guías gratuitas» sin número, cada una con su portada en chico (hechas en Arcads, `public/media/regalo/guia-N.webp`; originales en `docs/imagenes/regalo/`) que se toca para verla. Las lluvias salen del pronóstico diario por municipio de Conagua (hoy, mañana y pasado; `/pronostico`, gratis y sin llave); sin zona horaria, o sin estado, sale la versión general «Lluvias en México». Tercer recuadro de ofertas «Avisos anticipados de lluvia». «Ofertas de temporada» sin fechas ni cuenta regresiva. **Cuándo sale (dueño, 11-dic):** al llegar a la sección del formulario de correo (`#correo`, cuando se ve un 30 % de ella), nunca antes. En la página publicada sale una sola vez por persona, nunca si ya dejó su correo, nunca dentro de otra página ni con `?mapa`, y en el celular nunca tapa la página. En esta Mac sale cada vez que se llega al formulario, sin guardar nada, y también en la vista del editor (`?publico` la hace portarse como la publicada, `?regalo` la saca de una vez). Falta para publicar: encabezados de ubicación de Cloudflare (país, estado y ciudad), las 5 guías en PDF, las ofertas y el pronóstico del SMN (paso 3). Los números de lluvia de ejemplo solo se ven en esta Mac. Al dejar el correo, el «¡Gracias!» pide abrir el correo y confirmar. Al confirmar llega el correo con las 5 guías en PDF (`contenido/guias.json`, `/editor/guias-regalo`, `npm run guias:pdf` → `public/guias/`), solo si vino de la ventana o del formulario de A, B y C (11-dic). |
| S10 | Tips de prevención del blog, hasta abajo | Las notas del blog (hoy 3; si hay más, las 3 más nuevas) con foto, título y botón al artículo, sin más texto, y «Ver todos» al blog. Sirven para Google y para los chats de IA (eso se llama GEO, `docs/seo-y-chats-ia.md`). |

Respuestas del dueño (9-dic-2026):
- **Logos** todos del mismo tono, que combine con el fondo de cada versión.
- **Se quitan al entrar las partes nuevas** «En su casa, su cochera o su negocio» en A y en C (la cubren las
  categorías), «Hable con una persona» en B (ahí va el formulario con la foto del empleado) y los tamaños de «Lista en
  3 pasos» en C. **Cambio del 10-dic (dueño):** el paso 2 de «Lista en 3 pasos» de C lleva una tabla de tamaños que se
  toca, despliega la compuerta y lleva a la ficha con ese tamaño ya elegido (`e/TablaTamanosE.tsx`). **Va solo en C**;
  A y B no la llevan.
- **Textos de los botones (dueño, 10-dic en la noche).** «Ver la compuerta» y sus parecidos no se entienden si no
  se conoce a Diluvium. Cada botón dice la acción, de usted, y si antes hay una pregunta la contesta.

  | Dónde | A | B | C |
  |---|---|---|---|
  | Portada, tarjetas de tipo de entrada | «Proteja su entrada estándar» / «Proteja su entrada amplia» | «Mi entrada es estándar» / «Mi entrada es amplia» | «Proteger mi entrada estándar» / «Proteger mi entrada amplia» |
  | Tabla de tamaños del paso 2 (solo C) | — | — | «Elegir la {tamaño}»; fila a la medida «Pedirla a la medida» |
  | Carrito vacío | «Proteja su entrada» | «Proteger ahora» | «Evite inundaciones» |
  | Fichas de repuestos, «¿Aún no tiene la compuerta?» | — | «Pídala aquí» | «Pídala aquí» |
  | Fichas de repuestos, cierre «La temporada de lluvias no espera» | — | «Proteger ahora» | «Evite inundaciones» |
  | Ficha de la mini, «¿Necesita detener más agua?» | — | «Elija la estándar de 50 cm» | «Elija la estándar de 50 cm» |
  | Ayuda para medir, entrada más ancha / más angosta | «Pedirla a la medida» / «Elegir la Mini Compuerta» | igual | igual |
  | Parte del tapón en la ficha | «Proteger también la coladera» | igual | igual |
  | Tarjetas de productos | «Comprar» | «Comprar» | «Comprar» |
- **Ventana del correo** a los 20 segundos o a media página, lo que pase primero, una sola vez por persona. En el
  celular sale como tarjeta desde abajo, sin tapar la página (Google castiga en celular las ventanas que tapan todo).
- **La guía de regalo en PDF** se hará después, ya con la página en vivo. Por ahora la ventana la menciona y queda
  pendiente hacerla antes de que la ventana salga al público.
- **Piezas compartidas** (en `secciones/cd/`, cada versión las usa con su estilo). A hace la franja de logos (S2), la
  tabla (S7) y los videos de reseñas que se deslizan (S8). B hace el formulario y la ventana del correo (S9, con
  `suscribir()` de `src/lib/formularios/acciones.ts`, que ya guarda correos en el administrador). C hace los tips del
  blog (S10, desde `contenido/blog.json`). Las categorías (S4) las hace cada versión con su estilo, con el video y las
  fotos de la portada 0 (`index.json`, sección `content-collage`).

## Portada (trabajo: que confíe en Diluvium y toque su botón principal)

| # | Prioridad | Qué debe tener |
|---|---|---|
| I1 | 1 | Barra de arriba con logo, menú, WhatsApp y carrito. Sin «Comprar» en la barra. |
| I2 | 1 | Barra delgada con la oferta real (envío gratis a todo México, hasta 6 meses sin intereses). |
| I3 | 1 | Primera pantalla con la promesa en una frase, una línea de cómo se cumple, foto o video real de la compuerta deteniendo agua, estrellas con el número de reseñas, sello de Shark Tank (abre su video) y un botón principal que se entienda sin conocer a Diluvium (A «Proteja su entrada», B «Proteger ahora», C «Evite inundaciones»; dueño, 10-dic; nunca «Ver la compuerta»). En el celular se asoma la parte siguiente. |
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
| I15 | 3 | Cada botón lleva su `data-evento` para Clarity y el medidor propio (`docs/medicion.md`; ver `docs/administrador.md` › Medición). |
| I16 | 2 | Cada parte con fondo diseñado y letras que se vean profesionales, nunca solo texto sobre blanco. |

## Ficha (trabajo: que elija su tamaño y compre hoy, o pregunte por WhatsApp)

Mucha gente entra directo a la ficha desde Google o desde anuncios. La ficha tiene que convencer sola.

| # | Prioridad | Qué debe tener |
|---|---|---|
| P1 | 1 | Galería que abre con la compuerta puesta en una puerta real. Incluye una foto con referencia de tamaño y un video. **Dueño, 11-dic-2026: las mismas 6 piezas, en el mismo orden, en A, B y C:** 1 foto de la compuerta puesta con la calle inundada (Frame697) · 2 video de la prueba con agua · 3 foto del contraste, un pie seco y otro en el agua (g07) · 4 video del hombre que la carga (tamaño) · 5 foto de las partes (b1-producto35-partes) · 6 la compuerta sola de frente (1.Compuertarecta). Sin fotos repetidas. Convert (2026): las 2 primeras son las que más se tocan, de la 2 a la 5 se revisan los detalles; Baymard: la foto sola sobre fondo claro es la que más informa y las demás la complementan. |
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
