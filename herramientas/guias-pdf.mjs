#!/usr/bin/env node
// Imprime las 5 guías del regalo (contenido/guias.json) a PDF en public/guias/<n>-<slug>.pdf, desde la página del editor
// /editor/guias-regalo?guia=N. Necesita el editor encendido (npm run dev, puerto 3100; otro con --puerto 3200).
// Uso: npm run guias:pdf

import { spawnSync } from "node:child_process";
import { mkdirSync, readFileSync, statSync } from "node:fs";

const CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const i = process.argv.indexOf("--puerto");
const PUERTO = i > 0 ? process.argv[i + 1] : "3100";
const { guias } = JSON.parse(readFileSync(new URL("../contenido/guias.json", import.meta.url), "utf8"));
const CARPETA = new URL("../public/guias/", import.meta.url).pathname;
mkdirSync(CARPETA, { recursive: true });

for (const g of guias) {
  const salida = `${CARPETA}${g.numero}-${g.slug}.pdf`;
  const r = spawnSync(CHROME, [
    "--headless=new", "--disable-gpu", "--no-first-run", "--no-pdf-header-footer", "--virtual-time-budget=8000",
    `--print-to-pdf=${salida}`, `http://localhost:${PUERTO}/editor/guias-regalo?guia=${g.numero}`,
  ], { encoding: "utf8", timeout: 120000 });
  if (r.status !== 0) {
    console.error(`No se pudo imprimir la guía ${g.numero}.`, r.stderr?.slice(-400));
    process.exit(1);
  }
  console.log(`Guía ${g.numero} lista (${Math.round(statSync(salida).size / 1024)} KB) en public/guias/${g.numero}-${g.slug}.pdf`);
}
