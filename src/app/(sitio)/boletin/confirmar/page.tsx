import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getPayload } from "payload";
import config from "@payload-config";
import { ORIGEN_CON_GUIAS, firmaValida, mandarGuias } from "@/lib/formularios/boletin";
import { BOTON_GRANDE, BOTON_ICONO, BOTON_PRIMARIO } from "@/components/producto/estilos";

// Página del enlace que llega por correo para confirmar el boletín (doble confirmación, revisión de seguridad del
// 10-dic-2026, P5). Abrir el enlace no suscribe a nadie: hay que tocar el botón. Así los programas que revisan los
// enlaces de los correos (abren todo lo que llega) no confirman por la persona.

export const metadata: Metadata = { title: "Confirmar suscripción", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };
const uno = (v: string | string[] | undefined) => String((Array.isArray(v) ? v[0] : v) ?? "").slice(0, 80);

/** El suscriptor del enlace, solo si la firma corresponde a su correo. */
async function suscriptorDelEnlace(s: string, f: string) {
  if (!/^\d{1,12}$/.test(s) || !/^[0-9a-f]{32}$/.test(f)) return null;
  const payload = await getPayload({ config });
  const doc = await payload.findByID({ collection: "suscriptores", id: Number(s), depth: 0, disableErrors: true });
  return doc && firmaValida(doc.id, doc.correo, f) ? { payload, doc } : null;
}

async function confirmar(datos: FormData) {
  "use server";
  const s = uno(String(datos.get("s") ?? ""));
  const f = uno(String(datos.get("f") ?? ""));
  const encontrado = await suscriptorDelEnlace(s, f);
  if (encontrado) {
    const { payload, doc } = encontrado;
    await payload.update({
      collection: "suscriptores",
      id: doc.id,
      data: { activo: true, confirmado: true, confirmadoEl: new Date().toISOString() },
    });
    if (!doc.confirmado) await mandarGuias(payload, doc);
  }
  redirect(`/boletin/confirmar?s=${encodeURIComponent(s)}&f=${encodeURIComponent(f)}`);
}

export default async function ConfirmarBoletin({ searchParams }: Props) {
  const p = await searchParams;
  const s = uno(p.s);
  const f = uno(p.f);
  const encontrado = await suscriptorDelEnlace(s, f);
  const listo = Boolean(encontrado?.doc.activo && encontrado.doc.confirmado);

  const guias = ORIGEN_CON_GUIAS.has(encontrado?.doc.origen ?? "");
  const titulo = !encontrado ? "Este enlace no es válido" : listo ? "¡Listo! Su correo quedó confirmado" : "Confirme su correo";
  const texto = !encontrado
    ? "Revise que el enlace esté completo. También puede dejar su correo otra vez al final de la página y le llegará uno nuevo."
    : listo
      ? guias
        ? "Le mandamos sus 5 guías gratuitas a su correo. Si no las ve en unos minutos, revise la carpeta de spam."
        : "Desde hoy le llegarán las novedades y ofertas de Diluvium."
      : guias
        ? "Toque el botón y le mandamos sus 5 guías gratuitas a su correo."
        : "Toque el botón para empezar a recibir las novedades y ofertas de Diluvium.";

  return (
    <section className="esquema-1" data-seccion="confirmar-boletin" aria-labelledby="titulo-boletin">
      <div className="contenedor py-[var(--aire)]">
        <div className="mx-auto flex max-w-[650px] flex-col items-center text-center break-words">
          <h1 id="titulo-boletin" className="mb-4 text-[length:var(--h2)]">
            {titulo}
          </h1>
          <p className="m-0 mb-8">{texto}</p>
          {encontrado && !listo ? (
            <form action={confirmar}>
              <input type="hidden" name="s" value={s} />
              <input type="hidden" name="f" value={f} />
              <button type="submit" className={`${BOTON_PRIMARIO} ${BOTON_GRANDE}`}>
                Confirmar suscripción
              </button>
            </form>
          ) : (
            <Link href="/" className={`${BOTON_ICONO} ${BOTON_GRANDE} relative font-titulo font-medium leading-6`}>
              Volver al inicio
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
