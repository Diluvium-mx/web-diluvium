"use client";

// La línea de tiempo de D1-I6 «Cómo le acompañamos» con las fechas de verdad, contadas desde la hora del teléfono o la
// computadora de quien visita, y arriba la tira «Pídala en las próximas … y sale hoy» (dueño, 8-dic-2026, eligió la
// propuesta B). Cada quien la ve con la hora de su ciudad: el corte es a las 5:30 PM de su propia hora (dueño, 8-dic).
// Se envía de lunes a viernes, nunca en sábado; llega de 3 a 5 días hábiles contados desde que sale, y los días
// festivos no se saltan, solo se avisan (dueño, 8-dic-2026).

import { useSyncExternalStore } from "react";

// 5:30 PM, hora en que deja de salir el mismo día, en la hora de quien visita (dueño, 8-dic-2026).
const CORTE_HORA = 17;
const CORTE_MINUTO = 30;
const DIAS = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"];
const MESES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];

const habil = (d: Date) => d.getDay() !== 0 && d.getDay() !== 6;
const mismoDia = (a: Date, b: Date) => a.toDateString() === b.toDateString();
function sumarDias(d: Date, n: number) {
  const r = new Date(d);
  r.setDate(r.getDate() + n);
  return r;
}
function sumarHabiles(d: Date, n: number) {
  let r = new Date(d);
  for (let i = 0; i < n; ) {
    r = sumarDias(r, 1);
    if (habil(r)) i++;
  }
  return r;
}

/** Cuándo sale y cuándo llega, desde la hora de quien visita. */
export function calcular(ahora: Date) {
  const saleHoy = habil(ahora) && ahora.getHours() * 60 + ahora.getMinutes() < CORTE_HORA * 60 + CORTE_MINUTO;
  let sale = saleHoy ? ahora : sumarDias(ahora, 1);
  while (!habil(sale)) sale = sumarDias(sale, 1);
  const llegaDesde = sumarHabiles(sale, 3);
  const llegaHasta = sumarHabiles(sale, 5);
  const corte = new Date(ahora);
  corte.setHours(CORTE_HORA, CORTE_MINUTO, 0, 0);
  return { saleHoy, sale, llegaDesde, llegaHasta, minutosAlCorte: Math.max(0, Math.round((corte.getTime() - ahora.getTime()) / 60000)) };
}

/** «lunes 15», y el mes si no es el de hoy («lunes 5 de enero»). */
function dia(d: Date, ahora: Date) {
  const base = `${DIAS[d.getDay()]} ${d.getDate()}`;
  return d.getMonth() === ahora.getMonth() ? base : `${base} de ${MESES[d.getMonth()]}`;
}

function cuandoSale(sale: Date, ahora: Date) {
  if (mismoDia(sale, ahora)) return "Hoy mismo";
  if (mismoDia(sale, sumarDias(ahora, 1))) return `Mañana, ${dia(sale, ahora)}`;
  return `El ${dia(sale, ahora)}`;
}

/** El letrero de cada paso, en el orden de la línea de tiempo. */
export function letreros(ahora: Date) {
  const { sale, llegaDesde, llegaHasta } = calcular(ahora);
  const garantia = new Date(llegaHasta.getFullYear() + 1, llegaHasta.getMonth(), 1);
  return [
    `Hoy, ${DIAS[ahora.getDay()]} ${ahora.getDate()} de ${MESES[ahora.getMonth()]}`,
    cuandoSale(sale, ahora),
    `Entre el ${dia(llegaDesde, ahora)} y el ${dia(llegaHasta, ahora)}`,
    `Desde el ${dia(llegaHasta, ahora)}`,
    `Hasta ${MESES[garantia.getMonth()]} de ${garantia.getFullYear()}`,
  ];
}

/** El n-ésimo lunes de un mes (n = 1 el primero). */
function lunes(anio: number, mes: number, n: number) {
  const primero = new Date(anio, mes, 1);
  return new Date(anio, mes, 1 + ((8 - primero.getDay()) % 7) + (n - 1) * 7);
}

/** Días de descanso obligatorio en México (Ley Federal del Trabajo, artículo 74): 1 de enero, primer lunes de febrero,
 *  tercer lunes de marzo, 1 de mayo, 16 de septiembre, 1 de octubre del año en que cambia el Presidente (2030, 2036…),
 *  tercer lunes de noviembre y 25 de diciembre. */
export function esFestivo(d: Date) {
  const a = d.getFullYear();
  const dias = [new Date(a, 0, 1), lunes(a, 1, 1), lunes(a, 2, 3), new Date(a, 4, 1), new Date(a, 8, 16), lunes(a, 10, 3), new Date(a, 11, 25)];
  if (a >= 2030 && (a - 2024) % 6 === 0) dias.push(new Date(a, 9, 1));
  return dias.some((f) => mismoDia(f, d));
}

/** El aviso de día festivo de cada paso, solo si en sus fechas cae uno: el día que sale (paso 2) o algún día entre que
 *  sale y el último día en que llega (paso 3). Los festivos no se saltan, solo se avisa (dueño, 8-dic-2026). */
export function avisosFestivo(ahora: Date): (string | null)[] {
  const { sale, llegaHasta } = calcular(ahora);
  let enCamino: Date | null = null;
  for (let d = sumarDias(sale, 1); d <= llegaHasta && !enCamino; d = sumarDias(d, 1)) if (esFestivo(d)) enCamino = d;
  const aviso = (d: Date) => `El ${dia(d, ahora)} es día festivo. Puede haber un pequeño retraso.`;
  return [null, esFestivo(sale) ? aviso(sale) : null, enCamino ? aviso(enCamino) : null, null, null];
}

/** «las próximas 2 horas y 5 minutos» o «los próximos 40 minutos». */
function enLasProximas(min: number) {
  const h = Math.floor(min / 60);
  const m = min % 60;
  const minutos = m === 1 ? "1 minuto" : `${m} minutos`;
  if (!h) return m === 1 ? "el próximo minuto" : `los próximos ${minutos}`;
  const horas = h === 1 ? "la próxima hora" : `las próximas ${h} horas`;
  return m ? `${horas} y ${minutos}` : horas;
}

// La hora de quien visita, al minuto. En el servidor no se sabe, así que ahí no se pinta nada.
function suscribir(aviso: () => void) {
  const t = setInterval(aviso, 20000);
  return () => clearInterval(t);
}
const minutoActual = () => Math.floor(Date.now() / 60000);
const sinHora = () => null;

function useAhora() {
  const minuto = useSyncExternalStore(suscribir, minutoActual, sinHora);
  return minuto === null ? null : new Date(minuto * 60000);
}

/** El letrero de un paso; mientras no se sabe la hora deja el espacio para que nada brinque. */
export function FechaPaso({ indice }: { indice: number }) {
  const ahora = useAhora();
  const texto = ahora ? letreros(ahora)[indice] : "";
  return <span className="block min-h-[1.4em] font-titulo text-[15px] font-bold tracking-[0.08em] text-[#9a6700] uppercase">{texto}</span>;
}

/** El aviso de día festivo de un paso; no pinta nada si en sus fechas no cae ninguno. */
export function AvisoFestivo({ indice }: { indice: number }) {
  const ahora = useAhora();
  const aviso = ahora ? avisosFestivo(ahora)[indice] : null;
  if (!aviso) return null;
  return (
    <span className="mt-2.5 flex items-start gap-2 rounded-lg bg-[#fff4d6] px-3 py-2 text-[16px] leading-snug font-semibold text-[#7a4f00] ring-1 ring-[#f5d27a]">
      <svg viewBox="0 0 24 24" className="mt-px size-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="3.5" y="5" width="17" height="15.5" rx="2" />
        <path d="M3.5 10h17M8 3v4M16 3v4M12 13.5v2.5M12 18.4v.1" />
      </svg>
      {aviso}
    </span>
  );
}

/** La tira de arriba con lo que falta para que salga hoy. */
export function TiraSaleHoy() {
  const ahora = useAhora();
  if (!ahora) return <div className="mb-6 min-h-[76px]" aria-hidden="true" />;
  const { saleHoy, sale, minutosAlCorte } = calcular(ahora);
  const mensaje = saleHoy ? (
    <>
      Pídala en <strong className="text-[#ffc83d]">{enLasProximas(minutosAlCorte)}</strong> y sale hoy
    </>
  ) : (
    <>
      Pídala hoy y sale <strong className="text-[#ffc83d]">{cuandoSale(sale, ahora).toLowerCase()}</strong>
    </>
  );
  return (
    <p className="m-0 mb-6 flex min-h-[76px] items-center gap-3.5 rounded-2xl bg-[#0b2545] px-5 py-4 text-[19px] leading-snug font-semibold text-white shadow-[0_16px_30px_-18px_rgba(11,37,69,0.9)] md:text-[21px]">
      <svg viewBox="0 0 24 24" className="size-8 shrink-0 text-[#ffc83d]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="13" r="8" />
        <path d="M12 9v4l2.5 2.5M9.5 2.5h5" />
      </svg>
      <span>{mensaje}</span>
    </p>
  );
}
