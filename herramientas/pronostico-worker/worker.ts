// Prueba de /pronostico dentro de workerd, el mismo motor de Cloudflare Workers (11-dic-2026; docs/despliegue.md).
// Usa la ruta real (src/app/(sitio)/pronostico/route.ts) sin construir toda la página. Responde lo mismo que la ruta y
// agrega «X-Tiempo-Ms», lo que tardó cada visita. Uso: npm run cf:pronostico y abrir
// http://127.0.0.1:8799/pronostico?estado=SIN&ciudad=Culiacan (la primera visita baja el archivo; las demás lo reusan).
import { GET } from "../../src/app/(sitio)/pronostico/route";

export default {
  async fetch(request: Request): Promise<Response> {
    const inicio = performance.now();
    const r = await GET(request);
    const respuesta = new Response(r.body, r);
    respuesta.headers.set("X-Tiempo-Ms", String(Math.round(performance.now() - inicio)));
    return respuesta;
  },
};
