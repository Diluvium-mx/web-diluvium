# Cómo se reparten los chats de la página (desde el 8-dic-2026; letras nuevas el 9-dic-2026)

El dueño reordenó los chats el 8-dic-2026 para trabajar las versiones al mismo tiempo sin que se pisen.

## Las versiones (dueño, 9-dic-2026)

Solo **3 versiones** van a las pruebas en vivo: **A, B y C**. Se trabajan solo esas. Las demás quedan **en pausa**, con
su chat archivado o sin trabajo, y siguen el abecedario (F, G, H…). La copia de la tienda de hoy es la **versión 0**:
sirve de referencia y no entra en las pruebas.

| Ahora | Antes | Dirección | Estado | Carpeta del código (no cambió de nombre) |
|---|---|---|---|---|
| **0** | A | `/v/0` | La tienda de hoy, fuera de las pruebas | las piezas de la tienda |
| **A1** | C1 | `/v/a1` | En las pruebas | `src/components/secciones/c/` |
| **B1** | D1 | `/v/b1` | En las pruebas | `src/components/secciones/d/` |
| **C1** | E1 | `/v/c1` | En las pruebas | `src/components/secciones/e/` |
| **F1** | B1 | `/v/f1` | En pausa | `src/components/secciones/landing/` |
| **G1** | F1 | `/v/g1` | En pausa | `src/components/secciones/f/` |
| **H1** | G1 | `/v/h1` | En pausa | `src/components/g/` |

Las carpetas del código, los «tipos» de sección (`c-ficha`, `d-asistente`, `e-pila`, `f-configurador`, `landing-…`) y
los nombres de componentes (`FichaC`, `PortadaD`, `MarcoG`…) se quedaron con su letra vieja para no romper nada: la
tabla dice de qué versión es cada uno. Las plantillas (`contenido/tema/*.a1*.json`…), las direcciones, el Mapa
(A1-P2.4…), el administrador, el editor y las hojas (`docs/versiones/<v>.md`) ya usan la letra nueva. Los apuntes
viejos (`docs/versiones/notas/`, catálogos de fotos y códigos de foto como E1, C2 o G21) se quedan como estaban.

## Los chats

| Chat | Qué hace | Qué toca |
|---|---|---|
| **Web – Coordinación** | Guarda en git y sube a GitHub cuando el dueño lo pide, publica la copia de prueba, baja todo el administrador, pasa a todos los chats las reglas nuevas del dueño y abre o archiva chats. | Los archivos que se generan solos, `docs/sesiones.md`, `docs/cro.md` y las reglas. |
| **Web A – Diseño**, **Web B – Diseño** y **Web C – Diseño** | Una versión cada uno (las de las pruebas). Los de F, G y H están en pausa. Empieza por la revisión de CRO (`docs/cro.md`) de su portada y su ficha, luego las demás páginas. | Solo los archivos de su versión (abajo). |
| **Web X – Fotos** | Lo abre su chat de diseño cuando hacen falta fotos, con `start_session`, debajo de él. Hace, retoca o elige fotos con la skill `fotos-arcads`. | Solo `docs/imagenes/` y las fotos nuevas en `public/media/arcads/aprobadas/`. Nunca la página. |
| **Web – Blog** (desde el 9-dic-2026) | Los artículos de tips de prevención para Google y los chats de IA, con las reglas de `docs/blog.md`. Las portadas muestran los 3 más nuevos (`docs/cro.md` › S10). | `docs/blog.md`, `contenido/blog.json` y las fotos del blog. |
| **Web – Fotos comunes** | Las fotos que usan varias versiones (el empleado de unos 40 años en Nosotros y Contacto, el kit de evacuación, el recorte del empleado). | Igual que un chat de fotos. |

Cada chat tiene su hoja: `docs/versiones/<v>.md` (a, b, c; en pausa f, g, h; y `comunes`). Ahí está su estado, sus pendientes
y lo que el dueño ya decidió. Al empezar, el chat la lee. Al terminar cada ronda, la pone al día.

Cuando un chat se hace muy largo, se abre otro con el mismo nombre y un número («Web A – Diseño 2») que empieza
leyendo la hoja. El viejo se archiva.

## Qué archivos son de cada versión

- **A**: `contenido/tema/*.a1*.json` y `src/components/secciones/c/`.
- **B**: `contenido/tema/*.b1*.json` y `src/components/secciones/d/`.
- **C**: `contenido/tema/*.c1*.json` y `src/components/secciones/e/`.
- **F** (pausa): `contenido/tema/*.f1*.json` y `src/components/secciones/landing/`.
- **G** (pausa): `contenido/tema/*.g1*.json` y `src/components/secciones/f/`.
- **H** (pausa): `src/components/g/` (código fijo, no está en el administrador ni en el editor).

Piezas que usan varias versiones: `secciones/cd/` (A, B y C), `c/ListaResenasC.tsx` (A, B y C), `landing/` (F; A, B
y C toman sus textos de `landing/textos.ts`, y H toma el encabezado y el pie de F), `MarcoSitio`, `carrito/`, `pago/`. Si un chat necesita cambiar una pieza
compartida, agrega una opción nueva que por omisión deja todo igual y revisa en las otras versiones que no cambió
nada. Si no se puede, le avisa al dueño antes.

## Reglas para trabajar juntos en la misma carpeta

1. **Editor.** `localhost:3100` es del dueño. Si ya responde, no se toca. Si no responde, el chat lo enciende una
   sola vez con `npm run dev` en una pestaña del panel Terminal (`run_in_terminal`), desde esta carpeta. Nunca se
   apaga ni se usa `preview_start`. Las capturas se toman con Chrome sin ventana, solo leyendo.
2. **Archivos que se generan solos** (`contenido/mapa-elementos.json`, `medidas-imagenes`, `payload-types.ts`,
   `esquema-secciones.json`). Nunca se editan a mano. Si dos chats los cambian, se vuelven a generar con su comando.
   En `herramientas/esquema-secciones.py` cada chat cambia solo las líneas de su versión.
3. **Letras.** Cada versión carga sus letras solo dentro de su carpeta (por ejemplo `secciones/c/letras.ts` con
   `next/font/google`) y las pone en su propio contenedor con las variables `--font-titulo` y `--font-texto`. Nunca en
   `src/app/(versiones)/layout.tsx` ni en `globals.css`, que son de todas. Solo letras gratis para uso comercial
   (Google Fonts). Así las piezas compartidas de `cd/` toman las letras de cada versión.
4. **Administrador.** Cada chat carga solo sus plantillas (`--reemplazar=index.a1,product.a1`) y baja solo su versión
   (`npm run admin:exportar -- --version a1`). La bajada completa la hace solo Coordinación.
5. **Git.** Nada se guarda sin el OK del dueño. Cuando el dueño lo pide en un chat de diseño, ese chat guarda solo
   sus archivos, nombrándolos uno por uno (`git add <archivo>`, nunca `git add -A` ni `git add .`). Lo que es de
   todos lo guarda Coordinación. Cuando Coordinación junta una ronda de cambios generales, cada chat le manda con
   `SendMessage` la lista de archivos que cambió. Subir a GitHub también solo con su OK. El repositorio es público: nunca llaves,
   códigos de descuento, ventas ni datos de clientes.
6. **Fotos.**
   - El chat de diseño le pide las fotos a su chat de fotos con la lista: código, versión, página, número del Mapa,
     la foto de hoy y para qué es.
   - El chat de fotos le enseña esa lista al dueño con una captura marcada y espera su OK.
   - Con el OK hace todas, las pasa por el revisor y las enseña juntas en una hoja (revisión en tanda).
   - Antes de cada generación aparta una con `npm run arcads -- usar <versión> <código>`. Si dice ALTO, no genera
     y avisa. Entre todos los chats el tope es de 90 al día.
   - Cuando el dueño elige, el chat de fotos le pasa a su chat de diseño la ruta, el lugar en el Mapa y el texto
     alternativo. El de diseño la pone en la página.
   - El catálogo de cada versión está en `docs/imagenes/catalogos/<v>.md` (solo en esta Mac). El catálogo viejo
     (`docs/imagenes/catalogo.md`) queda como historial.
7. **Reglas nuevas del dueño** (dueño, 8-dic-2026). Si el dueño da una regla nueva en el chat de una versión, ese chat
   la aplica en la suya y se la manda enseguida a Coordinación con un ejemplo. Coordinación la anota en `docs/cro.md`
   (y en `npm run textos` si se puede revisar sola) y se la pasa a las demás versiones. Así ninguna se queda atrás.
8. **Antes de entregar.** `npm run textos -- <v>1`, `npm run typecheck` y `npm run lint -- <sus archivos>`.
9. **Notion.** Solo al final y solo cuando el dueño lo pide.
10. **Reglas de siempre.** `CLAUDE.md` del proyecto y las memorias. Nunca se borra nada: lo que sobra se junta en una
   carpeta con la lista de dónde venía y el dueño lo borra a mano. Comandos con `npm run`, nunca `npx`.

## Notas de los chats viejos

Lo que dejaron los chats anteriores a este orden está en `docs/versiones/notas/` (solo en esta Mac, fuera de git).
Cada hoja dice cuál leer.
