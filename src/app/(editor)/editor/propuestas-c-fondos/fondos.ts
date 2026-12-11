// Las tres propuestas de dibujos de fondo de C (dueño, 10-dic-2026 en la noche: C necesita sus propios elementos,
// distintos de las gotas de B y de los planos, curvas de nivel y olas de raya de A). Cada una es una hoja de estilos que
// se agrega encima de la página de C de verdad, sin tocarla: el dibujo va en una capa detrás del contenido de cada parte
// y se desvanece arriba y abajo, así nunca se ve un corte entre partes. Sin palabras, sin lluvia, con los azules de C.

const svg = (s: string) => `url("data:image/svg+xml,${encodeURIComponent(s)}")`;

/** Partes claras, oscuras y el pie. */
const CLARA = '.diseno-e-fondo section[data-seccion]:not([class*="bg-[#0b2545]"])';
const OSCURA = '.diseno-e-fondo section[data-seccion][class*="bg-[#0b2545]"]';
const PIE = ".diseno-e .pie-e";
const PAR = ".diseno-e-fondo:nth-child(even)";

/** La capa del dibujo, que se desvanece en las dos orillas de cada parte. */
const capa = (orilla = "16%") => `
  content: "";
  position: absolute;
  inset: 0;
  z-index: -1;
  pointer-events: none;
  -webkit-mask-image: linear-gradient(180deg, transparent 0, #000 ${orilla}, #000 calc(100% - ${orilla}), transparent 100%);
  mask-image: linear-gradient(180deg, transparent 0, #000 ${orilla}, #000 calc(100% - ${orilla}), transparent 100%);`;

const base = `${PIE} { position: relative; isolation: isolate; }`;

// ── C-F1. Ondas en el agua ────────────────────────────────────────────────────────────────────────────────────────────
// Círculos que se abren como cuando cae algo en agua quieta: cada anillo más delgado y más tenue hacia afuera, con un
// filo claro por dentro que les da brillo. Uno grande en una esquina y uno chico en la contraria; cambian de lado en
// cada parte.
function ondas(color: string, filo: string, fuerza: number) {
  const anillos = [70, 140, 220, 310, 410, 520]
    .map((r, i) => {
      const o = (fuerza * (1 - i * 0.14)).toFixed(3);
      const w = (6 - i * 0.7).toFixed(2);
      return `<circle r='${r}' stroke='${color}' stroke-opacity='${o}' stroke-width='${w}'/><circle r='${r - 4}' stroke='${filo}' stroke-opacity='${Math.min(1, Number(o) * 1.5).toFixed(3)}' stroke-width='2.4'/>`;
    })
    .join("");
  return svg(`<svg xmlns='http://www.w3.org/2000/svg' width='1200' height='1200' viewBox='-600 -600 1200 1200'><g fill='none'>${anillos}<circle r='18' fill='${color}' fill-opacity='${(fuerza * 0.6).toFixed(3)}'/></g></svg>`);
}
const ONDA_CLARA = ondas("#1d6fbf", "#ffffff", 0.62);
const ONDA_OSCURA = ondas("#8ec5ff", "#cfe6ff", 0.55);

const GRANDE = "min(130vw, 1100px)";
const CHICA = "min(76vw, 600px)";
const der = (y: string, t: string) => `right calc(${t} / -2) top ${y} / ${t} auto no-repeat`;
const izq = (y: string, t: string) => `left calc(${t} / -2) bottom ${y} / ${t} auto no-repeat`;

export const FONDO_ONDAS = `${base}
${CLARA}::before, ${OSCURA}::before, ${PIE}::before {${capa("10%")}
  background: ${ONDA_CLARA} ${der("4%", GRANDE)}, ${ONDA_CLARA} ${izq("2%", CHICA)};
}
${PAR} section[data-seccion]:not([class*="bg-[#0b2545]"])::before {
  background: ${ONDA_CLARA} left calc(${GRANDE} / -2) top 4% / ${GRANDE} auto no-repeat, ${ONDA_CLARA} right calc(${CHICA} / -2) bottom 2% / ${CHICA} auto no-repeat;
}
${OSCURA}::before, ${PIE}::before {
  background: ${ONDA_OSCURA} ${der("6%", GRANDE)}, ${ONDA_OSCURA} ${izq("4%", CHICA)};
}`;

// ── C-F2. Olas en capas con brillo ───────────────────────────────────────────────────────────────────────────────────
// Tres olas rellenas, una detrás de otra, en azules de C cada vez más hondos, con un filo blanco en la cresta como
// cuando la luz pega en el agua. Van arriba y abajo de cada parte y se desvanecen antes de la orilla.
function olas(c1: string, c2: string, c3: string, brillo: string, fuerza: number, voltear = false) {
  const f = (y: number, a: number, fase: number) => {
    const p: string[] = [`M0 ${y}`];
    for (let x = 0; x < 1440; x += 240) {
      const s = (x / 240 + fase) % 2 === 0 ? -a : a;
      p.push(`Q${x + 120} ${y + s} ${x + 240} ${y}`);
    }
    return p.join(" ");
  };
  // Cada relleno se apaga hacia abajo con su propio degradado: la ola no termina en una raya.
  const capaOla = (y: number, a: number, fase: number, color: string, o: number) =>
    `<linearGradient id='g${y}' x1='0' y1='${y - a}' x2='0' y2='320' gradientUnits='userSpaceOnUse'><stop offset='0' stop-color='${color}' stop-opacity='${(o * fuerza).toFixed(3)}'/><stop offset='.55' stop-color='${color}' stop-opacity='${(o * fuerza * 0.6).toFixed(3)}'/><stop offset='1' stop-color='${color}' stop-opacity='0'/></linearGradient><path d='${f(y, a, fase)} V320 H0Z' fill='url(#g${y})'/><path d='${f(y, a, fase)}' fill='none' stroke='${brillo}' stroke-opacity='${(0.9 * fuerza).toFixed(3)}' stroke-width='4' stroke-linecap='round'/>`;
  const g = capaOla(90, 34, 0, c1, 0.9) + capaOla(150, 28, 1, c2, 0.92) + capaOla(215, 22, 0, c3, 0.95);
  return svg(`<svg xmlns='http://www.w3.org/2000/svg' width='1440' height='320' viewBox='0 0 1440 320' preserveAspectRatio='none'><g${voltear ? " transform='translate(1440 0) scale(-1 1)'" : ""}>${g}</g></svg>`);
}
const OLA_CLARA = olas("#bcd3ec", "#93b8e0", "#6a9bd2", "#ffffff", 1);
const OLA_CLARA_2 = olas("#bcd3ec", "#93b8e0", "#6a9bd2", "#ffffff", 1, true);
const OLA_OSCURA = olas("#1f5a96", "#2a6cb0", "#3a82c8", "#a9d4ff", 1);

export const FONDO_OLAS = `${base}
${CLARA}::before, ${OSCURA}::before, ${PIE}::before {${capa("12%")}
  background: ${OLA_CLARA} 50% 16% / 100% clamp(230px, 34vw, 440px) no-repeat, ${OLA_CLARA_2} 50% 86% / 100% clamp(230px, 34vw, 440px) no-repeat;
}
${PAR} section[data-seccion]:not([class*="bg-[#0b2545]"])::before {
  background: ${OLA_CLARA_2} 50% 16% / 100% clamp(230px, 34vw, 440px) no-repeat, ${OLA_CLARA} 50% 86% / 100% clamp(230px, 34vw, 440px) no-repeat;
}
${OSCURA}::before, ${PIE}::before {
  background: ${OLA_OSCURA} 50% 16% / 100% clamp(230px, 34vw, 440px) no-repeat, ${OLA_OSCURA} 50% 86% / 100% clamp(230px, 34vw, 440px) no-repeat;
}`;

// ── C-F3. Cantera de la entrada ──────────────────────────────────────────────────────────────────────────────────────
// Piedras de cantera como las de una fachada o un piso de entrada, en hiladas de distinto largo con su junta clara.
// Ocupan todo un lado de cada parte y se pierden hacia el otro, donde va más texto.
function cantera(color: string, junta: string, fuerza: number) {
  const filas = [
    [0, 150, 260, 380],
    [0, 90, 230, 330],
    [0, 190, 290, 380],
    [0, 120, 250, 330],
  ];
  const alto = 70;
  const tonos = [1, 0.55, 0.8, 0.4, 0.95, 0.65];
  let k = 0;
  const piedras = filas
    .flatMap((xs, f) => {
      const cortes = [...xs.slice(1), 420];
      return xs.map((x, i) => {
        const w = cortes[i] - x - 6;
        const o = (fuerza * tonos[k++ % tonos.length]).toFixed(3);
        return `<rect x='${x + 3}' y='${f * alto + 3}' width='${w}' height='${alto - 6}' rx='5' fill='${color}' fill-opacity='${o}' stroke='${junta}' stroke-opacity='${Math.min(1, fuerza * 3).toFixed(3)}' stroke-width='2.5'/>`;
      });
    })
    .join("");
  return svg(`<svg xmlns='http://www.w3.org/2000/svg' width='420' height='${alto * 4}' viewBox='0 0 420 ${alto * 4}'>${piedras}</svg>`);
}
const PIEDRA_CLARA = cantera("#1d6fbf", "#ffffff", 0.26);
const PIEDRA_OSCURA = cantera("#8ec5ff", "#cfe6ff", 0.22);
// Las piedras ocupan todo un lado de cada parte y se pierden hacia el otro, donde va más texto.
const esquina = (x: string) => `linear-gradient(${x === "0%" ? "90deg" : "270deg"}, #000 0%, #000 22%, rgba(0,0,0,.5) 48%, transparent 78%)`;
const mascara = (x: string) => `
  -webkit-mask-image: linear-gradient(180deg, transparent 0, #000 14%, #000 86%, transparent 100%), ${esquina(x)};
  -webkit-mask-composite: source-in;
  mask-image: linear-gradient(180deg, transparent 0, #000 14%, #000 86%, transparent 100%), ${esquina(x)};
  mask-composite: intersect;`;

export const FONDO_CANTERA = `${base}
${CLARA}::before, ${OSCURA}::before, ${PIE}::before {${capa("14%")}
  background: ${PIEDRA_CLARA} 0 0 / clamp(300px, 34vw, 460px) auto repeat;${mascara("100%")}
}
${PAR} section[data-seccion]:not([class*="bg-[#0b2545]"])::before {${mascara("0%")}
}
${OSCURA}::before, ${PIE}::before {
  background: ${PIEDRA_OSCURA} 0 0 / clamp(300px, 34vw, 460px) auto repeat;${mascara("0%")}
}`;

export const FONDOS: Record<string, string> = { ondas: FONDO_ONDAS, olas: FONDO_OLAS, cantera: FONDO_CANTERA };
