# Administrador (paso 2)

5-nov-2026 · Estado: **funciona en esta Mac, ya armado para Cloudflare** (probado con el motor de Cloudflare en esta
Mac, rama `cloudflare`). Falta publicarlo, que necesita la cuenta de Cloudflare del dueño.

## Qué es
Un panel en `/admin` (Payload 3.92.1, en español) para editar la página sin código, como el editor de Shopify:

| Grupo | Qué se edita |
|---|---|
| **Tienda** | Productos (nombre, descripción, tamaños, precios, precio tachado, **piezas en existencia**, código de barras, fotos y videos de la galería), Reseñas (estrellas, texto, fotos, producto, publicada sí/no), Colecciones (productos y orden), Carrusel de reseñas de la portada |
| **Diseño de páginas** | Plantillas: las secciones de cada página en orden (29 plantillas, 48 tipos de sección, 81 tipos de pieza), con sus textos, fotos, botones y enlaces. Lo de forma (alineación, márgenes, colores) va en «Diseño», plegado. Ajustes generales del tema |
| **Contenido** | Páginas, Políticas, Blog, Menús, Fotos y videos |
| **Google** | Fichas para Google de cada página (título, descripción, imagen al compartir) y los datos fijos de la empresa |

## Cómo llega a la página
La página **no lee la base de datos** cuando alguien la visita. El administrador guarda todo en su base y el
**exportador** lo escribe en los mismos archivos de siempre (`contenido/*.json`). La página se construye con esos archivos.
Así sigue igual de rápida y segura, y queda **idéntica** (se comprobó: cargar todo y exportarlo da los mismos 34 archivos,
byte por byte).

```
Administrador (/admin) → base de datos → exportar → contenido/*.json → construir la página
```

- **En esta Mac:** se edita en `http://localhost:3100/admin`; `npm run admin:exportar` pasa los cambios a la página.
- **Al publicar (pendiente):** cada cambio guardado lanza una construcción nueva en el hosting (1–2 minutos), que
  primero exporta. Las fotos que se suban irán al almacenamiento del hosting, no a esta Mac.

## Cloudflare (dónde vive)
Página y administrador corren en **Cloudflare Workers** (plan de pago, USD 5/mes) con OpenNext, igual que la plantilla
oficial de Payload para Cloudflare (`templates/with-cloudflare-d1`, versión 3.92):

- **Base del administrador:** D1 (SQLite).
  - Las tablas se crean con migraciones (`src/migrations`), porque D1 no deja que Payload las copie solo.
  - Las secciones de las plantillas se guardan como JSON (`blocksAsJSON`), porque D1 no admite consultas de más de
    100 columnas.
- **Fotos subidas:** R2. Sin recortes en el administrador, porque Cloudflare no tiene `sharp`.
- **Fotos de la página:** las optimiza Cloudflare Images (5,000 transformaciones únicas gratis al mes).
- **En esta Mac:** wrangler guarda copias locales de D1 y R2 en `.wrangler/` (fuera del repositorio). Con
  `CLOUDFLARE_REMOTO=1` los scripts usan las de la cuenta.
- **Lo que cambió en el código para Cloudflare:**
  - los tamaños de las fotos se calculan al construir (`herramientas/medidas-imagenes.mjs` →
    `contenido/medidas-imagenes.json`), porque en Cloudflare no se pueden leer archivos al momento de la visita;
  - la construcción usa webpack (`next build --webpack`), como la plantilla;
  - un tipo en la fecha de entrega.

  Las piezas de la página no cambiaron.
- **Prueba (5-nov-2026):**
  - el paquete pesa 3.7 MB comprimido (el límite del plan de pago es 10 MB);
  - las 15 vistas comparadas contra el sitio en vivo quedaron en meta, y lo de Google, 34 de 34;
  - la API sin sesión da 403;
  - la carga y la exportación con D1 dan los mismos 34 archivos, byte por byte.

## Comandos
| Para qué | Comando |
|---|---|
| Crear o actualizar las tablas (migraciones) | `npm run admin:migrar` · nueva: `npm run admin:migrar -- --nueva <nombre>` |
| Armar la página para Cloudflare | `npm run cf:construir` |
| Correrla con el motor de Cloudflare en esta Mac (puerto 8788) | `npm run cf:local` |
| Cargar todo el contenido actual al administrador (base vacía) | `npm run admin:sembrar` |
| Agregar solo las plantillas nuevas, sin borrar nada (p. ej. una versión de la portada) | `npm run admin:agregar-plantillas` |
| Borrar la base local y cargar todo de nuevo | `npm run admin:sembrar -- --desde-cero` |
| Pasar lo del administrador a `contenido/` | `npm run admin:exportar` |
| Exportar a otra carpeta (para comparar) | `npm run admin:exportar -- --en <carpeta>` |
| Blog: bajar solo `contenido/blog.json` · revisarlo sin cambiar nada · cargar sus artículos (`docs/blog.md` § 7) | `npm run admin:blog -- --bajar` · `npm run admin:blog` · `npm run admin:blog -- --cargar` |
| Volver a generar campos si cambian las secciones del tema | `npm run admin:esquema`, `npm run admin:generar` y una migración nueva |
| Generar el mapa del administrador y los tipos (después de cambiar colecciones) | `npm run admin:generar` |

Los comandos usan `tsx` directo: la herramienta `payload` choca con Node 26 (carga dos veces una pieza interna).

## Archivos
- `src/payload.config.ts`: configuración (base, idioma, colecciones). Sin GraphQL.
- `src/payload/colecciones.ts` y `globales.ts`: qué se edita y cómo se llama cada campo.
- `src/payload/esquema-secciones.json`: campos de cada tipo de sección. Lo genera `herramientas/esquema-secciones.py`
  a partir de los datos (no del código del tema Shine), con nombres en español.
- `src/payload/secciones.ts`: arma los bloques del administrador con ese esquema.
- `src/payload/scripts/`: `sembrar.ts` (cargar), `exportar.ts` (escribir), `generar.ts` (mapa y tipos).
- `src/app/(payload)/`: rutas del administrador (copiadas de la plantilla oficial de Payload). La tienda vive en
  `src/app/(sitio)/`, y la página 404 general en `src/app/global-not-found.tsx`.
- `wrangler.jsonc`, `open-next.config.ts` y `cloudflare-env.d.ts`: configuración de Cloudflare. `.dev.vars` (fuera
  del repositorio) lleva la llave del Worker en esta Mac.
- **Diseño del administrador = el del CRM** (`crm-diluvium › app/globals.css`), en `src/app/(payload)/custom.scss` y
  `src/payload/componentes/`:
  - mismos colores y letra Helvetica, en claro y oscuro;
  - barra lateral azul con degradado e íconos que hacen su gesto al pasar el mouse (`IconosMenu.tsx`);
  - barra de arriba azul con el correo y la píldora de sol y luna, cuyo cambio de tema se extiende en círculo
    (`BarraSuperior.tsx`);
  - luz que sigue al cursor y pulsación al presionar (`BrilloCursor.tsx`);
  - «Guardar» en naranja;
  - inicio con números reales (productos, piezas, inventario por revisar, reseñas y páginas; `Bienvenida.tsx`).

  La pantalla de entrada no cambió; solo ganó el ojito para ver la contraseña (`OjoContrasena.tsx`).
- Local y fuera del repositorio: `.wrangler/` (copias locales de D1 y R2). Se regeneran con
  `npm run admin:sembrar -- --desde-cero`. La base anterior (`datos/admin.db`) queda solo como respaldo.

## Ventas (paso 3, 6-nov-2026)
- **Pedidos:**
  - los crea la pantalla de pago (`/checkout`) en el servidor, con el precio calculado ahí con el catálogo publicado
    (`src/lib/pago/`);
  - en el administrador se ven el cliente, la dirección, los artículos, los totales, la forma de pago, las notas y el
    historial, y se escribe el número de guía y la paquetería con «Notificar al cliente»;
  - los números siguen después del último de Shopify (#1362);
  - cada pedido lleva una clave al azar: la página de «gracias» pide el número **y** la clave, así nadie puede ver
    pedidos ajenos;
  - nadie puede crearlos desde la API.
- **Códigos de descuento:** porcentaje o monto, compra mínima, vigencia y usos máximos. Viven solo en la base, nunca en
  el repositorio.
- **Envío y pedidos:** nombre del envío, desde cuánto es gratis ($499) y el costo debajo de eso (falta el dato real de
  la tienda), y el número del próximo pedido.
- **Falta:**
  - el cobro: tarjeta con los campos seguros de Mercado Pago, Checkout Pro de Mercado Pago y PayPal, con las llaves
    de prueba;
  - los avisos firmados de la pasarela;
  - conectar Resend para que los correos salgan (ya están hechos, ver abajo);
  - descontar existencias al pagar.

  Mientras tanto, el pedido queda «pendiente» y no se cobra.

### Correos de la tienda (10-nov-2026)
Los correos que hoy manda Shopify, hechos en `src/lib/correos/` (una plantilla por archivo, con versión en texto simple;
tablas y estilos en línea, 600 px, logo de Diluvium, azul de la marca y botón naranja):

| Correo | A quién | Cuándo sale |
|---|---|---|
| Confirmación de pedido («¡Gracias por tu compra!») | Cliente | El pago del pedido pasa a «Pagado» |
| Pedido nuevo #… | Tienda (`CORREO_TIENDA`) | Junto con la confirmación de pedido |
| Confirmación de envío («Tu pedido está en camino», con la guía y el enlace de Envía; con «Otro», sin enlace) | Cliente | Se guarda un envío con «Notificar al cliente» que no tenga fecha en «Ya se le avisó» |
| Pedido entregado + invitación a reseña (lleva a `/products/<nombre>#resenas-producto`) | Cliente | La preparación pasa a «Entregado» |
| Recordatorio de pago abandonado («Completar compra» → `/checkout`) | Cliente | Todavía no: solo plantilla (falta definir cuándo) |
| Mensaje nuevo (formularios de contacto) | Tienda | Lo llama el formulario con `avisoMensajeNuevo()` (`src/lib/correos/avisos.ts`) |

- **Cómo salen:** un gancho de Pedidos (`src/lib/correos/ganchos-pedidos.ts`) revisa cada guardado. Cada correo deja un
  renglón en el historial del pedido, que también evita mandarlo dos veces; al envío se le pone la fecha de «Ya se le
  avisó». Si el correo falla, el pedido se guarda igual.
- **Envío:** `enviarCorreo()` (`src/lib/correos/enviar.ts`) usa la API de Resend. **Sin `RESEND_API_KEY` no se manda
  nada:** el correo queda anotado como «pendiente».
- **Correos enviados** (Ventas): cada correo con destinatario, asunto, tipo, estado (pendiente, enviado o error), el
  error si lo hubo, la fecha, el HTML y el texto. Solo lectura. Viven solo en la base: llevan datos de clientes.
- **Vista previa:** `/correos/<tipo>` (por ejemplo `http://localhost:3100/correos/confirmacion-pedido`). Usa datos
  inventados (pedido #1362, Cliente de Prueba) y muestra el correo y su versión en texto. Solo con sesión iniciada; sin
  ella da 404. Hay accesos en el inicio del administrador, en la tarjeta «Correos».
- **Variables** (`.env.example`): `RESEND_API_KEY`, `CORREO_REMITENTE` (p. ej. `Diluvium <pedidos@diluvium.com.mx>`) y
  `CORREO_TIENDA` (por omisión `contacto@diluvium.com.mx`).
- **Falta (dueño):** cuenta de Resend, verificar el dominio `diluvium.com.mx` (registros DNS SPF y DKIM que da Resend) y
  poner la llave y el remitente en el hosting. Los pendientes guardados antes de eso no se reenvían solos.

## Versiones de la página para pruebas (/v, 11-nov-2026)

**Letras nuevas (dueño, 9-dic-2026):** solo A1, B1 y C1 van a las pruebas en vivo; la 0 es la tienda de hoy y F1, G1
y H1 están en pausa. A1 = la C1 de antes, B1 = la D1, C1 = la E1, F1 = la B1, G1 = la F1 y H1 = la G1. Abajo, cada
apartado ya usa la letra nueva (las carpetas del código y los tipos de sección siguen con la vieja; `docs/sesiones.md`).
Al renombrar se usó `--quitar` con los nombres viejos (`index.d1`…) y `--reemplazar` con todos los nuevos.
Taller para armar y revisar versiones antes de que el dueño apruebe cuál va a la prueba A/B real. Plan:
`~/Documents/Diluvium CRM/reportes/pruebas-abc-web/plan-landing-b-v2-2026-10-28.md`. Mapa de calor que decidió la ficha
nueva y B5/B6: `~/Documents/Diluvium CRM/reportes/pruebas-abc-web/clarity-2026-11-11.md` (fuera del repo: datos del
negocio).

- **Versiones vigentes (20-nov-2026):** A (la de hoy) y **B1**. El dueño descartó B3–B6 (18-nov) y B2 (20-nov);
  siguen en el historial de git. Luego vienen C1 y D1, completamente distintas de B1.
- **Direcciones:** `/v` (lista), `/v/0` (la portada de hoy), `/v/f1`, y la ficha de la compuerta de cada una
  en `/v/<versión>/products/compuerta-anti-inundaciones` (la 0 es la ficha de hoy). Nunca se indexan: `noindex` en
  cada página, `/v/` bloqueado en robots.txt y `X-Robots-Tag` (`next.config.ts`). Tienen su propio diseño raíz
  (`src/app/(versiones)/`), sin las 2 barras de arriba de la tienda.
- **Las demás páginas de F1, antes B1 (23-nov-2026):** Contacto (`/v/f1/pages/contact`, `page.contact.f1.json`), Nosotros
  (`/v/f1/pages/nosotros`, `page.nosotros.f1.json`), Blog (`/v/f1/blogs/blog`, `blog.f1.json`) y cada artículo
  (`article.f1.json`), Productos (`/v/f1/collections/all-products`, `collection.f1.json`) y la ficha de los demás
  productos (`product.f1.mini-compuerta`, `product.f1.medida-especial`, `product.f1.tapon-inflable` y
  una ficha para cada repuesto: `product.f1.funda`, `product.f1.tira` y `product.f1.plastilina`). Las fotos de cada
  ficha son piezas de su plantilla (se acomodan en el editor). No traen encabezado ni pie: usan los de la portada B1
  (`MarcoVersionB.tsx`). Secciones nuevas: `landing-titulo`, `landing-productos`, `landing-contacto` (el formulario hace
  lo mismo que el de la tienda), `landing-historia`, `landing-premios`, `landing-cita`, `landing-blog` y
  `landing-articulo`. Cada sección puede llevar `fondo` (blanco, niebla, cielo o marino) y `ola` (la ola de arriba:
  corta, larga, capas o pie; `ola_espejo` la voltea). Las plantillas se arman con los textos reales de la tienda; se
  editan en el administrador y en el editor local como la portada y el producto.
  Ficha de B1 (dueño, 7-dic-2026, revisión de portada contra ficha): antes de las reseñas lleva beneficios,
  `landing-video` (video con controles en la página, `VideoPagina.tsx`) y `landing-caja` (lo que trae la caja,
  `Caja.tsx`); el botón de Shark Tank es una pieza `logo` con `popup_video` dentro de la ficha. La portada usa el
  mismo muro de reseñas que la ficha (`dos_columnas`) con 4 elegidas, y «Ver más» abre las demás ahí mismo.
- **Contenido:** portada en `contenido/tema/index.f1.json` («Portada · versión F1 (prueba)») y ficha en
  `product.f1.json` («Producto · versión F1 (prueba)»…). Las secciones son de tipo
  `landing-*` (`src/components/secciones/landing/`); la ficha es `landing-ficha` (`Ficha.tsx`, `Galeria.tsx`,
  `CompraFicha.tsx`). Precio, tamaños y calificación salen del catálogo y de las reseñas: en los textos se escriben
  `{precio}`, `{precio_antes}`, `{desde}`, `{hasta}`, `{tamanos}` y `{calificacion}`.
- **Enlaces:** el contenido guarda las direcciones de la tienda (`/products/…`, igual que en Shopify). Dentro de una
  versión, `EnlacesVersion.tsx` las cambia por las de esa versión (la compuerta → su ficha; el logo → su portada).
  Los productos con ficha propia están en `PRODUCTOS_VERSION` (`src/lib/versiones.ts`).
- **Medición:** `Medicion.tsx` etiqueta Clarity (`experiment` = `landing-b`, `version` = A, B1…) y manda los eventos de
  la prueba de Shopify (`boton_portada`, `elige_tamano`, `abre_tabla`, `agrega_carrito`, `toca_whatsapp`, `ve_precio`
  e `interaccion_util` una vez). La ficha nueva agrega `mira_galeria`, `mira_video`, `usa_medida` y
  `toca_marketplace` (no cuentan como interacción útil). Cada elemento lleva `data-evento="…"`; lo que no es un clic
  se avisa con el evento del navegador `dlv-evento`. Sin Clarity no pasa nada; en desarrollo, a la consola.
- **Quitar versiones:** `npm run admin:agregar-plantillas -- --quitar=index.b3,product.b3` (y quitarlas de
  `contenido.ts`, `versiones.ts` y `comun.ts`).
- **Agregar una versión (B7):**
  1. Copiar `index.f1.json` a `index.b7.json` (y `product.f1.json` a `product.b7.json`) y cambiar lo propio.
  2. Agregarla en `src/lib/contenido.ts` (imports, `"portada.b7"` y `"producto.b7"`), en `src/lib/versiones.ts`
     (`VERSIONES`, con `ficha`) y en `src/payload/scripts/comun.ts` (`PLANTILLAS`).
  3. Si usa tipos de sección o de pieza nuevos: la pieza en `src/components/secciones/landing/` y en `registro.tsx`.
  4. `npm run admin:esquema` (los números de lo que ya existe no cambian), `npm run admin:generar` y
     `npm run admin:agregar-plantillas` (agrega solo las que falten). Si se retoca el archivo de una versión que
     nadie ha editado en el administrador: `npm run admin:agregar-plantillas -- --reemplazar=product.b7`.
  5. `npm run admin:exportar -- --en <carpeta>` debe dar los mismos archivos.

## Blog (9-dic-2026)
- **Un solo camino:** los artículos nuevos se escriben en `contenido/blog.json` y se cargan con
  `npm run admin:blog -- --cargar` (`docs/blog.md` § 7). Antes de escribir, `npm run admin:blog -- --bajar` trae lo que
  haya en el administrador. Sin nada más, `npm run admin:blog` revisa el archivo y dice qué cambiaría, sin cambiar nada.
- El cargador compara por la dirección (slug), crea o actualiza, sube la foto principal si todavía no está en «Fotos y
  videos», nunca borra y al final comprueba que el administrador diga lo mismo que el archivo. Si el archivo trae un
  error (fecha mal escrita, foto sin texto alternativo, una clave que el administrador no tiene), no carga nada.
- La bajada completa (`exportar.ts`), la carga inicial (`sembrar.ts`) y el cargador (`blog.ts`) usan la misma
  conversión (`src/payload/scripts/blog-comun.ts`), así los tres escriben igual, byte por byte.
- Campo nuevo en Contenido › Blog: **Fecha de actualización (ISO)** (`actualizado`, migración
  `20261209_224214_blog_actualizado`). La página muestra «Actualizado el …».
- El título y la descripción para Google, los datos «Article», las preguntas frecuentes y las migas de cada artículo
  salen del propio artículo (`src/lib/seo.tsx`). Las fichas de `/blogs/blog/<artículo>` en «Fichas para Google» y los
  «artículos» de «Datos de Google» **ya no los usa** la página del artículo. Se quedan en la base y en `seo.json`, pero
  un artículo nuevo no necesita ficha.

## Lo que pasó de código a datos (ahora se edita)
Las piezas en existencia, los códigos de barras, los videos de la galería y el proveedor de cada producto estaban
escritos a mano en el código. Ahora están en `contenido/productos.json` y se editan en Productos.

## Seguridad
- La API (`/api/…`) solo responde con sesión iniciada: sin sesión, todo da 403 (comprobado).
- 5 intentos de entrada fallidos bloquean la cuenta 15 minutos.
- Llave de sesiones (`PAYLOAD_SECRET`) en `.env`, fuera del repositorio. Hay un `.env.example` sin valores.
- **Antes de publicar:**
  - crear el usuario del dueño en cuanto exista la base del hosting (mientras no hay usuarios, `/admin` deja crear el
    primero a quien llegue);
  - agregar la segunda verificación al entrar (2FA);
  - revisar con cyber-neo.
- Las alertas altas de `glob` vienen de la herramienta que arma el paquete para Cloudflare (OpenNext). Solo corren
  al construir, nunca en la página. Se revisan antes de publicar.
- Dependencias: Payload 3.92.1 (la 3.93 tenía 1 día; regla de una semana), (sharp ya no se usa: Cloudflare no lo tiene), DOMPurify forzado a 3.4.17 (el editor de código del administrador traía la 3.4.15, con una falla crítica).
  El editor de texto con formato (Lexical) no se instaló porque trae `happy-dom` con fallas altas. Quedan avisos
  bajos y moderados de herramientas internas (`npm audit`).

## Lo que falta
1. **Publicar** (necesita la cuenta de Cloudflare del dueño, con 2FA):
   - crear D1 y R2 y poner sus datos en `wrangler.jsonc`;
   - cargar el contenido;
   - construcción automática al guardar (GitHub Actions: migrar, exportar de D1, construir y subir);
   - Cloudflare Access en `/admin`;
   - pasar el DNS a Cloudflare.
2. **Texto con formato** cómodo: hoy las descripciones se editan como HTML (`<p>`, `<strong>`). El editor visual se
   agrega cuando Payload traiga la versión sin fallas.
3. **Vista previa** de la página mientras se edita.
4. Pedidos, clientes y correos: paso 3.

## Versión A1, antes C1 (24 y 25-nov-2026)
Portada y producto propios para el cliente ideal de Diluvium (40 a 60 años, casi todos en el celular; estudio en
`docs/estudio-andafacil.md`): `/v/a1` y `/v/a1/products/compuerta-anti-inundaciones`. Plantillas
`contenido/tema/index.a1.json` y `product.a1.json`; partes en `src/components/secciones/c/` (tipos `c-…`): encabezado
blanco con «Menú» escrito, primera pantalla con precio y tres razones, compra con confianza (Shark Tank, Mercado Libre,
Amazon, garantía), así funciona en 4 pasos quietos, elegir tamaño (escribir la medida y lista grande con precio),
reseñas en lista, te atiende una persona (WhatsApp y llamar), formas de pago (las de B: tarjeta con hasta 6 MSI,
PayPal, transferencia o depósito por WhatsApp; no hay pago contra entrega), preguntas grandes, cierre, pie y barra fija
de WhatsApp y teléfono en el celular. Se le habla de «tú». Letra de 18 px o más y botones de 60 px. Marco:
`src/app/(versiones)/MarcoVersionC.tsx`. En el editor local: «C · Portada» y «C · Producto». Los demás productos usan
la misma ficha con sus fotos del catálogo. Las propuestas extra que no se eligieron (quiz, simulador, piezas, mapa,
costo, temporada) se quitaron el 26-nov-2026; su código sigue en el historial de git (commit c24dfc9) por si se piden.


### Todas las páginas de A1 y B1, antes C1 y D1 (25-nov-2026)
- Plantillas: `index`, `product`, `collection`, `page.contact`, `page.nosotros`, `blog`, `article` y
  `product.<v>.mini-compuerta`, `.medida-especial`, `.tapon-inflable`, `.funda`, `.tira`, `.plastilina` (con `<v>` =
  `c1` o `d1`). Se registran en `src/lib/contenido.ts`, `src/lib/mapa.ts`, `src/components/mapa/Superposicion.tsx`,
  `src/payload/scripts/comun.ts` y `src/lib/versiones.ts` (`fichas` y `paginas`).
- Marco: `MarcoVersion` elige el de B (con olas) o el de C y D (`MarcoVersionC`), que toma de la portada el
  encabezado, el pie y la barra (`<letra>-encabezado`, `-pie`, `-barra`) si la página no los trae.
- Piezas: las de C en `src/components/secciones/c/`, las de D en `src/components/secciones/d/` y las de las páginas
  secundarias (título, productos, contacto, historia, premios, mensaje, blog y artículo) en
  `src/components/secciones/cd/`, una sola pieza con dos estilos (`c-titulo` y `d-titulo`…).
- C elige el tamaño con las **puertas dibujadas a su tamaño** (propuesta T3, elegida por el dueño; cada compuerta lleva
  el logo `door_logo`, y el cuadro «¿Más de 120cm?…» lleva a WhatsApp) y muestra las reseñas **por tema** (propuesta R2;
  los temas son piezas «topic» con sus palabras). Escribir la medida quedó solo para B (dueño). La Mini y la XXL no
  tienen meses sin intereses (dueño, 25-nov-2026).
- Colores de C: todas sus piezas los toman de un solo lugar (`versiones.css` › `:root`, «Colores de la versión A»:
  `--c-tinta`, `--c-acento`, `--c-fondo`…). Para cambiarle el color a C basta con cambiar esos valores. Las piezas que
  C y D comparten usan los mismos valores en D, que no cambia. Los títulos de C (h1, h2 y los pasos, clase
  `.titulo-c`) tienen su propio color, `--c-titulo`, aparte de los fondos: el dueño (26-nov-2026) quiere otro color
  para los títulos y los fondos igual; eligió el azul profundo (#123f77). Imágenes de las propuestas en
  `docs/version-a/colores/`.
- C (dueño, 26-nov-2026):
  - Portada con el **carrusel giratorio** (`CarruselGiratorioC`): unas 15 fotos de la compuerta que giran solas y se giran con el dedo, el mouse o el trackpad (piezas «image» de la primera pantalla). El dueño eligió la vitrina con la de enfrente más grande (G9, «vitrina-grande»), que es la única forma que quedó en el código. Imágenes de las propuestas en `docs/version-a/carrusel/`.
  - Primera pantalla de la portada: P1 **sin** la etiqueta «Compuerta anti-inundaciones Diluvium» (se quitó el subtítulo): título, enseguida la vitrina, calificación y texto (orden en `.portada-c` de `versiones.css`). Imágenes de las propuestas en `docs/version-a/portada/`.
  - Producto **sin vitrina**: las fotos de la ficha van «como estados de WhatsApp» (F2, `GaleriasProductoC.tsx`) en los 7 productos de C: una foto tras otra con rayitas arriba, tocar a la derecha pasa y a la izquierda regresa, dejar el dedo encima la detiene. En el editor, modo Fotos, se queda quieta (tocar la foto la elige) y se pasa de foto tocando las rayitas de arriba o «1 de 15»; sin flechas (dueño, 27-nov-2026). Imágenes de las propuestas en `docs/version-a/galeria/`.
  - «Elige tu tamaño»: sin precio en los cuadros (sale solo al elegir) y con el video «Dónde medir» debajo de «¿No sabes cómo medir?» (`video`, `video_poster`).
  - La tarjeta de Shark Tank de «Compra con confianza» lleva a Nosotros › premios (`#award-shark`), donde está el video de YouTube (pieza «award» con `video`).
  - Reseñas: los temas giran en una sola fila sin detenerse; tarjetas compactas; «Ver 10 reseñas más de {n}».
  - Textos sin «:» ni «·».
- Portada de C (dueño, 27-nov-2026): título «La solución definitiva contra inundaciones en México» y sin los tres
  renglones con palomita (piezas «point», 9, 10 y 11 del mapa).
- Portada de C, más sencilla (dueño, 27-nov-2026): «Así funciona» (A1-I4) solo con el número y el título de cada paso, y
  «Formas de pago» (A1-I8) solo con el nombre de cada forma; se quitó el segundo texto (`text` de las piezas «slide» y
  «method»). Las piezas lo muestran solo si lo traen, y sin él quedan centradas. Igual en los productos de C que traen
  esas partes (la compuerta, la Mini, la XXL y el tapón).
- Colores de C en las demás páginas (dueño, 27-nov-2026): los nombres de los productos, los precios, los títulos de las
  tarjetas (premios, canales de contacto, artículos) y las frases grandes van del azul de los títulos (`fuerte` en
  `cd/estilo.tsx`; en D siguen igual). También el precio de «Elige tu tamaño». Las preguntas frecuentes siguen como en la
  portada.
- C (dueño, 27-nov-2026): toda página lleva al producto.
  - Primera pantalla de la portada con el botón naranja «Ver la compuerta» (`button_text`, `button_link`) arriba del de
    WhatsApp. El menú y el pie de C llevan «La compuerta» después de «Inicio» (`conCompuerta` en `c/comun.tsx`; el
    texto se cambia con `product_menu_text`; `menus.json` es el de la tienda de hoy y no se toca). D ya tenía «Comprar
    ahora» en su primera pantalla, la lista de productos en el menú, el cierre y el pie.
  - Fotos del Producto: solo la mano, sin flecha ni texto (dueño). A la derecha, un dedo que toca la foto con una onda
    hasta que la persona la toca. También sale en el editor, igual que en la página.
  - Cierre (`c-cierre`): con `image` (y `alt`) muestra una foto en lugar del sello (arriba en el celular, a la derecha en
    la computadora, fundida con el azul). En el Producto de C (A1-P-134, solo la compuerta) va la G14 del chat de fotos,
    aprobada por el dueño el 27-nov-2026: la puerta de madera con ventana ovalada, la compuerta, el agua y la lluvia
    fuerte (`g14-c1-cierre-tormenta-puerta-ovalo.webp`). Los demás productos de C siguen con el sello.
- D elige el tamaño con el **asistente de 3 pasos** (T2). Las reseñas (dueño, 25-nov-2026: propuesta S1 con el
  efecto E3) van en un **mazo de páginas**: arriba solo la barra del 4.9 (sin filtros), 6 por página, primero las que
  traen foto (en la computadora 9 por página, en 3 columnas por 3 filas); la página de arriba se va con el dedo, el mouse, dos dedos de lado en
  el trackpad o las flechas, y las demás asoman detrás, a los lados y al fondo; da la vuelta, la página nunca salta y abajo dice «Página 3 de 40» con su barra de avance. Imágenes de las
  propuestas en `docs/version-b/propuestas/`.
- Dudas de D sin botón «Abrir todas» (dueño): la flecha de la primera pregunta se mueve hasta que abren alguna.
- Carritos propios (dueño, 28-nov-2026; el de B, `CarritoHoja`, queda solo para B). C: `c/CarritoC.tsx` (KC1, hoja
  grande con el ícono del carrito junto a «Tu carrito», «Pagar» de 60 px y WhatsApp). D: `d/CarritoD.tsx`, el aviso de
  arriba al agregar (KD2, se va a los 6 s) y el panel desde la derecha al tocar «Ver carrito» o la bolsa (KD1, con la
  barra del envío gratis). Los dos se dibujan en `<body>` para quedar encima de lo fijo.
- Formas de pago: D en un recuadro azul marino «Aceptamos» con palomitas (P3); C en un recuadro con las tres formas en
  fila, misma letra chica, y los meses sin intereses en verde solo con `months_text` (P2, en la portada y la compuerta).
- Asistente de D: respuestas como tarjetas con el dibujo grande del problema arriba (S2, `d/dibujos-problema.tsx`).
- D (dueño, 28-nov-2026): primera pantalla sin el precio (`show_price: false`) y con «Proteger ahora»; el asistente
  sin etiqueta ni texto de arriba, la coladera con su paso 2 (medida del tubo, `size_question`/`size_help` en la pieza) y
  su paso 3 lleva a la página del tapón (`result_button`); «Más de 120 cm» solo en la compuerta estándar; el último
  tamaño suelto va al centro; debajo, el video de dónde medir de C (`video`) y «¿Dudas? Te ayudamos por WhatsApp».
  Producto: galería sin brincos y ampliada con deslizar y la página difuminada detrás; 114 y 116 pasan páginas solas al
  dejarlos presionados; «¿Dudas con tu medida?» arriba del WhatsApp de la ficha (`whatsapp_heading`); sin «Toca una
  pregunta…» ni la nota de la ficha técnica; factura «Mándanos tus datos, y facturamos al momento». Nosotros con el video
  de Shark Tank en su premio.
- Ninguna página de las versiones se mueve de lado en el celular (`overflow-x: clip` en `versiones.css`). Video de
  Shark Tank de la portada de D dentro de la tarjeta (`VideoYoutubeC`).
- Producto de D como en el video de la página de producto (dueño, 27-nov-2026), en los 7 productos:
  - Enseguida del nombre, junto a la foto, el precio enorme con el de antes tachado y el % (`PrecioD`; «Desde» si los
    tamaños cuestan distinto, `from_text`). Debajo, en verde, «Hasta 6 meses sin intereses de $917» (`months_text` con
    `{mensual}` = precio entre 6, hacia arriba): solo en la compuerta estándar (`product.b1`), que es la única con meses
    sin intereses; se quitó su pieza «chip» que lo repetía.
  - Barra de compra fija abajo en el celular y la tableta (`ElegirTamanoD`, prop `barra`): el precio (con «antes»
    tachado) y el botón naranja. Sin tamaño dice «Elegir mi tamaño» (`bar_button`) y lleva a los tamaños; con tamaño,
    «Añadir al carrito». Se esconde mientras el botón de la caja de tamaños está en la pantalla. El botón flotante de
    WhatsApp sube para no taparla (`data-barra-compra` en `<html>`, `versiones.css`).
  - Al principio el precio de arriba puede quedar justo debajo de la barra en un celular chico; la barra ya muestra el
    precio desde que abre la página.
- Portada de D: la etiqueta de arriba puede ser enlace con logo a un lado (`badge_link` y `badge_logo`); hoy lleva a
  Shark Tank en Nosotros (`/pages/nosotros#award-shark`; cada premio tiene su ancla con su nombre).
- En C y D no se usa «sin obras ni taladro» (dueño): textos cortos y directos como en B, p. ej. «sin modificaciones
  costosas» o «se ajusta a presión».
- Imágenes de las propuestas de tamaño y reseñas para C y D en `docs/version-cd/propuestas/`.
- **Propuestas (dueño, 26-nov-2026):** cada página de propuestas (`/editor/propuestas-…`) se borra en cuanto el dueño
  aprueba la elección, junto con el código de las opciones que no se eligieron (`docs/editor.md` › Propuestas).

## Versión C1, antes E1 (1-dic-2026)
Pone en práctica `docs/investigacion-portada-y-producto.md`: la portada cuenta la historia y la ficha ayuda a decidir.
`/v/c1` y `/v/c1/products/compuerta-anti-inundaciones`, con las mismas 13 páginas que D1, su editor (`/editor/e`) y
sus plantillas `*.c1.json` («… · versión C1 (prueba)» en el administrador). Piezas en `src/components/secciones/e/`
(tipos `e-…`, registradas en `e/registro.tsx`). Aspecto: el de D (las páginas secundarias usan las piezas de `cd/`
con el estilo de D y su tipo `e-…`). Se le habla de «usted». Cada parte lleva solo su título, sin etiqueta arriba
(«subheading») ni rayita amarilla abajo (dueño, 1-dic-2026; en las piezas de `cd/` la rayita se esconde desde
`e/registro.tsx`).
- **Portada (11 partes de la investigación):** barra delgada con la oferta y encabezado con el logo al centro y WhatsApp
  y carrito a la derecha también en el celular (`e-encabezado`); la promesa con el video real del agua, la
  calificación, el sello de Shark Tank que abre su ventana y «Ver la compuerta», sin precio (`e-entrada`); lo que está
  en juego con el dato de la AMIS (`e-problema`); el resultado (`e-resultado`); 3 pasos clave como los de B (tarjetas con el dibujo de la puerta, la tabla de tamaños que lleva a cada tamaño y la puerta con la compuerta; dueño, 3-dic-2026) y el video de cómo se pone (`e-pasos`); dudas
  con «aunque» (`e-objeciones`); dónde se usa (`e-usos`); 3 reseñas con foto y «Ver las 238 reseñas»
  (`e-resenas-cortas`); los productos con «desde» (`e-familia`); la nota de Los Mochis con Shark Tank
  (`e-fundador`); 5 preguntas (`e-dudas`) y el cierre con la temporada de lluvias (`e-cierre`). Cada parte termina con
  la pregunta que contesta la siguiente (`bridge`, pieza `Puente` de `e/comun.tsx`).
- **Ficha (`e-ficha` y `CompraE`):** galería de B con videos; nombre, calificación (lleva a las reseñas) y Shark Tank;
  precio grande con el de antes tachado y el %, «6 meses sin intereses de {mensual}» (centavos si no es exacto) y el
  envío; «Elija su tamaño» con «¿Cómo medir?», el recuadro de la medida de B y los botones de tamaño de D; botón a
  todo lo ancho; junto a él la garantía, el pago seguro y la devolución (piezas «guarantee») y la política; WhatsApp;
  la barra fija de compra, que sale cuando el botón ya quedó arriba. Debajo: la pila (`e-pila`), los beneficios con
  una reseña de prueba (`e-beneficios`), «Así se instala» con controles (`e-video`), todas las reseñas con el recuadro de la
  calificación y el mazo de D (`e-resenas`), las plegables (`e-plegables`), todas las preguntas, el tapón
  (`e-despues`) y el cierre.
- **Esperan al dueño (ocultos con un ajuste):** el paquete compuerta y tapón (`show_bundle` y `bundle_price` vacío).
  Sin bonos hasta que diga cuáles son reales.
- **Funda que gira (dueño, 3-dic-2026), en B, C, D y E:** la foto 2 de la galería de la Funda de repuesto
  (`product.<v>.funda`, pieza `foto_2` o `image_2`) lleva `spin` (`/media/3d/funda`) y `spin_frames` (36). Así la
  galería muestra la funda modelada en Blender que el cliente gira con el dedo (`Funda3D.tsx`), y la foto de la pieza
  (`Funda2.jpg`) queda de miniatura. Sin `spin`, vuelve a ser foto. Las vistas se sacan con
  `herramientas/funda-3d/funda.py` (`docs/herramientas.md`).
- **Garantía (dueño, 3-dic-2026): el mismo aviso en B, C, D y E.** El dueño descartó la garantía A («Le queda o se la
  cambiamos», 1-dic) y pidió que E diga lo mismo que B, C y D, que es lo de la tienda de hoy:
  - en la pila (`item_garantia`): «1 año de garantía» y, debajo, «Por defectos de fábrica. Si algo falla, le
    ayudamos. Y si no le convence, tiene 1 año para devolverla en su estado original y sin daños.», igual que el
    recuadro de garantía de D;
  - en «Garantía», el mismo aviso;
  - en la ficha técnica, «1 año por defectos de fábrica» (en la Mini, «de fabricación»);
  - en «¿Qué garantía tiene?», el texto de B, C y D (compuerta, Mini y portada).

  Nada promete que Diluvium paga el envío. «Envío y devoluciones» es el mismo texto en todas las fichas de E, sin la
  oración de quién paga el envío si la medida estuvo mal (el dueño la quitó el 2-dic). La política de hoy
  (`contenido/politicas.json`) no se toca. No hay línea junto al botón (el dueño la quitó). La XXL, el tapón y los
  repuestos dicen lo mismo que sus páginas de hoy.
- **Reseñas (dueño, 1-dic y 4-dic-2026):** sin barras por estrella; un recuadro blanco con la calificación, las 5
  estrellas debajo y `summary_text` («+2,000 compuertas vendidas»; `{n}` = cuántas reseñas). Debajo, el sistema de
  reseñas de C (`c/ListaResenasC`: temas con cuántas lo dicen, piezas «topic», y la lista de 10 en 10) con los colores
  de E por variables (`PALETA_E` en `e/ResenasE.tsx`). D usa el mismo sistema desde el 4-dic-2026 (`d/ResenasD.tsx`,
  sus 4 plantillas con reseñas). La reseña de 1 estrella de la XXL no sale (pieza «hidden_review» con nombre y texto,
  en `product.c1` y `product.c1.medida-especial`); la calificación sigue contando todas las publicadas, igual que la
  tienda.
- **Ficha y portada (dueño, 4-dic-2026):** galería en cuadrado 1:1 (`Galeria` con `forma="cuadrada"`); Shark Tank debajo
  del recuadro de compra, por fuera; sin el enlace a la política de devoluciones en la compuerta; foto que ilustra el
  dato de la AMIS en la pila (`compare_image`, la sala después de la inundación). En la portada, la pregunta con la
  flecha naranja de cada parte lleva a la parte siguiente al tocarla (`e/PuenteBoton.tsx`).
- **Ficha, más cambios (dueño, 4-dic-2026):** la pila es «Esto trae la caja» (compuerta, funda, tira, plastilina y
  llave, cada una con su foto chica o ícono; el total dice «La solución definitiva contra inundaciones»); los
  beneficios ya no llevan reseñas y el de Shark Tank muestra el video de YouTube (`video` en la pieza «benefit»); sin
  «Lo que más dicen» sobre los temas de las reseñas; al final de la ficha técnica, una flecha lleva a «Qué viene en la
  caja» y lo abre (`e/IrAPliegue.tsx`); solo 6 preguntas; en «Lo que va a necesitar después», el video del tapón que
  corre solo y se pausa al tocarlo (`video`). «Qué viene en la caja» ya se ve en la compuerta, la Mini y la XXL (el dueño confirmó
  la lista de la ficha de D el 1-dic-2026).
- **Portada, más cambios (dueño, 4-dic-2026):** sin el texto bajo el título en la primera pantalla, «lo que está en
  juego» y «el resultado»; las dudas con «aunque» son solo ícono y título, en renglones dentro de un recuadro; en lugar
  de tres reseñas que mandaban a la ficha, va el bloque entero de reseñas (`e-resenas`, el sistema de C con sus temas,
  y la pregunta `bridge` al final); la nota del equipo usa el empleado recortado de C sobre su recuadro
  (`image_cutout`, como `c-ayuda`) con un título corto. `e/ResenasCortasE.tsx` ya no lo usa la portada; no se borró.
- **Ficha técnica y caja (dueño, 4-dic-2026, después):** la flecha al final de la tabla se cambió por la flecha
  flotante de B (la del muro de reseñas): aparece mientras se ven los datos marcados con `jump` (peso, grosor y marco)
  y lleva a lo que sigue después de la tabla (`e/SaltarFicha.tsx`; `e/IrAPliegue.tsx` ya no se usa, no se borró). Se
  quitó el plegable «Qué viene en la caja» de la compuerta, porque ya lo dice «Esto trae la caja». En la portada, «lo
  que está en juego» ya no lleva reseña.
- **Menú (dueño, 5-dic-2026, propuesta D «ayuda primero»):** cabe en una pantalla. Arriba el empleado recortado dentro
  del recuadro azul con «help_title» y el botón de WhatsApp («help_button», «help_image»); los productos en cuadros con
  foto (grupo «productos», `image`); el renglón «Repuestos y accesorios» (grupo «repuestos») con las fotos chicas de los
  «repuesto»; las páginas en cuatro cuadros con ícono (grupo «principal», `icon` casa, telefono, personas o blog).
- **Textos con datos:** además de los de siempre, `{resenas}` (reseñas publicadas) y `{mensual}` (`rellenarE`).
- **Dato de la inundación:** AMIS, comunicado de enero de 2026 citado por El Cronista y Publimetro (9-ene-2026): en
  las lluvias de octubre de 2025 se pagaron 404 millones por 2,578 viviendas, unos 157 mil pesos por siniestro.
## Versión G1, antes F1 (4-dic-2026; en pausa desde el 9-dic-2026)
Replica cómo vende bebbia.com, contada con la compuerta (estudio y tabla de equivalencias en `docs/estudio-bebbia.md`).
`/v/g1` y `/v/g1/products/<producto>`, con su editor (`/editor/f`) y sus plantillas `index.g1.json` y `product.g1.json`
(«… · versión G1 (prueba)» en el administrador). Piezas en `src/components/secciones/f/` (tipos `f-…`, registradas en
`f/registro.tsx`), sin piezas de las otras versiones a la vista (por dentro usa el mismo carrito y los mismos datos).
- **Portada (orden de Bebbia):** encabezado con enlaces a cada parte, carrito y «Comprar», y la franja del precio
  (`f-encabezado`); promesa con precio, meses, «Mire cómo se pone su compuerta» (abre el video), pago protegido, la
  foto con la compuerta recortada y 2 datos (`f-entrada`); la compuerta con puntos que se tocan y «Todo lo que
  necesita, en una caja» (`f-equipo`); Shark Tank y hecha en México (`f-respaldo`); formulario que abre WhatsApp con
  nombre, medida y ciudad, sin guardar nada (`f-asesor`); reseñas con flechas (`f-resenas`); 3 pasos en ola
  (`f-pasos`); calculadora de lo que cuesta cada temporada sin compuerta, con valores de ejemplo (`f-calculadora`);
  así detiene el agua capa por capa (`f-recorrido`); preguntas con buscador (`f-preguntas`); cierre azul
  (`f-cierre`); la hecha a la medida (`f-franja`); pie (`f-pie`) y barra flotante que se cierra (`f-barra`).
- **Ficha (`f-configurador`):** el configurador de Bebbia, una sola plantilla para los 7 productos (el producto sale
  de la dirección). Barra de avance con el producto y el precio; luego ¿Cuánto mide su entrada? (si los tamaños traen
  medidas), Elija su tamaño (si hay más de uno) y Revise su pedido con lo que viene en la caja (piezas «include» con
  su producto), los meses del tamaño elegido, las garantías y «Añadir al carrito». Lleva su propio encabezado sin
  enlaces, sin franja y sin «Comprar».
- **Pendiente:** Contacto, Nosotros, Blog y Productos de F (sus enlaces van a las páginas de la tienda). El panel del
  carrito es el de D.
