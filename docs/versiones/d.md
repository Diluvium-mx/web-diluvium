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
- **Letras y fondos (8-dic):** el dueño elige A, B o C en `/editor/propuestas-d-fondos` (capturas en
  `comparaciones/fondos-d-2026-12-08/`). Con su elección: poner las letras en un contenedor solo de D (cada pieza de
  `d/registro.tsx` y el carrito, que sale fuera), los fondos en todas las partes de portada y ficha (`fondo` y
  `palabra_fondo` en las plantillas; la llave nueva va en `herramientas/esquema-secciones.py`, `npm run admin:esquema` y
  `npm run admin:generar`), una opción apagada de fábrica en la pieza compartida de premios, quitar las otras dos
  opciones de `letras.ts` y `fondos.tsx`, y mover la carpeta de propuestas a `_para-borrar/`.
- **Administrador:** las plantillas de D cambiaron el 8-dic (textos). Hay que recargarlas con el OK del dueño antes de
  cualquier bajada completa (ver arriba).
- Confirmar con el dueño su OK final a la propuesta de D del 7-dic (nota vieja).
- El recorte del empleado joven sale en `index.d1` y en `product.d1` (`help_image`). Se cambia cuando «Web – Fotos
  comunes» tenga al empleado de unos 40 años. La foto de Contacto es Mapa D1 8.
- La raya amarilla de arriba del pie se dejó a propósito (separa el cierre del pie).

## Leer
`docs/administrador.md` › Todas las páginas de C1 y D1 · `docs/estudio-andafacil.md` · `docs/version-d/` ·
`docs/contexto-chat-version-d.md` (solo en esta Mac) · nota vieja `docs/versiones/notas/version-d-propuesta-2026-12-07.md`.

## Bitácora (la más nueva arriba)
- 8-dic-2026. Cambios generales del dueño. Menú (Mapa 26) con aire, ícono alineado y sin cortes feos en 375 y 320; foto
  del empleado más grande y el menú cabe en una pantalla de 375×812. Frases quitadas («hecha en Los Mochis», «vista
  en…»); Los Mochis queda solo en la dirección de Contacto y en la pregunta de recoger en oficina. Tres propuestas de
  letras y fondos en `/editor/propuestas-d-fondos` (A Red Hat, B Bricolage con Atkinson, C Roboto Slab con Source Sans).
  Los fondos nuevos viven en `d/fondos.tsx` y solo salen si la plantilla los pide: hoy D se ve igual que antes.
- 8-dic-2026. Hoja creada al reordenar los chats.
