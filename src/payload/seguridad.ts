// Contador del freno contra robots (src/lib/seguridad/freno.ts, docs/seguridad.md §3): un renglón por cada intento de
// pedido que pasó Turnstile, con la huella de la IP o del correo (nunca la IP ni el correo tal cual). No se ve en el
// menú del administrador y nadie lo crea por la API; solo lo usa la pantalla de pago desde el servidor.

import type { CollectionConfig } from "payload";

export const Intentos: CollectionConfig = {
  slug: "intentos",
  labels: { singular: "Intento", plural: "Intentos (freno contra robots)" },
  admin: { hidden: true, useAsTitle: "accion", defaultColumns: ["accion", "createdAt"] },
  defaultSort: "-createdAt",
  access: { create: () => false, update: () => false },
  fields: [
    { name: "clave", type: "text", required: true, index: true, admin: { readOnly: true } },
    { name: "accion", label: "Acción", type: "text", required: true, admin: { readOnly: true } },
  ],
};
