import { headers } from "next/headers";

// País, estado y ciudad de quien visita, para la ventana del regalo (cd/regalo, dueño 10-dic-2026): «Lluvias próximas
// en Oaxaca». Lo da Cloudflare con cada visita, sin pedir permiso ni usar servicios de pago, y solo se le regresa a la misma
// persona: no se guarda ni se anota en ningún lado. La ventana lo pide aparte (no va dentro de la página), porque la
// página se guarda igual para todos y no puede llevar el estado de nadie.
//
// Primero se leen los encabezados de ubicación de Cloudflare («cf-ipcountry», que siempre llega, y «cf-region-code» y
// «cf-ipcity», que llegan si está prendido «Add visitor location headers» en Reglas › Transformaciones). Si no llegan,
// se lee la conexión directo del Worker (request.cf). La ciudad es aproximada (en celulares a veces sale la de la
// compañía de teléfono): la ventana solo la usa si su estado coincide.
// En esta Mac no hay ninguno de los dos: para ver la ventana como la verá la gente, regresa una ubicación de prueba
// (Los Mochis, Sinaloa; dueño 11-dic-2026).

export const dynamic = "force-dynamic";

const enCloudflare = typeof navigator !== "undefined" && navigator.userAgent === "Cloudflare-Workers";

/** Solo letras, números y guion, hasta 6: «MX», «OAX», «MX-OAX». Cualquier otra cosa se descarta. */
function limpio(valor: unknown): string | null {
  return typeof valor === "string" && /^[A-Za-z0-9-]{1,6}$/.test(valor) ? valor.toUpperCase() : null;
}

/** Solo letras (con acentos), espacios, punto, apóstrofo y guion, hasta 40: «Los Mochis», «Tlaquepaque». */
function ciudadLimpia(valor: unknown): string | null {
  if (typeof valor !== "string") return null;
  let v = valor.trim();
  try {
    // Los encabezados llevan los acentos como bytes sueltos («LeÃ³n»): se vuelven a juntar.
    if (/[\u0080-\u00ff]/.test(v)) v = new TextDecoder().decode(Uint8Array.from(v, (c) => c.charCodeAt(0) & 0xff));
  } catch {
    return null;
  }
  return /^[\p{L} .'-]{2,40}$/u.test(v) ? v : null;
}

/** Ubicación de prueba de esta Mac (npm run dev), cuando no llega ningún dato de Cloudflare. */
const PRUEBA = { pais: "MX", region: "SIN", ciudad: "Los Mochis", prueba: true };

export async function GET() {
  const h = await headers();
  if (process.env.NODE_ENV === "development" && !h.get("cf-ipcountry")) {
    return Response.json(PRUEBA, { headers: { "Cache-Control": "private, no-store", "X-Robots-Tag": "noindex" } });
  }
  let pais = limpio(h.get("cf-ipcountry"));
  let region = limpio(h.get("cf-region-code"));
  let ciudad = ciudadLimpia(h.get("cf-ipcity"));
  if (enCloudflare && (!region || !ciudad)) {
    try {
      const { getCloudflareContext } = await import("@opennextjs/cloudflare");
      const { cf } = await getCloudflareContext({ async: true });
      pais ??= limpio(cf?.country);
      region ??= limpio(cf?.regionCode);
      ciudad = ciudadLimpia(cf?.city) ?? ciudad;
    } catch {
      // Sin datos de la conexión: la ventana usa la zona horaria del teléfono o la versión general.
    }
  }
  // «XX» es país desconocido y «T1» la red Tor: como si no hubiera dato.
  if (pais === "XX" || pais === "T1") pais = null;
  return Response.json(
    { pais, region: pais === "MX" ? region : null, ciudad: pais === "MX" && region ? ciudad : null },
    { headers: { "Cache-Control": "private, no-store", "X-Robots-Tag": "noindex" } },
  );
}
