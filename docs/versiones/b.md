# Versión B · hoja del chat «Web B – Diseño»

> **Letras nuevas (dueño, 9-dic-2026).** Es una de las 3 versiones de las pruebas en vivo (A, B y C). Esta versión antes se llamaba **D**. Lo escrito en esta hoja
> antes del 9-dic-2026 usa las letras viejas: B = hoy F, C = hoy A, D = hoy B, E = hoy C, F = hoy G, G = hoy H, y
> la «A» de antes (la tienda de hoy) es la 0. Tabla completa en `docs/sesiones.md` › Las versiones.

**Qué es.** Versión basada en cómo vende andafacil.com, para el mismo cliente de 40 a 60 años.

**Direcciones.** `/v/b1` · `/v/b1/products/compuerta-anti-inundaciones` · y sus 13 páginas · editor `/editor/b`.

**Archivos.** `contenido/tema/*.b1*.json` y `src/components/secciones/d/`. C usa partes de B.

## El administrador
Al día desde el 8-dic-2026: las 13 plantillas de D se recargaron con el OK del dueño y
`npm run admin:exportar -- --version d1` da los mismos archivos. Si se cambia un archivo de D que nadie editó en el
administrador: `npm run admin:agregar-plantillas -- --reemplazar=<plantilla>` y comprobar con esa bajada (en otra
carpeta con `--en`).

## Primero: CRO
Revisar contra `docs/cro.md`. En la revisión del 7-dic la portada salió «Regular (es una ficha chica, sin historia)»
y la ficha «Regular» (`docs/revision-portada-y-ficha.md` › D).

## Pendientes
- **Mapa:** las secciones nuevas reciben su número cuando se abre la pestaña Mapa del editor (`/editor`).
- **Piezas que ya no usa ninguna plantilla** (su código sigue en `d/`): d-pila, d-beneficios, d-pagos, d-problema,
  d-resultado, d-pasos, d-usos, d-confianza, d-asistente, d-medir. Moverlas a `_para-borrar/` cuando el dueño apruebe
  la D nueva. d-especificaciones sigue en otras fichas de D y d-premios en Nosotros.
- Confirmar con el dueño su OK final a la propuesta de D del 7-dic (nota vieja).
- La raya amarilla de arriba del pie se dejó a propósito (separa el cierre del pie).

## Leer
`docs/administrador.md` › Todas las páginas de C1 y D1 · `docs/estudio-andafacil.md` · `docs/version-b/` ·
`docs/contexto-chat-version-d.md` (solo en esta Mac) · nota vieja `docs/versiones/notas/version-d-propuesta-2026-12-07.md`.

## Bitácora (la más nueva arriba)
- **9-dic-2026, revisión de ventas del 8-dic aplicada (aprobada por el dueño).** El botón flotante «¿Dudas? Escríbanos» sale en la portada hasta pasar la primera pantalla (tapaba «Envío gratis»; `hide_until_scroll` en index.b1, BarraDCliente sabe si la página tiene caja de compra). Arriba en el celular, el WhatsApp va con su ícono junto al carrito. «¿Cómo medir?» quedó bajo la pregunta de los tamaños (`measure_text` en d-ficha). Mensajes de WhatsApp: el de «Le ayudamos a medir» pregunta por medir la puerta, el flotante de la ficha es una duda general y el del menú «Le decimos cuál» tiene su propio mensaje para elegir el tamaño (`help_message` en d-encabezado). Ficha más corta (13.3 pantallas, antes 14.2): «Lo que ve es lo que paga» es una sola tarjeta con los meses en un renglón, y las dudas bajaron de 12 a 8 (se juntaron instalación, devolución, meses y cochera con sus parecidas). Reseñas sin la cifra exacta: «más de 200 reseñas» solo si hay 200 o más; con menos, solo las estrellas. La garantía de 1 año para devolver coincide con la tienda en vivo y se quedó igual.
- 8-dic-2026. Línea de tiempo (B1-I6): el dueño confirmó que no se envía en sábado (así ya funcionaba). Aviso de día
  festivo aprobado.
- 8-dic-2026. Línea de tiempo (B1-I6): los 3 a 5 días cuentan desde que sale (dueño). Los días festivos de México (Ley
  Federal del Trabajo, art. 74) no se saltan; si uno cae el día que sale o mientras va en camino, ese paso lleva el
  aviso «El viernes 25 es día festivo. Puede haber un pequeño retraso.» Solo sale en esas fechas.
- 8-dic-2026. Línea de tiempo (B1-I6): decisión del dueño, cada quien ve las fechas con la hora de su propia ciudad
  (la de su teléfono o computadora, no la de Los Mochis) y el corte para que salga hoy es a las 5:30 PM de esa hora.
- 8-dic-2026. «Cómo le acompañamos» (B1-I6) con fechas, propuesta B elegida por el dueño. Cada paso lleva su fecha,
  sacada de la hora de quien visita (`d/FechasAcompanaD.tsx`), arriba la tira «Pídala en las próximas … y sale hoy» y
  sin textos debajo. El cuarto paso es «Lista para la próxima lluvia». Supuestos hasta que el dueño conteste: envío de
  lunes a viernes, corte a las 2:00 PM, llega de 3 a 5 días hábiles desde que sale y sin días festivos. Los pasos ya no
  tienen «Cuándo» ni «Texto» en el administrador (esquema y tipos generados de nuevo). Propuestas movidas a
  `_para-borrar/2026-12-08/`.
- 8-dic-2026. Contacto. La duda de la tienda física lleva el horario en dos renglones completos. En el celular las
  respuestas de DudasD van a 17 px con menos margen, para que no se corte.
- 8-dic-2026. Portada. Promesas sin sus 4 renglones (Mapa 493, 496, 499, 502); solo ícono y título. El botón «i» de la
  fuente (524) es chico, del alto de «Total promedio por casa». Mercado Libre y Amazon sin renglón, el nombre grande.
  «Hable con una persona» con la foto G22 (fuera `oficina.jpg`), sin la frase «¿Tiene una duda? Le contesta… no un
  robot.» y con el horario en dos renglones completos. Reglas avisadas a Coordinación. Esperan respuesta del dueño la
  línea de tiempo con fechas (I6) y el cambio de íconos por fotos o videos en «Funciona aunque…» (I7).
- 8-dic-2026. Sin emojis (regla del dueño): «Reconocimientos y premios» en Nosotros ya no lleva 🏆. Recargada en el
  administrador.
- 8-dic-2026. Regla del dueño «el botón responde a lo que va antes». «¿No está su duda?» lleva «Escríbala por
  WhatsApp», sin el renglón de en medio, en las dudas de 5 páginas. En DudasD ese renglón y, en D, el del blog solo
  salen si la plantilla los trae. Ficha «¿Dudas con su medida?» lleva «Le ayudamos a medir por WhatsApp». Repuestos
  «¿Aún no tiene la compuerta?» llevan «Pídala aquí». Recibo «Vea cómo dejarla afuera». Asesor «Escríbanos su duda por
  WhatsApp». Menú «Le decimos cuál por WhatsApp». Las 10 plantillas recargadas en el administrador; la bajada de d1
  sale idéntica.
- 8-dic-2026. Con el OK del dueño, las 13 plantillas de D recargadas en el administrador. Antes se revisó que nadie
  las hubiera editado ahí (solo diferían en cambios nuevos de los archivos). La bajada de d1 sale idéntica.
- 8-dic-2026. Fotos del empleado de 40 años aprobadas por el dueño. G22 en Contacto (`page.contact.b1`, primera sección;
  sale en lugar de la foto del equipo) y G21 con lentes en Nosotros (`page.nosotros.b1`, sección 6). Esa sección de
  Nosotros pasa a fondo «marino»: con «gris» su texto blanco quedaba sobre azul claro y no se leía.
- 8-dic-2026. Menú de `index.b1` y `product.b1` (`help_image`) con el empleado de 40 años G24 B (con lentes), aprobado
  por el dueño. Sale en lugar del recorte del empleado joven.
- 8-dic-2026. **Rediseño completo de D**, distinto de C (pedido del dueño). Portada: portada; promesas; «recibo» de lo
  que se lleva una inundación (157 mil pesos, fuente AMIS detrás de una «i»); todas las reseñas, 3 cortas que se abren
  ahí mismo de 10 en 10; «Cómo le acompañamos» con la foto de Luis (Frame_719) y 5 pasos; «Funciona aunque…»; por qué
  confiar (números, Shark Tank, Mercado Libre y Amazon, premios contraídos); «Hable con una persona» (foto del equipo
  `oficina.jpg`); cierre con el calendario de lluvias. Ficha: galería y precio; «Lo que ve es lo que paga»; ayudante de
  tamaño (pregunta si ya midió y dice qué tamaño le queda); «Qué trae la caja» en una foto numerada; «Lo que la hace
  fuerte» con números grandes; «Así se pone»; todas las reseñas; las 12 dudas; «Complete su protección» con el tapón.
  Piezas nuevas en `d/PortadaPartesD.tsx`, `d/FichaPartesD.tsx`, `d/TamanoDCliente.tsx`, `d/ResenasCortasDCliente.tsx`;
  cambios en ResenasD (modo `compact`), CierreD (`months`), comun (íconos) y PortadaD (sin raya blanca entre fotos).
  Capturas en `comparaciones/d-rediseno-2026-12-08/`.
- 8-dic-2026. El dueño eligió la propuesta B «Agua», sin palabras en el fondo y con más detalles. Letras Bricolage
  Grotesque (títulos) y Atkinson Hyperlegible Next (texto) en `d/letras.ts`, puestas en cada pieza de D con
  `d/DisenoD.tsx` (registro) y en el carrito. Fondos en `d/fondos.tsx`, sin tocar plantillas: «blanco» se pinta
  «claro» (degradado, manchas de luz, puntos), «gris» se pinta «ola» (ola arriba, rayas de agua, burbujas) y «marino»
  se pinta «profundo». Las piezas compartidas de cd/ dentro de D toman el fondo desde afuera; en C y E no cambian.
  Portada: las dos fotos unidas de orilla a orilla en el celular y más altas, «Sin Diluvium» en lugar de «Sin
  compuerta», y Shark Tank abajo de «1 año de garantía». Propuestas movidas a `_para-borrar/2026-12-08/`.
- 8-dic-2026. Cambios generales del dueño. Menú (Mapa 26) con aire, ícono alineado y sin cortes feos en 375 y 320; foto
  del empleado más grande y el menú cabe en una pantalla de 375×812. Frases quitadas («hecha en Los Mochis», «vista
  en…»); Los Mochis queda solo en la dirección de Contacto y en la pregunta de recoger en oficina. Tres propuestas de
  letras y fondos en `/editor/propuestas-d-fondos` (A Red Hat, B Bricolage con Atkinson, C Roboto Slab con Source Sans).
  Los fondos nuevos viven en `d/fondos.tsx` y solo salen si la plantilla los pide: hoy D se ve igual que antes.
- 8-dic-2026. Hoja creada al reordenar los chats.
