// Graba el video de la primera pantalla de B (dueño, 10-dic-2026) desde su fuente: las dos fotos y la escena en 3D
// (src/components/secciones/d/escena-ola.ts), pintadas cuadro por cuadro en /editor/render-hero-b sobre fondo
// transparente. Saca, en public/media/hero-b/:
//   hero-b-compu.webm / hero-b-cel.webm  VP9 con transparencia (Chrome, Edge, Firefox, Android)
//   hero-b-compu.mov  / hero-b-cel.mov   HEVC con transparencia (Safari y iPhone)
//   hero-b-inicio.webp                   el primer cuadro (solo la compuerta por detrás), la foto que se ve al cargar
//   hero-b-quieta.webp                   el último cuadro (la funda atrás y la compuerta enfrente), la que queda al final
//   hero-b-inicio-cel.webp / hero-b-quieta-cel.webp  las mismas del cuadro del celular
// Si el dueño cambia las fotos: cambiarlas en escena-ola-medidas.ts y volver a correr esto.
//
// Uso: npm run render:hero-b            (con npm run dev encendido en el puerto 3100)
//      npm run render:hero-b -- 3200    (otro puerto, p. ej. desde un worktree)
// Necesita ffmpeg (Homebrew) con libvpx-vp9 y hevc_videotoolbox (este último solo existe en Mac).

import { execFileSync } from "node:child_process";
import { mkdtempSync, writeFileSync, statSync, renameSync, mkdirSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import sharp from "sharp";
import { abrirChrome, VISTAS } from "./cdp.mjs";

const PUERTO = process.argv[2] || "3100";
const RAIZ = resolve(import.meta.dirname, "..");
const SALIDA = join(RAIZ, "public/media/hero-b");
const FPS = 30;
const DURACION = 6.3; // igual que DURACION en escena-ola-medidas.ts
// Cuadro del lienzo: la caja de las fotos (1 × 1) más lo que sobresale (LIENZO y LIENZO_CEL en escena-ola-medidas.ts;
// en celular sobresale más a la izquierda para que el agua salga de la orilla de la pantalla).
const PROPORCION = { compu: (1 + 0.06 + 0.24) / (1 + 0.12 + 0.2), cel: (1 + 0.06 + 0.24) / (1 + 0.36 + 0.2) };
// Anchos en píxeles. La caja mide hasta 540 px en computadora (cuadro de 713) y 280 px en celular (cuadro de 437);
// las dos cajas quedan de unos 545 px o más en el archivo.
const TAMANOS = { compu: 1040, cel: 852 };
// Calidad de cada formato (más alto = más chico en VP9; bitrate en HEVC). Meta: 1.5 MB o menos por archivo.
const CALIDAD = { compu: { crf: 36, hevc: "1150k" }, cel: { crf: 36, hevc: "1000k" } };

const ffmpeg = (args) => execFileSync("ffmpeg", ["-hide_banner", "-loglevel", "error", "-y", ...args], { stdio: "inherit" });
const mb = (f) => (statSync(f).size / 1048576).toFixed(2) + " MB";

mkdirSync(SALIDA, { recursive: true });
const chrome = await abrirChrome({ webgl: true });
try {
  for (const [nombre, ancho] of Object.entries(TAMANOS)) {
    const alto = Math.round(ancho * PROPORCION[nombre] / 2) * 2; // los videos piden medidas pares
    VISTAS[`render-${nombre}`] = { width: ancho, height: alto, mobile: false, ua: VISTAS.compu.ua };
    const p = await chrome.abrirPagina(`http://localhost:${PUERTO}/editor/render-hero-b?ancho=${ancho}${nombre === "cel" ? "&cel=1" : ""}`, `render-${nombre}`, { esperaMs: 3000 });
    await p.cdp("Emulation.setDefaultBackgroundColorOverride", { color: { r: 0, g: 0, b: 0, a: 0 } });
    const listo = await p.evaluar(`(async()=>{const t=Date.now();while(!window.heroBListo&&Date.now()-t<30000){await new Promise(r=>setTimeout(r,200))}return !!window.heroBListo})()`);
    if (!listo) throw new Error("La página de grabación no quedó lista (¿está encendido npm run dev en el puerto " + PUERTO + "?)");

    const cuadros = mkdtempSync(join(tmpdir(), `hero-b-${nombre}-`));
    const total = Math.round(DURACION * FPS);
    for (let i = 0; i <= total; i++) {
      await p.evaluar(`window.pintarHeroB(${(i / FPS).toFixed(4)})`);
      const { data } = await p.cdp("Page.captureScreenshot", { format: "png", clip: { x: 0, y: 0, width: ancho, height: alto, scale: 1 } });
      writeFileSync(join(cuadros, `c${String(i).padStart(4, "0")}.png`), Buffer.from(data, "base64"));
      if (i % 30 === 0) process.stdout.write(`${nombre} ${i}/${total}\r`);
    }
    await p.cerrar();
    console.log(`${nombre}: ${total + 1} cuadros en ${cuadros}`);

    const entrada = ["-framerate", String(FPS), "-i", join(cuadros, "c%04d.png")];
    const webm = join(SALIDA, `hero-b-${nombre}.webm`);
    ffmpeg([...entrada, "-c:v", "libvpx-vp9", "-pix_fmt", "yuva420p", "-b:v", "0", "-crf", String(CALIDAD[nombre].crf),
      "-row-mt", "1", "-deadline", "good", "-cpu-used", "2", "-auto-alt-ref", "0", "-an", webm]);
    // HEVC con transparencia que Safari entiende: VideoToolbox de la Mac, etiqueta hvc1.
    const mov = join(SALIDA, `hero-b-${nombre}.mov`);
    ffmpeg([...entrada, "-c:v", "hevc_videotoolbox", "-allow_sw", "1", "-alpha_quality", "0.8", "-pix_fmt", "bgra",
      "-b:v", CALIDAD[nombre].hevc, "-tag:v", "hvc1", "-movflags", "+faststart", "-an", mov]);
    console.log(`${nombre}: ${webm.replace(RAIZ + "/", "")} ${mb(webm)} · ${mov.replace(RAIZ + "/", "")} ${mb(mov)}`);

    // Las dos fotos quietas salen del primer y del último cuadro de cada tamaño (el celular tiene su propio cuadro).
    {
      const fin = nombre === "cel" ? "-cel" : "";
      for (const [archivo, cuadro] of [[`hero-b-inicio${fin}.webp`, 0], [`hero-b-quieta${fin}.webp`, total]]) {
        const foto = join(SALIDA, archivo);
        await sharp(join(cuadros, `c${String(cuadro).padStart(4, "0")}.png`)).webp({ quality: 82, alphaQuality: 90 }).toFile(foto + ".tmp");
        renameSync(foto + ".tmp", foto);
        console.log(`foto quieta: ${foto.replace(RAIZ + "/", "")} ${mb(foto)}`);
      }
    }
  }
} finally {
  await chrome.cerrar();
}
