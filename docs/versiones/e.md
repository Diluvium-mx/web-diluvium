# Versión E · hoja del chat «Web E – Diseño»

**Qué es.** La investigación de portada contra ficha puesta en práctica (`docs/investigacion-portada-y-producto.md`):
la portada cuenta la historia y la ficha ayuda a decidir. Aspecto de D, se le habla de usted, cada parte lleva solo
su título.

**Direcciones.** `/v/e1` · `/v/e1/products/compuerta-anti-inundaciones` · y sus 13 páginas · editor `/editor/e`.

**Archivos.** `contenido/tema/*.e1*.json` y `src/components/secciones/e/`. E usa partes de B, C (`ListaResenasC`), D y
`cd/`: si cambia una, con una opción nueva que deje igual a las demás versiones.

## Primero: CRO
Revisar contra `docs/cro.md`. En la revisión del 7-dic la portada y la ficha salieron «Bien»
(`docs/revision-portada-y-ficha.md` › E). Es la que más se acerca a la lista: revisar qué falta todavía.

## Pendientes
- Preguntarle al dueño si los 6 premios de la portada deben verse más cortos en el celular.
- Tapón (E1-P8) sin cambio: espera el precio del paquete compuerta y tapón.
- Garantía y bonos: espera la palabra del dueño (hoy 1 año, sin bonos).
- El recorte del empleado joven sale en `index.e1` (menú y FundadorE, ya más grande). La foto de Contacto es Mapa E1 7.
  Esperan al empleado de unos 40 años («Web – Fotos comunes» pasa la dirección).
- La propuesta 7 de la revisión de CRO (poner Los Mochis en el texto del fundador) se retira: el dueño pide mencionarlo lo
  menos posible.

## Decisiones del dueño que no se regresan
- Letras y estilo (8-dic): Plus Jakarta Sans en títulos y Public Sans en texto, colores azul marino y acero, degradado
  en cada parte y nunca palabras grandes atrás (eso es solo de F). Estilo «Corte diagonal»: cada parte entra con un corte,
  una hacia un lado y la siguiente al revés; cada título lleva una palabra en azul subrayada (==así==).
  (`e/letras.ts`, `e/DisenoE.tsx`, `e/fondos-e.css`; envuelve cada pieza desde `e/registro.tsx`.)
- Ficha (8-dic): lo que trae la caja va cerrado bajo la pregunta «¿Qué trae la compuerta anti-inundaciones?» y se abre
  ahí mismo.
- `shark_text` «Así como lo vio en Shark Tank México» en `index.e1` y `product.e1`.
- La reseña de 1 estrella no se muestra (pieza `hidden_review`); las barras y el total siguen contando las publicadas.
- Reseñas de la portada: abre con 3 y «Ver las {n} reseñas» sigue ahí mismo de 10 en 10.
- Portada sin productos (7-dic): después de reseñas siguen premios y fundador. Desde el 8-dic sin flechas de paso entre
  partes (se quitó también «¿Y quién está detrás de Diluvium?»).
- Nunca «sin obra(s)», «hecha en Los Mochis» ni «vista en…». Los Mochis solo en la dirección y en recoger en tienda
  (hoy 3 veces).

## Leer
`docs/administrador.md` › Versión E1 · `docs/investigacion-portada-y-producto.md` · nota vieja
`docs/versiones/notas/version-e-entrega-2026-12-01.md`.

## Bitácora (la más nueva arriba)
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
