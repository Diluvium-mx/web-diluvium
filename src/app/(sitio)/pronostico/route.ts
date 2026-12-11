// Las lluvias de los próximos 3 días en el municipio de quien visita, para la ventana del regalo (cd/regalo, dueño
// 11-dic-2026: «los datos exactos de Conagua en vez de generalizar»). Salen del pronóstico diario por municipio del
// Servicio Meteorológico Nacional (Conagua), público y gratis, sin cuenta ni llave:
// https://smn.conagua.gob.mx/tools/GUI/webservices/?method=1 (un .gz con los 2,463 municipios y 4 días; se actualiza
// varias veces al día). Se baja a lo más una vez por hora y se guarda en la memoria del servidor; quien visita solo
// manda su estado y su ciudad (los mismos que ya le dio /ubicacion) y no se guarda nada de nadie.
//
// El municipio: el de su ciudad si se encuentra (Los Mochis está en Ahome, Cancún en Benito Juárez); si no, la ciudad
// más grande de su estado. Si el servicio no contesta, regresa 503 y la ventana enseña la temporada de lluvias.

import { ESTADOS, type ClaveEstado } from "@/components/secciones/cd/regalo/estados";

export const dynamic = "force-dynamic";

const FUENTE = "https://smn.conagua.gob.mx/tools/GUI/webservices/?method=1";
const UNA_HORA = 3_600_000;

/** El número de cada estado en el pronóstico (el de INEGI) y el municipio que lo representa (su ciudad más grande). */
const DEL_ESTADO: Record<ClaveEstado, [number, string]> = {
  AGU: [1, "Aguascalientes"], BCN: [2, "Tijuana"], BCS: [3, "La Paz"], CAM: [4, "Campeche"], COA: [5, "Saltillo"],
  COL: [6, "Colima"], CHP: [7, "Tuxtla Gutiérrez"], CHH: [8, "Juárez"], CMX: [9, "Cuauhtémoc"], DUR: [10, "Durango"],
  GUA: [11, "León"], GRO: [12, "Acapulco de Juárez"], HID: [13, "Pachuca de Soto"], JAL: [14, "Guadalajara"],
  MEX: [15, "Toluca"], MIC: [16, "Morelia"], MOR: [17, "Cuernavaca"], NAY: [18, "Tepic"], NLE: [19, "Monterrey"],
  OAX: [20, "Oaxaca de Juárez"], PUE: [21, "Puebla"], QUE: [22, "Querétaro"], ROO: [23, "Benito Juárez"],
  SLP: [24, "San Luis Potosí"], SIN: [25, "Culiacán"], SON: [26, "Hermosillo"], TAB: [27, "Centro"], TAM: [28, "Reynosa"],
  TLA: [29, "Tlaxcala"], VER: [30, "Veracruz"], YUC: [31, "Mérida"], ZAC: [32, "Zacatecas"],
};

/** Ciudades cuyo municipio se llama distinto. */
const MUNICIPIO: Record<string, string> = {
  "los mochis": "ahome", "ciudad obregon": "cajeme", "ciudad juarez": "juarez", cancun: "benito juarez",
  villahermosa: "centro", "cabo san lucas": "los cabos", "san jose del cabo": "los cabos",
  acapulco: "acapulco de juarez", pachuca: "pachuca de soto", oaxaca: "oaxaca de juarez", tlaquepaque: "san pedro tlaquepaque",
  "mexico city": "cuauhtemoc", "ciudad de mexico": "cuauhtemoc", mexico: "cuauhtemoc", ecatepec: "ecatepec de morelos",
  naucalpan: "naucalpan de juarez", tlalnepantla: "tlalnepantla de baz", chilpancingo: "chilpancingo de los bravo",
  "santiago de queretaro": "queretaro", "ciudad victoria": "victoria", "ciudad madero": "ciudad madero",
};

const sencillo = (t: string) => t.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim();

type Dia = { fecha: string; prob: number; mm: number; cielo: string };
type Tabla = Map<string, Dia[]>;
type Fila = { ides: string; nmun: string; ndia: string; dloc: string; probprec: string; prec: string; desciel: string };

let guardado: { hasta: number; tabla: Promise<Tabla> } | null = null;

async function bajar(): Promise<Tabla> {
  const r = await fetch(FUENTE, { signal: AbortSignal.timeout(15_000), headers: { "User-Agent": "Mozilla/5.0" }, cache: "no-store" });
  if (!r.ok || !r.body) throw new Error(`SMN ${r.status}`);
  const filas = (await new Response(r.body.pipeThrough(new DecompressionStream("gzip"))).json()) as Fila[];
  const tabla: Tabla = new Map();
  for (const f of filas) {
    const n = Number(f.ndia);
    if (!(n >= 0 && n <= 2)) continue;
    const clave = `${Number(f.ides)}|${sencillo(f.nmun)}`;
    const dias = tabla.get(clave) ?? [];
    dias[n] = {
      fecha: `${f.dloc.slice(0, 4)}-${f.dloc.slice(4, 6)}-${f.dloc.slice(6, 8)}`,
      prob: Math.max(0, Math.min(100, Math.round(Number(f.probprec) || 0))),
      mm: Math.max(0, Math.round((Number(f.prec) || 0) * 10) / 10),
      cielo: String(f.desciel ?? "").slice(0, 40),
    };
    tabla.set(clave, dias);
  }
  if (tabla.size < 1000) throw new Error("SMN incompleto");
  return tabla;
}

function tablaDeHoy(): Promise<Tabla> {
  if (!guardado || guardado.hasta < Date.now()) {
    const tabla = bajar();
    guardado = { hasta: Date.now() + UNA_HORA, tabla };
    // Si falla, se vuelve a intentar en la siguiente visita.
    tabla.catch(() => {
      if (guardado?.tabla === tabla) guardado = null;
    });
  }
  return guardado.tabla;
}

const SIN_GUARDAR = { "Cache-Control": "private, no-store", "X-Robots-Tag": "noindex" };

export async function GET(request: Request) {
  const q = new URL(request.url).searchParams;
  const clave = q.get("estado")?.toUpperCase() as ClaveEstado | undefined;
  if (!clave || !ESTADOS.some((e) => e.clave === clave)) return Response.json({ error: "estado" }, { status: 400, headers: SIN_GUARDAR });
  const ciudad = q.get("ciudad");
  const [numero, grande] = DEL_ESTADO[clave];
  try {
    const tabla = await tablaDeHoy();
    const buscar = (municipio: string) => tabla.get(`${numero}|${municipio}`);
    let dias: Dia[] | undefined;
    if (ciudad && /^[\p{L} .'-]{2,40}$/u.test(ciudad)) {
      const s = MUNICIPIO[sencillo(ciudad)] ?? sencillo(ciudad);
      dias = buscar(s);
      // Si no, el municipio que lleva su nombre completo: «Juchitán» es «Heroica Ciudad de Juchitán de Zaragoza».
      if (!dias && s.length >= 4) {
        for (const [k, v] of tabla) {
          if (k.startsWith(`${numero}|`) && ` ${k.slice(k.indexOf("|") + 1)} `.includes(` ${s} `)) {
            dias = v;
            break;
          }
        }
      }
    }
    // «exacto» dice si es el de su ciudad; si no, la ventana pone el nombre del estado en vez del de la ciudad.
    const exacto = Boolean(dias);
    dias ??= buscar(sencillo(grande));
    if (!dias || dias.filter(Boolean).length < 3) throw new Error("sin municipio");
    return Response.json({ dias, exacto }, { headers: SIN_GUARDAR });
  } catch {
    return Response.json({ error: "pronostico" }, { status: 503, headers: SIN_GUARDAR });
  }
}
