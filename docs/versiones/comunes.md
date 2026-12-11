# Fotos comunes · hoja del chat «Web – Fotos comunes»

> **Letras nuevas (dueño, 9-dic-2026).** Solo A, B y C van a las pruebas; F, G y H están en pausa. Lo escrito antes
> del 9-dic-2026 usa las letras viejas: B = hoy F, C = hoy A, D = hoy B, E = hoy C, F = hoy G, G = hoy H. Las rutas de
> plantillas ya usan la letra nueva. Tabla en `docs/sesiones.md` › Las versiones.

Fotos que salen en varias versiones. Este chat solo hace, retoca o elige fotos (skill `fotos-arcads`) y nunca toca
la página: cuando el dueño aprueba una, le pasa a cada chat de diseño la ruta, el lugar en el Mapa y el texto
alternativo, y cada uno la pone en su versión. Catálogo: `docs/imagenes/catalogos/comunes.md`.

## Pendientes
1. **Empleado de unos 40 años** (regla del dueño, 8-dic). El muchacho joven de rizos se ve demasiado joven.
   - **G22 Contacto (4:3)**. Va en `page.contact.{f1,a1,b1,c1}.json` › `/secciones[0]/ajustes/image` (Mapa B1 5,
     C1 5, D1 8, E1 7), marco 4:3 recortado (`landing/TituloPagina.tsx`). Las dos tomas anteriores se descartaron
     por la edad.
   - **G21 Nosotros (16:9)**. Está puesta (`public/media/arcads/aprobadas/g21-nosotros-empleado-escritorio.webp`)
     en `page.nosotros.{b1,c1,d1,e1}.json` › `/secciones[5]/ajustes/image`, pero sale el joven. Preguntarle al dueño
     si se rehace.
   - **Pregunta abierta (del chat viejo «Web 6», la pasó Coordinación el 8-dic):** mientras llega la foto nueva, ¿qué va
     en Nosotros? Dejar la G21 de hoy (profesional, pero sale el joven) o regresar la foto vieja de la oficina (el dueño
     la había pedido quitar porque no se veía profesional). **Decidido (dueño, 8-dic): se queda la G21 de hoy** hasta
     que haya foto nueva aprobada. Avisado a Coordinación.
   - **G24, el recorte del empleado** (`c1-ayuda-empleado-celular-sin-fondo.png`, «te atiende una persona») sale en 10
     archivos: `index.a1`, `index.b1`, `index.c1`, `product.b1` y 6 fichas `product.a1.*`. **Encargo del dueño (8-dic,
     por Coordinación):** 2 o 3 propuestas de cómo se vería a sus 40 años, persona nueva, mismo papel (atiende por
     WhatsApp), polo y colores de la marca. Se va a ver más grande (C, D y E ya lo agrandan): buena resolución y recorte
     limpio. Va primero; el elegido se usa en G22 y G21. Al elegir: ruta y texto alternativo a C
     (`local_08360faa-…`), D (`local_dcbdd5a1-…`) y E (`local_95a44ec4-…`), y aviso a Coordinación con los archivos.
   - La foto de la oficina de G (`src/components/g/PortadaG.tsx:288`), revisar si sale el joven.
   - Lo que sirvió: la oficina de G21 como fondo; borrar el logo del polo que dibuja Arcads y pegar el logo real
     (`public/media/files/Logo_HD_bueno_…png`). Las fotos de referencia con la cara nunca van a git.
2. **Foto del artículo «Kit de evacuación rápida»** (sale en el blog de cada versión). Revisar con el dueño si se
   cambia (en el catálogo viejo, G12 mochila de emergencia).
3. **Sin foto real**: X1 (cinta de medir de 60 cm) y F-nueva1 (cochera ancha con poste). Pedirle al dueño una foto
   con el celular o quitarlas.
5. **P1-P4, fotos del problema para C** (pedido de «Web A – Diseño», 8-dic). 4 fotos horizontales 16:9 (1920x1072, como g10 y g11; cambio de C, 8-dic) de daños
   después de una inundación en una casa o calle de clase media: marca de lodo en la pared, sala mojada, muebles
   arruinados, calle con agua. Sin compuerta, sin personas (solo manos o pies) y sin lluvia. Van en
   `index.a1` › `c_problema_portada` (Mapa A1-I3 #414, carrusel) y en `page.nosotros.a1` › `c_titulo_nosotros_c1`
   (A1-N1 #4). Primero la lista con captura marcada para el OK del dueño. Ya aprobadas, ruta y texto alternativo a C.
4. **Fotos de reserva**: B3, B5, D2 y B6 (B6 enseña el número de una casa: no se usa así).

## Leer
`docs/imagenes/guia-arcads.md` · `docs/imagenes/catalogo.md` (historial) · notas viejas en `docs/versiones/notas/`
(`empleado-oficina-g21-g22-2026-12-08.md`, `fotos-tipos-a-poner-2026-12-07.md`, `traspaso-fotos-arcads-2026-12-04.md`,
`imagenes-arcads.md`).

## Bitácora (la más nueva arriba)
- 8-dic-2026. El dueño aprobó G22 y G21 con el señor de lentes (`aprobadas/g22-contacto-empleado-lentes-telefono.webp`, `g21-nosotros-empleado-lentes-escritorio.webp`). Pidió que en C sea el de lentes en todos lados (avisado a C). Rutas mandadas a B, C, D y E. La G21 vieja sigue en aprobadas hasta que todas cambien la ruta.
- 8-dic-2026. El dueño aprobó G24-B (con lentes) y G24-C, recortes limpiados a mano (`aprobadas/g24-empleado-40-*`). G25 se queda como está (dueño). A2 y las v1 a `arcads-sin-usar`. Siguen G22 y G21 con el señor elegido, y P1-P4 para C.
- 8-dic-2026. Encargo nuevo (por Coordinación): propuestas de G24 a los 40 años. Captura nueva del recorte (más
  grande en el celular) en `docs/imagenes/hojas/comunes-2026-12-08/lista-g24-recorte.jpg`. Plan enseñado al dueño:
  tanda 1 G24 (3 señores) y G25 (2); tanda 2 G22 y G21 con el señor elegido. El recorte se hará en la Mac (Vision de
  macOS), sin herramientas de Arcads que cobren. Espera su OK. En Nosotros se queda la G21 de hoy (dueño, 8-dic).
- 8-dic-2026. Lista enseñada al dueño con capturas marcadas (`docs/imagenes/hojas/comunes-2026-12-08/`): G22
  Contacto, G21 Nosotros, G24 recorte del empleado, G25 portada del kit, X1, F-nueva1 y la reserva. Espera su OK.
  La foto de la oficina de G (`PortadaG.tsx`) es la foto real del equipo: no sale el muchacho de Arcads, se queda.
  Plan propuesto: primero G22 con 3 señores distintos de unos 45; el que elija el dueño se usa en G21 y G24.
- 8-dic-2026. Hoja creada al reordenar los chats.

- **8-dic** P1-P4 (A1-I3 #414 y A1-N1 #4): dos intentos cada una, las dos veces NO PASA en la revisión (el segundo con textura de escamas de IA en toda la foto). Se paró por la regla de dos fallas; falta que el dueño decida.
- **8-dic** P1-P4: el dueño eligió fotos reales de su carpeta (R06, R17 en lugar de R34, R42, R05). Recortadas a 16:9 (1920x1072), números de casa de R06 tapados a mano. Guardadas en `aprobadas/p1…p4-c-*-real.webp`, rutas y textos mandados a C y a Coordinación.
- **8-dic** El dueño confirmó que R17 y R05 son suyas: P2 y P4 se quedan.
- **10-dic** Dibujos de los pasos de C: 6 hechos, pasaron D1-B, D1-C y D3-C. El dueño aprobó D1-B (guardado en `aprobadas/d1b-c-medir-ancho-dibujo.webp`) y pidió rehacer D3-C con una persona terminando de colocar la compuerta del lado derecho, la compuerta del tamaño de la de hoy y sin caja.
- **11-dic** Categorías de la portada (A, B y C): el dueño aprobó la lista. E1 pasó al segundo intento (zona retocada pegada sobre la foto real) y M2 es un cuadro real del video 45c60d93; los dos aprobados. N1 falló dos veces (agua de IA) y espera decisión del dueño. Falta M1.
- **11-dic** M1 (amplia sin compuerta) aprobada, retoque del cuadro real M2. Quedan E1, E2, M1, M2 y N2; falta N1.
- **11-dic** N1 (Mini sin compuerta) aprobada: cuadro real del video 97ace9cb en lugar de IA. Las seis fotos de categorías quedan aprobadas.
- **11-dic** Categorías, solo fotos reales (el dueño notó que G20b era Mini): E1 y E2 nuevas, cuadros reales de e0b1071e y 1a729650. Filtraciones se queda como estaba (N2b descartada).
