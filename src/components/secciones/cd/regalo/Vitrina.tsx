"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type PointerEvent as EventoPuntero, type ReactNode } from "react";
import { CajaRegalo, Clima, Icono } from "./dibujos";
import type { Estado, Mar } from "./estados";

// La pantalla animada de la ventana del regalo (dueño, 10-dic-2026), entre «Su regalo de Diluvium» y «Deje su correo
// y se lo mandamos gratis». Tres partes, una tras otra:
//   1. Las lluvias en la ciudad o el estado de quien visita: hoy, mañana y pasado, del pronóstico por municipio del
//      Servicio Meteorológico Nacional de Conagua (app/(sitio)/pronostico/route.ts; dueño 11-dic). Si no se sabe su
//      estado, o el pronóstico no contesta, la temporada de lluvias y ciclones de su estado (o de México), con cuánto
//      falta. Números de lluvia inventados nunca: los de ejemplo solo se ven en esta Mac con «?lluvia=si» o «no». Solo
//      si no se supo dónde vive sale «¿En qué estado vive? Elíjalo», que abre la lista de los 32 estados con el diseño
//      de la versión (ListaEstados.tsx; dueño 11-dic).
//   2. Las guías gratuitas en fila, cada una con su portada en chico. Se tocan para verlas (dueño 11-dic).
//   3. Las ofertas de temporada, sin fechas ni cuenta regresiva (dueño 11-dic).
// Dos maneras de moverla: «historias» (A: rayitas arriba como los estados de WhatsApp, se toca a la derecha o a la
// izquierda para avanzar o regresar) y «cajas» (B y C: tres cajitas de regalo a la izquierda que se abren).
// Se detiene con el ratón encima, mientras la lista de estados está abierta y si la persona pidió menos movimiento.

export type EstiloVitrina = "historias" | "cajas";

/* ───────────── Datos ───────────── */

const DIAS_LARGOS = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"];
const DIAS_CORTOS = ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"];
const DIA_MS = 86_400_000;

/** Las guías gratuitas que se prometen (PDF). Hay que escribirlas antes de publicar la página. Su portada es
 *  public/media/regalo/guia-<número>.webp. */
const GUIAS = [
  { titulo: "Antes de que llueva", tema: "Cómo preparar su casa y su entrada" },
  { titulo: "Durante la inundación", tema: "Qué hacer paso a paso" },
  { titulo: "Después del agua", tema: "Cómo limpiar y revisar sin riesgos" },
  { titulo: "Mochila de emergencia", tema: "Qué llevar si tiene que salir" },
  { titulo: "Coladeras y desagües", tema: "Cómo revisarlos para que no se tapen" },
] as const;

const mismoDia = (a: Date, b: Date) => a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
const soloDia = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate());

function diaCorto(d: Date, ahora: Date) {
  if (mismoDia(d, ahora)) return "Hoy";
  return mismoDia(d, new Date(ahora.getTime() + DIA_MS)) ? "Mañana" : DIAS_CORTOS[d.getDay()];
}


/** Un día del pronóstico: probabilidad de lluvia (0 a 100) y cómo estará el cielo. */
export type DiaLluvia = { fecha: Date; prob: number; cielo: string };

/** Cómo sale la parte de las lluvias. «real» es la de la página; las otras tres son atajos de esta Mac. */
export type ModoLluvia = "real" | "temporada" | "si" | "manana" | "no";

/** Solo en esta Mac («?lluvia=si», «manana» o «no»): tres días de ejemplo, fijos por estado. */
function pronosticoDeEjemplo(nombre: string, modo: "si" | "manana" | "no", ahora: Date): DiaLluvia[] {
  const semilla = [...nombre].reduce((s, c) => (s * 31 + c.charCodeAt(0)) % 997, 7);
  return [0, 1, 2].map((mas, i) => {
    const ruido = (semilla + i * 37) % 10;
    const crudo = modo === "si" ? [70, 85, 55][i] + ruido - 5 : modo === "manana" ? [10, 75, 60][i] + (ruido % 6) : [10, 5, 0][i] + (ruido % 6);
    const prob = Math.max(0, Math.min(95, Math.round(crudo / 5) * 5));
    return { fecha: new Date(soloDia(ahora).getTime() + mas * DIA_MS), prob, cielo: prob >= 30 ? "Lluvia" : "Despejado" };
  });
}

/** El pronóstico de Conagua para su municipio. null mientras llega o si no contesta (entonces sale la temporada).
 *  «exacto» es false cuando no se encontró el municipio de su ciudad y se usó el de la ciudad grande de su estado. */
function usePronostico(estado: Estado | null, ciudad: string | null, modo: ModoLluvia, ahora: Date): { dias: DiaLluvia[] | null; exacto: boolean } {
  const [real, setReal] = useState<{ dias: DiaLluvia[]; exacto: boolean } | null>(null);
  const clave = estado?.clave ?? null;
  useEffect(() => {
    if (!clave || modo !== "real") return;
    const control = new AbortController();
    const q = new URLSearchParams({ estado: clave });
    if (ciudad) q.set("ciudad", ciudad);
    fetch(`/pronostico?${q}`, { signal: control.signal })
      .then((r) => (r.ok ? (r.json() as Promise<{ dias?: { fecha: string; prob: number; cielo: string }[]; exacto?: boolean }>) : null))
      .then((j) => {
        if (!j?.dias || j.dias.length < 3) return;
        setReal({ dias: j.dias.slice(0, 3).map((x) => ({ fecha: new Date(`${x.fecha}T12:00:00`), prob: x.prob, cielo: x.cielo })), exacto: j.exacto !== false });
      })
      .catch(() => {});
    return () => control.abort();
  }, [clave, ciudad, modo]);
  if (!estado || modo === "temporada") return { dias: null, exacto: true };
  if (modo !== "real") return { dias: pronosticoDeEjemplo(estado.nombre, modo, ahora), exacto: true };
  return real ?? { dias: null, exacto: true };
}

type Temporada = { pacifico: boolean; atlantico: boolean; grande: string; chico: string };

/** La temporada de lluvias y ciclones (Servicio Meteorológico Nacional): del 15 de mayo (Pacífico) o el 1 de junio
 *  (Golfo y Caribe) al 30 de noviembre. Cuánto falta se cuenta desde la fecha del teléfono de quien visita. */
function temporada(ahora: Date, mar: Mar | null): Temporada {
  const hoy = soloDia(ahora);
  const anio = hoy.getFullYear();
  const fin = new Date(anio, 10, 30);
  const empieza = (a: number, m: "pacifico" | "atlantico") => (m === "pacifico" ? new Date(a, 4, 15) : new Date(a, 5, 1));
  const activa = (m: "pacifico" | "atlantico") => hoy >= empieza(anio, m) && hoy <= fin;
  const suya = mar === "atlantico" ? "atlantico" : "pacifico";
  if (activa(suya)) return { pacifico: activa("pacifico"), atlantico: activa("atlantico"), grande: "Ya es temporada", chico: "de lluvias y ciclones" };
  const inicio = hoy > fin ? empieza(anio + 1, suya) : empieza(anio, suya);
  const dias = Math.round((inicio.getTime() - hoy.getTime()) / DIA_MS);
  const grande = dias >= 60 ? `Faltan ${Math.floor(dias / 30.44)} meses` : dias === 1 ? "Falta 1 día" : `Faltan ${dias} días`;
  return { pacifico: activa("pacifico"), atlantico: activa("atlantico"), grande, chico: "para las lluvias" };
}

/* ───────────── Las tres partes ───────────── */

type Datos = {
  estado: Estado | null;
  /** Su ciudad, si la conexión la dio y es de su estado. */
  ciudad: string | null;
  /** El pronóstico de su municipio (hoy, mañana y pasado), o null para enseñar la temporada. */
  dias: DiaLluvia[] | null;
  ahora: Date;
  pedirLista: () => void;
  irAGuia: (k: number) => void;
};

function Encabezado({ icono, children }: { icono: string; children: ReactNode }) {
  return (
    <p className="m-0 flex items-center gap-2 text-[17px] leading-tight font-bold text-white">
      <Icono nombre={icono} className="size-5 text-(--r-luz)" />
      <span>{children}</span>
    </p>
  );
}

/** «¿En qué estado vive? Elíjalo»: sale solo cuando no se supo dónde vive la persona (otro país, red privada o sin
 *  datos). Abre la lista de los 32 estados con el diseño de la versión (ListaEstados.tsx). Se toca en 44 px de alto. */
function ElegirEstado({ d }: { d: Datos }) {
  return (
    <button
      type="button"
      onClick={d.pedirLista}
      aria-haspopup="dialog"
      className="pointer-events-auto relative -my-2.5 flex min-h-11 w-fit max-w-full cursor-pointer items-center gap-1.5 rounded-md text-left text-[16px] leading-tight text-white/85"
    >
      <span>¿En qué estado vive?</span>
      <span className="inline-flex items-center gap-0.5 font-bold text-(--r-luz) underline underline-offset-4">
        Elíjalo
        <Icono nombre="abajo" className="size-4" />
      </span>
    </button>
  );
}

const lugarDe = (d: Datos) => d.ciudad ?? d.estado?.nombre ?? "México";

/** El título según el primer día con lluvia (30% o más): «Lluvia hoy en…», «Lluvia mañana en…», «Lluvia el domingo
 *  en…» o «Sin lluvia cerca en…». Solo el título, sin más texto (dueño 11-dic). */
function tituloLluvia(dias: DiaLluvia[], lugar: string, ahora: Date) {
  const k = dias.findIndex((x) => x.prob >= 30);
  if (k < 0) return `Sin lluvia cerca en ${lugar}`;
  const dia = diaCorto(dias[k].fecha, ahora);
  if (dia === "Hoy") return `Lluvia hoy en ${lugar}`;
  if (dia === "Mañana") return `Lluvia mañana en ${lugar}`;
  return `Lluvia el ${DIAS_LARGOS[dias[k].fecha.getDay()]} en ${lugar}`;
}

/** Las lluvias de hoy, mañana y pasado en su municipio, del pronóstico de Conagua. Recuadros grandes que llenan la
 *  pantalla. */
function PanelPronostico({ d, dias }: { d: Datos; dias: DiaLluvia[] }) {
  return (
    <div className="flex h-full flex-col gap-2.5">
      <Encabezado icono="lluvia">{tituloLluvia(dias, lugarDe(d), d.ahora)}</Encabezado>
      <div className="grid flex-1 grid-cols-3 gap-2">
        {dias.map((r, k) => (
          <div key={k} className="v-recuadro flex min-w-0 flex-col items-center justify-center gap-1 rounded-[12px] bg-white/12 px-1 py-2.5 text-center" style={{ animationDelay: `${k * 90}ms` }}>
            <span className="text-[18px] leading-tight font-bold">{diaCorto(r.fecha, d.ahora)}</span>
            <Clima lluvia={r.prob >= 30} className="size-11" />
            <span className="text-[26px] leading-none font-extrabold text-(--r-luz)">{r.prob}%</span>
            <span className="text-[16px] leading-tight text-white/85">{r.cielo}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/** La temporada de lluvias de su estado (o de México): sin números inventados, con cuánto falta. Se marca el mar que
 *  le toca a su estado. Es lo que ve todo el que llega mientras no esté conectado el pronóstico, y siempre quien visita
 *  desde otro país o sin que se sepa su estado. */
function PanelTemporada({ d }: { d: Datos }) {
  const t = temporada(d.ahora, d.estado?.mar ?? null);
  const mares = [
    { id: "pacifico", nombre: "Pacífico", activa: t.pacifico, desde: "15 de mayo" },
    { id: "atlantico", nombre: "Atlántico", activa: t.atlantico, desde: "1 de junio" },
  ] as const;
  return (
    <div className="flex h-full flex-col gap-2">
      <Encabezado icono="lluvia">Lluvias en {lugarDe(d)}</Encabezado>
      <div className="v-recuadro flex items-center gap-3 rounded-[10px] bg-white/12 px-3 py-2">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-white/15">
          <Clima lluvia className="size-7" />
        </span>
        <span className="flex flex-col">
          <span className="text-[18px] leading-tight font-extrabold text-(--r-luz)">{t.grande}</span>
          <span className="text-[16px] leading-tight text-white/85">{t.chico}</span>
        </span>
      </div>
      <div className="grid flex-1 grid-cols-2 gap-2">
        {mares.map((m, k) => (
          <div
            key={m.id}
            data-suyo={d.estado?.mar === m.id}
            className="v-recuadro v-mar flex flex-col justify-center rounded-[10px] bg-white/12 px-2.5 py-1.5"
            style={{ animationDelay: `${120 + k * 90}ms` }}
          >
            <p className="m-0 text-[16px] leading-tight font-bold">{m.nombre}</p>
            <p className="m-0 text-[16px] leading-tight text-white/80">{m.activa ? "Hasta noviembre" : m.desde}</p>
          </div>
        ))}
      </div>
      {!d.estado && <ElegirEstado d={d} />}
    </div>
  );
}

/** La portada de una guía, en chico (hechas en Arcads el 11-dic, originales en docs/imagenes/regalo/). Se toca para
 *  verla: se marca y abajo salen su título y su tema. */
function Portada({ indice, activa, alTocar }: { indice: number; activa: boolean; alTocar: () => void }) {
  const g = GUIAS[indice];
  return (
    <button
      type="button"
      onClick={alTocar}
      aria-label={`Guía ${indice + 1}, ${g.titulo}`}
      aria-pressed={activa}
      className="v-portada-entra pointer-events-auto block w-[84px] shrink-0 snap-center cursor-pointer"
      style={{ animationDelay: `${indice * 80}ms` }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- imagen chica fija, sin el optimizador */}
      <img data-activa={activa} src={`/media/regalo/guia-${indice + 1}.webp`} alt="" width={300} height={400} loading="lazy" decoding="async" className="v-portada block aspect-[3/4] h-auto w-full rounded-[3px_6px_6px_3px] bg-(--r-oscuro-2)" />
    </button>
  );
}

function PanelGuias({ d, activa }: { d: Datos; activa: number }) {
  const g = GUIAS[activa];
  const fila = useRef<HTMLDivElement>(null);
  useEffect(() => {
    // No caben las 5 grandes: la fila se recorre sola hasta la guía que se está viendo (sin mover la página).
    const f = fila.current;
    const b = f?.children[activa] as HTMLElement | undefined;
    if (!f || !b || f.scrollWidth <= f.clientWidth) return;
    f.scrollTo({ left: b.offsetLeft - (f.clientWidth - b.offsetWidth) / 2, behavior: "smooth" });
  }, [activa]);
  return (
    <div className="flex h-full flex-col justify-center gap-1">
      <Encabezado icono="guia">Guías gratuitas</Encabezado>
      <div ref={fila} className="v-fila-guias pointer-events-auto relative -mx-1 flex snap-x gap-2.5 overflow-x-auto px-2 pt-3.5 pb-2">
        {GUIAS.map((_, k) => (
          <Portada key={k} indice={k} activa={k === activa} alTocar={() => d.irAGuia(k)} />
        ))}
      </div>
      <div key={activa} className="v-texto-entra min-h-[44px]" aria-live="polite">
        <p className="m-0 text-[18px] leading-tight font-bold">{g.titulo}</p>
        <p className="m-0 text-[16px] leading-snug text-white/80">{g.tema}</p>
      </div>
    </div>
  );
}

/** Las ofertas sin fechas ni cuenta regresiva: se dice que hay precios especiales por temporada y en días festivos, y
 *  que llegan primero al correo (dueño 11-dic). */
function PanelOfertas() {
  const chicas = [
    { texto: "Días festivos", icono: "regalo" },
    { texto: "Avisos anticipados de lluvia", icono: "lluvia" },
  ];
  return (
    <div className="flex h-full flex-col gap-2">
      <Encabezado icono="oferta">Ofertas de temporada</Encabezado>
      <div className="v-oferta-grande relative flex items-center gap-3 overflow-hidden rounded-[10px] bg-(--r-cinta) px-3 py-2 text-(--r-oscuro-2)">
        <span className="v-mece flex size-10 shrink-0 items-center justify-center rounded-full bg-white/70">
          <Icono nombre="oferta" className="size-6" />
        </span>
        <span className="flex flex-col">
          <span className="text-[18px] leading-tight font-extrabold">Precios especiales</span>
          <span className="text-[16px] leading-tight font-semibold">Le llegan primero a su correo</span>
        </span>
        <span className="v-brillo v-brillo-1" aria-hidden="true" />
        <span className="v-brillo v-brillo-2" aria-hidden="true" />
      </div>
      {/* Llenan lo que queda de alto, con el ícono arriba para que el texto quepa sin salirse (dueño 11-dic). */}
      <div className="grid flex-1 grid-cols-2 gap-2">
        {chicas.map((o, k) => (
          <div key={k} className="v-recuadro flex min-w-0 flex-col items-center justify-center gap-1.5 rounded-[10px] bg-white/12 px-2 py-2.5 text-center" style={{ animationDelay: `${120 + k * 90}ms` }}>
            <Icono nombre={o.icono} className="size-7 shrink-0 text-(--r-luz)" />
            <p className="m-0 text-[16px] leading-tight font-bold [overflow-wrap:anywhere]">{o.texto}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ───────────── El paso a paso ───────────── */

type Paso = { panel: 0 | 1 | 2; item: number; ms: number };

const PASOS: Paso[] = [{ panel: 0, item: 0, ms: 5600 }, ...GUIAS.map((_, k) => ({ panel: 1 as const, item: k, ms: 2600 })), { panel: 2, item: 0, ms: 5200 }];

const escucharMovimiento = (aviso: () => void) => {
  const m = window.matchMedia("(prefers-reduced-motion: reduce)");
  m.addEventListener("change", aviso);
  return () => m.removeEventListener("change", aviso);
};

function useQuieto() {
  return useSyncExternalStore(
    escucharMovimiento,
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false,
  );
}

/** Avanza solo de paso en paso. Se detiene con el ratón encima, mientras la lista de estados está abierta o si la
 *  persona pidió menos movimiento. */
function usePasos(pausada: boolean) {
  const [i, setI] = useState(0);
  const [raton, setRaton] = useState(false);
  const quieto = useQuieto();
  const detenido = raton || pausada || quieto;
  useEffect(() => {
    if (detenido) return;
    const t = window.setTimeout(() => setI((n) => (n + 1) % PASOS.length), PASOS[i].ms);
    return () => window.clearTimeout(t);
  }, [i, detenido]);
  const alPanel = (panel: number) => setI(PASOS.findIndex((p) => p.panel === panel));
  const aGuia = (k: number) => setI(PASOS.findIndex((p) => p.panel === 1 && p.item === k));
  const eventos = {
    onPointerEnter: (e: EventoPuntero) => e.pointerType === "mouse" && setRaton(true),
    onPointerLeave: (e: EventoPuntero) => e.pointerType === "mouse" && setRaton(false),
  };
  return { i, paso: PASOS[i], setI, alPanel, aGuia, detenido, quieto, eventos };
}

const NOMBRES = ["lluvias", "guías", "ofertas"] as const;

/** Las tres partes, una encima de otra en la misma celda (la pantalla no cambia de alto). Las que no se ven no se
 *  pueden tocar ni recorrer con el teclado (inert). Las animaciones de cada una vuelven a empezar cada vez que sale. */
function Apilados({ d, paso, clase }: { d: Datos; paso: Paso; clase: string }) {
  const paneles = [
    d.dias && d.estado ? <PanelPronostico key="l" d={d} dias={d.dias} /> : <PanelTemporada key="l" d={d} />,
    <PanelGuias key="g" d={d} activa={paso.panel === 1 ? paso.item : 0} />,
    <PanelOfertas key="o" />,
  ];
  return (
    <div className="pointer-events-none relative z-[1] grid min-w-0 flex-1 grid-cols-[minmax(0,1fr)]">
      {paneles.map((p, k) => (
        <div key={k} data-pos={k === paso.panel ? "ahora" : "otro"} inert={k !== paso.panel} className={`v-panel ${clase} min-w-0 [grid-area:1/1]`}>
          {p}
        </div>
      ))}
    </div>
  );
}

/** A: rayitas arriba como los estados de WhatsApp; se toca a la derecha para avanzar y a la izquierda para regresar. */
function Historias({ d, pausada }: { d: Datos; pausada: boolean }) {
  const { i, paso, setI, aGuia, detenido, quieto, eventos } = usePasos(pausada);
  const total = (panel: number) => PASOS.filter((p) => p.panel === panel).length;
  const hechos = (panel: number) => PASOS.slice(0, i).filter((p) => p.panel === panel).length;
  const datos = { ...d, irAGuia: aGuia };
  return (
    <div {...eventos} className={`v-pantalla relative overflow-hidden p-3 pt-2.5 md:p-3.5 md:pt-3 ${detenido ? "v-pausa" : ""}`}>
      <div className="mb-2.5 flex gap-1.5" aria-hidden="true">
        {[0, 1, 2].map((k) => {
          const desde = k < paso.panel ? 100 : k > paso.panel ? 0 : (hechos(k) / total(k)) * 100;
          const hasta = k === paso.panel ? ((hechos(k) + 1) / total(k)) * 100 : desde;
          return (
            <span key={k} className="v-barra">
              <span key={k === paso.panel ? i : `q${k}`} className={k === paso.panel && !quieto ? "v-llena" : ""} style={{ ["--desde" as string]: `${desde}%`, ["--hasta" as string]: `${hasta}%`, ["--ms" as string]: `${paso.ms}ms` }} />
            </span>
          );
        })}
      </div>
      <Apilados d={datos} paso={paso} clase="v-funde" />
      <button type="button" aria-label="Anterior" onClick={() => setI((n) => (n + PASOS.length - 1) % PASOS.length)} className="absolute inset-y-0 left-0 w-1/3 cursor-pointer" />
      <button type="button" aria-label="Siguiente" onClick={() => setI((n) => (n + 1) % PASOS.length)} className="absolute inset-y-0 right-0 w-2/3 cursor-pointer" />
    </div>
  );
}

/** B y C: tres cajitas de regalo a la izquierda; la de la parte que se ve está abierta. */
function Cajas({ d, pausada }: { d: Datos; pausada: boolean }) {
  const { paso, alPanel, aGuia, eventos } = usePasos(pausada);
  const datos = { ...d, irAGuia: aGuia };
  return (
    <div {...eventos} className="v-pantalla flex gap-2.5 overflow-hidden p-2.5 md:gap-3 md:p-3">
      <div className="flex shrink-0 flex-col justify-center gap-1.5">
        {NOMBRES.map((n, k) => (
          <button
            key={n}
            type="button"
            onClick={() => alPanel(k)}
            aria-label={`Abrir ${n}`}
            aria-current={k === paso.panel}
            className={`v-caja flex size-12 cursor-pointer items-center justify-center rounded-[12px] ${k === paso.panel ? "r-tapa-abierta v-caja-abierta" : ""}`}
          >
            <CajaRegalo
              key={k === paso.panel ? `a${paso.panel}` : "c"}
              className="size-10 overflow-visible"
              caja={k === paso.panel ? "var(--r-cinta)" : "#fff"}
              liston={k === paso.panel ? "#fff" : "var(--r-cinta)"}
              tapa={k === paso.panel ? "var(--r-cinta-2)" : "#dfe8f2"}
            />
          </button>
        ))}
      </div>
      <div className="min-w-0 flex-1 self-center">
        <Apilados d={datos} paso={paso} clase="v-asoma" />
      </div>
    </div>
  );
}

/** La pantalla animada. «ahora» se fija al abrir la ventana: la fecha y la hora son las del teléfono de quien visita. */
export function Vitrina({
  estilo,
  estado,
  ciudad,
  lluvia,
  pausada,
  alPedirLista,
}: {
  estilo: EstiloVitrina;
  estado: Estado | null;
  ciudad: string | null;
  /** «real» en la página; en esta Mac también «temporada», «si» o «no» (números de ejemplo). */
  lluvia: ModoLluvia;
  /** Se detiene mientras la lista de estados está abierta. */
  pausada: boolean;
  alPedirLista: () => void;
}) {
  const [ahora] = useState(() => new Date());
  const { dias, exacto } = usePronostico(estado, ciudad, lluvia, ahora);
  const d: Datos = { estado, ciudad: dias && !exacto ? null : ciudad, dias, ahora, pedirLista: alPedirLista, irAGuia: () => {} };
  return (
    <section aria-label="Lo que incluye su regalo" className="v-vitrina">
      {estilo === "historias" ? <Historias d={d} pausada={pausada} /> : <Cajas d={d} pausada={pausada} />}
    </section>
  );
}
