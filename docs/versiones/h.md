# Versión H · hoja del chat «Web H – Diseño»

> **Letras nuevas (dueño, 9-dic-2026).** **En pausa:** no se trabaja hasta que el dueño la reactive. Esta versión antes se llamaba **G**. Lo escrito en esta hoja
> antes del 9-dic-2026 usa las letras viejas: B = hoy F, C = hoy A, D = hoy B, E = hoy C, F = hoy G, G = hoy H, y
> la «A» de antes (la tienda de hoy) es la 0. Tabla completa en `docs/sesiones.md` › Las versiones.
>
> **Portada, lo que siempre lleva (dueño, 9-dic-2026).** Al retomar esta versión, su portada debe tener las 10 partes de
> `docs/cro.md` › «Lo que siempre lleva la portada» (S1 a S10). Mientras siga en pausa no se toca nada.

> **La foto más fuerte va primero (dueño, 9-dic-2026).** Al retomar esta versión, en cada parte con varias fotos la primera es la que hace sentir el mensaje con más fuerza (`docs/cro.md` › «Decisiones del dueño»).
>
> **Tablas de comparación con fotos grandes (dueño, 9-dic-2026).** Al retomar esta versión, las fotos de las otras opciones (sacos, tablas) van a todo lo ancho de su columna, sin el nombre escrito y sin la lupa grande. Lo que se compara va en su columna de la izquierda, como en la tabla de hoy, nunca como píldoras (`docs/cro.md` › «Decisiones del dueño»).
>
> **Cambios del dueño del 10-dic-2026.** Al retomar esta versión, aplicar la lista de ese día en `docs/cro.md` › «Decisiones del dueño». Incluye caja de compra de C, logos de pago, botones con movimiento, ficha técnica, fondos sin cortes con gotas y garantía en todos los productos.

**Qué es.** Prueba fija de un acomodo nuevo de la portada y la ficha de la compuerta, con las letras y colores de la
tienda. **Es código fijo**: no está en el administrador ni en el editor ni tiene Mapa. Toma el encabezado y el pie de
F (`MarcoG` usa `plantilla("portada.f1")`).

**Direcciones.** `/v/h1` (también `/v/h1?entrada=sencilla`, sin el nivel del agua) ·
`/v/h1/products/compuerta-anti-inundaciones` (también `?selector=botones`, botones en vez de la cinta).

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
  `_para-borrar/<fecha>/` con su línea en `LISTA.md`. Imagen de las opciones en `docs/version-h/fondos/`.
- Preguntarle al dueño si se quita el título chico «Reseñas».
- El dueño decide si G pasa a secciones (administrador y editor) como las demás.

## Evaluación del diseño del 9-dic-2026 (pedida por el dueño; sin cambios de diseño todavía)
Capturas en `docs/versiones/notas/g-evaluacion-2026-12-09/` (solo en esta Mac). G junto a B, C, D y E como quedaron.

**Cómo se ve hoy.** En el celular la mitad de la portada (4,880 de 9,800 px) y cuatro quintas partes de la ficha
(7,900 de 10,050 px) son texto o tarjetas sobre blanco. Lo demás es color liso (gris `niebla` o azul), sin degradado,
olas ni formas. Ningún título resalta una palabra. Las partes se cortan en línea recta. Junto a B, C, D y E, G se ve
como el «antes».

**Lo que sí sirve y se queda.** La regla del agua de la entrada y la cinta de medir de la ficha (solo G las tiene), el
orden de las partes, «Con y sin compuerta», los tres pasos y la caja en azul, y la barra fija de compra.

**Las propuestas F1, F2 y F3 (`fondosG.tsx`) ya no sirven como están.**
- Las tres llevan una palabra grande difuminada atrás, y el dueño ya no quiere palabras en el fondo (8-dic).
- F2 «Cielo suave» es casi lo que eligió para B («Cielo»). F3 «La línea del agua» es la idea que eligió para C
  («Nivel del agua») y D («Agua»). Con cualquiera de las dos, G se vería igual que otra versión.
- F1 «Azul y naranja» es la única distinta, pero su crema no es un color de la marca.
- Solo cubren 8 partes. Faltan pasos, premios, cierre, caja, video, el bloque de reseñas y las preguntas.

**Qué se puede mejorar (por orden; nada se aplica sin el OK del dueño).**
1. Fondos nuevos para todas las partes, sin palabras, con algo propio de G. Propuesta: las rayitas de la regla y de
   la cinta de medir como orilla entre partes (en lugar de olas o cortes), azul claro en degradado que se turna con
   azul hondo, y la palabra clave de cada título en naranja. Segunda opción: F1 sin palabras y con la crema cambiada
   por azul cielo.
2. Reseñas. El bloque es el de la tienda vieja (otra letra, botón chico de 12 px, título «Reseñas» repetido) y ocupa
   4.5 pantallas de 12 en la portada. Tarjetas propias de G, 6 a la vista y «Ver más reseñas» grande.
3. Cinta de medir en celular: los tamaños van en letra de 12 y se enciman («Mediana Grande XGrande»). Queda un hueco
   vacío entre la cinta y el botón.
4. «Con y sin compuerta» en computadora: las dos fotos ocupan la mitad izquierda y la otra mitad queda vacía.
5. Ficha en computadora: «Agregar al carrito» no se ve sin bajar.
6. La ficha termina en las preguntas y brinca al pie. Falta un cierre con botón y el contacto con horario en dos
   renglones.
7. Portada sin barra delgada de la oferta, sin teléfono ni horario y sin preguntas (C, D y E ya los tienen).
8. Premios: 6 tarjetas con un renglón chico debajo de cada título. Preguntar al dueño si se quedan (regla «sin
   subtextos repetidos»).
9. El cierre azul queda pegado al pie, que también es azul: no se distingue.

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
- 9-dic-2026 (Coordinación). La pregunta de la ficha pasó a «¿Puedo cerrar la puerta con la compuerta colocada?»,
  igual que en el banco de preguntas de B (G la busca por su nombre exacto). `npm run textos -- g1` sin avisos.
- 9-dic-2026. Reseñas sin cifra exacta también en el bloque (encargo de Coordinación). Opción nueva `sinCifras` en
  `resenas/ResenasProducto.tsx` y `resenas/ListaResenas.tsx`, apagada por defecto y encendida solo en G (portada y
  ficha). Con ella el resumen dice «Más de 200 reseñas» (misma cuenta que `masDeResenas` de E, de 50 en 50) y las
  barras van sin su número. La tienda (`/products/…`) y su copia (`/v/0/products/…`) siguen con «204 reseñas» y los
  números, comprobado en celular y computadora.
- 9-dic-2026. El dueño pidió revisar G contra las reglas y evaluar el diseño (arriba). Textos corregidos por las
  reglas de todas las versiones, sin tocar diseño. Ninguna forma de «poner»: «La coloca en 10 minutos», «Se coloca sin
  perforar», «Se coloca en unos 10 minutos», «la vuelve a colocar», «Véala colocada en un minuto», «Lo dicen quienes
  ya la usan» y los textos de 4 fotos. Reseñas sin cifra exacta: «de 5 en más de 200 reseñas» en la portada y «más de
  200 reseñas» en la ficha. `npm run textos -- g1` deja 2 avisos que no son de G: la pregunta «¿Puedo cerrar la puerta
  con la compuerta puesta?» (banco de preguntas de B) y el nombre del archivo `g03-c1-paso2-la-pone-afuera.webp`.
- 8-dic-2026. Reglas nuevas de todas las versiones. En la historia de la portada, la foto de la oficina pasó a G21
  (el empleado en su escritorio) y la frase del robot se quitó («Hoy protege a más de 2,000 familias.»).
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
