// Los 32 estados y cómo se sabe desde cuál abre la página quien visita (dueño, 10-dic-2026). Sin servicios de pago y
// sin pedir permiso de ubicación:
//   1. Si la persona ya eligió su estado con «¿En qué estado vive? Elíjalo», ese manda (se guarda en su navegador).
//   2. Si no, la conexión: Cloudflare dice el país y el estado de cada visita (clave ISO 3166-2, por ejemplo «OAX»).
//      La lee app/(sitio)/ubicacion/route.ts y solo se la regresa a la misma persona; no se guarda en ningún lado.
//   3. La zona horaria del teléfono o la computadora la confirma. Si la conexión dice un estado que no cabe con la
//      zona (una red privada o una conexión que sale por otro estado), manda la zona; si la zona no basta para saber el
//      estado, se muestra la versión general de México. Fuera de México, también la general. Sin zona horaria nunca se
//      adivina, aunque la conexión diga un estado: sale la general (dueño, 11-dic-2026).

export type ClaveEstado =
  | "AGU" | "BCN" | "BCS" | "CAM" | "CHP" | "CHH" | "CMX" | "COA" | "COL" | "DUR" | "GUA" | "GRO" | "HID" | "JAL" | "MEX" | "MIC"
  | "MOR" | "NAY" | "NLE" | "OAX" | "PUE" | "QUE" | "ROO" | "SIN" | "SLP" | "SON" | "TAB" | "TAM" | "TLA" | "VER" | "YUC" | "ZAC";

/** Hacia qué mar ve cada estado: la temporada de lluvias y ciclones empieza el 15 de mayo en el Pacífico y el 1 de junio
 *  en el Golfo y el Caribe (Servicio Meteorológico Nacional). «centro» son los que no tienen costa. */
export type Mar = "pacifico" | "atlantico" | "centro";

export type Estado = { clave: ClaveEstado; nombre: string; mar: Mar };

/** En orden alfabético, como salen en la lista para elegir. */
export const ESTADOS: readonly Estado[] = [
  { clave: "AGU", nombre: "Aguascalientes", mar: "centro" },
  { clave: "BCN", nombre: "Baja California", mar: "pacifico" },
  { clave: "BCS", nombre: "Baja California Sur", mar: "pacifico" },
  { clave: "CAM", nombre: "Campeche", mar: "atlantico" },
  { clave: "CHP", nombre: "Chiapas", mar: "pacifico" },
  { clave: "CHH", nombre: "Chihuahua", mar: "centro" },
  { clave: "CMX", nombre: "Ciudad de México", mar: "centro" },
  { clave: "COA", nombre: "Coahuila", mar: "centro" },
  { clave: "COL", nombre: "Colima", mar: "pacifico" },
  { clave: "DUR", nombre: "Durango", mar: "centro" },
  { clave: "MEX", nombre: "Estado de México", mar: "centro" },
  { clave: "GUA", nombre: "Guanajuato", mar: "centro" },
  { clave: "GRO", nombre: "Guerrero", mar: "pacifico" },
  { clave: "HID", nombre: "Hidalgo", mar: "centro" },
  { clave: "JAL", nombre: "Jalisco", mar: "pacifico" },
  { clave: "MIC", nombre: "Michoacán", mar: "pacifico" },
  { clave: "MOR", nombre: "Morelos", mar: "centro" },
  { clave: "NAY", nombre: "Nayarit", mar: "pacifico" },
  { clave: "NLE", nombre: "Nuevo León", mar: "centro" },
  { clave: "OAX", nombre: "Oaxaca", mar: "pacifico" },
  { clave: "PUE", nombre: "Puebla", mar: "centro" },
  { clave: "QUE", nombre: "Querétaro", mar: "centro" },
  { clave: "ROO", nombre: "Quintana Roo", mar: "atlantico" },
  { clave: "SLP", nombre: "San Luis Potosí", mar: "centro" },
  { clave: "SIN", nombre: "Sinaloa", mar: "pacifico" },
  { clave: "SON", nombre: "Sonora", mar: "pacifico" },
  { clave: "TAB", nombre: "Tabasco", mar: "atlantico" },
  { clave: "TAM", nombre: "Tamaulipas", mar: "atlantico" },
  { clave: "TLA", nombre: "Tlaxcala", mar: "centro" },
  { clave: "VER", nombre: "Veracruz", mar: "atlantico" },
  { clave: "YUC", nombre: "Yucatán", mar: "atlantico" },
  { clave: "ZAC", nombre: "Zacatecas", mar: "centro" },
];

const POR_CLAVE = new Map(ESTADOS.map((e) => [e.clave, e]));

export function estadoDe(clave: ClaveEstado | null): Estado | null {
  return clave ? (POR_CLAVE.get(clave) ?? null) : null;
}

/** La clave de un estado tal como llegue («OAX», «MX-OAX», «oax»; «DIF» es la clave vieja de la Ciudad de México). */
export function claveEstado(valor: unknown): ClaveEstado | null {
  if (typeof valor !== "string") return null;
  const limpio = valor.trim().toUpperCase().replace(/^MX-/, "");
  const clave = limpio === "DIF" ? "CMX" : limpio;
  return POR_CLAVE.has(clave as ClaveEstado) ? (clave as ClaveEstado) : null;
}

/* ───────────── Zonas horarias de México ─────────────
   Desde 2022 casi todo México tiene la misma hora todo el año. Por grupos (cada uno con su hora):
   sureste UTC−5 (Quintana Roo), centro UTC−6 (casi todo el país), montaña UTC−7 (Sinaloa, Sonora, Baja California Sur,
   Nayarit y Ciudad Juárez), noroeste UTC−8 (Baja California). La zona de un teléfono a veces dice el estado exacto
   (Cancún, Hermosillo, Tijuana, Chihuahua) y a veces solo el grupo. */

type Grupo = "sureste" | "centro" | "montana" | "noroeste";

const GRUPOS: Record<Grupo, readonly ClaveEstado[]> = {
  sureste: ["ROO"],
  centro: ["AGU", "CAM", "CHP", "CHH", "CMX", "COA", "COL", "DUR", "GUA", "GRO", "HID", "JAL", "MEX", "MIC", "MOR", "NLE", "OAX", "PUE", "QUE", "SLP", "TAB", "TAM", "TLA", "VER", "YUC", "ZAC"],
  montana: ["BCS", "CHH", "NAY", "SIN", "SON"],
  noroeste: ["BCN"],
};

/** Cada zona horaria de México (nombres de la base de zonas que usan todos los teléfonos) con su grupo y los estados
 *  que cubre. Se incluyen los nombres viejos que algunos equipos todavía usan. */
const ZONAS: Record<string, { grupo: Grupo; estados: readonly ClaveEstado[] }> = {
  "America/Cancun": { grupo: "sureste", estados: ["ROO"] },
  "America/Merida": { grupo: "centro", estados: ["YUC", "CAM"] },
  "America/Mexico_City": { grupo: "centro", estados: GRUPOS.centro },
  "Mexico/General": { grupo: "centro", estados: GRUPOS.centro },
  "America/Monterrey": { grupo: "centro", estados: ["NLE", "COA", "TAM", "DUR"] },
  "America/Matamoros": { grupo: "centro", estados: ["TAM", "COA", "NLE"] },
  "America/Chihuahua": { grupo: "centro", estados: ["CHH"] },
  "America/Ojinaga": { grupo: "centro", estados: ["CHH"] },
  "America/Bahia_Banderas": { grupo: "centro", estados: ["NAY"] },
  "America/Ciudad_Juarez": { grupo: "montana", estados: ["CHH"] },
  "America/Mazatlan": { grupo: "montana", estados: ["SIN", "BCS", "NAY"] },
  "Mexico/BajaSur": { grupo: "montana", estados: ["SIN", "BCS", "NAY"] },
  "America/Hermosillo": { grupo: "montana", estados: ["SON"] },
  "America/Tijuana": { grupo: "noroeste", estados: ["BCN"] },
  "America/Ensenada": { grupo: "noroeste", estados: ["BCN"] },
  "America/Santa_Isabel": { grupo: "noroeste", estados: ["BCN"] },
  "Mexico/BajaNorte": { grupo: "noroeste", estados: ["BCN"] },
};

/** Lo que dice la conexión (app/(sitio)/ubicacion/route.ts). */
export type DatosConexion = {
  pais: string | null;
  region: string | null;
  /** Aproximada: solo se usa si su estado coincide con el que se decidió. */
  ciudad?: string | null;
  /** Ubicación de prueba de esta Mac (Los Mochis): se usa con la zona horaria de allá. */
  prueba?: boolean;
};

/** El estado de quien visita, o null si no se puede saber con confianza (entonces sale la versión general).
 *  `zona` es la zona horaria del equipo (Intl.DateTimeFormat().resolvedOptions().timeZone). */
export function resolverEstado(conexion: DatosConexion | null, zona: string | undefined): ClaveEstado | null {
  const z = zona ? ZONAS[zona] : undefined;
  const unico = z && z.estados.length === 1 ? z.estados[0] : null;
  const region = claveEstado(conexion?.region);
  // Sin zona horaria no se adivina nada, aunque la conexión diga un estado: sale la versión general (dueño, 11-dic).
  if (!zona) return null;
  if (conexion?.pais?.toUpperCase() === "MX" && region) {
    // Con zona de otro país, es una red privada o alguien de viaje.
    if (!z) return null;
    const caben = new Set([...GRUPOS[z.grupo], ...z.estados]);
    return caben.has(region) ? region : unico;
  }
  // Conexión de otro país o sin datos: la zona del equipo decide cuando apunta a un solo estado.
  return unico;
}

/* ───────────── La ciudad ─────────────
   Cloudflare da una ciudad aproximada, a veces en inglés («Mexico City») y sin acentos («Culiacan»). En celulares a
   veces da la ciudad grande donde la compañía de teléfono tiene sus equipos, no la de la persona. Por eso: si la ciudad
   es una de estas ciudades grandes y es de otro estado, no se muestra; si es de este estado, se muestra con su nombre
   bien escrito. Una ciudad que no está en la lista se muestra tal como llega (las chicas casi siempre son la buena). */
const CIUDADES: Record<string, [string, ClaveEstado]> = {
  "mexico city": ["Ciudad de México", "CMX"], "ciudad de mexico": ["Ciudad de México", "CMX"], "mexico": ["Ciudad de México", "CMX"],
  guadalajara: ["Guadalajara", "JAL"], zapopan: ["Zapopan", "JAL"], tlaquepaque: ["Tlaquepaque", "JAL"], "puerto vallarta": ["Puerto Vallarta", "JAL"],
  monterrey: ["Monterrey", "NLE"], apodaca: ["Apodaca", "NLE"], "san nicolas de los garza": ["San Nicolás de los Garza", "NLE"], "san pedro garza garcia": ["San Pedro Garza García", "NLE"],
  puebla: ["Puebla", "PUE"], queretaro: ["Querétaro", "QUE"], "santiago de queretaro": ["Querétaro", "QUE"],
  leon: ["León", "GUA"], celaya: ["Celaya", "GUA"], irapuato: ["Irapuato", "GUA"], guanajuato: ["Guanajuato", "GUA"],
  tijuana: ["Tijuana", "BCN"], mexicali: ["Mexicali", "BCN"], ensenada: ["Ensenada", "BCN"],
  culiacan: ["Culiacán", "SIN"], mazatlan: ["Mazatlán", "SIN"], "los mochis": ["Los Mochis", "SIN"],
  hermosillo: ["Hermosillo", "SON"], "ciudad obregon": ["Ciudad Obregón", "SON"], nogales: ["Nogales", "SON"],
  chihuahua: ["Chihuahua", "CHH"], "ciudad juarez": ["Ciudad Juárez", "CHH"], juarez: ["Ciudad Juárez", "CHH"],
  merida: ["Mérida", "YUC"], cancun: ["Cancún", "ROO"], chetumal: ["Chetumal", "ROO"], "playa del carmen": ["Playa del Carmen", "ROO"],
  toluca: ["Toluca", "MEX"], ecatepec: ["Ecatepec", "MEX"], naucalpan: ["Naucalpan", "MEX"], nezahualcoyotl: ["Nezahualcóyotl", "MEX"], tlalnepantla: ["Tlalnepantla", "MEX"],
  "san luis potosi": ["San Luis Potosí", "SLP"], aguascalientes: ["Aguascalientes", "AGU"], morelia: ["Morelia", "MIC"], uruapan: ["Uruapan", "MIC"],
  saltillo: ["Saltillo", "COA"], torreon: ["Torreón", "COA"], veracruz: ["Veracruz", "VER"], xalapa: ["Xalapa", "VER"], coatzacoalcos: ["Coatzacoalcos", "VER"],
  villahermosa: ["Villahermosa", "TAB"], "tuxtla gutierrez": ["Tuxtla Gutiérrez", "CHP"], tapachula: ["Tapachula", "CHP"],
  oaxaca: ["Oaxaca", "OAX"], "oaxaca de juarez": ["Oaxaca", "OAX"], acapulco: ["Acapulco", "GRO"], chilpancingo: ["Chilpancingo", "GRO"],
  cuernavaca: ["Cuernavaca", "MOR"], pachuca: ["Pachuca", "HID"], durango: ["Durango", "DUR"], zacatecas: ["Zacatecas", "ZAC"],
  tepic: ["Tepic", "NAY"], colima: ["Colima", "COL"], manzanillo: ["Manzanillo", "COL"], "la paz": ["La Paz", "BCS"], "cabo san lucas": ["Cabo San Lucas", "BCS"],
  campeche: ["Campeche", "CAM"], tlaxcala: ["Tlaxcala", "TLA"], reynosa: ["Reynosa", "TAM"], matamoros: ["Matamoros", "TAM"], tampico: ["Tampico", "TAM"], "nuevo laredo": ["Nuevo Laredo", "TAM"],
};

/** La ciudad que se muestra para un estado, o null si no se puede confiar en ella. */
export function ciudadDelEstado(ciudad: string | null | undefined, clave: ClaveEstado | null): string | null {
  if (!ciudad || !clave) return null;
  const sencilla = ciudad.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim();
  const conocida = CIUDADES[sencilla];
  if (conocida) return conocida[1] === clave ? conocida[0] : null;
  // El nombre de otro estado («Puebla» con estado Tlaxcala) tampoco.
  if (ESTADOS.some((e) => e.clave !== clave && e.nombre.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase() === sencilla)) return null;
  return ciudad;
}
