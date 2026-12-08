# Versión G · hoja del chat «Web G – Diseño»

**Qué es.** Prueba fija de un acomodo nuevo de la portada y la ficha de la compuerta, con las letras y colores de la
tienda. **Es código fijo**: no está en el administrador ni en el editor ni tiene Mapa. Toma el encabezado y el pie de
B (`MarcoG` usa `plantilla("portada.b1")`).

**Direcciones.** `/v/g1` (también `/v/g1?entrada=sencilla`, sin el nivel del agua) ·
`/v/g1/products/compuerta-anti-inundaciones` (también `?selector=botones`, botones en vez de la cinta).

**Archivos.** `src/components/g/` (`PortadaG.tsx`, `FichaG.tsx`, `datosG.ts`, `config.ts`, `g.css`…).

## Primero: CRO
Revisar contra `docs/cro.md`. En la revisión del 7-dic la portada salió «Regular (casi bien)» y la ficha «Bien»
(`docs/revision-portada-y-ficha.md` › G). Como no hay Mapa, cada punto se nombra con la parte y el archivo.

## Pendientes
- Preguntarle al dueño si se quita el título chico «Reseñas».
- G cuenta 204 reseñas: revisar contra el total que muestran las demás versiones.
- El dueño decide si G pasa a secciones (administrador y editor) como las demás.
- La foto de la oficina está en `PortadaG.tsx:288` (`oficina.jpg`). Si sale el empleado joven, espera al de unos 40
  años («Web – Fotos comunes»).

## Leer
`src/components/g/config.ts` (opciones) · `docs/revision-portada-y-ficha.md` › G.

## Bitácora (la más nueva arriba)
- 8-dic-2026. Hoja creada al reordenar los chats.
