// Arreglo para el servidor de desarrollo de Next.js 16.4.6 (npm run dev), encontrado el 26-nov-2026.
//
// El problema: en desarrollo, cada vez que se abre una página con generateStaticParams (las versiones /v/…, productos,
// colecciones, páginas, blog, políticas), Next lee .next/dev/prerender-manifest.json, le agrega esa ruta y lo vuelve a
// escribir. Si se abren dos de esas páginas a la vez (el editor lo hace al cargar), las dos escrituras se enciman: el
// archivo queda con un pedazo sobrante al final, deja de ser JSON y TODAS las páginas responden «Internal Server
// Error» hasta reiniciar el servidor. Se reproduce siempre abriendo varias páginas al mismo tiempo.
//
// El arreglo: las escrituras de ese archivo hacen fila (una a la vez) y cada una se escribe en un archivo aparte que
// luego reemplaza al original de un solo golpe, así nunca queda a medias. Se aplica solo antes de «npm run dev»
// (script «predev»), no toca la construcción de producción y se puede correr las veces que sea. Si Next cambia ese
// código (otra versión), avisa y no hace nada.

import { readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const MARCA = "web-diluvium: arreglo-manifiesto";
let archivo;
try {
  archivo = require.resolve("next/dist/server/dev/next-dev-server.js");
} catch {
  console.warn("[arreglar-next-dev] No encontré Next.js instalado; no se aplicó nada.");
  process.exit(0);
}

const codigo = readFileSync(archivo, "utf8");
if (codigo.includes(MARCA)) process.exit(0);

const LEER = "                const rawExistingManifest = await _fs.default.promises.readFile((0, _path.join)(this.distDir, _constants1.PRERENDER_MANIFEST), 'utf8');";
const ESCRIBIR = [
  "                if (updatedManifest !== rawExistingManifest) {",
  "                    await _fs.default.promises.writeFile((0, _path.join)(this.distDir, _constants1.PRERENDER_MANIFEST), updatedManifest);",
  "                }",
].join("\n");
const INICIO = '"use strict";';

const cuenta = (texto) => codigo.split(texto).length - 1;
if (cuenta(LEER) !== 1 || cuenta(ESCRIBIR) !== 1 || !codigo.startsWith(INICIO)) {
  console.warn(`[arreglar-next-dev] El código de Next.js cambió (¿otra versión?); no se aplicó el arreglo del manifiesto. Revisa ${archivo}.`);
  process.exit(0);
}

const FILA = `${INICIO}
/* ${MARCA}: las escrituras de prerender-manifest.json hacen fila y se reemplazan de un solo golpe (herramientas/arreglar-next-dev.mjs). */
let __colaManifiesto = Promise.resolve();
function __turnoManifiesto() {
    let soltar;
    const turno = new Promise((listo)=>{ soltar = listo; });
    const antes = __colaManifiesto;
    __colaManifiesto = antes.then(()=>turno);
    return antes.then(()=>soltar);
}`;

const LEER_EN_FILA = `                const __soltarManifiesto = await __turnoManifiesto(); try {
${LEER}`;

const ESCRIBIR_EN_FILA = `                if (updatedManifest !== rawExistingManifest) {
                    const __destino = (0, _path.join)(this.distDir, _constants1.PRERENDER_MANIFEST);
                    const __temporal = \`\${__destino}.\${process.pid}.\${Date.now()}.tmp\`;
                    await _fs.default.promises.writeFile(__temporal, updatedManifest);
                    await _fs.default.promises.rename(__temporal, __destino);
                }
                } finally { __soltarManifiesto(); }`;

const nuevo = FILA + codigo.slice(INICIO.length).replace(LEER, () => LEER_EN_FILA).replace(ESCRIBIR, () => ESCRIBIR_EN_FILA);
writeFileSync(archivo, nuevo);
console.log("[arreglar-next-dev] Arreglo del manifiesto aplicado a Next.js (las páginas ya no se caen al abrir varias a la vez).");
