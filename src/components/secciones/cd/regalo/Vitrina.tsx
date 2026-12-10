"use client";

import { useEffect, useState, useSyncExternalStore, type ChangeEvent, type PointerEvent as EventoPuntero, type ReactNode } from "react";
import { CajaRegalo, Clima, Icono } from "./dibujos";
import { ESTADOS, claveEstado, type ClaveEstado, type Estado, type Mar } from "./estados";

// La pantalla animada de la ventana del regalo (dueño, 10-dic-2026), entre «Su regalo de Diluvium» y «Deje su correo
// y se lo mandamos gratis». Tres partes, una tras otra:
//   1. Las lluvias en el estado de quien visita. Con el pronóstico conectado (paso 3, Servicio Meteorológico Nacional)
//      serán las lluvias de las próximas horas; mientras tanto, la temporada de lluvias y ciclones de su estado (o de
//      México si no se sabe dónde está), con cuánto falta. Números de lluvia inventados nunca: los de ejemplo solo se
//      ven en esta Mac («ejemplos»). Abajo, «¿No es su estado? Cámbielo» abre la lista de los 32 estados.
//   2. Las 5 guías en PDF en fila, con el título y el tema de cada una.
//   3. Las ofertas de los próximos días festivos.
// Dos maneras de moverla: «historias» (A: rayitas arriba como los estados de WhatsApp, se toca a la derecha o a la
// izquierda para avanzar o regresar) y «cajas» (B y C: tres cajitas de regalo a la izquierda que se abren).
// Se detiene con el ratón encima, mientras la lista de estados está abierta y si la persona pidió menos movimiento.

export type EstiloVitrina = "historias" | "cajas";

/* ───────────── Datos ───────────── */

const DIAS = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"];
const DIAS_CORTOS = ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"];
const MESES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
const DIA_MS = 86_400_000;

/** Las guías en PDF que se prometen. Hay que escribirlas antes de publicar la página. */
const GUIAS = [
  { titulo: "Antes de que llueva", tema: "Cómo preparar su casa y su entrada", icono: "casa" },
  { titulo: "Durante la inundación", tema: "Qué hacer paso a paso", icono: "agua" },
  { titulo: "Después del agua", tema: "Cómo limpiar y revisar sin riesgos", icono: "limpia" },
  { titulo: "Mochila de emergencia", tema: "Qué llevar si tiene que salir", icono: "mochila" },
  { titulo: "Coladeras y desagües", tema: "Cómo revisarlos para que no se tapen", icono: "coladera" },
] as const;

const mismoDia = (a: Date, b: Date) => a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
const soloDia = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate());

function horaCorta(d: Date) {
  const h = d.getHours();
  return `${h % 12 === 0 ? 12 : h % 12} ${h < 12 ? "AM" : "PM"}`;
}

function diaCorto(d: Date, ahora: Date) {
  if (mismoDia(d, ahora)) return "Hoy";
  return mismoDia(d, new Date(ahora.getTime() + DIA_MS)) ? "Mañana" : DIAS_CORTOS[d.getDay()];
}

const fechaDeHoy = (ahora: Date) => `Hoy ${DIAS[ahora.getDay()]} ${ahora.getDate()} de ${MESES[ahora.getMonth()]}`;

type Recuadro = { dia: string; hora: string; prob: number };

/** Solo en esta Mac: tres recuadros de ejemplo desde la próxima hora, cada tres horas, fijos por estado. En la página
 *  publicada saldrán del pronóstico por municipio del Servicio Meteorológico Nacional (paso 3). */
function pronosticoDeEjemplo(nombre: string, conLluvia: boolean, ahora: Date): Recuadro[] {
  const semilla = [...nombre].reduce((s, c) => (s * 31 + c.charCodeAt(0)) % 997, 7);
  const base = new Date(ahora);
  base.setMinutes(0, 0, 0);
  base.setHours(base.getHours() + 1);
  return [0, 3, 6].map((mas, i) => {
    const h = new Date(base.getTime() + mas * 3_600_000);
    const ruido = (semilla + i * 37) % 10;
    const crudo = conLluvia ? [70, 85, 55][i] + ruido - 5 : [10, 5, 0][i] + (ruido % 6);
    return { dia: diaCorto(h, ahora), hora: horaCorta(h), prob: Math.max(0, Math.min(95, Math.round(crudo / 5) * 5)) };
  });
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

function tercerDomingo(anio: number, mes: number) {
  const primero = (7 - new Date(anio, mes, 1).getDay()) % 7;
  return new Date(anio, mes, 1 + primero + 14);
}

/** El Buen Fin empieza el viernes antes del tercer lunes de noviembre (aproximado: cambia cada año). */
function buenFin(anio: number) {
  const primerLunes = 1 + ((8 - new Date(anio, 10, 1).getDay()) % 7);
  return new Date(anio, 10, primerLunes + 14 - 3);
}

type Oferta = { titulo: string; corto: string; dia: string; faltan: number };

/** Las tres ofertas que vienen según la fecha de hoy. Sin porcentajes: solo el día festivo. */
function proximasOfertas(ahora: Date): Oferta[] {
  const lista = (a: number) => [
    { titulo: "Oferta de Reyes", corto: "Reyes", fecha: new Date(a, 0, 6) },
    { titulo: "Oferta del Día de las Madres", corto: "Día de las Madres", fecha: new Date(a, 4, 10) },
    { titulo: "Oferta del Día del Padre", corto: "Día del Padre", fecha: tercerDomingo(a, 5) },
    { titulo: "Oferta de Fiestas Patrias", corto: "Fiestas Patrias", fecha: new Date(a, 8, 16) },
    { titulo: "Ofertas del Buen Fin", corto: "Buen Fin", fecha: buenFin(a) },
    { titulo: "Oferta de Navidad", corto: "Navidad", fecha: new Date(a, 11, 25) },
  ];
  const hoy = soloDia(ahora);
  return [...lista(hoy.getFullYear()), ...lista(hoy.getFullYear() + 1)]
    .filter((o) => o.fecha >= hoy)
    .slice(0, 3)
    .map((o) => ({ titulo: o.titulo, corto: o.corto, dia: `${o.fecha.getDate()} de ${MESES[o.fecha.getMonth()]}`, faltan: Math.round((o.fecha.getTime() - hoy.getTime()) / DIA_MS) }));
}

const textoFaltan = (n: number) => (n === 0 ? "Es hoy" : n === 1 ? "Falta 1 día" : `Faltan ${n} días`);

/* ───────────── Las tres partes ───────────── */

type Datos = {
  estado: Estado | null;
  /** Números de lluvia de ejemplo (solo en esta Mac, con estado conocido). */
  ejemplo: boolean;
  conLluvia: boolean;
  ahora: Date;
  ofertas: Oferta[];
  elegir: (clave: ClaveEstado) => void;
  detener: (si: boolean) => void;
};

function Encabezado({ icono, children }: { icono: string; children: ReactNode }) {
  return (
    <p className="m-0 flex items-center gap-2 text-[17px] leading-tight font-bold text-white">
      <Icono nombre={icono} className="size-5 text-(--r-luz)" />
      <span>{children}</span>
    </p>
  );
}

/** «¿No es su estado? Cámbielo»: el texto lleva encima la lista del teléfono, invisible, para que al tocarlo se abra la
 *  lista grande de siempre (fácil de usar a cualquier edad). Ocupa poco a la vista y se toca en 44 px de alto. */
function CambiarEstado({ d }: { d: Datos }) {
  // Al elegir, la pantalla sigue su paso (el foco se queda en la lista para quien usa el teclado).
  const cambiar = (e: ChangeEvent<HTMLSelectElement>) => {
    const clave = claveEstado(e.target.value);
    if (clave) d.elegir(clave);
    d.detener(false);
  };
  return (
    <label className="pointer-events-auto relative -my-2.5 flex min-h-11 w-fit max-w-full cursor-pointer items-center gap-1.5 rounded-md text-[16px] leading-tight text-white/85 has-[select:focus-visible]:outline-3 has-[select:focus-visible]:outline-(--r-luz)">
      <span>{d.estado ? "¿No es su estado?" : "¿En qué estado vive?"}</span>
      <span className="inline-flex items-center gap-0.5 font-bold text-(--r-luz) underline underline-offset-4">
        {d.estado ? "Cámbielo" : "Elíjalo"}
        <Icono nombre="abajo" className="size-4" />
      </span>
      <select
        value={d.estado?.clave ?? ""}
        onChange={cambiar}
        onFocus={() => d.detener(true)}
        onBlur={() => d.detener(false)}
        className="absolute inset-0 w-full cursor-pointer appearance-none text-[16px] opacity-0"
      >
        <option value="" disabled>
          Elija su estado
        </option>
        {ESTADOS.map((e) => (
          <option key={e.clave} value={e.clave}>
            {e.nombre}
          </option>
        ))}
      </select>
    </label>
  );
}

/** Solo en esta Mac: las lluvias de las próximas horas con números de ejemplo (así se verá con el pronóstico). */
function PanelPronostico({ d, estado }: { d: Datos; estado: Estado }) {
  const recuadros = pronosticoDeEjemplo(estado.nombre, d.conLluvia, d.ahora);
  return (
    <div className="flex flex-col gap-2">
      <div>
        <Encabezado icono="lluvia">{d.conLluvia ? `Lluvias próximas en ${estado.nombre}` : `Sin lluvia cerca en ${estado.nombre}`}</Encabezado>
        <p className="m-0 mt-0.5 text-[16px] leading-snug text-white/80">{d.conLluvia ? fechaDeHoy(d.ahora) : `${fechaDeHoy(d.ahora)}. Le avisamos antes de la próxima`}</p>
      </div>
      <div className="grid grid-cols-3 gap-2">
        {recuadros.map((r, k) => (
          <div key={k} className="v-recuadro flex flex-col items-center rounded-[10px] bg-white/12 px-1 pt-1.5 pb-2 text-center" style={{ animationDelay: `${k * 90}ms` }}>
            <span className="text-[16px] leading-tight font-bold">{r.dia}</span>
            <span className="text-[16px] leading-tight text-white/85">{r.hora}</span>
            <span className="mt-1 flex items-center gap-1">
              <Clima lluvia={r.prob >= 30} className="size-7" />
              <span className="text-[19px] leading-none font-extrabold text-(--r-luz)">{r.prob}%</span>
            </span>
          </div>
        ))}
      </div>
      <CambiarEstado d={d} />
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
    <div className="flex flex-col gap-2">
      <Encabezado icono="lluvia">Lluvias en {d.estado?.nombre ?? "México"}</Encabezado>
      <div className="v-recuadro flex items-center gap-3 rounded-[10px] bg-white/12 px-3 py-2">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-white/15">
          <Clima lluvia className="size-7" />
        </span>
        <span className="flex flex-col">
          <span className="text-[18px] leading-tight font-extrabold text-(--r-luz)">{t.grande}</span>
          <span className="text-[16px] leading-tight text-white/85">{t.chico}</span>
        </span>
      </div>
      <div className="grid grid-cols-2 gap-2">
        {mares.map((m, k) => (
          <div
            key={m.id}
            data-suyo={d.estado?.mar === m.id}
            className="v-recuadro v-mar rounded-[10px] bg-white/12 px-2.5 py-1.5"
            style={{ animationDelay: `${120 + k * 90}ms` }}
          >
            <p className="m-0 text-[16px] leading-tight font-bold">{m.nombre}</p>
            <p className="m-0 text-[16px] leading-tight text-white/80">{m.activa ? "Hasta noviembre" : m.desde}</p>
          </div>
        ))}
      </div>
      <CambiarEstado d={d} />
    </div>
  );
}

function Portada({ indice, activa }: { indice: number; activa: boolean }) {
  const g = GUIAS[indice];
  return (
    <span className="v-portada-entra block max-w-[52px] min-w-0 flex-1" style={{ animationDelay: `${indice * 80}ms` }}>
      <span data-activa={activa} className="v-portada relative flex aspect-[3/4] w-full flex-col items-center justify-center gap-0.5 rounded-[3px_8px_8px_3px] bg-white text-(--r-oscuro-2)">
        <span className="absolute inset-y-0 left-0 w-[5px] rounded-l-[3px] bg-(--r-cinta)" />
        <Icono nombre={g.icono} className="size-6 text-(--r-oscuro)" />
        <span className="text-[16px] leading-none font-extrabold">{indice + 1}</span>
      </span>
    </span>
  );
}

function PanelGuias({ activa }: { activa: number }) {
  const g = GUIAS[activa];
  return (
    <div className="flex flex-col gap-2">
      <Encabezado icono="guia">{GUIAS.length} guías en PDF gratis</Encabezado>
      <div className="flex items-end justify-between gap-1.5 px-1 pt-2">
        {GUIAS.map((_, k) => (
          <Portada key={k} indice={k} activa={k === activa} />
        ))}
      </div>
      <div key={activa} className="v-texto-entra min-h-[44px]">
        <p className="m-0 text-[17px] leading-tight font-bold">{g.titulo}</p>
        <p className="m-0 text-[16px] leading-snug text-white/80">{g.tema}</p>
      </div>
    </div>
  );
}

function PanelOfertas({ d }: { d: Datos }) {
  const [primera, ...resto] = d.ofertas;
  return (
    <div className="flex flex-col gap-2">
      <Encabezado icono="oferta">Ofertas en días festivos</Encabezado>
      <div className="v-oferta-grande relative flex items-center gap-3 overflow-hidden rounded-[10px] bg-(--r-cinta) px-3 py-2 text-(--r-oscuro-2)">
        <span className="v-mece flex size-10 shrink-0 items-center justify-center rounded-full bg-white/70">
          <Icono nombre="regalo" className="size-6" />
        </span>
        <span className="flex flex-col">
          <span className="text-[18px] leading-tight font-extrabold">{primera.titulo}</span>
          <span className="text-[16px] leading-tight font-semibold">{textoFaltan(primera.faltan)}</span>
        </span>
        <span className="v-brillo v-brillo-1" aria-hidden="true" />
        <span className="v-brillo v-brillo-2" aria-hidden="true" />
      </div>
      <div className="grid grid-cols-2 gap-2">
        {resto.map((o, k) => (
          <div key={k} className="v-recuadro rounded-[10px] bg-white/12 px-2.5 py-1.5" style={{ animationDelay: `${120 + k * 90}ms` }}>
            <p className="m-0 text-[16px] leading-tight font-bold">{o.corto}</p>
            <p className="m-0 text-[16px] leading-tight text-white/80">{o.dia}</p>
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
function usePasos() {
  const [i, setI] = useState(0);
  const [raton, setRaton] = useState(false);
  const [lista, setLista] = useState(false);
  const quieto = useQuieto();
  const detenido = raton || lista || quieto;
  useEffect(() => {
    if (detenido) return;
    const t = window.setTimeout(() => setI((n) => (n + 1) % PASOS.length), PASOS[i].ms);
    return () => window.clearTimeout(t);
  }, [i, detenido]);
  const alPanel = (panel: number) => setI(PASOS.findIndex((p) => p.panel === panel));
  const eventos = {
    onPointerEnter: (e: EventoPuntero) => e.pointerType === "mouse" && setRaton(true),
    onPointerLeave: (e: EventoPuntero) => e.pointerType === "mouse" && setRaton(false),
  };
  return { i, paso: PASOS[i], setI, alPanel, detenido, quieto, eventos, setLista };
}

const NOMBRES = ["lluvias", "guías", "ofertas"] as const;

/** Las tres partes, una encima de otra en la misma celda (la pantalla no cambia de alto). Las que no se ven no se
 *  pueden tocar ni recorrer con el teclado (inert). Las animaciones de cada una vuelven a empezar cada vez que sale. */
function Apilados({ d, paso, clase }: { d: Datos; paso: Paso; clase: string }) {
  const paneles = [
    d.ejemplo && d.estado ? <PanelPronostico key="l" d={d} estado={d.estado} /> : <PanelTemporada key="l" d={d} />,
    <PanelGuias key="g" activa={paso.panel === 1 ? paso.item : 0} />,
    <PanelOfertas key="o" d={d} />,
  ];
  return (
    <div className="pointer-events-none relative z-[1] grid">
      {paneles.map((p, k) => (
        <div key={k} data-pos={k === paso.panel ? "ahora" : "otro"} inert={k !== paso.panel} className={`v-panel ${clase} [grid-area:1/1]`}>
          {p}
        </div>
      ))}
    </div>
  );
}

/** A: rayitas arriba como los estados de WhatsApp; se toca a la derecha para avanzar y a la izquierda para regresar. */
function Historias({ d }: { d: Datos }) {
  const { i, paso, setI, detenido, quieto, eventos, setLista } = usePasos();
  const total = (panel: number) => PASOS.filter((p) => p.panel === panel).length;
  const hechos = (panel: number) => PASOS.slice(0, i).filter((p) => p.panel === panel).length;
  const datos = { ...d, detener: setLista };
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
function Cajas({ d }: { d: Datos }) {
  const { paso, alPanel, eventos, setLista } = usePasos();
  const datos = { ...d, detener: setLista };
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
  ejemplos,
  conLluvia,
  alElegir,
}: {
  estilo: EstiloVitrina;
  estado: Estado | null;
  /** Solo en esta Mac: lluvias con números de ejemplo cuando se sabe el estado. */
  ejemplos: boolean;
  conLluvia: boolean;
  alElegir: (clave: ClaveEstado) => void;
}) {
  const [ahora] = useState(() => new Date());
  const d: Datos = { estado, ejemplo: ejemplos, conLluvia, ahora, ofertas: proximasOfertas(ahora), elegir: alElegir, detener: () => {} };
  return (
    <section aria-label="Lo que incluye su regalo" className="v-vitrina">
      {estilo === "historias" ? <Historias d={d} /> : <Cajas d={d} />}
    </section>
  );
}
