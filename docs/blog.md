# Blog de tips de prevención: reglas para escribir muchos artículos (9-dic-2026)

Lo usa el chat **«Web – Blog»**. El dueño quiere muchos artículos con tips para prevenir inundaciones, para salir en
Google (SEO) y para que los chats de IA como ChatGPT, Gemini o Claude los lean y recomienden a Diluvium (GEO). Las
portadas muestran los 3 más nuevos hasta abajo, con foto, título y botón (`docs/cro.md` › S10).

**Estado (9-dic-2026):** reglas listas y el dueño ya contestó las dudas (§ 10). **No se escribe ningún artículo hasta
que el dueño lo pida en el chat del blog.** Lo que faltaba en el código (§ 9, puntos 1 a 6) quedó hecho el 9-dic-2026.
Ya se puede escribir en `contenido/blog.json`, **siempre por el camino de § 7** (bajar, escribir, revisar y cargar al
administrador). Antes de pasarlo a la página, el artículo se le enseña al dueño como borrador en
`docs/blog-borradores/<dirección>.md`.

Este archivo va al repositorio, que es **público**. Nunca lleva cifras de Google Analytics, ventas, llaves, códigos
de descuento ni datos de clientes. Las cifras de visitas están en `docs/seo-y-chats-ia.md`, que está fuera de git.

---

## 1. Para quién escribimos

- **Gente de México de 40 a 60 años**, dueños de casa o de un negocio chico, casi todos **en el celular**.
- Buscan cuando ya tienen el problema encima (está lloviendo, el agua ya entró) o cuando se acerca la temporada.
  Quieren saber **qué hacer, en qué orden y con qué**, sin rodeos.

Cómo se escribe para ellos:

- **Palabras de todos los días.** Coladera, azotea, cochera, costales de arena (también «sacos de arena», la gente
  busca las dos), impermeabilizar, bajante. Si una palabra es técnica, se explica en la misma frase («la válvula
  check, una pieza que deja salir el agua del drenaje pero no la deja regresar»).
- **Frases cortas**, de 20 palabras o menos. **Párrafos de 2 o 3 renglones** en el celular (unas 40 a 50 palabras).
- **Un subtítulo cada 3 o 4 párrafos** para que se pueda leer de pasada con el dedo.
- **Listas y pasos numerados** cada vez que hay más de dos cosas.
- Medidas en centímetros y metros, cifras con número («10 minutos», no «diez minutos»).
- **Sin asustar de más.** Se dice lo que está en juego con un dato que tenga fuente, y enseguida qué hacer.
- **Seguridad primero.** En temas de emergencia siempre va «Si tu vida corre peligro, llama al 911» y nunca se
  aconseja quedarse cuando Protección Civil pide salir.

### Reglas de textos del dueño (las de las versiones, salvo el «tú»)

- **Nunca «:» ni «·»** en lo que se ve. «Paso 1. Revisa la azotea», nunca «Paso 1: …». «Según CENAPRED (2025), …»,
  nunca «Fuente: CENAPRED». Las horas («9:00 AM») sí llevan sus dos puntos.
- **Siempre «colocar»**, nunca ninguna forma de «poner» (pone, ponga, puesta, ponerla). También en el texto de las
  fotos.
- **Nunca la cifra exacta de reseñas.** Se dice «más de 200 reseñas».
- **Íconos, nunca emojis**, tampoco en títulos.
- **Nunca** «sin obra» o «sin obras», «hecha en Los Mochis» ni «vista en…». Los Mochis se menciona lo menos posible.
- **Sin precios en el texto.** El precio cambia y un artículo viejo con otro precio confunde a la gente y a los chats
  de IA. Se enlaza a la ficha, que siempre tiene el precio correcto.
- **`npm run textos -- blog`** revisa estas reglas en `contenido/blog.json`, sin la de usted. Lee el título, el resumen,
  lo de Google, los textos alternativos y el cuerpo sin etiquetas, parte por parte. Revisa los artículos publicados
  desde el 9-dic-2026 y los que tengan fecha de actualización (los 3 de Shopify se quedan como están). Las medidas para
  Google (título de 60 o menos, descripción de 120 a 155, resumen de 160 o menos) salen como aviso. `npm run textos`
  a secas revisa las versiones y el blog. Lo que no puede revisar solo (cada cifra con su fuente, el tono, que los
  enlaces funcionen) se sigue revisando a mano.
- **De tú** (dueño, 9-dic-2026), como los 3 artículos de hoy. Es la excepción. Las páginas de las versiones siguen de
  usted (también el recuadro de WhatsApp que ellas agregan al final). Los títulos se escriben **como la gente
  busca**, en primera persona o sin persona («¿Cómo evitar que entre agua a mi casa…?»).

---

## 2. Cómo se elige un tema

Un tema entra a la lista solo si cumple las cuatro cosas:

1. **La gente lo busca de verdad**, con esas palabras (abajo, dónde se ve).
2. **Diluvium puede hablar con experiencia**: lo ha comprobado en las casas de sus clientes, lo ha probado o tiene fotos
   propias.
3. **Ayuda a prevenir o a salir del problema** (antes, durante o después de la lluvia), aunque no hable del producto.
   Si hay un lazo natural con la compuerta o el tapón, mejor.
4. **No repite un artículo que ya existe.** Si ya hay uno parecido, **se actualiza ese** con la misma dirección, en
   vez de hacer otro que le quite visitas.

### Dónde se ve qué busca la gente

| Fuente | Qué da | Cómo se usa |
|---|---|---|
| **Google desde México**, escribiendo el inicio de la pregunta | Lo que Google completa solo y el recuadro «Otras preguntas de los usuarios» | Las preguntas exactas para el título y para las preguntas frecuentes |
| **Google Trends** (México, últimos 5 años) | En qué meses sube cada búsqueda y en qué estados | El orden y el mes para publicar |
| **Search Console** de la tienda (cuando el dueño dé acceso) | Las búsquedas por las que ya salimos y en qué lugar | Qué artículo actualizar primero |
| **Preguntas de clientes** por WhatsApp, correo, Mercado Libre y Amazon | Las dudas reales, con sus palabras | Temas y preguntas frecuentes. **Nunca** se copian nombres, teléfonos ni chats |
| **ChatGPT, Gemini y Perplexity**, haciendo la pregunta como un cliente | Qué contestan hoy y si nombran a Diluvium | Lo que falta o está mal en sus respuestas es lo que el artículo debe dejar claro |
| `docs/seo-y-chats-ia.md` (fuera de git) | Qué páginas ya traen gente desde Google | Prioridad. Sus cifras **nunca** se copian aquí |

### El calendario de la lluvia en México

- **Temporada de lluvias** de mayo a octubre en casi todo el país.
- **Huracanes** en el Pacífico del 15 de mayo al 30 de noviembre y en el Atlántico del 1 de junio al 30 de noviembre
  (Servicio Meteorológico Nacional).
- La gente busca **«cómo preparar mi casa»** de abril a junio, **«qué hacer durante»** cuando hay un huracán o una
  tormenta en las noticias, y **«qué hacer después»** de agosto a octubre.
- Por eso los artículos de **antes** se publican de **febrero a abril** (Google tarda semanas en subirlos) y los de
  **después** quedan listos antes de agosto.

### Cómo se ordena la lista

Cada tema se califica en tres cosas y se ordena por la suma:

- **Cuánta gente lo busca** (mucha, media, poca).
- **Qué tan cerca queda de la compuerta o del tapón** (cerca, media, lejos). Lejos no es malo: da confianza y trae
  gente nueva.
- **Qué tan pronto se busca** según el calendario de arriba.

Antes de escribir cada artículo se vuelve a buscar la pregunta en Google desde México y se leen los 5 primeros
resultados y la respuesta de IA de Google. El artículo tiene que contestar mejor y con algo que ellos no tienen
(experiencia de Diluvium, fotos propias, pasos más claros).

---

## 3. Cómo es cada artículo

Mide de **800 a 1,500 palabras**. Lo que importa es que conteste completo, no que sea largo. Lleva estas partes, en
este orden:

| # | Parte | Cómo |
|---|---|---|
| 1 | **Título** | La pregunta tal como la busca la gente, con «¿?». Si es de temporada, con el año («… 2027»). Para Google, 60 caracteres o menos. Si el título visible es más largo, el de Google se acorta |
| 2 | **Foto principal real** | Ver § 6 |
| 3 | **Fecha y autor** | Fecha de publicación y, cuando se actualiza, «Actualizado el …». El nombre de quien firma |
| 4 | **Respuesta corta arriba** | El primer párrafo contesta la pregunta en 2 o 3 frases (40 a 60 palabras), sin introducción. Es lo que toman Google y los chats de IA |
| 5 | **Pasos** | Numerados, cada uno empieza con un verbo («Revisa», «Limpia», «Coloca»). Si hay antes, durante y después, un subtítulo para cada uno |
| 6 | **Dónde entra la compuerta** (si aplica) | Ver «Sin exagerar» abajo |
| 7 | **De 3 a 5 preguntas frecuentes** | Subtítulo «Preguntas frecuentes» y cada pregunta como subtítulo chico con su respuesta de 1 a 3 frases |
| 8 | **Fuentes** | Lista al final, una por renglón, con la institución, el documento, el año y su enlace |
| 9 | **Para seguir leyendo** | Las versiones ya agregan solas otros artículos al final. En el texto van además 2 o 3 enlaces a otros artículos donde tengan sentido |

### Cada cifra con su fuente

- **Toda cifra lleva su fuente en la misma frase**: «Según el Servicio Meteorológico Nacional (mayo de 2027), se
  esperan …». Y en la lista de «Fuentes», el enlace al documento.
- **Si no hay fuente, la cifra no va.** Nunca se inventa ni se redondea a ojo, y nunca se toma una cifra que dio un
  chat de IA sin ir al documento original.
- Fuentes buenas, en este orden:
  1. **Gobierno de México**. Servicio Meteorológico Nacional y CONAGUA (lluvias, huracanes, avisos), CENAPRED (guías
     de inundación y Atlas Nacional de Riesgos), Protección Civil nacional y de cada estado (qué hacer, colores de
     alerta), INEGI (viviendas y población), Secretaría de Salud (agua y salud después de una inundación), CFE
     (electricidad), CONDUSEF (seguros).
  2. **Organismos reconocidos**. AMIS (aseguradoras), Cruz Roja Mexicana, OMS y OPS.
  3. **De otros países** solo si no hay dato de México, y diciéndolo («en Estados Unidos, según FEMA, …»).
- **No sirven como fuente** Wikipedia, blogs de otras tiendas, notas de periódico sin el documento original ni
  publicaciones de redes.
- Las cifras de Diluvium (detiene hasta 50 cm de agua, se coloca en unos 10 minutos, tamaños de 69 a 120 cm, envío
  gratis, 1 año de garantía) salen de la ficha del producto y tienen que decir **exactamente lo mismo** que la ficha,
  `/llms.txt`, Mercado Libre y Amazon. Si la ficha cambia, se revisan los artículos.

### La compuerta, sin exagerar

- **Una mención en el paso donde de verdad ayuda** («Para el agua que llega por la calle hasta la puerta, una compuerta
  anti-inundaciones detiene hasta 50 cm…») **y un párrafo corto al final** con el enlace a la ficha. Nada más. Las
  versiones ya agregan solas el recuadro de WhatsApp.
- **Se dice lo que hace con sus cifras** y también **para qué no sirve**: no tapa goteras, no detiene agua que sube
  por la coladera (para eso, el tapón) y no reemplaza la evacuación cuando Protección Civil la pide.
- **Las demás opciones se tratan con respeto** (costales, tablas, sistemas de rieles) con sus ventajas reales. Así lo
  hace el artículo de hoy de «¿Cómo evitar que entre agua…?», y eso da confianza.
- **Nunca** «la única solución», «100 % segura», «olvídate de las inundaciones» ni urgencias falsas.
- Enlaces a productos. La compuerta en `/products/compuerta-anti-inundaciones`, la XXL a la medida en
  `/products/compuerta-anti-inundaciones-hecha-a-la-medida`, la mini en `/products/mini-compuerta`, el tapón en
  `/products/tapon-inflable-anti-inundaciones` y cómo se instala en `/pages/instalacion`.

---

## 4. Lo que pide Google

Google premia el contenido **hecho para ayudar a personas** y revisa sobre todo la **confianza**. En temas de
seguridad como este es todavía más estricto.

- **Experiencia propia.** Cada artículo trae algo que solo Diluvium puede decir. Lo que ha comprobado en casas de clientes
  (sin datos de nadie), sus pruebas (por ejemplo la prueba con lodo de `nosotros-prueba-lodo-6736.jpg`) y fotos
  propias.
- **Autor de verdad.** Firma **Luis Navarro**, como hoy (dueño, 9-dic-2026), con 2 renglones de quién es al final del
  texto y un enlace a «Nosotros». Esos 2 renglones los da el dueño (§ 10).
- **Fechas reales.** Fecha de publicación y «Actualizado el …» (campo `actualizado`, § 7) solo cuando de verdad cambió
  algo (datos nuevos, pasos nuevos). Cambiar solo la fecha Google lo nota y no sirve.
- **Muchos artículos, pero cada uno útil.** Google castiga publicar en cantidad textos hechos al vapor que no aportan
  nada nuevo, sean de IA o no. Cada artículo pasa la pregunta «¿esto ayuda más que lo que ya sale en Google?».
- **Datos estructurados** (lo que Google lee por dentro):
  - **Article**, con título, foto, fecha de publicación y de actualización, autor y Diluvium como editor. La página lo
    arma sola para cada artículo desde `contenido/blog.json`: apunta a la dirección del artículo, trae `dateModified`
    (la de actualización o, si no hay, la de publicación), el autor con enlace a «Nosotros» y el logo de Diluvium.
  - **Migas de pan** (Inicio › Blog › artículo). Ya existe.
  - **Preguntas frecuentes (FAQ).** Desde 2023 Google casi no enseña las preguntas desplegables en los resultados (solo
    a sitios de gobierno y de salud), pero el marcado le sigue ayudando a Google y a los chats a entender las
    respuestas. La página lo arma sola: cada `<h3>` que va después del subtítulo `<h2>Preguntas frecuentes</h2>`, hasta
    el siguiente `<h2>`, es una pregunta, y lo que sigue hasta el siguiente subtítulo es su respuesta. Un párrafo todo
    en cursiva (la firma de Luis Navarro) no cuenta como respuesta. Sin ese subtítulo no hay marcado de preguntas.
  - No se usa el marcado de «HowTo» (pasos). Google lo retiró.
- **Enlaces internos.** Cada artículo enlaza a 2 o 3 artículos parecidos y a la ficha que le toca, con palabras que
  digan a dónde lleva («cómo medir tu puerta»), nunca «aquí» o «clic aquí». El blog y el mapa del sitio ya listan
  todos los artículos solos.
- **Un solo título grande** (el del artículo, lo coloca la página). Dentro del texto, subtítulos de dos tamaños en
  orden (h2 y h3).
- **Descripción para Google** de 120 a 155 caracteres, con la respuesta corta.
- **Rápido en el celular.** La foto pesa poco y nada salta al cargar.
- **Dirección propia como la principal.** La que Google indexa es `/blogs/blog/<artículo>`. Las copias de las
  versiones (`/v/a1/blogs/blog/…`) no se indexan.

---

## 5. Lo que piden los chats de IA (GEO)

ChatGPT, Gemini, Perplexity y Claude buscan en internet (ChatGPT y Copilot se apoyan mucho en Bing, Gemini en Google),
toman los párrafos que contestan mejor y a veces citan la página.

- **Respuesta directa y que se pueda citar sola.** El primer párrafo y el que va debajo de cada subtítulo contestan
  sin depender de lo de arriba. Nunca «como dijimos antes».
- **Subtítulos claros**, de preferencia en forma de pregunta, con la respuesta justo debajo.
- **Cifras con fuente y año en la misma frase.** Los chats prefieren repetir lo que pueden respaldar.
- **Nombres completos.** «La compuerta anti-inundaciones de Diluvium» y no «nuestro producto». «Diluvium, empresa
  mexicana que fabrica compuertas anti-inundaciones» la primera vez que se nombra.
- **Pasos y listas en texto**, nunca solo dentro de una imagen. El «Kit de evacuación» de hoy tiene parte de la lista
  solo en una imagen, y eso los chats no lo leen.
- **Los mismos datos en todos lados** (página, `/llms.txt`, Mercado Libre, Amazon, redes). Los chats comparan y, si no
  coinciden, desconfían.
- **Al día.** Los de temporada se actualizan cada año antes de mayo.
- Ya está hecho en el código. `/llms.txt` lista solo los artículos del blog. Al publicar en Cloudflare hay que dejar
  pasar a los robots de los chats (paso obligatorio en `docs/despliegue.md`).

---

## 6. Fotos

- **Foto real**: de Diluvium, de una instalación de verdad, del equipo o del producto. **Nunca** fotos sacadas de
  periódicos, de Google ni de otras páginas.
- De dónde salen (dueño, 9-dic-2026), en este orden:
  1. **Fotos que mande el dueño** desde el celular (instalaciones, pruebas, el taller). Sin caras de clientes sin su
     permiso, sin números de casa y sin placas de coches.
  2. **Fotos ya aprobadas** en `public/media/arcads/aprobadas/` (por ejemplo `g11-blog-calle-inundada.webp`,
     `g13-blog-costales.webp`, `p1` a `p4`).
  3. **Fotos nuevas con Arcads**, solo por un chat de fotos (skill `fotos-arcads`) y **solo con el OK del dueño**. Una
     foto hecha con IA nunca se presenta como una inundación real de una ciudad o una fecha.
- **Medidas.** Horizontal 16:9, de 1600 × 900 (mínimo 1200 de ancho), en `.webp`, de 250 KB o menos. Lo importante va
  al centro, porque las tarjetas la recortan.
- **Dónde va.** `public/media/articles/<dirección-del-artículo>.webp`, junto a las de los artículos de hoy. Las fotos
  dentro del texto también tienen que estar en `/media/…`, si no, la página las quita.
- **Texto alternativo**: qué se ve, en palabras sencillas («Costales de arena colocados frente a la puerta de una casa
  con la calle inundada»). Con las mismas reglas de textos.

---

## 7. Cómo llega un artículo nuevo a la página

### La dirección

- Siempre `/blogs/blog/<dirección>`, igual que en Shopify.
- La dirección va en minúsculas, sin acentos ni «ñ», con guiones, de 3 a 7 palabras, sin año («temporada-de-huracanes-mexico»,
  no «…-2027»). Así el artículo de temporada conserva su dirección todos los años y solo cambia el título.
- **La dirección de un artículo publicado nunca se cambia.** Si hiciera falta, lleva redirección 301
  (`next.config.ts`, lo hace Coordinación).

### Hoy, paso por paso

**Un solo camino (9-dic-2026):** el artículo se escribe en `contenido/blog.json` y luego se carga al administrador
(Contenido › Blog) con `npm run admin:blog -- --cargar`. En el administrador no se escriben artículos nuevos. Así el
HTML se escribe y se revisa en el archivo, y la bajada completa del administrador (`npm run admin:exportar`, que
reescribe `contenido/blog.json`) ya no lo borra. Si alguien corrige algo en el administrador, tampoco se pierde: el
paso 0 lo baja al archivo antes de escribir.

0. **Bajar lo último.** `npm run admin:blog -- --bajar`, siempre antes de escribir. Escribe solo
   `contenido/blog.json` con lo que tiene el administrador (no toca nada más).
1. **El artículo va primero en `contenido/blog.json`.** El orden del archivo es el orden del blog: el primero es el más
   nuevo. **Las portadas toman los 3 primeros** (la pieza de S10 la hace «Web C – Diseño» en `secciones/cd/`, para
   A, B y C). Al entrar uno nuevo, el más viejo de los 3 sale de las portadas y se queda en `/blogs/blog`.
2. **Sus datos** (copiar la forma de los de hoy):

   | Campo | Qué lleva |
   |---|---|
   | `titulo` | El título visible |
   | `slug` y `url` | La dirección, y `/blogs/blog/<dirección>` |
   | `fecha` | Como se ve, «15 ene 2027» |
   | `publicado` | La fecha y hora completa, «2027-01-15T16:00:00Z» |
   | `actualizado` | **Solo** si de verdad cambió algo (datos o pasos nuevos). La fecha y hora completa, después de `publicado`, «2027-03-01T16:00:00Z». La página muestra «Actualizado el 1 mar 2027» y se lo dice a Google. Si no se actualizó, el campo no va |
   | `resumen` | La respuesta corta en 1 o 2 frases (160 caracteres o menos). Sale en el blog y en algunas tarjetas |
   | `imagen` | `src`, `alt`, `ancho` y `alto` de la foto principal |
   | `autor` | Quien firma |
   | `etiquetas` | `[]` por ahora |
   | `anterior` y `siguiente` | La cadena de «Anterior / Siguiente». El nuevo lleva en `anterior` la dirección del que era el más nuevo, y a ese se le escribe en `siguiente` la del nuevo. `npm run admin:blog` avisa si no cuadran |
   | `seo` | `titulo` y `descripcion` para Google. El título va **sin** « – Diluvium» (la página lo agrega) y con eso mide 60 o menos. La descripción, de 120 a 155. Si van vacíos, la página usa el título visible y el resumen |
   | `cuerpo` | El texto en HTML (abajo) |

3. **Pasa solo** todo lo demás. La página del artículo en `/blogs/blog/<dirección>` y en cada versión (`/v/a1/…`,
   `/v/b1/…`, `/v/c1/…`), con su título y descripción para Google, los datos «Article», las preguntas frecuentes y
   las migas (todo sale del propio artículo; `contenido/seo.json` ya no se toca). También la lista del blog, las
   portadas, el mapa del sitio para Google y `/llms.txt`.
4. **Revisar.** `npm run textos -- blog` (reglas de textos) y `npm run admin:blog` sin nada más. Este último revisa el
   archivo (dirección, `url`, título, resumen, fechas, foto con su texto alternativo, fotos del texto que existan) y
   dice qué cambiaría en el administrador («nuevo», «cambia», «igual»), **sin cambiar nada**. Si hay un error, lo dice
   y no deja cargar.
5. **Revisión antes de entregar.** Lo que no revisan los comandos, a mano: cada cifra con su fuente y su enlace, los
   enlaces funcionan, el tono, y la revisión en el celular (375 de ancho) leyendo `localhost:3100/blogs/blog/<dirección>`
   sin tocar el editor. Se le enseña al dueño.
6. **Cargar al administrador**, con el OK del dueño. `npm run admin:blog -- --cargar` crea o actualiza en el
   administrador los artículos del archivo (por su dirección), sube la foto principal si todavía no está en «Fotos y
   videos» y al final comprueba que el administrador diga lo mismo que el archivo. **Nunca borra**: un artículo que ya
   no está en el archivo se avisa («solo en el administrador») y se deja; quitarlo lo decide el dueño. Hoy carga a la
   base de esta Mac. Cuando la página se publique, cargar a la base del hosting queda con Coordinación (va junto con
   «Publicar», `docs/administrador.md` › Lo que falta).
7. **Guardar.** Nada se guarda en git sin el OK del dueño. Cuando lo pida, el chat le manda a «Web – Coordinación» la
   lista de archivos con `SendMessage` (`contenido/blog.json` y las fotos nuevas de `public/media/…`).

### El texto en HTML (lo que deja la página)

La página limpia el HTML y solo deja párrafos, negritas, cursivas, enlaces, listas, citas, subtítulos y fotos de
`/media/…`. **Quita las tablas** (por ahora las comparaciones van en listas) y cualquier otra cosa. El título grande
lo coloca la página, así que el texto empieza en `<h2>`. Esqueleto:

```html
<p>Respuesta corta en 2 o 3 frases, sin introducción.</p>
<h2>¿Primera pregunta o primer momento (antes)?</h2>
<p>Una frase que contesta. Luego los pasos.</p>
<ol>
  <li><strong>Revisa la azotea.</strong> Qué buscar y por qué.</li>
  <li><strong>Limpia las coladeras.</strong> …</li>
</ol>
<h2>¿Durante la lluvia?</h2>
…
<h2>¿Después?</h2>
…
<p>Párrafo corto con la compuerta o el tapón, lo que hace con sus cifras, para qué no sirve y
  <a href="/products/compuerta-anti-inundaciones">cómo es la compuerta anti-inundaciones</a>.</p>
<h2>Preguntas frecuentes</h2>
<h3>¿Pregunta como la busca la gente?</h3>
<p>Respuesta de 1 a 3 frases.</p>
<p><em>Luis Navarro, los 2 renglones de quién es (los da el dueño), con enlace a <a href="/pages/nosotros">Nosotros</a>.</em></p>
<h2>Fuentes</h2>
<ul>
  <li><a href="https://…" target="_blank">Servicio Meteorológico Nacional, Pronóstico de la temporada de ciclones 2027 (mayo de 2027)</a></li>
</ul>
```

---

## 8. Temas propuestos

Ordenados por lo que más busca la gente en México, según el calendario de la lluvia, lo que ya trae visitas desde
Google (`docs/seo-y-chats-ia.md`) y el plan de contenido de ese archivo. **El orden es una estimación**: antes de
escribir cada uno se confirma con Google y Trends (§ 2), y con Search Console cuando el dueño dé acceso. Los que dicen
**Actualizar** esperan. El dueño pidió empezar por los **nuevos** y dejar los 3 de hoy como están por ahora
(9-dic-2026). Con uno por semana desde enero, los 14 nuevos salen antes de mayo.

| # | Título sugerido | Dirección | Por qué y con qué producto | Cuándo |
|---|---|---|---|---|
| 1 | ¿Qué hacer antes, durante y después de una inundación? | `que-hacer-antes-durante-y-despues-de-una-inundacion` | De lo más buscado sobre inundaciones. Lleva a la compuerta y al tapón en el «antes» | Feb |
| 2 | **Actualizar** ¿Cómo evitar que entre agua a mi casa cuando llueve? | `como-prepararse-para-una-inundacion-en-temporada-de-lluvias` | Ya es el artículo que más gente trae desde Google. Se actualiza para 2027, con fuentes y preguntas frecuentes | Ene |
| 3 | Temporada de huracanes 2027 en México ¿cuándo empieza y cómo preparar la casa? | `temporada-de-huracanes-mexico` | Muy buscado cada año. Se actualiza en mayo con el pronóstico del Servicio Meteorológico Nacional | Mar, y mayo |
| 4 | ¿Cómo evitar que entre agua por debajo de la puerta? | `como-evitar-que-entre-agua-por-debajo-de-la-puerta` | Pregunta muy concreta y muy cerca de la compuerta. Trata también las opciones baratas | Feb |
| 5 | **Actualizar** ¿Qué llevar en la mochila de emergencia para inundaciones? | `como-prepararse-para-una-inundacion-en-temporada-de-lluvias-parte-4` | «Mochila de emergencia» se busca mucho. Hoy la lista está casi toda dentro de una imagen | Mar |
| 6 | ¿Qué revisar en la casa antes de que empiecen las lluvias? | `que-revisar-en-la-casa-antes-de-las-lluvias` | Azotea, bajantes, coladeras, impermeabilizante y puertas. Lista para ir palomeando | Mar |
| 7 | ¿Cómo limpiar y desinfectar la casa después de una inundación? | `como-limpiar-la-casa-despues-de-una-inundacion` | Se busca mucho después de cada tormenta. Con la Secretaría de Salud como fuente | Abr |
| 8 | ¿Por qué sale agua por la coladera cuando llueve y cómo evitarlo? | `por-que-sale-agua-por-la-coladera-cuando-llueve` | El tapón es de las fichas más visitadas. Explica también la válvula check | Feb |
| 9 | Se metió el agua a mi casa ¿qué hago primero? | `se-metio-el-agua-a-mi-casa-que-hago` | Las primeras horas. Cortar la luz, fotos para el seguro, qué tirar y qué salvar | Abr |
| 10 | ¿Sirven los costales de arena contra inundaciones? | `sirven-los-costales-de-arena` | Muchos los buscan como primera opción. Cómo colocarlos bien y cuándo conviene otra cosa | Mar |
| 11 | ¿Cómo saber si mi casa está en zona de inundación? | `como-saber-si-mi-casa-esta-en-zona-de-inundacion` | Con el Atlas Nacional de Riesgos de CENAPRED. Da mucha confianza a Google y a los chats | Abr |
| 12 | ¿Qué significan los colores de alerta por huracán? | `colores-de-alerta-por-huracan` | Se busca cada vez que hay un huracán en las noticias. Fuente oficial de Protección Civil | May |
| 13 | ¿El seguro de casa cubre inundaciones en México? | `el-seguro-de-casa-cubre-inundaciones` | Duda frecuente de dueños de casa. Con CONDUSEF y AMIS como fuentes | May |
| 14 | ¿Cómo proteger la cochera o el negocio de una inundación? | `como-proteger-la-cochera-o-el-negocio` | Entradas anchas. Lleva a la XXL hecha a la medida | Abr |
| 15 | ¿Qué es una compuerta anti-inundaciones y cómo funciona? | `que-es-una-compuerta-anti-inundaciones` | Poca gente lo busca, pero llega decidida y es lo que leen los chats para recomendar. Compara con rieles, costales y tablas | Feb |
| 16 | ¿Cómo medir la puerta para una compuerta anti-inundaciones? | `como-medir-la-puerta-para-una-compuerta` | Muy cerca de la compra. Con las puertas dibujadas de las versiones y el video «¿Cómo medir?» | Mar |
| 17 | **Actualizar** ¿Por qué aumentan las inundaciones en las ciudades? | `por-que-aumentan-las-inundaciones-en-nuestras-ciudades` | Se le agregan fuentes, respuesta corta y preguntas. Menos urgente | Jun |

Idea para después, no en esta lista: una serie por estado («Temporada de lluvias en Tabasco, cómo preparar la casa»)
con datos oficiales de cada estado. Solo si cada uno trae algo propio de ese estado, si no Google los ve como copias.

---

## 9. Lo que falta en el código (lo decide «Web – Coordinación»)

Este chat no toca el código. Los puntos 1 a 6 los hizo un chat aparte el 9-dic-2026. Queda el 7.

1. **Hecho.** Título y descripción para Google de cada artículo. La página los arma sola desde `contenido/blog.json`
   (`seo.titulo` o el título, más « – Diluvium»; `seo.descripcion`, o el resumen, o el comienzo del texto). Un artículo
   nuevo nunca sale sin título ni descripción. `contenido/seo.json` ya no se usa para los artículos.
2. **Hecho.** Un solo camino: se escribe en el archivo y se carga al administrador con `npm run admin:blog` (§ 7).
3. **Hecho.** Preguntas frecuentes para Google, desde el subtítulo «Preguntas frecuentes» (§ 4).
4. **Hecho.** Datos «Article» completos. Apuntan al artículo, traen `dateModified`, el autor tiene enlace a
   «Nosotros» y Diluvium como editor trae su logo.
5. **Hecho.** Fecha de actualización visible («Actualizado el …»), en la tienda y en las versiones, con su campo
   `actualizado` en `blog.json` y en el administrador. También va al mapa del sitio.
6. **Hecho.** `npm run textos` revisa también `contenido/blog.json`, sin la regla de usted (§ 1, Reglas de textos).
7. **Tablas** (solo si el dueño quiere comparaciones en tabla). Hoy la página las quita del texto.

---

## 10. Lo que decidió el dueño (9-dic-2026)

1. **De tú**, como los 3 artículos de hoy. Excepción a la regla de usted, que sigue en las páginas de las versiones.
   Los títulos, como busca la gente.
2. **Uno por semana de enero a abril**, luego **dos al mes**.
3. **Firma Luis Navarro**, como hoy, con 2 renglones de quién es.
4. **Fotos.** Primero fotos reales del dueño, luego las ya aprobadas. Nuevas con Arcads solo por el chat de fotos y con
   su OK.
5. **Primero artículos nuevos.** Los 3 de hoy se quedan como están por ahora.
6. **Sin precios** en los artículos.

Queda pendiente del dueño qué dicen los 2 renglones sobre Luis Navarro (por ejemplo, su papel en Diluvium y desde
cuándo trabaja en compuertas). No se inventan.
