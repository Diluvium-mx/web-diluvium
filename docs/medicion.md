# Medición: mapa de calor, grabaciones y conexión con Claude

Plan aprobado por el dueño el 11-dic-2026 («arma el plan de ambos»). Se usan **dos herramientas que se complementan**:

- **Clarity:** grabaciones de visitas y su propio mapa de calor. **Las grabaciones viven solo en Clarity**, por
  decisión del dueño. No se construyen en la página propia.
- **Medidor propio en Cloudflare:** cuenta clics, desplazamiento, tiempo y compras por versión. Tiene su mapa de calor
  en el editor y un conector para que el dueño le pregunte a Claude todo sobre las métricas y el CRO.

Es el paso 4 (Medición) del `docs/plan-maestro.md`. Google Analytics, los píxeles de anuncios y el banner de cookies
siguen como dice ese plan. **Todo tiene que estar funcionando el día que se publique la página:** los datos solo se
juntan con visitas reales, y las pruebas de A, B y C dependen de ellos.

## 1. Qué hace cada una

| | Clarity | Medidor propio |
|---|---|---|
| Grabaciones de visitas | **Sí (solo aquí)** | No |
| Mapa de calor | Sí, en su página | Sí, en el editor (`localhost:3100`) |
| Clics por elemento con el nombre del Mapa (A1-P2.4…) | No | Sí |
| Hasta dónde baja la gente y cuánto tiempo pasa en cada parte | Solo el promedio | Por parte, versión y aparato |
| Camino de compra (precio → tamaño → carrito → pago → compra) | Por separado | Completo, unido a los pedidos |
| Quién gana entre A, B y C, y qué tan seguro es | No | Sí. Ya no hace falta PostHog |
| De dónde llegan (Google, anuncios, chats de IA…) y cuál vende | Poco | Sí |
| Lo que Claude puede consultar | Totales; 10 consultas al día de los últimos 3 días | Todo: 3 meses de detalle y resúmenes diarios sin fecha límite |
| Dónde se guarda | En Microsoft | En la cuenta de Cloudflare de Diluvium |
| Costo | Gratis | Gratis con las visitas de hoy. Si crecen mucho, el plan de Workers de 5 dólares al mes |

**Cómo se usan juntas:** el medidor dice **qué** pasa y **dónde**. Por ejemplo, «en celular, el 40 % deja de bajar
antes de la tabla de C». Las grabaciones de Clarity enseñan **por qué**. Claude te dice qué grabaciones ver, con el
filtro listo («versión C1, celular, no llegó a la tabla»).

## 2. Clarity en la página nueva

- **El mismo proyecto de hoy** (`ri7st5vqrh`), para no perder el historial de la tienda de Shopify.
- **Solo en `www.diluvium.com.mx`.** Nunca en la copia de prueba ni en el editor, para no mezclar visitas falsas
  con las reales.
- **Carga después de la página,** así no la hace más lenta.
- **Lo que se oculta en las grabaciones:**
  - En el proyecto, el modo «Equilibrado» (oculta números y correos y todo lo que se escribe).
  - Ocultos por completo, con `data-clarity-mask`: el carrito, la pantalla de pago, la página de gracias, los
    formularios (¡Hola!, Contacto, reseñas, correo) y la confirmación del boletín.
  - La tarjeta ya está a salvo: va en los campos de Mercado Pago, que Clarity no puede ver.
  - Un cambio de ocultado no arregla las grabaciones viejas. Por eso se revisa **antes** de publicar, con una visita
    de prueba grabada.
- **Etiquetas en cada visita:** versión (`0`, `A1`, `B1`, `C1`), aparato y de dónde llegó. Los eventos de los botones
  ya existen (`data-evento`, `src/components/secciones/landing/Medicion.tsx`) y se llevan a todas las páginas, no
  solo a las versiones.
- **Visitas que siempre se graban:** las que llegan al pago o tocan WhatsApp se marcan como importantes
  (`clarity("upgrade", …)`), para que Clarity no las deje fuera.
- **Conector oficial de Clarity para Claude** (opcional): sirve para sus totales, con su límite de 10 consultas al
  día.

## 3. El medidor propio

### Qué anota (sin datos personales)

| Momento | Qué se guarda |
|---|---|
| Al abrir una página | Página, versión, aparato (celular, tableta o computadora por el ancho), de dónde llegó (Google, anuncio de Meta, TikTok o Google, chat de IA, directo), estado del país (de Cloudflare) y qué tan rápido cargó |
| Cada clic o toque | El elemento con su nombre del Mapa (`A1-P2.4`) o su `data-evento`, la parte de la página (`data-seccion`) y dónde cayó el clic dentro de esa parte, para pintar el mapa de calor |
| Clics que delatan un problema | Clics de enojo (3 o más seguidos en el mismo lugar) y clics en cosas que no son botón ni enlace (por ejemplo, una foto que la gente cree que se abre) |
| Al salir de la página | Hasta dónde bajó, qué partes vio y cuántos segundos estuvo en cada una |
| Camino de compra | Vio el precio, eligió tamaño, escribió su medida, abrió la tabla, añadió al carrito, fue a pagar, pagó, tocó WhatsApp, dejó su correo, mandó un mensaje |

**Nunca se guarda:** la IP, el nombre, el teléfono, el correo, lo que la persona escribe, el número de pedido ni la
ciudad exacta. Cada visita lleva un número al azar que no dice quién es. Es el mismo que usa el reparto A/B para que
la persona siempre vea la misma versión. El pedido guarda ese número para saber de qué versión vino la venta.

Las ventas que se cierran por WhatsApp se unen después con el CRM (paso 7). Mientras tanto, cuenta el toque a
WhatsApp, que es lo que hoy decide las pruebas junto con elegir tamaño, abrir la tabla y añadir al carrito.

### Dónde vive

1. **Recoger:** la página manda las anotaciones a su propia dirección (`/m`), que atiende el mismo Worker de la página
   (`cloudflare/worker.js`, como hoy los videos). No pasa por el administrador ni por la base de la tienda.
2. **Guardar el detalle:** en Workers Analytics Engine. Guarda **3 meses** de cada clic y cada visita.
3. **Guardar la historia:** cada noche, un resumen del día (por página, versión, aparato, elemento y origen) pasa a
   una base aparte (D1 `medicion`), que se guarda **sin fecha límite**. Así se puede comparar una temporada de lluvias
   con la del año siguiente.
4. **Freno:**
   - solo se aceptan anotaciones que vienen de la página;
   - cada envío tiene un tamaño máximo y cada visita un límite de anotaciones;
   - se descartan los robots conocidos y los navegadores automáticos.

   Así nadie puede llenar el medidor de datos falsos ni gastar el plan.

### El mapa de calor en el editor

Una pestaña nueva en el editor de esta Mac (junto a la del Mapa). Elige página, versión, aparato y fechas, y muestra:

- la página con el calor encima de cada elemento y el número de clics de cada uno;
- franjas de desplazamiento: qué parte de la gente llega a cada parte y cuánto tiempo se queda;
- los clics de enojo y los clics en cosas que no se abren;
- A, B y C lado a lado.

## 4. La conexión con Claude

Un **conector propio**, que también vive en Cloudflare:

- **Solo lee:** no puede cambiar nada de la página ni de los datos.
- **Con candado:** solo entra la cuenta del dueño (Cloudflare Access).
- **Dónde se usa:** se agrega una vez en Claude (app de escritorio y claude.ai) y sirve en cualquier chat.

Preguntas que contesta:

| Pregunta | Ejemplo |
|---|---|
| Resumen | «¿Cómo fue la semana?» Visitas, interacción útil, WhatsApp, carrito, pago y compras por versión y aparato |
| Quién gana | «¿Ya hay ganador entre A, B y C?» Con qué tan seguro es el resultado y cuántas visitas faltan |
| Camino de compra | «¿Dónde se pierde la gente en la ficha de B en celular?» |
| Clics por elemento | «¿Qué botón de la portada de C recibe más toques?» Con el nombre del Mapa |
| Desplazamiento | «¿Cuánta gente llega a la tabla de comparación en A?» |
| Problemas | «¿Dónde hay clics de enojo o toques en cosas que no se abren?» |
| De dónde llegan | «¿Los que vienen de chats de IA compran más que los de anuncios?» |
| Velocidad | «¿Alguna versión carga lento en celular?» |
| Grabaciones | Claude dice qué filtro usar en Clarity para ver las visitas que explican un número |

Opcional, cuando el dueño quiera: un resumen semanal automático de CRO que llegue solo.

## 5. Pasos

| Paso | Qué | Cuándo | Qué necesita del dueño |
|---|---|---|---|
| 1 | Clarity en la página nueva: ocultado, etiquetas por versión y eventos en todas las páginas. Se revisa con una visita de prueba grabada | Antes de publicar | Acceso al proyecto de Clarity (estaba pendiente) |
| 2 | Medidor recogiendo: código en la página, dirección `/m` con su freno, Analytics Engine, resumen de cada noche en D1 y número de visita en el pedido. Se prueba con ataques en una copia aparte, igual que el 11-dic | Antes de publicar | Su OK para crear el almacén y la base D1 `medicion` en la cuenta de Cloudflare |
| 3 | Mapa de calor en el editor | Antes o justo después de publicar (los datos llegan con las visitas) | — |
| 4 | Conector para Claude | En cuanto haya datos | Su OK para el candado de Access y agregar el conector en Claude |
| 5 | Aviso de privacidad: mencionar Clarity y el medidor | Antes de publicar | Su OK al texto |
| 6 | Opcional: resumen semanal automático y conector oficial de Clarity | Cuando el dueño quiera | Llave del conector de Clarity |

Los pasos 1, 2 y 5 se suman a la lista del día de apertura (`docs/seguridad.md` §14).

---

## Anexo técnico (para los chats de código)

- **Cliente.**
  - `Medicion.tsx` se vuelve el único punto de medición y se monta en todas las páginas: la tienda (0) y las
    versiones.
  - Los mismos eventos van a Clarity y al medidor.
  - Las anotaciones se juntan en memoria y salen con `navigator.sendBeacon` cada 10 segundos y al ocultarse la página
    (`visibilitychange` / `pagehide`).
  - Partes vistas: `IntersectionObserver` sobre `[data-seccion]`, al 50 % visible y con el tiempo sumado.
  - El elemento de cada clic se saca igual que en el Mapa (`src/lib/elementos.ts`): primero `data-evento`, luego el
    número fijo del Mapa y luego `data-seccion`.
  - Posición del clic: x e y en porcentaje dentro de la parte.
  - Velocidad: LCP, CLS e INP del navegador (`PerformanceObserver`), sin paquetes nuevos.
- **Worker.**
  - `cloudflare/worker.js` atiende `POST /m` antes de Next (como `/media/videos/*`).
  - Revisa `Origin`, `Content-Type`, tamaño (≤ 16 KB) y anotaciones por envío (≤ 50).
  - Descarta los agentes automáticos (`HeadlessChrome`, `bot`, `crawler`, `spider`) y lo que no venga del dominio.
    `request.cf.botManagement` solo existe en planes de pago de Cloudflare; si algún día se tiene, se usa también.
  - `env.MEDICION.writeDataPoint({ indexes: [version], blobs: [...], doubles: [...] })`. Hasta 20 blobs, 20 doubles y
    1 índice; un data point por anotación.
  - Responde `204` sin cuerpo.
- **Retención.**
  - Analytics Engine guarda 3 meses y muestrea con `_sample_interval`; en las consultas, sumar
    `_sample_interval`, no contar filas.
  - `triggers.crons` diario (`0 9 * * *` en UTC, las 03:00 de México) resume el día anterior con la API SQL y lo escribe en D1 `medicion`,
    con su propio binding, separado de la D1 de Payload.
- **Pedido.** Campo `visita` (texto al azar, solo el servidor lo escribe) en `pedidos`, para unir la compra con la
  versión y el origen. Sin datos del cliente en el medidor.
- **A/B.**
  - El reparto guarda la versión asignada en una cookie propia (primera parte, sin datos personales). El medidor lee
    de ahí la versión y el número de visita.
  - Quién gana: prueba de proporciones por «interacción útil» y por compra, con intervalo de confianza. La calcula
    el conector.
- **Conector.**
  - Worker aparte (`diluvium-metricas`), servidor MCP remoto con OAuth detrás de Cloudflare Access (solo la cuenta
    del dueño).
  - Herramientas de solo lectura: `resumen`, `ganador`, `embudo`, `clics`, `desplazamiento`, `problemas`, `origenes`,
    `velocidad` y `consulta` (SQL de solo lectura sobre el medidor).
  - Llave de la API SQL con permiso «Account Analytics: Read» y D1 de solo lectura, como secreto de Cloudflare.
- **Clarity.**
  - `clarity` carga con `async` solo si `location.hostname === "www.diluvium.com.mx"`.
  - `data-clarity-mask="true"` en `CarritoC/D`, pago, gracias, formularios y `/boletin/confirmar`.
  - `clarity("set", "version" | "aparato" | "origen", …)` y `clarity("upgrade", "pago" | "whatsapp")`.
- **CSP (U3).** `script-src` y `connect-src` con `https://www.clarity.ms` y `https://*.clarity.ms`. El medidor es
  del mismo dominio.
- **Pruebas antes de publicar.**
  - En una copia aparte (puerto 3200) con un dataset de prueba: revisar que ninguna anotación lleve datos
    personales, los ataques al freno y que el resumen de la noche cuadre con el detalle.
  - Una visita grabada en Clarity con el ocultado revisado (carrito, pago y formularios en negro).
