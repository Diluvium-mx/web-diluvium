// Primera pantalla de B con animación (dueño, 10-dic-2026, propuesta P1 «Encima del título» elegida con movimiento).
// Se ve una sola vez al abrir, como un video, sin tocar nada:
//   0–0.8 s    las dos fotos (la funda atrás y la compuerta por detrás al frente), como queda al final;
//   0.8–1.5 s  el lienzo en 3D aparece encima de la foto de la compuerta (la misma vista) y la foto se esconde debajo;
//   1.6–3 s    la compuerta gira hasta verse de su lado izquierdo (tres cuartos) y baja suave a un piso imaginario;
//   3–5 s      una ola llega por la izquierda (la calle), choca, salpica y se queda a unos 45 cm; la derecha, seca;
//   5–6.2 s    el agua se va y la compuerta gira a nuestra derecha hasta enseñar la funda con el logo, donde va la foto;
//   6.2–7.2 s  el lienzo se va sobre la foto de la funda y luego la foto de la compuerta aparece encima.
//
// La funda con el logo y la idea de la compuerta vienen de la de C1-I8 «Gírela usted»
// (src/components/secciones/e/escena-compuerta.ts, de C; ese archivo no se toca). La vista de atrás (orilla negra
// acolchada gruesa, tablero claro, postes, diagonales, gato, tornillos y etiquetas) se rehízo con las medidas de la foto
// public/media/hero-b/compuerta-por-detras.png para que el cambio de foto a 3D casi no se note. El agua es propia.
//
// Medidas en metros. Ejes de la compuerta: x a la derecha visto por detrás (desde la casa), y arriba, z hacia la casa;
// la funda con el logo mira a z negativa (la calle). El mundo se mide en «anchos de la caja de la foto».
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { DESFASE_AGUA, DURACION, FASES, FOTO_COMPUERTA, FOTO_FUNDA, FOTOS, LIENZO, LIENZO_CEL } from "./escena-ola-medidas";

const H = 0.62; // alto de la compuerta
const T = 0.07; // grueso
const MEDIO = 0.448; // medio ancho
const NIVEL = 0.45; // casi 50 cm de agua (la compuerta mide 62)
const LARGO = 0.62; // largo del agua hacia la calle (computadora: su punta se pierde en el fondo)
// En celular el agua es larga y nítida: sale de la orilla izquierda de la pantalla, sin difuminado (dueño, 10-dic-2026).
const LARGO_CEL = 1.9;
const GIRO_LADO = (62 * Math.PI) / 180; // tres cuartos: la calle queda a la izquierda
const INCLINA = 0.22; // vista un poco desde arriba mientras está en el piso
const CHOQUE = 3.8; // segundo en que la ola llega a la funda

export type EscenaOla = {
  /** Pinta el cuadro del segundo t (0 a DURACION) y regresa las opacidades del lienzo y de las dos fotos. */
  cuadro: (t: number) => { lienzo: number; funda: number; compuerta: number; fundaBaja: number };
  resize: (w: number, h: number) => void;
  dispose: () => void;
  /** Se cumple cuando cargó el logo de la funda (para grabar los cuadros del video sin que falte). */
  listo: Promise<void>;
};

const std = (color: THREE.ColorRepresentation, o: THREE.MeshStandardMaterialParameters = {}) =>
  new THREE.MeshStandardMaterial({ color, roughness: 0.8, ...o });

function malla(geo: THREE.BufferGeometry, mat: THREE.Material, sombra = true): THREE.Mesh {
  const m = new THREE.Mesh(geo, mat);
  m.castShadow = sombra;
  m.receiveShadow = true;
  return m;
}

function lienzo(w: number, h: number, dibujar: (x: CanvasRenderingContext2D) => void, repetir?: [number, number], color = true) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const ctx = c.getContext("2d");
  if (ctx) dibujar(ctx);
  const t = new THREE.CanvasTexture(c);
  if (color) t.colorSpace = THREE.SRGBColorSpace;
  if (repetir) {
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(repetir[0], repetir[1]);
  }
  t.anisotropy = 4;
  return t;
}

const relieveTela = (repetir: [number, number]) =>
  lienzo(
    256,
    256,
    (x) => {
      x.fillStyle = "#808080";
      x.fillRect(0, 0, 256, 256);
      for (let i = -256; i < 256; i += 3) {
        x.strokeStyle = i % 6 === 0 ? "#9a9a9a" : "#666";
        x.lineWidth = 1.2;
        x.beginPath();
        x.moveTo(i, 0);
        x.lineTo(i + 256, 256);
        x.stroke();
      }
    },
    repetir,
    false,
  );

const etiqueta = () =>
  lienzo(256, 160, (x) => {
    x.fillStyle = "#f6f6f2";
    x.fillRect(0, 0, 256, 160);
    x.fillStyle = "#f6c31b";
    x.fillRect(0, 0, 256, 34);
    x.fillStyle = "#111";
    x.font = "bold 22px Helvetica, Arial";
    x.fillText("ADVERTENCIA", 52, 25);
    x.fillStyle = "#555";
    for (let i = 0; i < 6; i++) x.fillRect(14, 48 + i * 17, i % 2 ? 110 : 140, 6);
  });

/** Etiqueta del código para ver la instalación (dibujo, no es un código que funcione). */
const etiquetaCodigo = () =>
  lienzo(176, 204, (x) => {
    x.fillStyle = "#f2f3f7";
    x.fillRect(0, 0, 176, 204);
    x.fillStyle = "#3f3fa8";
    x.fillRect(10, 8, 156, 16);
    x.fillRect(16, 182, 144, 14);
    let s = 3;
    const azar = () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
    x.fillStyle = "#111";
    const c = 6;
    for (let i = 0; i < 21; i++) for (let j = 0; j < 21; j++) if (azar() > 0.55) x.fillRect(25 + i * c, 34 + j * c, c, c);
    for (const [i, j] of [
      [0, 0],
      [14, 0],
      [0, 14],
    ]) {
      x.fillRect(25 + i * c, 34 + j * c, 7 * c, 7 * c);
      x.fillStyle = "#f2f3f7";
      x.fillRect(25 + (i + 1) * c, 34 + (j + 1) * c, 5 * c, 5 * c);
      x.fillStyle = "#111";
      x.fillRect(25 + (i + 2) * c, 34 + (j + 2) * c, 3 * c, 3 * c);
    }
  });

/** Sombra suave del piso imaginario: una mancha que se desvanece en el fondo. */
const manchaPiso = () =>
  lienzo(256, 256, (x) => {
    const g = x.createRadialGradient(128, 128, 0, 128, 128, 128);
    g.addColorStop(0, "rgba(11,37,69,0.28)");
    g.addColorStop(0.5, "rgba(11,37,69,0.1)");
    g.addColorStop(1, "rgba(11,37,69,0)");
    x.fillStyle = g;
    x.fillRect(0, 0, 256, 256);
  });

function barra(mat: THREE.Material, x1: number, y1: number, x2: number, y2: number, z: number, t = 0.021, prof = 0.024) {
  const m = malla(new THREE.BoxGeometry(Math.hypot(x2 - x1, y2 - y1), t, prof), mat);
  m.position.set((x1 + x2) / 2, (y1 + y2) / 2, z);
  m.rotation.z = Math.atan2(y2 - y1, x2 - x1);
  return m;
}

function rectRedondo(f: THREE.Shape | THREE.Path, x0: number, y0: number, x1: number, y1: number, r: number) {
  f.moveTo(x0 + r, y0);
  f.lineTo(x1 - r, y0);
  f.quadraticCurveTo(x1, y0, x1, y0 + r);
  f.lineTo(x1, y1 - r);
  f.quadraticCurveTo(x1, y1, x1 - r, y1);
  f.lineTo(x0 + r, y1);
  f.quadraticCurveTo(x0, y1, x0, y1 - r);
  f.lineTo(x0, y0 + r);
  f.quadraticCurveTo(x0, y0, x0 + r, y0);
}

// Medidas sacadas de la foto de atrás (1400 × 927 px): de px a metros, con el piso abajo al centro.
const fx = (u: number) => (u / 1400 - 0.5) * MEDIO * 2;
const fy = (v: number) => (1 - v / 927) * H;

/** La compuerta suelta, sin la casa ni la llave. El origen va abajo al centro. */
function compuertaQuieta(alCargar: () => void): THREE.Group {
  const compuerta = new THREE.Group();
  const acero = std(0x0e0f11, { roughness: 0.45, metalness: 0.5 });
  const cromo = std(0xd8dde2, { metalness: 1, roughness: 0.25 });
  const zinc = std(0xc4ccd6, { metalness: 0.9, roughness: 0.35 });
  const tela = std(0x141519, { roughness: 0.9, bumpMap: relieveTela([5, 3]), bumpScale: 0.5 });
  const acolchado = std(0x0c0d0f, { roughness: 0.82, bumpMap: relieveTela([30, 30]), bumpScale: 0.4 });

  // Frente de la funda (mira a la calle), con el logo.
  const frente = malla(new RoundedBoxGeometry(MEDIO * 2, H, 0.03, 4, 0.014), tela);
  frente.position.set(0, H / 2, -T / 2 + 0.015);
  compuerta.add(frente);
  const logoMat = std(0xffffff, { transparent: true, alphaTest: 0.04, roughness: 0.7 });
  const lw = 0.3; // mismo tamaño y lugar que en la foto de la funda
  const logo = malla(new THREE.PlaneGeometry(lw, lw * (561 / 2000)), logoMat, false);
  logo.rotation.y = Math.PI;
  logo.position.set(0, H - 0.107, -T / 2 - 0.0012);
  compuerta.add(logo);
  new THREE.TextureLoader().load("/media/versiones/e/logo-compuerta.png", (t) => {
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 8;
    logoMat.map = t;
    logoMat.needsUpdate = true;
    alCargar();
  });

  // Atrás: la orilla negra acolchada y gruesa que envuelve el marco, con su hueco de esquinas muy redondas.
  const b = 0.009;
  const orilla = new THREE.Shape();
  rectRedondo(orilla, -MEDIO + b, b, MEDIO - b, H - b, 0.022);
  const hueco = new THREE.Path();
  rectRedondo(hueco, fx(132), fy(838), fx(1272), fy(120), 0.062);
  orilla.holes.push(hueco);
  const orillaGeo = new THREE.ExtrudeGeometry(orilla, { depth: 0.046, bevelEnabled: true, bevelThickness: 0.012, bevelSize: b, bevelSegments: 4, curveSegments: 10 });
  const orillaM = malla(orillaGeo, acolchado);
  orillaM.position.z = -T / 2 + 0.022;
  compuerta.add(orillaM);

  // Tablero claro dentro del hueco.
  const tablero = malla(new THREE.PlaneGeometry(fx(1272) - fx(132), fy(120) - fy(838)), std(0xe9e5dc, { roughness: 0.9, envMapIntensity: 0.6 }), false);
  tablero.position.set((fx(132) + fx(1272)) / 2, (fy(120) + fy(838)) / 2, -T / 2 + 0.031);
  compuerta.add(tablero);

  // Marco de acero, como en la foto: dos postes cerca del centro, travesaño a media altura y diagonales.
  const z = -T / 2 + 0.046;
  const xp = 0.077;
  const yMedio = fy(442);
  const arriba = fy(120);
  const abajo = fy(838);
  for (const s of [-1, 1]) {
    compuerta.add(barra(acero, s * xp, abajo, s * xp, arriba, z, 0.024));
    compuerta.add(barra(acero, s * 0.372, yMedio, s * xp, yMedio, z));
    compuerta.add(barra(acero, s * -fx(160), fy(232), s * -fx(455), yMedio, z, 0.024));
    compuerta.add(barra(acero, s * -fx(160), fy(648), s * -fx(455), yMedio, z, 0.024));
  }

  // El gato entre los postes: rombo de lámina negra, tornillo cromado y sus placas a los lados.
  const zG = z + 0.018;
  const ht = (fy(190) - fy(688)) / 2;
  const sw = 0.052;
  const v: [number, number][] = [
    [0, yMedio + ht],
    [sw, yMedio],
    [0, yMedio - ht],
    [-sw, yMedio],
  ];
  v.forEach(([x1, y1], i) => {
    const [x2, y2] = v[(i + 1) % 4];
    const brazo = malla(new THREE.BoxGeometry(Math.hypot(x2 - x1, y2 - y1) - 0.012, 0.028, 0.016), acero);
    brazo.position.set((x1 + x2) / 2, (y1 + y2) / 2, zG);
    brazo.rotation.z = Math.atan2(y2 - y1, x2 - x1);
    compuerta.add(brazo);
    const p = malla(new THREE.CylinderGeometry(0.012, 0.012, 0.03, 16), i % 2 ? acero : cromo);
    p.rotation.x = Math.PI / 2;
    p.position.set(x1, y1, zG + 0.004);
    compuerta.add(p);
  });
  for (const s of [-1, 1]) {
    const placa = malla(new THREE.BoxGeometry(0.03, 0.05, 0.012), acero);
    placa.position.set(s * (sw + 0.012), yMedio, zG - 0.004);
    compuerta.add(placa);
  }
  const tAbajo = yMedio - ht - 0.01;
  const tArriba = yMedio + ht + 0.03;
  const tornillo = malla(new THREE.CylinderGeometry(0.005, 0.005, tArriba - tAbajo, 12), cromo);
  tornillo.position.set(0, (tAbajo + tArriba) / 2, zG + 0.012);
  const cabeza = malla(new THREE.CylinderGeometry(0.012, 0.012, 0.02, 6), cromo);
  cabeza.position.set(0, tArriba + 0.01, zG + 0.012);
  const manija = malla(new THREE.CylinderGeometry(0.003, 0.003, 0.08, 8), cromo);
  manija.rotation.z = Math.PI / 2 - 0.08;
  manija.position.set(0.045, tArriba + 0.012, zG + 0.012);
  compuerta.add(tornillo, cabeza, manija);

  // Tornillos de abajo y etiquetas.
  for (const u of [368, 690, 925, 1232]) {
    const x = fx(u);
    const yCab = fy(752);
    const c = malla(new THREE.CylinderGeometry(0.009, 0.009, 0.008, 6), zinc);
    c.position.set(x, yCab, z + 0.004);
    const largo = yCab - fy(832);
    const r = malla(new THREE.CylinderGeometry(0.0045, 0.0045, largo, 10), zinc);
    r.position.set(x, yCab - largo / 2, z + 0.004);
    compuerta.add(c, r);
  }
  const etq = malla(new THREE.PlaneGeometry(fx(486) - fx(334), fy(696) - fy(790)), std(0xffffff, { map: etiqueta(), roughness: 0.6 }), false);
  etq.position.set(fx(410), fy(743), -T / 2 + 0.032);
  const qr = malla(new THREE.PlaneGeometry(fx(1022) - fx(878), fy(130) - fy(298)), std(0xffffff, { map: etiquetaCodigo(), roughness: 0.6 }), false);
  qr.position.set(fx(950), fy(214), -T / 2 + 0.032);
  compuerta.add(etq, qr);
  return compuerta;
}

// ── El agua ──
const AGUA_VERT = /* glsl */ `
attribute float aAlpha;
attribute float aFoam;
varying vec3 vN;
varying vec3 vV;
varying vec3 vP;
varying float vA;
varying float vF;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vN = normalize(normalMatrix * normal);
  vV = -mv.xyz;
  vP = position;
  vA = aAlpha;
  vF = aFoam;
  gl_Position = projectionMatrix * mv;
}`;
const AGUA_FRAG = /* glsl */ `
uniform float uOp;
uniform float uT;
varying vec3 vN;
varying vec3 vV;
varying vec3 vP;
varying float vA;
varying float vF;
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float ruido(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
}
void main() {
  vec3 n = normalize(vN);
  vec3 v = normalize(vV);
  float alto = clamp(vP.y / 0.5, 0.0, 1.0);
  float arriba = smoothstep(0.35, 0.8, n.y);
  vec3 c = mix(vec3(0.04, 0.26, 0.52), vec3(0.24, 0.56, 0.84), alto);
  c = mix(c, vec3(0.55, 0.80, 0.95), arriba * 0.6);
  float fres = pow(1.0 - max(dot(n, v), 0.0), 3.0);
  vec3 L = normalize(vec3(-0.35, 0.85, 0.45));
  float brillo = pow(max(dot(n, normalize(L + v)), 0.0), 70.0) * 0.7;
  c += fres * 0.18 + brillo;
  float r = ruido(vP.xz * 60.0 + uT * 0.8) * 0.65 + ruido(vP.xz * 150.0 - uT * 0.4) * 0.45;
  float espuma = clamp(vF * 1.6 * smoothstep(0.35, 0.7, r), 0.0, 1.0) * arriba;
  c = mix(c, vec3(0.96, 0.98, 1.0), espuma);
  float a = mix(0.66, 0.88, max(arriba, alto * 0.6)) + fres * 0.1;
  a = max(a, espuma);
  gl_FragColor = vec4(c, clamp(a, 0.0, 1.0) * vA * uOp);
}`;
const GOTA_VERT = /* glsl */ `
attribute float aSize;
attribute float aAlpha;
uniform float uEsc;
varying float vA;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  gl_PointSize = aSize * uEsc / max(0.01, -mv.z);
  vA = aAlpha;
  gl_Position = projectionMatrix * mv;
}`;
const GOTA_FRAG = /* glsl */ `
varying float vA;
void main() {
  vec2 q = gl_PointCoord - 0.5;
  float r = length(q);
  if (r > 0.5) discard;
  float a = smoothstep(0.5, 0.15, r) * vA;
  vec3 c = mix(vec3(0.70, 0.86, 0.98), vec3(1.0), smoothstep(0.3, 0.0, length(q + vec2(0.12, 0.12))));
  gl_FragColor = vec4(c, a);
}`;

// ── Tiempo ──
const entre = (t: number, a: number, b: number) => Math.min(1, Math.max(0, (t - a) / (b - a)));
const suave = (k: number) => k * k * (3 - 2 * k);
const mezcla = (a: number, b: number, k: number) => a + (b - a) * k;
const campana = (x: number, ancho: number) => Math.exp(-((x / ancho) ** 2));

/** Alto y espuma del agua en (x, d) en el segundo t; d es la distancia a la funda hacia la calle. */
function agua(x: number, d: number, t: number, largo: number): [number, number, number] {
  if (t < 3) return [0, 0, 0];
  const lado = (x / MEDIO) ** 2;
  if (t < CHOQUE) {
    const k = entre(t, 3, CHOQUE);
    const frente = mezcla(largo + 0.1, 0, k * (0.6 + 0.4 * k)) + 0.025 * lado;
    const nivel = mezcla(0.16, 0.34, k);
    const cresta = 0.13 * campana(d - frente - 0.07, 0.07);
    if (d < frente) return [0, 0, 0];
    // El frente de la ola es redondo (un cuarto de círculo), no una pared.
    const u = Math.min(1, (d - frente) / 0.075);
    const perfil = Math.sqrt(1 - (1 - u) ** 2);
    const rizo = 0.006 * Math.sin(d * 34 - t * 9 + x * 6);
    return [Math.max(0, (nivel + cresta + rizo) * perfil), (cresta / 0.13) * 1.1, suave(entre(d, frente + 0.004, frente + 0.04))];
  }
  const s = t - CHOQUE;
  const nivel = NIVEL - 0.12 * Math.exp(-s * 2.3) * Math.cos(s * 7.5);
  const golpe = 0.19 * Math.exp(-s * 4) * campana(d, 0.1);
  const regreso = 0.05 * Math.exp(-s * 1.6) * campana(d - 0.12 - 0.45 * s, 0.07);
  const rizo = 0.006 * Math.sin(d * 30 - t * 6 + x * 8) + 0.004 * Math.sin(x * 22 + t * 4 + d * 11);
  const alto = Math.min(H - 0.035, nivel + golpe + regreso + rizo);
  const espuma = Math.min(1, (golpe / 0.19) * 0.9 + (regreso / 0.05) * 0.45 + 0.35 * campana(d, 0.035) + 0.12);
  return [alto, espuma, 1];
}

/** Una pose del mundo: el piso de la compuerta (abajo al centro) en la caja, su escala y su giro. */
type Pose = { x: number; y: number; sx: number; sy: number; giro: number; inclina: number };

export function crearEscenaOla(canvas: HTMLCanvasElement, { cel = false }: { cel?: boolean } = {}): EscenaOla {
  const LIENZO_ = cel ? LIENZO_CEL : LIENZO;
  const largo = cel ? LARGO_CEL : LARGO;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, premultipliedAlpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.toneMappingExposure = 0.9;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const ambiente = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = ambiente;
  scene.environmentIntensity = 0.55;
  scene.add(new THREE.HemisphereLight(0xffffff, 0x9fb6c9, 0.55));
  const sol = new THREE.DirectionalLight(0xfff6ea, 1.35);
  sol.position.set(-0.6, 2.6, 2.2);
  sol.castShadow = true;
  sol.shadow.mapSize.set(1024, 1024);
  for (const k of ["left", "bottom"] as const) sol.shadow.camera[k] = -1.4;
  for (const k of ["right", "top"] as const) sol.shadow.camera[k] = 1.4;
  sol.shadow.bias = -0.0004;
  sol.shadow.normalBias = 0.01;
  scene.add(sol);

  // Cámara: mira de frente; en el plano z = 0 cada unidad es un ancho de la caja de las fotos.
  const anchoL = 1 + LIENZO_.izquierda + LIENZO_.derecha;
  const altoL = 1 + LIENZO_.arriba + LIENZO_.abajo;
  const fov = 24;
  const D = altoL / 2 / Math.tan(THREE.MathUtils.degToRad(fov / 2));
  const camara = new THREE.PerspectiveCamera(fov, anchoL / altoL, 0.1, 20);
  camara.position.set(0, 0, D);
  camara.lookAt(0, 0, 0);
  const cx = -LIENZO_.izquierda + anchoL / 2;
  const cy = -LIENZO_.arriba + altoL / 2;
  const enMundo = (bx: number, by: number) => ({ x: bx - cx, y: cy - by });

  let ultimoT = -1;
  // Al cargar el logo se vuelve a pintar el último cuadro (por si la animación ya está quieta en ?t=).
  let avisar = () => {};
  const listo = new Promise<void>((r) => (avisar = r));
  let faltan = 3; // el logo y las dos fotos pegadas
  const repintar = () => {
    if (ultimoT >= 0) cuadro(ultimoT);
    if (--faltan === 0) avisar();
  };
  const mundo = new THREE.Group();
  scene.add(mundo);
  const giro = new THREE.Group();
  mundo.add(giro);
  const cuerpo = compuertaQuieta(repintar);
  giro.add(cuerpo);

  // Piso imaginario: sombra de la compuerta y una mancha suave que se pierde en el fondo.
  const sombraMat = new THREE.ShadowMaterial({ opacity: 0, transparent: true });
  const piso = malla(new THREE.PlaneGeometry(3, 3), sombraMat, false);
  piso.rotation.x = -Math.PI / 2;
  piso.position.y = -0.001;
  mundo.add(piso);
  const manchaMat = new THREE.MeshBasicMaterial({ map: manchaPiso(), transparent: true, depthWrite: false, opacity: 0 });
  const mancha = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 0.8), manchaMat);
  mancha.rotation.x = -Math.PI / 2;
  mancha.position.set(-0.12, 0, 0);
  mundo.add(mancha);

  // El agua: un bloque del ancho de la compuerta del lado de la calle; arriba se mueve y su punta se pierde.
  const NX = 28;
  const NZ = cel ? 220 : 72;
  const W = MEDIO * 2 - 0.02;
  const aguaGeo = new THREE.BoxGeometry(W, 1, largo, NX, 1, NZ);
  aguaGeo.translate(0, 0.5, -T / 2 - 0.002 - largo / 2);
  const pos = aguaGeo.attributes.position as THREE.BufferAttribute;
  const n = pos.count;
  const esArriba = new Uint8Array(n);
  const dist = new Float32Array(n);
  const equis = new Float32Array(n);
  const lejos = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    esArriba[i] = pos.getY(i) > 0.5 ? 1 : 0;
    dist[i] = -T / 2 - 0.002 - pos.getZ(i);
    equis[i] = pos.getX(i);
    // Computadora: la punta se pierde en el fondo. Celular: la punta queda fuera del cuadro, el agua se ve entera.
    lejos[i] = cel ? 1 : 1 - suave(entre(dist[i], largo - 0.26, largo - 0.01));
  }
  const alfa = new THREE.BufferAttribute(new Float32Array(n), 1);
  const espumaAttr = new THREE.BufferAttribute(new Float32Array(n), 1);
  aguaGeo.setAttribute("aAlpha", alfa);
  aguaGeo.setAttribute("aFoam", espumaAttr);
  const aguaMat = new THREE.ShaderMaterial({
    vertexShader: AGUA_VERT,
    fragmentShader: AGUA_FRAG,
    uniforms: { uOp: { value: 0 }, uT: { value: 0 } },
    transparent: true,
    depthWrite: false,
    toneMapped: false,
  });
  const aguaM = new THREE.Mesh(aguaGeo, aguaMat);
  aguaM.renderOrder = 2;
  giro.add(aguaM);

  // Salpicadura: gotas y espuma que saltan contra la funda y caen de regreso, siempre del lado de la calle.
  const N = 170;
  const gotaPos = new Float32Array(N * 3);
  const gotaTam = new Float32Array(N);
  const gotaAlfa = new Float32Array(N);
  const gotasGeo = new THREE.BufferGeometry();
  gotasGeo.setAttribute("position", new THREE.BufferAttribute(gotaPos, 3));
  gotasGeo.setAttribute("aSize", new THREE.BufferAttribute(gotaTam, 1));
  gotasGeo.setAttribute("aAlpha", new THREE.BufferAttribute(gotaAlfa, 1));
  const gotasMat = new THREE.ShaderMaterial({
    vertexShader: GOTA_VERT,
    fragmentShader: GOTA_FRAG,
    uniforms: { uEsc: { value: 400 } },
    transparent: true,
    depthWrite: false,
    toneMapped: false,
  });
  const gotas = new THREE.Points(gotasGeo, gotasMat);
  gotas.renderOrder = 3;
  gotas.frustumCulled = false;
  giro.add(gotas);
  const azar = (() => {
    let s = 11;
    return () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
  })();
  const salto = Array.from({ length: N }, (_, i) => {
    const espuma = i < 60;
    return {
      x: (azar() * 2 - 1) * (MEDIO - 0.03),
      y: 0.4 + azar() * 0.16,
      vx: (azar() * 2 - 1) * 0.16,
      vy: espuma ? 0.4 + azar() * 0.5 : 0.9 + azar() * 0.7,
      vz: -(0.08 + azar() * (espuma ? 0.2 : 0.5)),
      tam: espuma ? 0.03 + azar() * 0.022 : 0.012 + azar() * 0.014,
      t0: CHOQUE - 0.02 + azar() * 0.22,
    };
  });

  // ── Poses ──
  const desdeFoto = (f: { x: number; y: number; w: number; h: number }, giroY: number): Pose => {
    const p = enMundo(f.x + f.w / 2, f.y + f.h);
    return { x: p.x, y: p.y, sx: f.w / (MEDIO * 2), sy: f.h / H, giro: giroY, inclina: 0 };
  };
  const INICIO = desdeFoto(FOTOS.compuerta, 0);
  const ponerPose = (pose: Pose) => {
    mundo.position.set(pose.x, pose.y, 0);
    mundo.scale.set(pose.sx, pose.sy, (pose.sx + pose.sy) / 2);
    mundo.rotation.x = pose.inclina;
    giro.rotation.y = pose.giro;
    mundo.updateMatrixWorld(true);
  };

  // La foto real pegada sobre la cara que mira a la cámara al empezar y al terminar (la compuerta por detrás). Con la escena quieta en esa pose, la foto pegada cae en el mismo lugar que la foto de la página, así el
  // cambio de foto a 3D no se ve; luego se desvanece mientras la compuerta gira y queda el modelo (dueño, 10-dic-2026).
  const caja = new THREE.Box3().setFromObject(cuerpo);
  const fotoPegada = (url: string, f: { x: number; y: number; w: number; h: number }, pose: Pose, zLocal: number) => {
    const mat = new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, toneMapped: false, opacity: 0, premultipliedAlpha: true });
    new THREE.TextureLoader().load(url, (tx) => {
      tx.colorSpace = THREE.SRGBColorSpace;
      tx.premultiplyAlpha = true; // sin orilla clara alrededor de la foto
      tx.anisotropy = 8;
      mat.map = tx;
      mat.needsUpdate = true;
      repintar();
    });
    const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), mat);
    m.renderOrder = 1;
    // Dónde va en el mundo: frente a la cámara, a la profundidad de esa cara, del tamaño que la deja exacta en la foto.
    ponerPose(pose);
    const zMundo = new THREE.Vector3(0, H / 2, zLocal).applyMatrix4(giro.matrixWorld).z;
    const k = (D - zMundo) / D;
    const c = enMundo(f.x + f.w / 2, f.y + f.h / 2);
    const enElMundo = new THREE.Matrix4().compose(
      new THREE.Vector3(c.x * k, c.y * k, zMundo),
      new THREE.Quaternion(),
      new THREE.Vector3(f.w * k, f.h * k, 1),
    );
    m.matrixAutoUpdate = false;
    m.matrix.copy(giro.matrixWorld.clone().invert().multiply(enElMundo));
    giro.add(m);
    return mat;
  };
  // Mientras la foto pegada está entera, el modelo de abajo se esconde (su orilla asomaría un poco alrededor de la
  // foto) y aparece despacio cuando empieza a girar; al final se va igual antes de volver a la foto.
  const matsCuerpo: THREE.Material[] = [];
  cuerpo.traverse((o) => {
    const m = (o as THREE.Mesh).material;
    if (m) for (const x of Array.isArray(m) ? m : [m]) if (!matsCuerpo.includes(x)) matsCuerpo.push(x);
  });
  const opacidadPropia = new Map(matsCuerpo.map((m) => [m, { op: m.opacity, tr: m.transparent }]));
  const cuerpoOpacidad = (k: number) => {
    cuerpo.visible = k > 0.001;
    for (const m of matsCuerpo) {
      const p = opacidadPropia.get(m)!;
      m.opacity = p.op * k;
      m.transparent = p.tr || k < 0.999;
    }
  };
  const pegadaCompuerta = fotoPegada(FOTO_COMPUERTA, FOTOS.compuerta, INICIO, caja.max.z + 0.002);
  const pisoAgua = enMundo(0.6, 0.8);
  const sAgua = 0.66 / (MEDIO * 2);
  const AGUA: Pose = { x: pisoAgua.x, y: pisoAgua.y, sx: sAgua, sy: sAgua, giro: GIRO_LADO, inclina: INCLINA };
  // De frente (la funda con el logo hacia nosotros), con el mismo lugar y tamaño que la funda de la foto final;
  // gira a ella un poco más abajo y sube lo que falta.
  // AJUSTE_FUNDA lo baja lo que hace falta para caer justo en la foto de la funda de la página (medido cuadro por
  // cuadro en celular y computadora; la foto de la página queda unos píxeles más abajo que la cuenta).
  const AJUSTE_FUNDA = -0.002;
  // y un poco más angosta: sus orillas redondas asomaban 2 px por lado.
  const FRENTE: Pose = (() => {
    const f = desdeFoto(FOTOS.funda, Math.PI);
    return { ...f, y: f.y + AJUSTE_FUNDA, sx: f.sx * (446 / 450) };
  })();
  const SUBE = FOTOS.compuerta.h * 0.18; // cuánto sube al final, en anchos de la caja
  const FRENTE_BAJO: Pose = { ...FRENTE, y: FRENTE.y - SUBE };
  // La foto real de la funda pegada sobre la cara del frente en esa pose: cae justo donde va la foto de la página.
  const pegadaFunda = fotoPegada(FOTO_FUNDA, FOTOS.funda, FRENTE, caja.min.z - 0.002);
  ponerPose(INICIO);
  const entrePoses = (a: Pose, b: Pose, k: number): Pose => ({
    x: mezcla(a.x, b.x, k),
    y: mezcla(a.y, b.y, k),
    sx: mezcla(a.sx, b.sx, k),
    sy: mezcla(a.sy, b.sy, k),
    giro: mezcla(a.giro, b.giro, k),
    inclina: mezcla(a.inclina, b.inclina, k),
  });

  let altoPx = 1;
  function cuadro(t: number) {
    ultimoT = t;
    // Empieza solo la compuerta por detrás; la ola golpea el frente; luego se levanta y sigue girando a nuestra
    // derecha hasta quedar de frente, enseñando la funda con el logo, y sube un poco hasta quedar exacta en el lugar y
    // tamaño de la funda de la foto final. Ahí la foto real de la funda aparece pegada encima sin que se note, el 3D
    // se va y la compuerta de la foto aparece enfrente. Nunca regresa a la vista de atrás (dueño, 10-dic-2026).
    const en = (f: readonly [number, number]) => suave(entre(t, f[0], f[1]));
    const lienzoOp = t >= DURACION ? 0 : en(FASES.lienzoEntra) * (1 - en(FASES.lienzoSale));
    // La foto de la compuerta (y su sombra) se va al empezar y al final aparece despacio enfrente de la funda.
    const compuertaOp = Math.max(1 - en(FASES.fotoSale), en(FASES.compuertaEntra));
    const fundaOp = en(FASES.fundaEntra);
    const fundaBaja = 0;

    let pose: Pose;
    if (t < FASES.giroAlPiso[0]) pose = INICIO;
    else if (t < FASES.giroAlPiso[1]) pose = entrePoses(INICIO, AGUA, en(FASES.giroAlPiso));
    else if (t < FASES.giroAlFrente[0]) pose = AGUA;
    else pose = entrePoses(AGUA, FRENTE_BAJO, en(FASES.giroAlFrente));
    if (t >= FASES.giroAlFrente[0]) pose = { ...pose, y: pose.y + SUBE * en(FASES.subeArriba) };
    ponerPose(pose);
    pegadaCompuerta.opacity = 1 - en(FASES.fotoAModelo);
    pegadaFunda.opacity = en(FASES.modeloAFoto);
    cuerpoOpacidad(en(FASES.modeloEntra) * (1 - en(FASES.modeloSale)));

    // La ola, el agua, el piso y las gotas se escribieron con otros segundos: tm los corre (DESFASE_AGUA).
    const tm = t + DESFASE_AGUA;
    const piso01 = suave(entre(tm, 2.1, 3)) * (1 - suave(entre(tm, 5.3, 6.1)));
    sombraMat.opacity = 0.3 * piso01;
    manchaMat.opacity = piso01;

    // Agua.
    const opAgua = suave(entre(tm, 3, 3.2)) * (1 - suave(entre(tm, 5, 5.6)));
    aguaMat.uniforms.uOp.value = opAgua;
    aguaMat.uniforms.uT.value = tm;
    aguaM.visible = opAgua > 0.001;
    if (aguaM.visible) {
      const ta = Math.min(tm, 5.6);
      for (let i = 0; i < n; i++) {
        const [h, e, p] = agua(equis[i], dist[i], ta, largo);
        if (esArriba[i]) pos.setY(i, Math.max(0.0005, h));
        alfa.setX(i, lejos[i] * p);
        espumaAttr.setX(i, esArriba[i] ? e : 0);
      }
      pos.needsUpdate = true;
      alfa.needsUpdate = true;
      espumaAttr.needsUpdate = true;
      aguaGeo.computeVertexNormals();
    }

    // Salpicadura.
    let vivas = 0;
    salto.forEach((g, i) => {
      const s = tm - g.t0;
      let a = 0;
      let px = 0;
      let py = -5;
      let pz = 0;
      if (s > 0 && s < 1.1) {
        px = g.x + g.vx * s;
        py = g.y + g.vy * s - 2.3 * s * s;
        pz = -T / 2 - 0.012 + g.vz * s;
        const sup = agua(px, -T / 2 - pz, tm, largo)[0];
        if (py > sup - 0.01 || s < 0.1) {
          a = Math.min(1, s * 12) * (1 - suave(entre(s, 0.7, 1.1)));
          vivas++;
        }
      }
      gotaPos.set([px, py, pz], i * 3);
      gotaTam[i] = g.tam;
      gotaAlfa[i] = a * opAgua;
    });
    gotas.visible = vivas > 0;
    gotasGeo.attributes.position.needsUpdate = true;
    gotasGeo.attributes.aSize.needsUpdate = true;
    gotasGeo.attributes.aAlpha.needsUpdate = true;
    gotasMat.uniforms.uEsc.value = (altoPx * camara.projectionMatrix.elements[5]) / 2 * ((pose.sx + pose.sy) / 2);

    renderer.render(scene, camara);
    return { lienzo: lienzoOp, funda: fundaOp, compuerta: compuertaOp, fundaBaja };
  }

  return {
    cuadro,
    listo,
    resize: (w, h) => {
      renderer.setSize(w, h, false);
      altoPx = renderer.getDrawingBufferSize(new THREE.Vector2()).y;
    },
    dispose: () => {
      scene.traverse((o) => {
        if (o instanceof THREE.Mesh || o instanceof THREE.Points) {
          o.geometry.dispose();
          const mats = Array.isArray(o.material) ? o.material : [o.material];
          for (const m of mats) {
            for (const v of Object.values(m)) if (v instanceof THREE.Texture) v.dispose();
            m.dispose();
          }
        }
      });
      ambiente.dispose();
      pmrem.dispose();
      renderer.dispose();
    },
  };
}
