# Fotos comunes · hoja del chat «Web – Fotos comunes»

Fotos que salen en varias versiones. Este chat solo hace, retoca o elige fotos (skill `fotos-arcads`) y nunca toca
la página: cuando el dueño aprueba una, le pasa a cada chat de diseño la ruta, el lugar en el Mapa y el texto
alternativo, y cada uno la pone en su versión. Catálogo: `docs/imagenes/catalogos/comunes.md`.

## Pendientes
1. **Empleado de unos 40 años** (regla del dueño, 8-dic). El muchacho joven de rizos se ve demasiado joven.
   - **G22 Contacto (4:3)**. Va en `page.contact.{b1,c1,d1,e1}.json` › `/secciones[0]/ajustes/image` (Mapa B1 5,
     C1 5, D1 8, E1 7), marco 4:3 recortado (`landing/TituloPagina.tsx`). Las dos tomas anteriores se descartaron
     por la edad.
   - **G21 Nosotros (16:9)**. Está puesta (`public/media/arcads/aprobadas/g21-nosotros-empleado-escritorio.webp`)
     en `page.nosotros.{b1,c1,d1,e1}.json` › `/secciones[5]/ajustes/image`, pero sale el joven. Preguntarle al dueño
     si se rehace.
   - **El recorte del empleado** (`c1-ayuda-empleado-celular-sin-fondo.png`, «te atiende una persona») sale en 10
     archivos: `index.c1`, `index.d1`, `index.e1`, `product.d1` y 6 fichas `product.c1.*`.
   - La foto de la oficina de G (`src/components/g/PortadaG.tsx:288`), revisar si sale el joven.
   - Lo que sirvió: la oficina de G21 como fondo; borrar el logo del polo que dibuja Arcads y pegar el logo real
     (`public/media/files/Logo_HD_bueno_…png`). Las fotos de referencia con la cara nunca van a git.
2. **Foto del artículo «Kit de evacuación rápida»** (sale en el blog de cada versión). Revisar con el dueño si se
   cambia (en el catálogo viejo, G12 mochila de emergencia).
3. **Sin foto real**: X1 (cinta de medir de 60 cm) y F-nueva1 (cochera ancha con poste). Pedirle al dueño una foto
   con el celular o quitarlas.
4. **Fotos de reserva**: B3, B5, D2 y B6 (B6 enseña el número de una casa: no se usa así).

## Leer
`docs/imagenes/guia-arcads.md` · `docs/imagenes/catalogo.md` (historial) · notas viejas en `docs/versiones/notas/`
(`empleado-oficina-g21-g22-2026-12-08.md`, `fotos-tipos-a-poner-2026-12-07.md`, `traspaso-fotos-arcads-2026-12-04.md`,
`imagenes-arcads.md`).

## Bitácora (la más nueva arriba)
- 8-dic-2026. Hoja creada al reordenar los chats.
