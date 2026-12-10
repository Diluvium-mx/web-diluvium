import { headers } from "next/headers";

// País y estado de quien visita, para la ventana del regalo (cd/regalo, dueño 10-dic-2026): «Lluvias próximas en
// Oaxaca». Lo da Cloudflare con cada visita, sin pedir permiso ni usar servicios de pago, y solo se le regresa a la misma
// persona: no se guarda ni se anota en ningún lado. La ventana lo pide aparte (no va dentro de la página), porque la
// página se guarda igual para todos y no puede llevar el estado de nadie.
//
// Primero se leen los encabezados de ubicación de Cloudflare («cf-ipcountry», que siempre llega, y «cf-region-code»,
// que llega si está prendido «Add visitor location headers» en Reglas › Transformaciones). Si no llegan, se lee la
// conexión directo del Worker (request.cf). En esta Mac no hay ninguno de los dos: regresa vacío.

export const dynamic = "force-dynamic";

const enCloudflare = typeof navigator !== "undefined" && navigator.userAgent === "Cloudflare-Workers";

/** Solo letras, números y guion, hasta 6: «MX», «OAX», «MX-OAX». Cualquier otra cosa se descarta. */
function limpio(valor: unknown): string | null {
  return typeof valor === "string" && /^[A-Za-z0-9-]{1,6}$/.test(valor) ? valor.toUpperCase() : null;
}

export async function GET() {
  const h = await headers();
  let pais = limpio(h.get("cf-ipcountry"));
  let region = limpio(h.get("cf-region-code"));
  if (!region && enCloudflare) {
    try {
      const { getCloudflareContext } = await import("@opennextjs/cloudflare");
      const { cf } = await getCloudflareContext({ async: true });
      pais ??= limpio(cf?.country);
      region = limpio(cf?.regionCode);
    } catch {
      // Sin datos de la conexión: la ventana usa la zona horaria del teléfono o la versión general.
    }
  }
  // «XX» es país desconocido y «T1» la red Tor: como si no hubiera dato.
  if (pais === "XX" || pais === "T1") pais = null;
  return Response.json(
    { pais, region: pais === "MX" ? region : null },
    { headers: { "Cache-Control": "private, no-store", "X-Robots-Tag": "noindex" } },
  );
}
