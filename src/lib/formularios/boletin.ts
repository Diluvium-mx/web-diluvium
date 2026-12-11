// Doble confirmación del boletín (revisión de seguridad del 10-dic-2026, P5). Quien deja su correo recibe un enlace;
// solo al abrirlo y tocar «Confirmar» queda suscrito. El enlace lleva el número del suscriptor y una firma (nunca el
// correo), y deja de servir si el correo de ese registro cambia.

import { createHmac, timingSafeEqual } from "node:crypto";
import type { Payload } from "payload";
import { SITIO } from "@/lib/correos/comun";
import { confirmacionBoletin } from "@/lib/correos/confirmacion-boletin";
import { guiasRegalo } from "@/lib/correos/guias-regalo";
import { enviarCorreo } from "@/lib/correos/enviar";

/** Los formularios que prometen las 5 guías (ventana del regalo y formulario de las portadas A, B y C, 11-dic-2026). */
export const ORIGEN_CON_GUIAS = new Set(["ventana", "portada"]);

/** Un enlace por día como máximo a la misma persona. */
const ESPERA_MS = 24 * 60 * 60 * 1000;

function llave(): string {
  return createHmac("sha256", String(process.env.PAYLOAD_SECRET)).update("diluvium:boletin:confirmar").digest("hex");
}

export function firmaBoletin(id: number | string, correo: string): string {
  return createHmac("sha256", llave()).update(`${id}:${correo.toLowerCase()}`).digest("hex").slice(0, 32);
}

export function firmaValida(id: number | string, correo: string, firma: string): boolean {
  const esperada = Buffer.from(firmaBoletin(id, correo));
  const recibida = Buffer.from(String(firma));
  return recibida.length === esperada.length && timingSafeEqual(recibida, esperada);
}

export function enlaceConfirmar(id: number | string, correo: string, sitio = SITIO): string {
  return `${sitio}/boletin/confirmar?s=${encodeURIComponent(String(id))}&f=${firmaBoletin(id, correo)}`;
}

/** Manda el enlace para confirmar, si no se mandó otro en las últimas 24 horas. */
export async function mandarConfirmacion(
  payload: Payload,
  s: { id: number | string; correo: string; origen?: string | null; confirmacionEnviada?: string | null },
) {
  const ultima = s.confirmacionEnviada ? Date.parse(s.confirmacionEnviada) : 0;
  if (Date.now() - ultima < ESPERA_MS) return;
  await payload.update({ collection: "suscriptores", id: s.id, data: { confirmacionEnviada: new Date().toISOString() } });
  try {
    // Sin la llave de Resend no sale: queda en «Correos enviados» como pendiente.
    await enviarCorreo({ para: s.correo, ...confirmacionBoletin(enlaceConfirmar(s.id, s.correo), SITIO, ORIGEN_CON_GUIAS.has(s.origen ?? "")), tipo: "confirmacion-boletin", payload });
  } catch {
    // La suscripción ya quedó guardada; el correo se puede volver a pedir al día siguiente.
  }
}

/** Al confirmar: manda las 5 guías a quien las pidió (una sola vez, la primera vez que confirma). */
export async function mandarGuias(payload: Payload, s: { correo: string; origen?: string | null }) {
  if (!ORIGEN_CON_GUIAS.has(s.origen ?? "")) return;
  try {
    // Sin la llave de Resend no sale: queda en «Correos enviados» como pendiente.
    await enviarCorreo({ para: s.correo, ...guiasRegalo(), tipo: "guias-regalo", payload });
  } catch {
    // La confirmación ya quedó guardada.
  }
}
