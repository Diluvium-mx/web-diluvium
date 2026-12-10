// Los 32 estados y cómo se sabe desde cuál abre la página quien visita (dueño, 10-dic-2026). Sin servicios de pago y
// sin pedir permiso de ubicación:
//   1. Si la persona ya eligió su estado con «¿No es su estado? Cámbielo», ese manda (se guarda en su navegador).
//   2. Si no, la conexión: Cloudflare dice el país y el estado de cada visita (clave ISO 3166-2, por ejemplo «OAX»).
//      La lee app/(sitio)/ubicacion/route.ts y solo se la regresa a la misma persona; no se guarda en ningún lado.
//   3. La zona horaria del teléfono o la computadora la confirma. Si la conexión dice un estado que no cabe con la
//      zona (una red privada o una conexión que sale por otro estado), manda la zona; si la zona no basta para saber el
//      estado, se muestra la versión general de México. Fuera de México, también la general.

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
export type DatosConexion = { pais: string | null; region: string | null };

/** El estado de quien visita, o null si no se puede saber con confianza (entonces sale la versión general).
 *  `zona` es la zona horaria del equipo (Intl.DateTimeFormat().resolvedOptions().timeZone). */
export function resolverEstado(conexion: DatosConexion | null, zona: string | undefined): ClaveEstado | null {
  const z = zona ? ZONAS[zona] : undefined;
  const unico = z && z.estados.length === 1 ? z.estados[0] : null;
  const region = claveEstado(conexion?.region);
  if (conexion?.pais?.toUpperCase() === "MX" && region) {
    // Sin zona (equipo muy viejo) se cree a la conexión. Con zona de otro país, es una red privada o alguien de viaje.
    if (!zona) return region;
    if (!z) return null;
    const caben = new Set([...GRUPOS[z.grupo], ...z.estados]);
    return caben.has(region) ? region : unico;
  }
  // Conexión de otro país o sin datos: la zona del equipo decide cuando apunta a un solo estado.
  return unico;
}
