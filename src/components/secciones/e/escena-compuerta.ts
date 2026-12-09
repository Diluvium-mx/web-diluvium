// E-F1 «Gírela usted» en 3D (dueño, 8-dic-2026: como el juego de la tormenta del CRM, con la compuerta, el gato, los
// tornillos de abajo y la llave lo más parecidos a los de verdad).
//
// La compuerta copia la foto «¿Qué incluye el paquete?»: marco de acero negro en dos mitades que se abren hacia los
// lados, dos barras verticales, las diagonales de cada lado, el gato de rombo al centro (el tornillo va de arriba abajo
// y al girarlo el rombo empuja las dos mitades contra el marco de la puerta), los 5 tornillos de abajo (bajan la barra
// de abajo contra el piso) y la etiqueta de advertencia. Por fuera, la funda negra elástica con el logo. La llave es la
// matraca combinada de la caja: una boca de estrella con matraca y una boca abierta.
//
// Ejes: x a la derecha visto desde adentro, y arriba, z hacia adentro de la casa (la calle está en z negativa).
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

export type Vista = "dentro" | "fuera";

export type Escena = {
  /** 0 = suelta, 0.5 = gato apretado, 1 = tornillos apretados. */
  setAvance: (p: number) => void;
  setVista: (v: Vista) => void;
  /** abajo y arriba: lo que tapan las barras encima del modelo (px); la compuerta se centra en lo que queda. */
  resize: (w: number, h: number, abajo?: number, arriba?: number) => void;
  setActiva: (activa: boolean) => void;
  dispose: () => void;
};

// Medidas (metros).
const PUERTA = 0.5; // medio ancho del hueco de la puerta
const HULE = 0.012; // tira de hule pegada al marco
const H = 0.62; // alto de la compuerta
const T = 0.07; // grueso
const GZ = -0.1; // centro de la compuerta (el muro va de z = -0.2 a 0)
const MEDIO = 0.448; // medio ancho de la compuerta suelta
const ABRE = PUERTA - HULE - MEDIO; // lo que abre cada mitad con el gato
const TUBO = 0.022; // tubo cuadrado del marco
const VX = 0.165; // barras verticales de adentro
const PIE0 = 0.02; // abajo de la barra de abajo, suelta (hueco con el piso)
const PIE1 = 0.006; // apretada (contra el hule del piso)
const AGUA = 0.36; // nivel del agua en la calle
const PERNOS = [-0.376, -0.277, 0.04, 0.22, 0.41]; // los 5 tornillos, como en la foto
const GATO_VUELTAS = 6;
const PERNO_VUELTAS = 3;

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

// Tela de la funda: sarga fina en relieve (como en el juego).
const relieveTela = () =>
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
    [5, 3],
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
    x.beginPath();
    x.moveTo(26, 8);
    x.lineTo(42, 28);
    x.lineTo(10, 28);
    x.closePath();
    x.fill();
    x.fillStyle = "#555";
    for (let i = 0; i < 6; i++) x.fillRect(14, 48 + i * 17, i % 2 ? 110 : 140, 6);
    x.fillStyle = "#f6c31b";
    x.fillRect(176, 52, 66, 66);
    x.strokeStyle = "#111";
    x.lineWidth = 4;
    x.beginPath();
    x.moveTo(209, 60);
    x.lineTo(236, 110);
    x.lineTo(182, 110);
    x.closePath();
    x.stroke();
  });

/** Piso de duela de madera (tono medio, para que la compuerta y el charco se distingan). */
const piso = () =>
  lienzo(
    256,
    256,
    (x) => {
      const tonos = ["#a87b52", "#9c7049", "#b3865c", "#a27550"];
      for (let f = 0; f < 8; f++) {
        const corte = (f * 97) % 256;
        for (const [x0, w] of [[-256 + corte, 256], [corte, 256]]) {
          x.fillStyle = tonos[(f + (x0 < 0 ? 1 : 0)) % 4];
          x.fillRect(x0, f * 32, w, 32);
        }
        x.fillStyle = "rgba(60,35,15,0.5)";
        x.fillRect(0, f * 32, 256, 1.5);
        x.fillRect(corte, f * 32, 1.5, 32);
        for (let i = 0; i < 40; i++) {
          x.fillStyle = "rgba(70,40,15,0.08)";
          x.fillRect(Math.random() * 256, f * 32 + Math.random() * 32, 20 + Math.random() * 40, 1);
        }
      }
    },
    [4, 3],
  );

const banqueta = () =>
  lienzo(
    128,
    128,
    (x) => {
      x.fillStyle = "#9a9a96";
      x.fillRect(0, 0, 128, 128);
      for (let i = 0; i < 900; i++) {
        x.fillStyle = Math.random() < 0.5 ? "#8d8d89" : "#a6a6a2";
        x.fillRect(Math.random() * 128, Math.random() * 128, 2, 2);
      }
    },
    [10, 10],
  );

/** Barra entre dos puntos del plano de la compuerta (tubo cuadrado). */
function barra(mat: THREE.Material, x1: number, y1: number, x2: number, y2: number, z: number, t = TUBO, prof = TUBO) {
  const m = malla(new THREE.BoxGeometry(Math.hypot(x2 - x1, y2 - y1), t, prof), mat);
  m.position.set((x1 + x2) / 2, (y1 + y2) / 2, z);
  m.rotation.z = Math.atan2(y2 - y1, x2 - x1);
  return m;
}

/** La matraca combinada de la caja, acostada (su eje de giro es y). Boca de estrella en el origen, mango hacia +x. */
function llave(cromo: THREE.Material): THREE.Group {
  const g = new THREE.Group();
  const plano = new THREE.Group();
  plano.rotation.x = -Math.PI / 2;
  g.add(plano);
  const R = 0.021;
  const L = 0.215;
  // Boca de estrella (con el hueco de 12 picos aproximado a uno de 6).
  const aro = new THREE.Shape();
  aro.absarc(0, 0, R, 0, Math.PI * 2, false);
  const hueco = new THREE.Path();
  for (let i = 0; i <= 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    const r = i % 2 === 0 ? 0.0118 : 0.0102;
    if (i === 0) hueco.moveTo(Math.cos(a) * r, Math.sin(a) * r);
    else hueco.lineTo(Math.cos(a) * r, Math.sin(a) * r);
  }
  aro.holes.push(hueco);
  const gruesoAro = 0.009;
  const bocaAro = malla(new THREE.ExtrudeGeometry(aro, { depth: gruesoAro, bevelEnabled: true, bevelThickness: 0.0012, bevelSize: 0.0012, bevelSegments: 2, curveSegments: 28 }), cromo);
  bocaAro.position.z = -gruesoAro / 2;
  plano.add(bocaAro);
  // La palanquita de la matraca (lado y sentido).
  const palanca = malla(new THREE.BoxGeometry(0.006, 0.01, 0.003), std(0x2a2d31, { roughness: 0.5 }));
  palanca.position.set(-0.006, 0.0, gruesoAro / 2 + 0.002);
  plano.add(palanca);
  // Mango que se adelgaza, con la canal del centro.
  const mango = new THREE.Shape();
  mango.moveTo(R * 0.7, -0.0105);
  mango.lineTo(L - 0.016, -0.0072);
  mango.lineTo(L - 0.016, 0.0072);
  mango.lineTo(R * 0.7, 0.0105);
  mango.closePath();
  const gruesoMango = 0.0055;
  const cuerpo = malla(new THREE.ExtrudeGeometry(mango, { depth: gruesoMango, bevelEnabled: true, bevelThickness: 0.0012, bevelSize: 0.0012, bevelSegments: 2 }), cromo);
  cuerpo.position.z = -gruesoMango / 2;
  plano.add(cuerpo);
  const canal = malla(new THREE.BoxGeometry(L - 0.07, 0.004, 0.001), std(0x9aa1a9, { metalness: 1, roughness: 0.4 }), false);
  canal.position.set(L / 2, 0, gruesoMango / 2 + 0.0013);
  plano.add(canal);
  // Boca abierta, girada 15 grados como en la llave de verdad.
  const abierta = new THREE.Shape();
  const ra = 0.0165;
  const ab = 0.0072; // medio ancho de la abertura
  const a0 = Math.asin(ab / ra);
  abierta.absarc(0, 0, ra, a0, Math.PI * 2 - a0, false);
  abierta.lineTo(0.0, -ab);
  abierta.lineTo(0.0, ab);
  abierta.closePath();
  const boca = malla(new THREE.ExtrudeGeometry(abierta, { depth: gruesoMango + 0.001, bevelEnabled: true, bevelThickness: 0.0012, bevelSize: 0.0012, bevelSegments: 2, curveSegments: 24 }), cromo);
  boca.position.set(L, 0, -(gruesoMango + 0.001) / 2);
  boca.rotation.z = (15 * Math.PI) / 180;
  plano.add(boca);
  return g;
}

/** Cielo nublado de temporal (degradado), detrás de todo. */
const cieloTex = () =>
  lienzo(16, 256, (x) => {
    const g = x.createLinearGradient(0, 0, 0, 256);
    g.addColorStop(0, "#8fa2b3");
    g.addColorStop(0.45, "#b9c6d1");
    g.addColorStop(0.62, "#d9e0e6");
    g.addColorStop(1, "#d9e0e6");
    x.fillStyle = g;
    x.fillRect(0, 0, 16, 256);
  });

/** Repello de fachada: color con un poco de grano. */
const repello = (base: string, rep: [number, number]) =>
  lienzo(
    128,
    128,
    (x) => {
      x.fillStyle = base;
      x.fillRect(0, 0, 128, 128);
      for (let i = 0; i < 700; i++) {
        x.fillStyle = Math.random() < 0.5 ? "rgba(0,0,0,0.05)" : "rgba(255,255,255,0.06)";
        x.fillRect(Math.random() * 128, Math.random() * 128, 2, 2);
      }
    },
    rep,
  );

/** Ventana con marco de aluminio blanco y vidrio que refleja el cielo; con herrería si se pide. */
function ventana(w: number, h: number, reja: boolean): THREE.Group {
  const g = new THREE.Group();
  const marco = std(0xf2f2ef, { roughness: 0.4, metalness: 0.2 });
  const vidrio = std(0x5d7487, { roughness: 0.08, metalness: 0.6 });
  const v = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.02), vidrio);
  g.add(v);
  const t = 0.035;
  for (const [cx, cy, bw, bh] of [
    [0, h / 2, w + t, t],
    [0, -h / 2, w + t, t],
    [-w / 2, 0, t, h],
    [w / 2, 0, t, h],
    [0, 0, t * 0.7, h],
  ]) {
    const b = new THREE.Mesh(new THREE.BoxGeometry(bw, bh, 0.04), marco);
    b.position.set(cx, cy, 0.01);
    g.add(b);
  }
  const repisa = new THREE.Mesh(new THREE.BoxGeometry(w + 0.12, 0.04, 0.09), std(0xe9e4da));
  repisa.position.set(0, -h / 2 - 0.04, 0.04);
  g.add(repisa);
  if (reja) {
    const fierro = std(0x1d1f22, { roughness: 0.5, metalness: 0.5 });
    const n = Math.round(w / 0.11);
    for (let i = 0; i <= n; i++) {
      const b = new THREE.Mesh(new THREE.BoxGeometry(0.014, h + 0.06, 0.014), fierro);
      b.position.set(-w / 2 + (i * w) / n, 0, 0.07);
      g.add(b);
    }
    for (const y of [-h / 2 - 0.02, h / 2 + 0.02, 0]) {
      const b = new THREE.Mesh(new THREE.BoxGeometry(w + 0.04, 0.03, 0.02), fierro);
      b.position.set(0, y, 0.07);
      g.add(b);
    }
  }
  return g;
}

/** Un árbol sencillo de banqueta (tronco y copa de varias bolas). */
function arbol(): THREE.Group {
  const g = new THREE.Group();
  const tronco = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.1, 2.2, 10), std(0x6b5440, { roughness: 0.95 }));
  tronco.position.y = 1.1;
  g.add(tronco);
  const verdes = [0x4f7d43, 0x5c8a4c, 0x456f3b];
  const bolas: [number, number, number, number][] = [
    [0, 2.5, 0, 0.75],
    [0.5, 2.2, 0.2, 0.55],
    [-0.5, 2.25, -0.1, 0.6],
    [0.1, 2.0, -0.45, 0.5],
    [-0.2, 2.1, 0.45, 0.5],
    [0.25, 2.9, 0.1, 0.45],
  ];
  bolas.forEach(([x, y, z, r], i) => {
    const b = new THREE.Mesh(new THREE.IcosahedronGeometry(r, 1), std(verdes[i % 3], { roughness: 0.9, flatShading: true }));
    b.position.set(x, y, z);
    b.castShadow = true;
    g.add(b);
  });
  return g;
}

/** Lo que rodea la entrada: la sala por dentro, la fachada por fuera y la calle con las casas de enfrente. */
function ambientar(scene: THREE.Scene): (dt: number, t: number, nivel: number) => void {
  // Cielo.
  const domo = new THREE.Mesh(
    new THREE.SphereGeometry(30, 24, 16),
    new THREE.MeshBasicMaterial({ map: cieloTex(), side: THREE.BackSide, fog: false }),
  );
  scene.add(domo);

  // ── Por dentro: un mueble bajo con lámpara y un cuadro a la derecha de la puerta ──
  const madera = std(0x9a7452, { roughness: 0.6 });
  const mueble = new THREE.Group();
  const cuerpo = malla(new THREE.BoxGeometry(0.9, 0.62, 0.32), madera);
  cuerpo.position.y = 0.36;
  mueble.add(cuerpo);
  for (const sx of [-1, 1]) {
    const puerta = malla(new THREE.BoxGeometry(0.43, 0.56, 0.01), std(0xa98463, { roughness: 0.55 }));
    puerta.position.set(sx * 0.222, 0.36, 0.165);
    mueble.add(puerta);
    const jaladera = malla(new THREE.BoxGeometry(0.012, 0.12, 0.012), std(0x2a2a2a, { metalness: 0.6, roughness: 0.4 }));
    jaladera.position.set(sx * 0.03, 0.4, 0.176);
    mueble.add(jaladera);
    for (const sz of [-1, 1]) {
      const pata = malla(new THREE.CylinderGeometry(0.012, 0.009, 0.05, 8), std(0x2a2a2a));
      pata.position.set(sx * 0.41, 0.025, sz * 0.13);
      mueble.add(pata);
    }
  }
  const lampara = new THREE.Group();
  const pie = malla(new THREE.CylinderGeometry(0.06, 0.07, 0.2, 20), std(0xe7e1d6, { roughness: 0.35 }));
  pie.position.y = 0.1;
  const pantalla = malla(new THREE.CylinderGeometry(0.09, 0.13, 0.17, 24, 1, true), std(0xf7f1e4, { roughness: 0.9, side: THREE.DoubleSide, emissive: 0xffe7b8, emissiveIntensity: 0.35 }));
  pantalla.position.y = 0.3;
  lampara.add(pie, pantalla);
  lampara.position.set(0.25, 0.67, 0);
  mueble.add(lampara);
  const libros = malla(new THREE.BoxGeometry(0.2, 0.05, 0.15), std(0x34506b, { roughness: 0.7 }));
  libros.position.set(-0.22, 0.695, 0);
  mueble.add(libros);
  mueble.position.set(1.45 - 0.17, 0, 1.0);
  mueble.rotation.y = -Math.PI / 2;
  scene.add(mueble);
  const cuadro = new THREE.Group();
  const lienzoCuadro = malla(new THREE.BoxGeometry(0.5, 0.36, 0.02), std(0xffffff, {
    roughness: 0.8,
    map: lienzo(128, 96, (x) => {
      const g = x.createLinearGradient(0, 0, 0, 96);
      g.addColorStop(0, "#c9d8e2");
      g.addColorStop(0.6, "#e9dcc6");
      g.addColorStop(1, "#b9a27f");
      x.fillStyle = g;
      x.fillRect(0, 0, 128, 96);
      x.fillStyle = "#8a9a7b";
      x.beginPath();
      x.moveTo(0, 70);
      x.quadraticCurveTo(40, 40, 70, 62);
      x.quadraticCurveTo(100, 48, 128, 66);
      x.lineTo(128, 96);
      x.lineTo(0, 96);
      x.fill();
    }),
  }), false);
  const marcoCuadro = malla(new THREE.BoxGeometry(0.56, 0.42, 0.015), std(0x2b2b2b), false);
  marcoCuadro.position.z = -0.005;
  cuadro.add(marcoCuadro, lienzoCuadro);
  cuadro.position.set(PUERTA + 0.47, 1.3, 0.012);
  scene.add(cuadro);
  // Apagador junto a la puerta.
  const apagador = malla(new THREE.BoxGeometry(0.07, 0.11, 0.008), std(0xf4f2ee), false);
  apagador.position.set(PUERTA + 0.17, 1.15, 0.004);
  scene.add(apagador);

  // ── Por fuera: la fachada de la casa (otro color), ventana con herrería y lámpara junto a la puerta ──
  const fachadaMat = std(0xffffff, { map: repello("#d9b98c", [3, 2]), roughness: 0.95 });
  for (const s of [-1, 1]) {
    const f = malla(new THREE.PlaneGeometry(3, 2.6), fachadaMat, false);
    f.rotation.y = Math.PI;
    f.position.set(s * (PUERTA + 1.5), 1.3, -0.201);
    scene.add(f);
  }
  const fDintel = malla(new THREE.PlaneGeometry(PUERTA * 2, 0.5), fachadaMat, false);
  fDintel.rotation.y = Math.PI;
  fDintel.position.set(0, 2.35, -0.201);
  scene.add(fDintel);
  const vent = ventana(0.9, 0.85, true);
  vent.rotation.y = Math.PI;
  vent.position.set(-PUERTA - 0.9, 1.3, -0.205);
  scene.add(vent);
  const vent2 = ventana(0.9, 0.85, true);
  vent2.rotation.y = Math.PI;
  vent2.position.set(PUERTA + 1.05, 1.3, -0.205);
  scene.add(vent2);
  // Una maceta colgada junto a la ventana (la de abajo quedaría bajo el agua).
  const colgante = new THREE.Group();
  const potCol = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.08, 0.16, 18), std(0xb5683f, { roughness: 0.8 }));
  colgante.add(potCol);
  for (let i = 0; i < 7; i++) {
    const h = new THREE.Mesh(new THREE.SphereGeometry(0.06, 10, 8), std(0x4c7f45, { roughness: 0.8 }));
    const ang = (i / 7) * Math.PI * 2;
    h.scale.set(0.6, 1.4, 0.4);
    h.position.set(Math.cos(ang) * 0.08, 0.1 - (i % 2) * 0.15, Math.sin(ang) * 0.08);
    colgante.add(h);
  }
  const soporte = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.02, 0.2), std(0x1d1f22));
  soporte.position.set(0, 0.2, 0.1);
  colgante.add(soporte);
  colgante.position.set(-PUERTA - 1.75, 1.55, -0.33);
  scene.add(colgante);
  const farol = new THREE.Group();
  const cajaFarol = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.18, 0.1), std(0x1f2124, { metalness: 0.4, roughness: 0.5 }));
  const luzFarol = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.13, 0.07), std(0xfff3d6, { emissive: 0xffe2a8, emissiveIntensity: 0.6 }));
  luzFarol.position.z = -0.02;
  farol.add(cajaFarol, luzFarol);
  farol.position.set(PUERTA + 0.25, 1.75, -0.26);
  scene.add(farol);

  // ── La calle: árbol y poste en la banqueta, y la fila de casas de enfrente ──
  const a = arbol();
  a.position.set(-2.3, 0, -1.7);
  scene.add(a);
  const poste = new THREE.Group();
  const tubo = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.07, 5, 10), std(0x9aa0a6, { metalness: 0.5, roughness: 0.5 }));
  tubo.position.y = 2.5;
  const brazo = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.06, 1), std(0x9aa0a6, { metalness: 0.5 }));
  brazo.position.set(0, 4.9, 0.45);
  const lamp = new THREE.Mesh(new THREE.BoxGeometry(0.25, 0.08, 0.4), std(0x6d7379));
  lamp.position.set(0, 4.85, 0.95);
  poste.add(tubo, brazo, lamp);
  poste.position.set(2.6, 0, -1.6);
  scene.add(poste);

  const casas: { w: number; h: number; color: string; ventanas: number; porton?: boolean }[] = [
    { w: 4.2, h: 3.0, color: "#e6d3ad", ventanas: 1, porton: true },
    { w: 3.6, h: 5.6, color: "#c98f6b", ventanas: 2 },
    { w: 4.4, h: 3.2, color: "#b8c9cf", ventanas: 2, porton: true },
    { w: 3.8, h: 5.8, color: "#ede6d6", ventanas: 2 },
    { w: 4.0, h: 3.0, color: "#d8b06a", ventanas: 1, porton: true },
  ];
  const total = casas.reduce((t, c) => t + c.w, 0);
  let x0 = -total / 2 + 1.2;
  const zEnf = -7.2;
  for (const c of casas) {
    const g = new THREE.Group();
    const muro = new THREE.Mesh(new THREE.BoxGeometry(c.w, c.h, 0.3), std(0xffffff, { map: repello(c.color, [2, 2]), roughness: 0.95 }));
    muro.position.y = c.h / 2;
    g.add(muro);
    const pretil = new THREE.Mesh(new THREE.BoxGeometry(c.w + 0.04, 0.12, 0.36), std(0xf0ece4));
    pretil.position.y = c.h + 0.06;
    g.add(pretil);
    let xi = -c.w / 2 + 0.5;
    if (c.porton) {
      const porton = new THREE.Mesh(new THREE.BoxGeometry(2.2, 2.1, 0.05), std(0x3a3f45, { metalness: 0.4, roughness: 0.5 }));
      porton.position.set(-c.w / 2 + 1.35, 1.05, 0.17);
      g.add(porton);
      for (let i = 0; i < 9; i++) {
        const l = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.025, 0.06), std(0x2a2e33));
        l.position.set(-c.w / 2 + 1.35, 0.2 + i * 0.22, 0.18);
        g.add(l);
      }
      xi = -c.w / 2 + 2.75;
    }
    const puerta = new THREE.Mesh(new THREE.BoxGeometry(0.95, 2.1, 0.05), std(0x6b4a33, { roughness: 0.6 }));
    puerta.position.set(xi + 0.5, 1.05, 0.17);
    g.add(puerta);
    const libre = c.w / 2 - (xi + 1.1);
    if (libre > 0.8 && c.ventanas) {
      const v = ventana(Math.min(1.2, libre - 0.3), 1, true);
      v.position.set(xi + 1.1 + libre / 2, 1.35, 0.16);
      g.add(v);
    }
    if (c.h > 4) {
      for (let i = 0; i < c.ventanas; i++) {
        const v = ventana(1.1, 1, false);
        v.position.set(-c.w / 2 + (c.w / (c.ventanas + 1)) * (i + 1), 3.9, 0.16);
        g.add(v);
      }
    }
    g.position.set(x0 + c.w / 2, 0, zEnf);
    scene.add(g);
    x0 += c.w;
  }

  // ── La puerta de la casa, abierta hacia adentro y pegada a la pared izquierda (no tapa la compuerta) ──
  const hoja = new THREE.Group();
  const maderaPuerta = std(0x7a4b2c, { roughness: 0.55 });
  const tablero = malla(new THREE.BoxGeometry(0.96, 2.04, 0.04), maderaPuerta);
  tablero.position.set(0.5, 1.03, 0);
  hoja.add(tablero);
  for (const cara of [-1, 1]) {
    for (const [py, ph] of [[1.5, 0.75], [0.55, 0.75]]) {
      const tablerito = malla(new THREE.BoxGeometry(0.66, ph, 0.012), std(0x6a4026, { roughness: 0.6 }), false);
      tablerito.position.set(0.5, py, cara * 0.024);
      hoja.add(tablerito);
    }
    const manija = malla(new THREE.BoxGeometry(0.12, 0.022, 0.03), std(0xc9ccd0, { metalness: 0.9, roughness: 0.3 }), false);
    manija.position.set(0.86, 1.0, cara * 0.04);
    hoja.add(manija);
    const roseta = malla(new THREE.CylinderGeometry(0.025, 0.025, 0.01, 16), std(0xc9ccd0, { metalness: 0.9, roughness: 0.3 }), false);
    roseta.rotation.x = Math.PI / 2;
    roseta.position.set(0.9, 1.0, cara * 0.026);
    hoja.add(roseta);
  }
  hoja.position.set(-PUERTA, 0, 0.04);
  hoja.rotation.y = -THREE.MathUtils.degToRad(172);
  scene.add(hoja);

  // ── Las paredes de los lados de la sala (solo se ven desde adentro: si la cámara pasa por fuera, no estorban) ──
  const paredSala = std(0xa9bfb2, { roughness: 0.92 });
  for (const [x, giro] of [[1.45, -Math.PI / 2], [-2.15, Math.PI / 2]] as const) {
    const lado = malla(new THREE.PlaneGeometry(4.6, 2.6), paredSala, false);
    lado.rotation.y = giro;
    lado.position.set(x, 1.3, 2.3);
    scene.add(lado);
    const zoc = malla(new THREE.PlaneGeometry(4.6, 0.08), std(0xf1ede6, { roughness: 0.7 }), false);
    zoc.rotation.y = giro;
    zoc.position.set(x - Math.sign(x) * 0.006, 0.04, 2.3);
    scene.add(zoc);
  }
  // En la pared derecha, el mueble con un cuadro arriba y un reloj, para que se lea como la pared de una sala.
  const reloj = new THREE.Group();
  const caraReloj = malla(new THREE.CylinderGeometry(0.16, 0.16, 0.03, 32), std(0xf7f4ee, { roughness: 0.4 }), false);
  caraReloj.rotation.z = Math.PI / 2;
  const aroReloj = malla(new THREE.TorusGeometry(0.16, 0.015, 8, 32), std(0x2b2b2b), false);
  aroReloj.rotation.y = Math.PI / 2;
  const aguja1 = malla(new THREE.BoxGeometry(0.005, 0.1, 0.012), std(0x2b2b2b), false);
  aguja1.position.set(-0.02, 0.04, 0);
  const aguja2 = malla(new THREE.BoxGeometry(0.005, 0.012, 0.07), std(0x2b2b2b), false);
  aguja2.position.set(-0.02, 0, 0.03);
  reloj.add(caraReloj, aroReloj, aguja1, aguja2);
  reloj.position.set(1.43, 1.75, 2.1);
  scene.add(reloj);
  const cuadroLado = malla(new THREE.BoxGeometry(0.02, 0.55, 0.8), std(0xffffff, {
    roughness: 0.8,
    map: lienzo(128, 88, (x) => {
      x.fillStyle = "#e8eef0";
      x.fillRect(0, 0, 128, 88);
      x.fillStyle = "#7fa7b8";
      x.fillRect(0, 50, 128, 38);
      x.fillStyle = "#f0c26a";
      x.beginPath();
      x.arc(92, 30, 12, 0, Math.PI * 2);
      x.fill();
      x.strokeStyle = "#2b2b2b";
      x.lineWidth = 6;
      x.strokeRect(0, 0, 128, 88);
    }),
  }), false);
  cuadroLado.position.set(1.44, 1.4, 1.0);
  scene.add(cuadroLado);

  // ── Al fondo de la casa: la sala (se ve desde la calle a través de la puerta) ──
  const fondoZ = 4.6;
  const pared = malla(new THREE.BoxGeometry(8, 2.6, 0.1), std(0xe6d9c6, { roughness: 0.9 }), false);
  pared.position.set(0, 1.3, fondoZ + 0.05);
  scene.add(pared);
  const tapete = malla(new THREE.PlaneGeometry(2.4, 1.7), std(0xc9b48f, { roughness: 1 }), false);
  tapete.rotation.x = -Math.PI / 2;
  tapete.position.set(0.1, 0.004, fondoZ - 1.1);
  scene.add(tapete);
  const tela = std(0x4e6680, { roughness: 0.95 });
  const sofa = new THREE.Group();
  const asiento = malla(new THREE.BoxGeometry(2.0, 0.42, 0.85), tela, false);
  asiento.position.set(0, 0.21, 0);
  const respaldo = malla(new THREE.BoxGeometry(2.0, 0.5, 0.22), tela, false);
  respaldo.position.set(0, 0.62, 0.32);
  sofa.add(asiento, respaldo);
  for (const sx of [-1, 1]) {
    const brazoS = malla(new THREE.BoxGeometry(0.2, 0.62, 0.85), tela, false);
    brazoS.position.set(sx * 1.0, 0.31, 0);
    sofa.add(brazoS);
    const cojin = malla(new RoundedBoxGeometry(0.42, 0.38, 0.14, 3, 0.05), std(sx < 0 ? 0xe9c46a : 0xf1ece2, { roughness: 1 }), false);
    cojin.position.set(sx * 0.6, 0.58, 0.16);
    cojin.rotation.set(-0.2, 0, sx * 0.12);
    sofa.add(cojin);
  }
  sofa.position.set(0.1, 0, fondoZ - 0.5);
  scene.add(sofa);
  const mesa = new THREE.Group();
  const cubierta = malla(new THREE.BoxGeometry(1.0, 0.05, 0.55), std(0x8c623e, { roughness: 0.5 }), false);
  cubierta.position.y = 0.4;
  mesa.add(cubierta);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    const pata = malla(new THREE.CylinderGeometry(0.02, 0.02, 0.38, 8), std(0x2b2b2b), false);
    pata.position.set(sx * 0.44, 0.19, sz * 0.22);
    mesa.add(pata);
  }
  const florero = malla(new THREE.CylinderGeometry(0.05, 0.06, 0.18, 16), std(0xf3efe7, { roughness: 0.3 }), false);
  florero.position.set(0.2, 0.52, 0);
  mesa.add(florero);
  mesa.position.set(0.1, 0, fondoZ - 1.45);
  scene.add(mesa);
  const cuadroFondo = malla(new THREE.BoxGeometry(1.2, 0.7, 0.03), std(0xffffff, {
    roughness: 0.8,
    map: lienzo(128, 80, (x) => {
      x.fillStyle = "#f2e6d0";
      x.fillRect(0, 0, 128, 80);
      x.fillStyle = "#e07a4f";
      x.beginPath();
      x.arc(42, 40, 22, 0, Math.PI * 2);
      x.fill();
      x.fillStyle = "#2f6f73";
      x.fillRect(70, 18, 34, 44);
      x.strokeStyle = "#2b2b2b";
      x.lineWidth = 6;
      x.strokeRect(0, 0, 128, 80);
    }),
  }), false);
  cuadroFondo.position.set(0.1, 1.55, fondoZ - 0.02);
  scene.add(cuadroFondo);
  const lamparaPie = new THREE.Group();
  const varilla = malla(new THREE.CylinderGeometry(0.015, 0.015, 1.5, 8), std(0x2b2b2b), false);
  varilla.position.y = 0.75;
  const pantallaPie = malla(new THREE.CylinderGeometry(0.16, 0.22, 0.3, 20, 1, true), std(0xf7efdf, { side: THREE.DoubleSide, emissive: 0xffe4b0, emissiveIntensity: 0.5 }), false);
  pantallaPie.position.y = 1.6;
  lamparaPie.add(varilla, pantallaPie);
  lamparaPie.position.set(1.55, 0, fondoZ - 0.35);
  scene.add(lamparaPie);
  const luzSala = new THREE.PointLight(0xffd9a0, 1.2, 4, 2);
  luzSala.position.set(1.5, 1.6, fondoZ - 0.5);
  scene.add(luzSala);
  // Ventana del fondo con cortina que se mueve un poco.
  const ventFondo = ventana(1.0, 1.1, false);
  ventFondo.rotation.y = Math.PI;
  ventFondo.position.set(-2.1, 1.4, fondoZ - 0.01);
  scene.add(ventFondo);
  const cortina = malla(new THREE.PlaneGeometry(0.5, 1.5, 6, 1), std(0xf4ede0, { roughness: 1, side: THREE.DoubleSide }), false);
  cortina.position.set(-1.45, 1.35, fondoZ - 0.08);
  scene.add(cortina);
  const cortinaBase = Float32Array.from(cortina.geometry.attributes.position.array);

  // ── Lo que se mueve al fondo: cosas flotando en el agua, el árbol con el viento ──
  type Flota = { o: THREE.Object3D; v: number; z: number; fase: number; giro: number };
  const flotan: Flota[] = [];
  const hojaMat = std(0x7c8a3c, { roughness: 0.9, side: THREE.DoubleSide });
  const hojaSeca = std(0x8a6a3a, { roughness: 0.9, side: THREE.DoubleSide });
  for (let i = 0; i < 9; i++) {
    const h = new THREE.Mesh(new THREE.CircleGeometry(0.05, 6), i % 2 ? hojaMat : hojaSeca);
    h.rotation.x = -Math.PI / 2;
    h.scale.set(1, 0.55, 1);
    const g = new THREE.Group();
    g.add(h);
    flotan.push({ o: g, v: 0.12 + Math.random() * 0.1, z: -0.7 - Math.random() * 4, fase: Math.random() * 6, giro: (Math.random() - 0.5) * 0.6 });
  }
  const botella = new THREE.Group();
  const cuerpoB = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.22, 12), new THREE.MeshStandardMaterial({ color: 0xbfe0ea, roughness: 0.15, transparent: true, opacity: 0.75 }));
  cuerpoB.rotation.z = Math.PI / 2;
  const tapa = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.03, 8), std(0x2f73c9));
  tapa.rotation.z = Math.PI / 2;
  tapa.position.x = 0.13;
  botella.add(cuerpoB, tapa);
  flotan.push({ o: botella, v: 0.1, z: -1.6, fase: 1, giro: 0.15 });
  const rama = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.018, 0.5, 6), std(0x5f4630));
  rama.rotation.z = Math.PI / 2;
  const ramaG = new THREE.Group();
  ramaG.add(rama);
  flotan.push({ o: ramaG, v: 0.08, z: -2.8, fase: 2, giro: -0.1 });
  flotan.forEach((f, i) => {
    f.o.position.set(-6 + ((i * 1.37) % 12), 0, f.z);
    scene.add(f.o);
  });

  return (dt, t, nivel) => {
    for (const f of flotan) {
      f.o.position.x += f.v * dt;
      if (f.o.position.x > 6.5) f.o.position.x = -6.5;
      f.o.position.y = nivel + 0.004 + Math.sin(t * 1.6 + f.fase) * 0.006;
      f.o.rotation.y += f.giro * dt;
      f.o.visible = nivel > 0.05;
    }
    a.rotation.z = Math.sin(t * 0.9) * 0.015;
    a.rotation.x = Math.cos(t * 0.7) * 0.01;
    const pos = cortina.geometry.attributes.position;
    const arr = pos.array as Float32Array;
    for (let i = 0; i < pos.count; i++) {
      const x = cortinaBase[i * 3];
      const y = cortinaBase[i * 3 + 1];
      arr[i * 3 + 2] = cortinaBase[i * 3 + 2] + Math.sin(x * 9 + t * 1.5) * 0.02 * (0.75 - y / 1.5);
    }
    pos.needsUpdate = true;
  };
}

export function crearEscena(canvas: HTMLCanvasElement, { quieta = false }: { quieta?: boolean } = {}): Escena {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  const cielo = new THREE.Color(0xd9e0e6);
  scene.background = cielo;
  scene.fog = new THREE.Fog(cielo, 9, 26);
  const pmrem = new THREE.PMREMGenerator(renderer);
  const ambiente = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = ambiente;

  scene.add(new THREE.HemisphereLight(0xffffff, 0x8a7f70, 0.55));
  const sol = new THREE.DirectionalLight(0xfff4e6, 1.6);
  sol.position.set(-1.4, 3.4, 2.4);
  sol.castShadow = true;
  sol.shadow.mapSize.set(1024, 1024);
  sol.shadow.camera.left = -1.5;
  sol.shadow.camera.right = 1.5;
  sol.shadow.camera.top = 1.5;
  sol.shadow.camera.bottom = -1.5;
  sol.shadow.bias = -0.0004;
  sol.shadow.normalBias = 0.01;
  scene.add(sol);

  // ── La casa: muro con el hueco de la puerta, marco beige, piso de adentro, banqueta de afuera ──
  const muroMat = std(0xa9bfb2, { roughness: 0.92 }); // verde salvia suave: la compuerta negra resalta
  const alto = 2.1;
  const muroIzq = malla(new THREE.BoxGeometry(3, 2.6, 0.2), muroMat);
  muroIzq.position.set(-PUERTA - 1.5, 1.3, -0.1);
  const muroDer = muroIzq.clone();
  muroDer.position.x = PUERTA + 1.5;
  const dintel = malla(new THREE.BoxGeometry(PUERTA * 2, 2.6 - alto, 0.2), muroMat);
  dintel.position.set(0, alto + (2.6 - alto) / 2, -0.1);
  scene.add(muroIzq, muroDer, dintel);
  const marcoMat = std(0xd8c6a2, { roughness: 0.6 });
  for (const s of [-1, 1]) {
    const jamba = malla(new THREE.BoxGeometry(0.07, alto + 0.07, 0.025), marcoMat);
    jamba.position.set(s * (PUERTA + 0.035), (alto + 0.07) / 2, 0.0125);
    scene.add(jamba);
    const jambaFuera = jamba.clone();
    jambaFuera.position.z = -0.2125;
    scene.add(jambaFuera);
    // Cara de adentro del hueco, también beige.
    const cara = malla(new THREE.BoxGeometry(0.004, alto, 0.2), marcoMat);
    cara.position.set(s * (PUERTA - 0.002), alto / 2, -0.1);
    scene.add(cara);
  }
  const cabezal = malla(new THREE.BoxGeometry(PUERTA * 2 + 0.14, 0.07, 0.025), marcoMat);
  cabezal.position.set(0, alto + 0.035, 0.0125);
  scene.add(cabezal);
  // Zoclo de adentro.
  for (const s of [-1, 1]) {
    const z = malla(new THREE.BoxGeometry(2.9, 0.08, 0.012), std(0xf1ede6, { roughness: 0.7 }));
    z.position.set(s * (PUERTA + 0.07 + 1.45), 0.04, 0.006);
    scene.add(z);
  }

  const pisoDentro = malla(new THREE.PlaneGeometry(8, 5), std(0xffffff, { map: piso(), roughness: 0.55 }));
  pisoDentro.rotation.x = -Math.PI / 2;
  pisoDentro.position.set(0, 0, 2.5);
  scene.add(pisoDentro);
  const umbral = malla(new THREE.BoxGeometry(PUERTA * 2, 0.004, 0.2), std(0xcfc6b8, { roughness: 0.6 }));
  umbral.position.set(0, -0.002, -0.1);
  scene.add(umbral);
  const pisoFuera = malla(new THREE.PlaneGeometry(26, 8), std(0xffffff, { map: banqueta(), roughness: 0.95 }));
  pisoFuera.rotation.x = -Math.PI / 2;
  pisoFuera.position.set(0, -0.002, -4.2);
  scene.add(pisoFuera);

  const animarFondo = ambientar(scene);

  // Una maceta junto a la puerta (sala ordenada).
  const maceta = new THREE.Group();
  const olla = malla(new THREE.CylinderGeometry(0.13, 0.1, 0.28, 24), std(0xf1efea, { roughness: 0.5 }));
  olla.position.y = 0.14;
  maceta.add(olla);
  const hojaMat = std(0x3f7a4a, { roughness: 0.7 });
  for (let i = 0; i < 9; i++) {
    const h = malla(new THREE.SphereGeometry(0.075, 12, 10), hojaMat);
    const a = (i / 9) * Math.PI * 2;
    h.scale.set(0.55, 1.6, 0.3);
    h.position.set(Math.cos(a) * 0.06, 0.4 + (i % 3) * 0.05, Math.sin(a) * 0.06);
    h.rotation.set(Math.sin(a) * 0.5, -a, Math.cos(a) * 0.5);
    maceta.add(h);
  }
  maceta.position.set(-PUERTA - 1.25, 0, 0.85);
  scene.add(maceta);

  // Tira de hule en el contorno del hueco (lados y piso), donde aprieta la compuerta.
  const huleMat = std(0x141516, { roughness: 0.62 });
  for (const s of [-1, 1]) {
    const lado = malla(new THREE.BoxGeometry(HULE, H + 0.04, 0.05), huleMat);
    lado.position.set(s * (PUERTA - HULE / 2), (H + 0.04) / 2, GZ);
    scene.add(lado);
  }
  const huleSuelo = malla(new THREE.BoxGeometry(PUERTA * 2 - HULE * 2, PIE1, 0.08), huleMat);
  huleSuelo.position.set(0, PIE1 / 2, GZ);
  scene.add(huleSuelo);
  // Plastilina en las dos esquinas de abajo (verde y blanca ya amasadas).
  const plastiMat = std(0x8fc39d, { roughness: 0.9 });
  for (const s of [-1, 1]) {
    const bola = malla(new THREE.SphereGeometry(0.022, 14, 10), plastiMat);
    bola.scale.set(1, 0.6, 1.3);
    bola.position.set(s * (PUERTA - HULE - 0.006), 0.012, GZ + 0.045);
    scene.add(bola);
  }

  // ── La compuerta ──
  const compuerta = new THREE.Group();
  compuerta.position.set(0, 0, GZ);
  scene.add(compuerta);
  const acero = std(0x16181b, { roughness: 0.42, metalness: 0.55 });
  const cromo = std(0xdfe3e7, { metalness: 1, roughness: 0.22 });
  const zinc = std(0xc4ccd6, { metalness: 0.9, roughness: 0.35 });

  // Funda elástica: se estira con la compuerta (escala en x). Frente negro con el logo; atrás la base blanca.
  const elastico = new THREE.Group();
  compuerta.add(elastico);
  const relieve = relieveTela();
  const tela = std(0x17191d, { roughness: 0.94, bumpMap: relieve, bumpScale: 1.4 });
  const frente = malla(new RoundedBoxGeometry(MEDIO * 2, H - 0.028, 0.03, 4, 0.012), tela);
  frente.position.set(0, 0.028 + (H - 0.028) / 2, -T / 2 + 0.015);
  elastico.add(frente);
  const base = malla(new THREE.PlaneGeometry(MEDIO * 2 - 0.06, H - 0.09), std(0xf1f1ec, { roughness: 0.7 }), false);
  base.position.set(0, 0.028 + (H - 0.028) / 2, -T / 2 + 0.031);
  elastico.add(base);
  // La orilla acolchada de atrás: arriba y abajo se estiran con la funda.
  const acolchado = std(0x141619, { roughness: 0.88, bumpMap: relieve, bumpScale: 1.1 });
  for (const y of [H - 0.022, 0.05]) {
    const orilla = malla(new RoundedBoxGeometry(MEDIO * 2 - 0.02, 0.034, 0.018, 3, 0.007), acolchado);
    orilla.position.set(0, y, -T / 2 + 0.04);
    elastico.add(orilla);
  }

  // Logo al frente (no se estira).
  const logoMat = std(0xffffff, { transparent: true, alphaTest: 0.04, roughness: 0.7 });
  const lw = 0.36;
  const logo = malla(new THREE.PlaneGeometry(lw, lw * (561 / 2000)), logoMat, false);
  logo.rotation.y = Math.PI;
  logo.position.set(0, H - 0.07 - (lw * (561 / 2000)) / 2, -T / 2 - 0.0012);
  compuerta.add(logo);
  new THREE.TextureLoader().load("/media/versiones/e/logo-compuerta.png", (t) => {
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 8;
    logoMat.map = t;
    logoMat.needsUpdate = true;
    pedirCuadro();
  });

  // Marco de acero, atrás de la funda (mira a la casa).
  const zA = -T / 2 + 0.05; // plano de las barras
  const yAbajo = 0.028 + 0.035; // centro de la barra de abajo
  const yArriba = H - 0.035;
  const yMedio = (yAbajo + yArriba) / 2;
  const centro = new THREE.Group();
  compuerta.add(centro);
  const mitades = [-1, 1].map((s) => {
    const m = new THREE.Group();
    compuerta.add(m);
    const xo = s * (MEDIO - 0.011); // barra de la orilla
    const xi = s * VX; // barra vertical de adentro
    m.add(barra(acero, xo, yAbajo - 0.011, xo, yArriba + 0.011, zA));
    m.add(barra(acero, xi, yAbajo, xi, yArriba, zA));
    m.add(barra(acero, xo, yArriba, s * 0.02, yArriba, zA)); // entra en la funda del centro
    m.add(barra(acero, xo, yAbajo, s * 0.02, yAbajo, zA));
    m.add(barra(acero, xo, yMedio, xi, yMedio, zA, 0.018));
    m.add(barra(acero, xo, yArriba, xi, yMedio, zA, 0.02));
    m.add(barra(acero, xo, yAbajo, xi, yMedio, zA, 0.02));
    // Orilla acolchada del lado.
    const lado = malla(new RoundedBoxGeometry(0.03, H - 0.05, 0.018, 3, 0.007), acolchado);
    lado.position.set(s * (MEDIO - 0.016), 0.028 + (H - 0.028) / 2, -T / 2 + 0.04);
    m.add(lado);
    // Eslabón que une el gato con la barra vertical.
    m.add(barra(acero, xi, yMedio, xi - s * 0.062, yMedio, zA + 0.006, 0.016, 0.014));
    return { grupo: m, s };
  });
  // Camisas del centro donde corren las barras de arriba y de abajo.
  for (const y of [yArriba, yAbajo]) centro.add(barra(acero, -0.12, y, 0.12, y, zA, TUBO + 0.006, TUBO + 0.006));

  // Etiqueta de advertencia (abajo a la izquierda, como en la foto).
  const etq = malla(new THREE.PlaneGeometry(0.11, 0.069), std(0xffffff, { map: etiqueta(), roughness: 0.6 }), false);
  etq.position.set(-0.3, 0.16, -T / 2 + 0.032);
  mitades[0].grupo.add(etq);

  // La barra de abajo que bajan los tornillos (en tres partes que siguen a las mitades).
  const zapata = new THREE.Group();
  compuerta.add(zapata);
  const zapataPartes = [
    { m: malla(new THREE.BoxGeometry(MEDIO - 0.02, 0.018, TUBO + 0.012), acero), s: -1 },
    { m: malla(new THREE.BoxGeometry(0.3, 0.018, TUBO + 0.016), acero), s: 0 },
    { m: malla(new THREE.BoxGeometry(MEDIO - 0.02, 0.018, TUBO + 0.012), acero), s: 1 },
  ];
  for (const z of zapataPartes) {
    z.m.position.set(z.s * (MEDIO / 2 + 0.01), 0.009, -T / 2 + 0.035);
    zapata.add(z.m);
  }

  // Los 5 tornillos de abajo: cabeza hexagonal arriba y la rosca que baja hasta la barra de abajo.
  const pernos = PERNOS.map((x) => {
    const g = new THREE.Group();
    const lado = x < -VX ? -1 : x > VX ? 1 : 0;
    const padre = lado === 0 ? centro : mitades[lado < 0 ? 0 : 1].grupo;
    padre.add(g);
    g.position.set(x, 0, zA + 0.004);
    const cabeza = malla(new THREE.CylinderGeometry(0.011, 0.011, 0.009, 6), zinc);
    const rosca = malla(new THREE.CylinderGeometry(0.0045, 0.0045, 0.075, 10), zinc);
    const arandela = malla(new THREE.CylinderGeometry(0.009, 0.009, 0.002, 18), zinc);
    g.add(cabeza, rosca, arandela);
    return { g, cabeza, rosca, arandela };
  });

  // El gato: rombo de lámina negra, tornillo vertical cromado y la cabeza hexagonal arriba.
  const gato = new THREE.Group();
  centro.add(gato);
  const zG = zA + 0.012;
  const brazoL = 0.215;
  const brazos = Array.from({ length: 4 }, () => {
    const m = malla(new THREE.BoxGeometry(1, 0.026, 0.014), acero);
    gato.add(m);
    // Pestañas del canal (le dan el relieve de la lámina doblada).
    const p = malla(new THREE.BoxGeometry(1, 0.006, 0.022), acero);
    m.add(p);
    p.position.y = 0.012;
    p.scale.x = 0.94;
    return m;
  });
  const pivotes = Array.from({ length: 4 }, () => {
    const p = malla(new THREE.CylinderGeometry(0.014, 0.014, 0.03, 18), acero);
    p.rotation.x = Math.PI / 2;
    gato.add(p);
    const tapa = malla(new THREE.CylinderGeometry(0.0065, 0.0065, 0.032, 12), cromo);
    p.add(tapa);
    return p;
  });
  const tornilloLargo = 0.52;
  const tornillo = malla(new THREE.CylinderGeometry(0.0055, 0.0055, tornilloLargo, 12), cromo);
  gato.add(tornillo);
  const cabezaGato = new THREE.Group();
  gato.add(cabezaGato);
  const hexGato = malla(new THREE.CylinderGeometry(0.0115, 0.0115, 0.014, 6), cromo);
  const ojo = malla(new THREE.TorusGeometry(0.011, 0.0032, 8, 18), cromo);
  ojo.position.y = 0.017;
  cabezaGato.add(hexGato, ojo);

  // La llave.
  const matraca = llave(cromo);
  matraca.scale.setScalar(1.12);
  scene.add(matraca);

  // ── El agua de la calle ──
  const aguaGeo = new THREE.PlaneGeometry(26, 8, 96, 32);
  aguaGeo.rotateX(-Math.PI / 2);
  const aguaBase = Float32Array.from(aguaGeo.attributes.position.array);
  const aguaMat = new THREE.MeshPhysicalMaterial({ color: 0x3d6276, roughness: 0.18, metalness: 0, specularIntensity: 0.3, envMapIntensity: 0.45, transparent: true, opacity: 0.94 });
  const agua = new THREE.Mesh(aguaGeo, aguaMat);
  agua.position.set(0, AGUA, GZ - T / 2 - 4);
  agua.receiveShadow = true;
  scene.add(agua);
  // El agua dentro del hueco, hasta la funda.
  const aguaHueco = new THREE.Mesh(new THREE.PlaneGeometry(PUERTA * 2, 0.1), aguaMat);
  aguaHueco.rotation.x = -Math.PI / 2;
  aguaHueco.position.set(0, AGUA, -0.2 + 0.03);
  scene.add(aguaHueco);

  // Charco de adentro: crece mientras se cuela y se seca al quedar apretada.
  const charcoMat = new THREE.MeshStandardMaterial({ color: 0x5f9fd4, roughness: 0.08, transparent: true, opacity: 0.6, polygonOffset: true, polygonOffsetFactor: -2 });
  const charco = new THREE.Mesh(new THREE.CircleGeometry(1, 40), charcoMat);
  charco.rotation.x = -Math.PI / 2;
  charco.position.set(0, 0.0015, 0.12);
  scene.add(charco);

  // Gotas que se cuelan (por los lados y por debajo).
  const N = 420;
  const gotasGeo = new THREE.BufferGeometry();
  const gp = new Float32Array(N * 3);
  const gv = new Float32Array(N * 3);
  const vida = new Float32Array(N);
  gotasGeo.setAttribute("position", new THREE.BufferAttribute(gp, 3));
  const gotas = new THREE.Points(gotasGeo, new THREE.PointsMaterial({ color: 0x3d8fd6, size: 0.016, transparent: true, opacity: 0.95, depthWrite: false }));
  gotas.frustumCulled = false;
  scene.add(gotas);
  for (let i = 0; i < N; i++) {
    vida[i] = 0;
    gp[i * 3 + 1] = -10;
  }
  let siguiente = 0;
  const soltar = (x: number, y: number, z: number, vx: number, vy: number, vz: number) => {
    const i = siguiente;
    siguiente = (siguiente + 1) % N;
    gp[i * 3] = x;
    gp[i * 3 + 1] = y;
    gp[i * 3 + 2] = z;
    gv[i * 3] = vx;
    gv[i * 3 + 1] = vy;
    gv[i * 3 + 2] = vz;
    vida[i] = 1.1 + Math.random() * 0.5;
  };

  // ── Estado ──
  let avance = 0;
  let abre = 0; // 0 → ABRE
  const vueltaPerno = PERNOS.map(() => 0); // 0 → 1
  let charcoTam = 0.55;
  let nivelAgua = quieta ? AGUA : 0.16;
  const llavePos = new THREE.Vector3();
  let llaveLista = false;
  let llaveAng = -0.5;

  const poseGato = () => {
    const sw = 0.098 + abre; // medio ancho del rombo
    const ht = Math.sqrt(brazoL * brazoL - sw * sw); // medio alto
    const v: [number, number][] = [
      [0, yMedio + ht],
      [sw, yMedio],
      [0, yMedio - ht],
      [-sw, yMedio],
    ];
    brazos.forEach((b, i) => {
      const [x1, y1] = v[i];
      const [x2, y2] = v[(i + 1) % 4];
      b.position.set((x1 + x2) / 2, (y1 + y2) / 2, zG);
      b.rotation.z = Math.atan2(y2 - y1, x2 - x1);
      b.scale.x = Math.hypot(x2 - x1, y2 - y1) - 0.02;
    });
    pivotes.forEach((p, i) => p.position.set(v[i][0], v[i][1], zG));
    // El tornillo va del pivote de abajo al de arriba y asoma un poco arriba, donde entra la llave.
    const abajo = yMedio - ht - 0.022;
    const arriba = yMedio + ht + 0.04;
    tornillo.scale.y = (arriba - abajo) / tornilloLargo;
    tornillo.position.set(0, (abajo + arriba) / 2, zG + 0.012);
    cabezaGato.position.set(0, arriba + 0.007, zG + 0.012);
  };

  const aplicar = () => {
    // Fase 1 (0 → 0.5): el gato abre las dos mitades. Fase 2 (0.5 → 1): los 5 tornillos, uno por uno.
    const f1 = Math.min(1, avance / 0.5);
    abre = ABRE * f1;
    for (const m of mitades) m.grupo.position.x = m.s * abre;
    elastico.scale.x = (MEDIO + abre) / MEDIO;
    poseGato();
    const f2 = Math.max(0, (avance - 0.5) / 0.5) * PERNOS.length;
    PERNOS.forEach((_, i) => (vueltaPerno[i] = Math.min(1, Math.max(0, f2 - i))));
    const baja = vueltaPerno.reduce((a, b) => a + b, 0) / PERNOS.length;
    const pie = PIE0 + (PIE1 - PIE0) * baja;
    zapataPartes.forEach((z) => {
      z.m.position.y = pie + 0.009;
      z.m.position.x = z.s * (MEDIO / 2 + 0.01 + abre);
    });
    // El cuerpo de la compuerta sube lo que le falta a la barra de abajo para no encimarse.
    pernos.forEach((p, i) => {
      const k = vueltaPerno[i];
      const yCab = yAbajo + 0.05 - (PIE0 - pie) * 0.6;
      p.cabeza.position.y = yCab;
      p.cabeza.rotation.y = -k * Math.PI * 2 * PERNO_VUELTAS;
      p.arandela.position.y = yCab - 0.0055;
      const bajo = pie + 0.018;
      const largo = yCab - bajo;
      p.rosca.scale.y = largo / 0.075;
      p.rosca.position.y = bajo + largo / 2;
    });
    cabezaGato.rotation.y = -f1 * Math.PI * 2 * GATO_VUELTAS;
    pedirCuadro();
  };

  /** Dónde va la llave y en qué ángulo, según el avance (golpes de matraca de ida y vuelta). */
  const poseLlave = () => {
    const fase1 = avance < 0.5 || avance === 0;
    const target = new THREE.Vector3();
    let t: number;
    let golpes: number;
    if (fase1) {
      cabezaGato.getWorldPosition(target);
      target.y -= 0.002;
      t = Math.min(1, avance / 0.5);
      golpes = GATO_VUELTAS;
    } else {
      const f2 = Math.min(PERNOS.length - 1e-6, ((avance - 0.5) / 0.5) * PERNOS.length);
      const i = Math.floor(f2);
      pernos[i].cabeza.getWorldPosition(target);
      t = avance >= 1 ? 1 : f2 - i;
      golpes = PERNO_VUELTAS;
    }
    const s = t * golpes;
    const k = Math.floor(s);
    const f = s - k;
    const ida = 0.72;
    const a0 = (-28 * Math.PI) / 180;
    const a1 = (-152 * Math.PI) / 180;
    const ang = t >= 1 ? a0 : f < ida ? a0 + (a1 - a0) * (f / ida) : a1 + (a0 - a1) * ((f - ida) / (1 - ida));
    return { target, ang };
  };

  // ── Cámara ──
  const camara = new THREE.PerspectiveCamera(34, 1, 0.05, 40);
  const mira = { dentro: new THREE.Vector3(0, 0.33, -0.05), fuera: new THREE.Vector3(0, 0.4, -0.12) };
  const dir = { dentro: new THREE.Vector3(0.22, 0.4, 1).normalize(), fuera: new THREE.Vector3(-0.2, 0.42, -1).normalize() };
  let vista: Vista = "dentro";
  let vistaK = 0; // 0 = dentro, 1 = fuera
  let aspecto = 1;
  let altoLibre = 1;
  const distancia = () => {
    const ancho = 1.65;
    const altoV = 1.1;
    const fv = THREE.MathUtils.degToRad(camara.fov);
    const dV = altoV / 2 / (Math.tan(fv / 2) * altoLibre);
    const dH = ancho / 2 / (Math.tan(fv / 2) * aspecto * altoLibre);
    return Math.max(dV, dH) + 0.25;
  };
  const tmpA = new THREE.Vector3();
  const tmpB = new THREE.Vector3();
  const colocarCamara = (t: number) => {
    const e = t * t * (3 - 2 * t);
    const d = distancia();
    // Rodea la compuerta por un lado (no la atraviesa).
    const ang = e * Math.PI;
    const base = dir.dentro.clone();
    const r = Math.hypot(base.x, base.z);
    const a0 = Math.atan2(base.x, base.z);
    const af = Math.atan2(dir.fuera.x, dir.fuera.z);
    let delta = af - a0;
    if (delta > 0) delta -= Math.PI * 2; // por la derecha
    const a = a0 + delta * (ang / Math.PI);
    const y = base.y + (dir.fuera.y - base.y) * e;
    tmpA.set(Math.sin(a) * r, y, Math.cos(a) * r).normalize().multiplyScalar(d * (1 + 0.25 * Math.sin(e * Math.PI)));
    tmpB.lerpVectors(mira.dentro, mira.fuera, e);
    camara.position.copy(tmpB).add(tmpA);
    camara.lookAt(tmpB);
  };

  // ── Bucle ──
  let activa = false;
  let corre = false;
  let quiereCuadro = true;
  let ultimo = performance.now();
  let reloj = 0;
  function pedirCuadro() {
    quiereCuadro = true;
  }

  const cuadro = (ahora: number) => {
    const dt = Math.min(0.05, (ahora - ultimo) / 1000);
    ultimo = ahora;
    reloj += dt;

    // Sube el agua al llegar (una vez).
    if (nivelAgua < AGUA) nivelAgua = Math.min(AGUA, nivelAgua + dt * 0.07);
    agua.position.y = nivelAgua;
    aguaHueco.position.y = nivelAgua;
    // Olas suaves.
    if (!quieta) {
      const pos = aguaGeo.attributes.position;
      const arr = pos.array as Float32Array;
      for (let i = 0; i < pos.count; i++) {
        const x = aguaBase[i * 3];
        const z = aguaBase[i * 3 + 2];
        arr[i * 3 + 1] =
          Math.sin(x * 3.1 + reloj * 2.6) * 0.011 + Math.cos(z * 2.3 - reloj * 2.1) * 0.01 + Math.sin((x + z) * 6.5 + reloj * 3.4) * 0.004;
      }
      pos.needsUpdate = true;
      aguaGeo.computeVertexNormals();
    }

    if (!quieta) animarFondo(dt, reloj, nivelAgua);

    // Vista.
    const meta = vista === "fuera" ? 1 : 0;
    if (vistaK !== meta) {
      const paso = quieta ? 1 : dt / 1.8;
      vistaK = meta > vistaK ? Math.min(meta, vistaK + paso) : Math.max(meta, vistaK - paso);
    }
    colocarCamara(vistaK);

    // Llave: sigue la cabeza que toca, con suavidad al cambiar de tornillo.
    const { target, ang } = poseLlave();
    if (!llaveLista) {
      llavePos.copy(target);
      llaveLista = true;
    } else llavePos.lerp(target, quieta ? 1 : 1 - Math.pow(0.0005, dt));
    llaveAng += (ang - llaveAng) * (quieta ? 1 : 1 - Math.pow(0.000001, dt));
    matraca.position.copy(llavePos);
    matraca.position.y += Math.min(0.08, llavePos.distanceTo(target) * 1.5);
    matraca.rotation.y = llaveAng;
    matraca.visible = avance < 1 || vistaK < 0.5;

    // Lo que se cuela: por los lados mientras el gato está suelto; por abajo mientras los tornillos lo están.
    const lados = 1 - abre / ABRE;
    const abajo = 1 - vueltaPerno.reduce((a, b) => a + b, 0) / PERNOS.length;
    const sube = Math.max(0, nivelAgua - 0.02);
    if (!quieta) {
      const porLado = 70 * lados * dt;
      for (const s of [-1, 1]) {
        let n = porLado;
        while (n > 0) {
          if (Math.random() < n) {
            const hueco = PUERTA - HULE - (MEDIO + abre);
            soltar(s * (PUERTA - HULE - hueco / 2), 0.01 + Math.random() * sube * 0.9, GZ + T / 2, -s * Math.random() * 0.12, 0.05 + Math.random() * 0.1, 0.12 + Math.random() * 0.22);
          }
          n -= 1;
        }
      }
      let n = 90 * abajo * dt;
      while (n > 0) {
        if (Math.random() < n) soltar((Math.random() - 0.5) * (MEDIO + abre) * 2, 0.008, GZ + T / 2, (Math.random() - 0.5) * 0.05, 0.02, 0.1 + Math.random() * 0.18);
        n -= 1;
      }
    }
    for (let i = 0; i < N; i++) {
      if (vida[i] <= 0) continue;
      vida[i] -= dt;
      gv[i * 3 + 1] -= 9.8 * dt * 0.35;
      gp[i * 3] += gv[i * 3] * dt;
      gp[i * 3 + 1] += gv[i * 3 + 1] * dt;
      gp[i * 3 + 2] += gv[i * 3 + 2] * dt;
      if (gp[i * 3 + 1] < 0.003) {
        gp[i * 3 + 1] = 0.003;
        gv[i * 3 + 1] = 0;
        gv[i * 3] *= 0.96;
        gv[i * 3 + 2] *= 0.97;
      }
      if (vida[i] <= 0) gp[i * 3 + 1] = -10;
    }
    gotasGeo.attributes.position.needsUpdate = true;

    const metaCharco = 0.12 + 0.45 * Math.max(lados, abajo * 0.8);
    const fuga = lados + abajo;
    charcoTam += (metaCharco - charcoTam) * (quieta ? 1 : dt * (fuga > 0.05 ? 0.6 : 0.35));
    charco.scale.set(0.7 * charcoTam + 0.02, 0.32 * charcoTam + 0.02, 1);
    charcoMat.opacity = Math.min(0.6, charcoTam * 0.9);
    charco.visible = charcoTam > 0.13 || fuga > 0.01;

    renderer.render(scene, camara);
    quiereCuadro = false;
  };

  const bucle = (ahora: number) => {
    if (!corre) return;
    cuadro(ahora);
  };

  const encender = () => {
    if (corre || !activa) return;
    corre = true;
    ultimo = performance.now();
    renderer.setAnimationLoop(bucle);
  };
  const apagar = () => {
    corre = false;
    renderer.setAnimationLoop(null);
  };

  aplicar();
  colocarCamara(0);

  return {
    setAvance(p) {
      avance = Math.min(1, Math.max(0, p));
      aplicar();
      if (!corre && quiereCuadro) cuadro(performance.now());
    },
    setVista(v) {
      vista = v;
    },
    resize(w, h, abajo = 0, arriba = 0) {
      const util = Math.max(1, h - abajo - arriba);
      aspecto = w / util;
      altoLibre = util / Math.max(1, h);
      camara.aspect = w / Math.max(1, h);
      // Corre la imagen para que la compuerta quede al centro de lo que no tapan las barras.
      camara.setViewOffset(w, h, 0, (abajo - arriba) / 2, w, h);
      camara.updateProjectionMatrix();
      renderer.setSize(w, h, false);
      cuadro(performance.now());
    },
    setActiva(a) {
      activa = a;
      if (a) encender();
      else apagar();
    },
    dispose() {
      apagar();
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
