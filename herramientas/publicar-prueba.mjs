// Copia LIGERA de la página para revisar versiones en línea con el plan GRATIS de Cloudflare (máximo 3 MB).
// Arma una copia del proyecto en una carpeta temporal (sin tocar el proyecto), le quita lo que pesa y no hace falta para
// revisar diseño, y la publica como el Worker «diluvium-prueba» en la dirección *.workers.dev de la cuenta:
//   - sin el administrador (src/app/(payload)) ni la base de datos ni las fotos subidas (no usa D1 ni R2);
//   - el pago y los formularios no guardan nada: avisan que es una copia de prueba;
//   - construida con SITIO_PRUEBA=1: Google no la indexa (robots, noindex y X-Robots-Tag).
// La página completa (con administrador, pedidos y correos) es la de siempre y se publica con el plan de pago.
//
// Uso: node herramientas/publicar-prueba.mjs                     (arma la copia con los archivos de ahora y dice cuánto pesa)
//      node herramientas/publicar-prueba.mjs --desde=main         (la arma con lo guardado en esa rama de git)
//      node herramientas/publicar-prueba.mjs --publicar           (además la publica)

import { execFileSync } from "node:child_process";
import { copyFileSync, cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";

const RAIZ = new URL("..", import.meta.url).pathname;
const COPIA = join(tmpdir(), "diluvium-prueba-ligera");
const publicar = process.argv.includes("--publicar");
const desde = process.argv.find((a) => a.startsWith("--desde="))?.split("=")[1];
const FUERA = new Set(["node_modules", ".next", ".open-next", ".wrangler", ".git", "comparaciones", "datos"]);

console.log("Armando la copia en", COPIA);
rmSync(COPIA, { recursive: true, force: true });
mkdirSync(COPIA, { recursive: true });
if (desde) {
  // Lo guardado en git (sin cambios a medio hacer); las capturas y la base local no están en git.
  // Sin pasar por la terminal (revisión de seguridad del 10-dic-2026): el nombre de la rama nunca se lee como comando
  // ni como opción de git.
  if (!/^[\w][\w./-]*$/.test(desde)) throw new Error(`Nombre de rama no válido: ${desde}`);
  const paquete = join(tmpdir(), "diluvium-prueba-ligera.tar");
  execFileSync("git", ["archive", "--format=tar", `--output=${paquete}`, desde], { cwd: RAIZ, stdio: "inherit" });
  execFileSync("tar", ["-x", "-f", paquete, "-C", COPIA], { stdio: "inherit" });
} else cpSync(RAIZ, COPIA, {
  recursive: true,
  filter: (src) => {
    const rel = src.slice(RAIZ.length);
    const primera = rel.split("/")[0];
    if (FUERA.has(primera)) return false;
    if (rel.startsWith("docs/sitio-actual/capturas") || rel.startsWith("public/media/admin")) return false;
    if (/^\.env|^\.dev\.vars/.test(rel)) return false;
    return true;
  },
});
// Las dependencias se clonan (APFS: instantáneo y sin ocupar espacio extra); un enlace simbólico confunde a OpenNext.
execFileSync("cp", ["-cR", join(RAIZ, "node_modules"), join(COPIA, "node_modules")]);

// Sin administrador, y sin la página de «gracias» (aquí no se toman pedidos).
rmSync(join(COPIA, "src/app/(payload)"), { recursive: true, force: true });
// Ni el editor local (solo funciona en esta Mac con npm run dev).
rmSync(join(COPIA, "src/app/(editor)"), { recursive: true, force: true });
rmSync(join(COPIA, "src/app/(pago)/checkout/gracias"), { recursive: true, force: true });

// Pago: el resumen se calcula igual (catálogo publicado, sin códigos de descuento); no se crean pedidos.
writeFileSync(
  join(COPIA, "src/lib/pago/acciones.ts"),
  `"use server";
// Copia ligera de prueba (herramientas/publicar-prueba.mjs): sin base de datos, no se toman pedidos.
import { calcularResumen, direccionCompleta, limpiarLineas } from "./calcular";
import type { DatosPago, Direccion, LineaPedido, Resumen, ResultadoPedido } from "./tipos";

const ENVIO = { nombre: "Terrestre 3–5 días", gratisDesde: 499, costo: 0 };

export async function cotizar(lineas: LineaPedido[], codigo?: string, direccion?: Partial<Direccion>): Promise<Resumen & { codigoInvalido: boolean }> {
  const l = limpiarLineas(lineas);
  const r = calcularResumen(l.lineas, { descuento: null, envio: ENVIO, conDireccion: direccionCompleta(direccion), avisos: l.avisos });
  return { ...r, codigoInvalido: Boolean(String(codigo ?? "").trim()) };
}

export async function crearPedido(_datos: DatosPago): Promise<ResultadoPedido> {
  void _datos;
  return { ok: false, errores: {}, mensaje: "Esta es una copia de prueba de la página: aquí no se toman pedidos. Compra en diluvium.com.mx." };
}
`,
);

// Formularios: no se guarda nada (y se dice, para que nadie crea que mandó un mensaje).
writeFileSync(
  join(COPIA, "src/lib/formularios/acciones.ts"),
  `"use server";
// Copia ligera de prueba (herramientas/publicar-prueba.mjs): sin base de datos, los formularios no guardan nada.
export type Trampa = { sitio?: string; abierto?: number };
export type RespuestaFormulario = { ok: true } | { ok: false; error: string; campo?: string };
const AVISO = { ok: false as const, error: "Esta es una copia de prueba: este formulario no envía nada. Escríbenos por WhatsApp." };
export async function enviarMensaje(..._args: unknown[]): Promise<RespuestaFormulario> { void _args; return AVISO; }
export async function suscribir(..._args: unknown[]): Promise<RespuestaFormulario> { void _args; return AVISO; }
export async function enviarResena(..._args: unknown[]): Promise<RespuestaFormulario> { void _args; return AVISO; }
`,
);

// Cloudflare: otro Worker, sin base ni fotos subidas; solo la optimización de fotos.
writeFileSync(
  join(COPIA, "wrangler.jsonc"),
  JSON.stringify(
    {
      $schema: "node_modules/wrangler/config-schema.json",
      main: "cloudflare/worker.js",
      name: "diluvium-prueba",
      compatibility_date: "2026-10-15",
      compatibility_flags: ["nodejs_compat", "global_fetch_strictly_public"],
      // Videos por partes (Safari del iPhone): pasan primero por cloudflare/worker.js.
      assets: { directory: ".open-next/assets", binding: "ASSETS", run_worker_first: ["/media/videos/*"] },
      images: { binding: "IMAGES" },
      // También al momento de la visita (robots.txt y páginas que se arman en el Worker): que Google no la indexe.
      vars: { SITIO_PRUEBA: "1" },
      observability: { enabled: true },
    },
    null,
    2,
  ),
);

// Cuando la publicación la lanza el editor (botón «Publicar en la prueba»), este proceso nace dentro de «npm run dev»
// y hereda su modo de desarrollo: TURBOPACK=1, NODE_ENV=development y variables internas de Next. Con eso
// «next build --webpack» se niega («Multiple bundler flags set», 21-nov-2026). Se construye siempre con un entorno
// limpio, igual que desde la Terminal.
const entornoLimpio = Object.fromEntries(
  Object.entries(process.env).filter(([k]) => !/^(TURBOPACK|NODE_ENV|NEXT_|__NEXT|NEXT_RUNTIME)/.test(k)),
);
const correr = (cmd, args, env = {}) =>
  execFileSync(cmd, args, { cwd: COPIA, stdio: "inherit", env: { ...entornoLimpio, SITIO_PRUEBA: "1", ...env } });

// Peso de cada video para que el Worker mande los pedazos mientras los lee (cloudflare/worker.js).
{
  const carpeta = join(COPIA, "public/media/videos");
  const tamanos = {};
  if (existsSync(carpeta)) for (const f of readdirSync(carpeta).sort()) if (f.endsWith(".mp4")) tamanos[`/media/videos/${f}`] = statSync(join(carpeta, f)).size;
  writeFileSync(join(COPIA, "cloudflare/tamanos-videos.json"), JSON.stringify(tamanos, null, 1) + "\n");
}

console.log("Construyendo (unos minutos)…");
try {
  correr(join(COPIA, "node_modules/.bin/opennextjs-cloudflare"), ["build"]);
} catch (error) {
  // Next.js detiene la construcción una vez cuando su versión tiene un aviso de seguridad y deja seguir si se repite
  // en los siguientes 5 minutos en la misma carpeta. Se repite una sola vez y se avisa: la actualización la decide el
  // dueño (mismas versiones que el CRM).
  if (!existsSync(join(COPIA, ".next/cache/next-agentic-upgrade-retries"))) throw error;
  console.log("\n⚠ Next.js avisa que su versión tiene una falla de seguridad conocida (ver npm audit). Se reintenta una vez.\n");
  correr(join(COPIA, "node_modules/.bin/opennextjs-cloudflare"), ["build"]);
}

// Plan gratis: cada visita tiene 10 ms de procesador y armar una página dentro del Worker a veces se pasa (error 1102,
// «Worker exceeded resource limits», ~1 de cada 8 visitas). Las páginas que ya salen hechas de la construcción se
// copian como archivos fijos: Cloudflare las entrega directo, sin pasar por el Worker (sin límite y sin costo). El
// Worker queda para lo que sí se arma al momento: fotos optimizadas y lo dinámico.
// Solo las páginas de revisión (/v…): un archivo fijo no recibe POST, y las acciones del servidor (el total de la
// pantalla de pago, los formularios de la tienda) hacen POST a la misma dirección de la página.
const manifiesto = JSON.parse(readFileSync(join(COPIA, ".next/prerender-manifest.json"), "utf8"));
let fijas = 0;
for (const [ruta, datos] of Object.entries(manifiesto.routes)) {
  if (!(ruta === "/v" || ruta.startsWith("/v/")) || datos.initialRevalidateSeconds !== false) continue;
  const relativa = `${ruta === "/" ? "/index" : ruta}.html`;
  const origen = join(COPIA, ".next/server/app", relativa);
  if (!existsSync(origen)) continue;
  const destino = join(COPIA, ".open-next/assets", relativa);
  mkdirSync(dirname(destino), { recursive: true });
  copyFileSync(origen, destino);
  fijas++;
}
// Los archivos fijos no pasan por next.config.ts: los mismos encabezados (seguridad y «no indexar») van en _headers.
writeFileSync(
  join(COPIA, ".open-next/assets/_headers"),
  `/*
  X-Frame-Options: SAMEORIGIN
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=()
  Strict-Transport-Security: max-age=63072000; includeSubDomains; preload
  X-Robots-Tag: noindex, nofollow
`,
);
console.log(`${fijas} páginas como archivos fijos (sin pasar por el Worker)`);

const medida = execFileSync(join(COPIA, "node_modules/.bin/wrangler"), ["deploy", "--dry-run", "--outdir", join(COPIA, ".medida")], {
  cwd: COPIA,
  encoding: "utf8",
});
const peso = medida.match(/Total Upload:.*$/m)?.[0] ?? "(no se pudo medir)";
console.log("Peso:", peso, "· límite del plan gratis: 3 MB comprimido (gzip)");

if (publicar) {
  correr(join(COPIA, "node_modules/.bin/wrangler"), ["deploy"]);
  console.log("Publicada. La dirección sale arriba (…workers.dev).");
} else if (!existsSync(join(COPIA, ".open-next/worker.js"))) {
  process.exitCode = 1;
}
