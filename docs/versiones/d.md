# Versión D · hoja del chat «Web D – Diseño»

**Qué es.** Versión basada en cómo vende andafacil.com, para el mismo cliente de 40 a 60 años.

**Direcciones.** `/v/d1` · `/v/d1/products/compuerta-anti-inundaciones` · y sus 13 páginas · editor `/editor/d`.

**Archivos.** `contenido/tema/*.d1*.json` y `src/components/secciones/d/`. E usa partes de D.

## Antes que nada: el administrador
El administrador todavía tiene las plantillas viejas de D (cargadas el 4-dic). Una bajada completa regresaría la D
vieja. Con el OK del dueño (borra lo que tengan esas páginas en el administrador; revisar antes las que no son
`index.d1`): `npm run admin:generar`, la migración y
`npm run admin:agregar-plantillas -- --reemplazar=index.d1,product.d1,blog.d1,collection.d1,page.contact.d1,page.nosotros.d1,product.d1.funda,product.d1.medida-especial,product.d1.mini-compuerta,product.d1.plastilina,product.d1.tapon-inflable,product.d1.tira` (lista de la nota vieja; revisar si `article.d1` también va).
Después `npm run admin:exportar -- --version d1` debe dar los mismos archivos. Avisar a Coordinación cuando quede.

## Primero: CRO
Revisar contra `docs/cro.md`. En la revisión del 7-dic la portada salió «Regular (es una ficha chica, sin historia)»
y la ficha «Regular» (`docs/revision-portada-y-ficha.md` › D).

## Pendientes
- **Administrador:** las plantillas de D cambiaron el 8-dic (rediseño completo de `index.d1` y `product.d1`). Hay que
  recargarlas con el OK del dueño antes de cualquier bajada completa (ver arriba).
- **Mapa:** las secciones nuevas reciben su número cuando se abre la pestaña Mapa del editor (`/editor`).
- **Horario de WhatsApp** en «Hable con una persona» («Lunes a viernes de 9 a 6. Sábado de 9 a 1.»): confirmarlo con el dueño.
- **Piezas que ya no usa ninguna plantilla** (su código sigue en `d/`): d-pila, d-beneficios, d-pagos, d-problema,
  d-resultado, d-pasos, d-usos, d-confianza, d-asistente, d-medir. Moverlas a `_para-borrar/` cuando el dueño apruebe
  la D nueva. d-especificaciones sigue en otras fichas de D y d-premios en Nosotros.
- Confirmar con el dueño su OK final a la propuesta de D del 7-dic (nota vieja).
- La raya amarilla de arriba del pie se dejó a propósito (separa el cierre del pie).

## Leer
`docs/administrador.md` › Todas las páginas de C1 y D1 · `docs/estudio-andafacil.md` · `docs/version-d/` ·
`docs/contexto-chat-version-d.md` (solo en esta Mac) · nota vieja `docs/versiones/notas/version-d-propuesta-2026-12-07.md`.

## Bitácora (la más nueva arriba)
- 8-dic-2026. Fotos del empleado de 40 años aprobadas por el dueño. G22 en Contacto (`page.contact.d1`, primera sección;
  sale en lugar de la foto del equipo) y G21 con lentes en Nosotros (`page.nosotros.d1`, sección 6). Esa sección de
  Nosotros pasa a fondo «marino»: con «gris» su texto blanco quedaba sobre azul claro y no se leía.
- 8-dic-2026. Menú de `index.d1` y `product.d1` (`help_image`) con el empleado de 40 años G24 B (con lentes), aprobado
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
