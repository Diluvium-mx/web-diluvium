// Propuestas de fondos de la versión G (dueño, 8-dic-2026: «ninguna parte se queda en texto sobre blanco»; el ejemplo
// es F). Se ven en /editor/propuestas-g-fondos o con ?fondo=f1, f2 o f3 en la dirección de G. Sin «fondo», G se ve
// como hoy. Mientras el dueño elige, solo cambian la primera pantalla y unas partes de la portada y de la ficha
// (PARTES). Con su elección, ese diseño se aplica a todas las partes y lo demás de este archivo se quita.

import type { ReactNode } from "react";
import type { Fondo } from "./config";

export type Parte = "entrada" | "confianza" | "conysin" | "resenas" | "historia" | "fichaArriba" | "beneficios" | "detalles";

type Diseno = {
  /** Clases del fondo de la sección. */
  seccion: string;
  /** Fondo oscuro: letra blanca. */
  oscuro?: boolean;
  /** Texto grande y difuminado atrás. */
  marca?: string;
  colorMarca?: string;
};

/** Cómo se ve hoy (sin «fondo»): las mismas clases de antes, para que nada cambie. */
const HOY: Record<Parte, Diseno> = {
  entrada: { seccion: "bg-niebla" },
  confianza: { seccion: "border-y border-linea bg-white" },
  conysin: { seccion: "" },
  resenas: { seccion: "" },
  historia: { seccion: "" },
  fichaArriba: { seccion: "" },
  beneficios: { seccion: "" },
  detalles: { seccion: "border-t border-linea" },
};

const AZUL_HONDO = "bg-[linear-gradient(135deg,#083e72_0%,#0a559a_100%)]";
const AZUL_HONDO_2 = "bg-[linear-gradient(160deg,#0a559a_0%,#083e72_100%)]";
const CALIDO = "bg-[linear-gradient(180deg,#fff7ea_0%,#ffe6bf_100%)]";
const CIELO = "bg-[linear-gradient(180deg,#e8f1fb_0%,#d3e5f7_100%)]";
const CIELO_SUAVE = "bg-[linear-gradient(180deg,#e2edf9_0%,#f4f8fd_100%)]";
const CIELO_SUAVE_2 = "bg-[linear-gradient(180deg,#f4f8fd_0%,#e2edf9_100%)]";
const AMANECER = "bg-[linear-gradient(135deg,#fff3df_0%,#e7f0fa_100%)]";
const AGUA_ARRIBA = "bg-[linear-gradient(180deg,#f3f8fd_0%,#e4eff9_100%)]";
const AGUA_HONDA = "bg-[linear-gradient(180deg,#0a559a_0%,#062f57_100%)]";

const BLANCA = "text-white/[0.07]";
const NARANJA = "text-boton/[0.22]";
const MARINA = "text-marino/[0.08]";
const MARINA_SUAVE = "text-marino/[0.06]";

const DISENOS: Record<Exclude<Fondo, "hoy">, Record<Parte, Diseno>> = {
  // F1. Azul y naranja: bloques de color fuertes que se turnan (azul hondo, crema cálida y cielo), la palabra clave
  // en naranja o subrayada con marcatextos naranja, y la palabra grande difuminada atrás.
  f1: {
    entrada: { seccion: AZUL_HONDO, oscuro: true, marca: "AGUA", colorMarca: BLANCA },
    confianza: { seccion: "bg-[#fff1d9]" },
    conysin: { seccion: CALIDO, marca: "SECO", colorMarca: NARANJA },
    resenas: { seccion: CIELO, marca: "4.9", colorMarca: MARINA },
    historia: { seccion: AZUL_HONDO_2, oscuro: true, marca: "2,000", colorMarca: BLANCA },
    fichaArriba: { seccion: "bg-[linear-gradient(180deg,#e8f1fb_0%,#f4f8fc_100%)]", marca: "50 cm", colorMarca: MARINA },
    beneficios: { seccion: CALIDO, marca: "ACERO", colorMarca: NARANJA },
    detalles: { seccion: CIELO, marca: "DUDAS", colorMarca: MARINA },
  },
  // F2. Cielo suave (lo más parecido a F): azules muy claros en degradado, manchas de luz naranja y azul difuminadas
  // y la palabra clave en azul claro.
  f2: {
    entrada: { seccion: CIELO_SUAVE, marca: "agua", colorMarca: MARINA_SUAVE },
    confianza: { seccion: "bg-[#eaf2fb]" },
    conysin: { seccion: CIELO_SUAVE_2, marca: "seco", colorMarca: MARINA_SUAVE },
    resenas: { seccion: CIELO_SUAVE, marca: "4.9", colorMarca: MARINA_SUAVE },
    historia: { seccion: AMANECER, marca: "2,000", colorMarca: MARINA_SUAVE },
    fichaArriba: { seccion: "bg-[linear-gradient(180deg,#e2edf9_0%,#f4f8fd_60%)]", marca: "50 cm", colorMarca: MARINA_SUAVE },
    beneficios: { seccion: AMANECER, marca: "seco", colorMarca: MARINA_SUAVE },
    detalles: { seccion: CIELO_SUAVE_2, marca: "dudas", colorMarca: MARINA_SUAVE },
  },
  // F3. La línea del agua (el nombre de G): en las partes claras el agua sube por abajo con su orilla en olas, como en
  // la regla de la entrada; las oscuras son agua honda con olas claras. La palabra clave lleva una ola naranja abajo.
  f3: {
    entrada: { seccion: AGUA_ARRIBA, marca: "50 cm", colorMarca: MARINA },
    confianza: { seccion: "bg-[#b9d6f1]" },
    conysin: { seccion: AGUA_HONDA, oscuro: true, marca: "SECO", colorMarca: BLANCA },
    resenas: { seccion: AGUA_ARRIBA, marca: "4.9", colorMarca: MARINA },
    historia: { seccion: AGUA_HONDA, oscuro: true, marca: "2,000", colorMarca: BLANCA },
    fichaArriba: { seccion: AGUA_ARRIBA, marca: "50 cm", colorMarca: MARINA },
    beneficios: { seccion: AGUA_ARRIBA, marca: "ACERO", colorMarca: MARINA },
    detalles: { seccion: AGUA_HONDA, oscuro: true, marca: "DUDAS", colorMarca: BLANCA },
  },
};

export function disenoDe(fondo: Fondo, parte: Parte): Diseno {
  return fondo === "hoy" ? HOY[parte] : DISENOS[fondo][parte];
}

/** Clases de la sección: su fondo y, si lleva adornos, lo que los mantiene atrás. */
export function claseSeccion(fondo: Fondo, parte: Parte): string {
  const d = disenoDe(fondo, parte);
  return fondo === "hoy" ? d.seccion : `relative isolate overflow-hidden ${d.seccion} ${d.oscuro ? "text-white" : ""}`;
}

/** La palabra clave del título. */
export function Resalta({ fondo, oscuro = false, children }: { fondo: Fondo; oscuro?: boolean; children: ReactNode }) {
  if (fondo === "f1") {
    return oscuro ? (
      <span className="text-boton">{children}</span>
    ) : (
      <span className="bg-[linear-gradient(transparent_60%,rgb(248_160_29/0.5)_60%)] [box-decoration-break:clone]">{children}</span>
    );
  }
  if (fondo === "f2") return <span className={oscuro ? "text-[#9fd0ff]" : "text-[#1f78d1]"}>{children}</span>;
  if (fondo === "f3") {
    return <span className="underline decoration-boton decoration-wavy decoration-[3px] underline-offset-[8px] [text-decoration-skip-ink:none]">{children}</span>;
  }
  return <>{children}</>;
}

function Marca({ texto, color, izquierda = false }: { texto: string; color: string; izquierda?: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute -z-10 ${izquierda ? "top-2 left-[-3%]" : "top-3 right-[-4%]"} font-titulo text-[clamp(96px,22vw,280px)] leading-none font-black tracking-[-0.04em] whitespace-nowrap blur-[3px] select-none ${color}`}
    >
      {texto}
    </span>
  );
}

/** F2: dos manchas de luz difuminadas, una naranja y una azul. */
function Manchas() {
  return (
    <>
      <span aria-hidden="true" className="pointer-events-none absolute -top-28 -left-28 -z-10 size-[340px] rounded-full bg-boton/25 blur-3xl sm:size-[460px]" />
      <span aria-hidden="true" className="pointer-events-none absolute -right-32 -bottom-24 -z-10 size-[380px] rounded-full bg-[#5aa6ec]/30 blur-3xl sm:size-[520px]" />
    </>
  );
}

/** F3, partes claras: el agua sube por abajo con su orilla en olas y una línea blanca, como el agua de la entrada. */
function Agua() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[22%] bg-[linear-gradient(180deg,#cfe3f6_0%,#a9cdef_100%)]">
      <svg viewBox="0 0 1440 60" preserveAspectRatio="none" className="absolute bottom-[calc(100%-1px)] left-0 h-[26px] w-full sm:h-[40px]" focusable="false">
        <path d="M0 30 C 180 6 360 6 540 30 S 900 54 1080 30 S 1350 8 1440 24 V60 H0 Z" fill="#cfe3f6" />
        <path d="M0 30 C 180 6 360 6 540 30 S 900 54 1080 30 S 1350 8 1440 24" fill="none" stroke="#ffffff" strokeOpacity="0.85" strokeWidth="3" vectorEffect="non-scaling-stroke" />
      </svg>
    </div>
  );
}

/** F3, partes oscuras: olas claras arriba, como la superficie del agua vista de cerca. */
function Olas() {
  return (
    <svg aria-hidden="true" viewBox="0 0 1440 120" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[70px] w-full sm:h-[110px]" focusable="false">
      <path d="M0 40 C 200 10 400 10 600 40 S 1000 70 1200 40 S 1380 18 1440 28" fill="none" stroke="#ffffff" strokeOpacity="0.16" strokeWidth="2" vectorEffect="non-scaling-stroke" />
      <path d="M0 70 C 220 44 420 44 640 70 S 1040 96 1240 70 S 1400 52 1440 60" fill="none" stroke="#ffffff" strokeOpacity="0.1" strokeWidth="2" vectorEffect="non-scaling-stroke" />
      <path d="M0 100 C 240 78 460 78 680 100 S 1080 120 1280 100 S 1420 86 1440 92" fill="none" stroke="#ffffff" strokeOpacity="0.06" strokeWidth="2" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

/** Lo que va atrás de cada parte (nada en «hoy» y en la franja de confianza). */
export function Adornos({ fondo, parte }: { fondo: Fondo; parte: Parte }) {
  if (fondo === "hoy" || parte === "confianza") return null;
  const d = disenoDe(fondo, parte);
  return (
    <>
      {fondo === "f2" && <Manchas />}
      {/* En la entrada la foto va a la derecha: ahí la palabra va atrás del título, como en F. */}
      {d.marca && <Marca texto={d.marca} color={d.colorMarca ?? MARINA} izquierda={parte === "entrada"} />}
      {fondo === "f3" && (d.oscuro ? <Olas /> : <Agua />)}
    </>
  );
}
