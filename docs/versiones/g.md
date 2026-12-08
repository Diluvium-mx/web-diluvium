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
- **Fondos con diseño. EN PAUSA** por decisión del dueño (8-dic-2026, ahora importan B, C, D y E; ver bitácora). G conserva sus letras. Ninguna parte de la
  portada ni de la ficha se queda en texto sobre blanco (ejemplo F: colores, negritas, un texto grande difuminado atrás
  y degradado). Propuestas en `/editor/propuestas-g-fondos` (F1 «Azul y naranja», F2 «Cielo suave», F3 «La línea
  del agua»); también con `?fondo=f1`, `f2` o `f3` en las dos direcciones de G (`src/components/g/fondosG.tsx`). Por
  ahora solo cambian la entrada, la franja de calificación, «La misma entrada…», reseñas e historia en la portada, y
  la parte de arriba, «Por qué se queda seca su casa» y «Los detalles» en la ficha. Cuando se retome, el dueño elige. Con su
  elección se aplica a todas las partes, se quita lo de las otras dos y la página de propuestas va a
  `_para-borrar/<fecha>/` con su línea en `LISTA.md`. Imagen de las opciones en `docs/version-g/fondos/`.
- Preguntarle al dueño si se quita el título chico «Reseñas».
- G cuenta 204 reseñas: revisar contra el total que muestran las demás versiones.
- El dueño decide si G pasa a secciones (administrador y editor) como las demás.
- La foto de la oficina está en `PortadaG.tsx:288` (`oficina.jpg`). Si sale el empleado joven, espera al de unos 40
  años («Web – Fotos comunes»).

## Leer
`src/components/g/config.ts` (opciones) · `docs/revision-portada-y-ficha.md` › G.

## Revisión de CRO del 8-dic-2026 (sin cambios todavía)
Celular 375 × 812 y computadora 1280 × 800, con `?entrada=sencilla` y `?selector=botones`. Capturas marcadas en
`docs/versiones/notas/g-cro-2026-12-08/` (solo en esta Mac). Esperando qué aprueba el dueño.

**Portada** (`PortadaG.tsx` salvo que diga otro)
| # | Calificación | Parte | Qué falta |
|---|---|---|---|
| I1 | Sí | Encabezado de B (`MarcoG.tsx`) | |
| I2 | No | (`MarcoG.tsx`) | Barra delgada con la oferta |
| I3 | A medias | Entrada (`NivelAgua.tsx`, `EntradaSencilla`) | Nivel: en celular el botón y las estrellas quedan fuera de la primera pantalla y el botón sale hasta que sube el agua (unos 2 s); la bajada no tiene la promesa. En compu sí cabe. Sencilla: todo a la vista, pero la foto no tiene agua |
| I4 | Sí | `Cierre`, entrada | |
| I5 | A medias | `Confianza`, `Resenas` | Todas las reseñas (dueño, 8-dic), pero dice 238 arriba y 204 en la lista, empiezan a 3.7 pantallas y ocupan 4.5 en celular; título chico «Reseñas» repetido |
| I6 | A medias | (`Historia`, `Cierre`) | Teléfono solo en el pie y sin horario |
| I7 | A medias | `ConYSin` | Falta un dato con fuente |
| I8 | Sí | `ConYSin` | |
| I9 | Sí | `Pasos` | |
| I10 | No | | Dudas con «aunque» |
| I11 | Sí | `Historia`, `Reconocimientos` | Foto de la oficina espera al empleado de unos 40 años |
| I12 | A medias | `Cierre` | Faltan las 3 a 5 preguntas |
| I13 | No | | Dónde se usa (casa, cochera, negocio) |
| I14 | A medias | `NivelAgua.tsx` | La tarjeta del resultado crece al subir el agua y la página brinca unos 150 px |
| I15 | A medias | `NivelAgua.tsx`, `Cierre`, `EntradaSencilla` | «Ver la compuerta» sin `data-evento` (`boton_portada`) |

**Ficha** (`FichaG.tsx` salvo que diga otro)
| # | Calificación | Parte | Qué falta |
|---|---|---|---|
| P1 | A medias | Galería | Sin video en la galería (está más abajo) |
| P2 | Sí | Título | El enlace de las estrellas mide 24 px de alto |
| P3 | Sí | Caja de precio | |
| P4 | A medias | `CintaMedir.tsx` | Sin «¿Cómo medir?»; en la cinta los tamaños van en letra de 12 |
| P5 | A medias | `CintaMedir.tsx` | En compu «Agregar al carrito» no se ve hasta bajar 1.4 pantallas (la columna fija es más alta que la pantalla) |
| P6 | Sí | Lista bajo el botón | La devolución va dentro del aviso de garantía |
| P7 | A medias | `BarraFijaG.tsx` | No aparece si tocan las estrellas y saltan a reseñas; no hay en compu |
| P8 | Sí | Reseñas | 4.4 pantallas en celular |
| P9 | A medias | «Todo lo que le llega en la caja» | Sin fotos |
| P10 | Sí | «Por qué se queda seca su casa» | |
| P11 | Sí | «Véala puesta en un minuto» | |
| P12 | A medias | «Los detalles» | Faltan devoluciones |
| P13 | A medias | «Preguntas frecuentes» | Faltan cómo pagar, si es seguro y cambios |
| P14 | A medias | Título | Falta «hecha en Los Mochis» |
| P15 | No | | Tapón de coladera |
| P16 | No | | Cierre «Elija su tamaño hoy» |
| P17 | A medias | `CintaMedir.tsx`, `BarraFijaG.tsx` | Falta `elige_tamano` |

El revisor de textos (`npm run textos`) no cubre G: los textos de G se revisan a mano.

## Bitácora (la más nueva arriba)
- 8-dic-2026. Regla nueva de todas las versiones (no «para poner»). En la ficha, «…ni llamar a nadie para ponerla»
  pasó a «…para colocarla». Solo ese texto, nada de diseño.
- 8-dic-2026 (Coordinación). El dueño deja el diseño de G en pausa (ahora importan B, C, D y E) y detuvo este chat
  a mitad del trabajo. Los fondos quedan como propuesta sin aplicar: `src/components/g/fondosG.tsx`, la opción
  `fondo` de `config.ts` y `/editor/propuestas-g-fondos`. Sin `?fondo=` en la dirección, G se ve igual que antes.
  Los 20 cambios de CRO tampoco se empiezan hasta que el dueño lo pida.
- 8-dic-2026. Frases (ronda general): «Hecha en Los Mochis, Sinaloa» pasó a «Hecha en México, para las casas de aquí»
  y se quitó Los Mochis del texto de la foto de la oficina (G ya no lo menciona). `npm run textos -- g1` sin errores.
  La línea propuesta para la ficha queda «Hecha en México. Ya protege a más de 2,000 familias.». Página de propuestas
  de fondos hecha (arriba).
- 8-dic-2026. Revisión de CRO de portada y ficha (arriba) y propuestas al dueño. No se cambió código.
- 8-dic-2026. Hoja creada al reordenar los chats.
