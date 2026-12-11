import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { editorDisponible, hostLocal } from "@/lib/editor/guardia";
import datos from "../../../../../contenido/guias.json";

// Las 5 guías gratuitas del regalo (11-dic-2026). Aquí el dueño lee los textos y de aquí salen los PDF que llegan por
// correo al confirmar la suscripción (npm run guias:pdf los imprime en public/guias/). Solo en esta Mac:
// /editor/guias-regalo muestra las 5 y /editor/guias-regalo?guia=2 una sola, como se imprime.

export const dynamic = "force-dynamic";

type Guia = (typeof datos.guias)[number];
type Seccion = { titulo: string; texto?: string; pasos: string[] };

const LOGO = "/media/files/Logo_Diluvium_horizontal_sin_fondo.png";

const ESTILO = `
  @page { size: letter; margin: 0; }
  .guia { width: 8.5in; margin: 0 auto 32px; background: #fff; color: #0c1e33; box-shadow: 0 2px 14px rgba(12,30,51,.12); }
  .hoja { position: relative; box-sizing: border-box; width: 8.5in; min-height: 11in; padding: 0.7in 0.75in 0.8in; }
  .hoja + .hoja { break-before: page; }
  .portada { display: flex; align-items: center; justify-content: center; padding: 0.45in; background: #0a2d52; }
  .portada img { display: block; width: 100%; height: auto; max-height: 10.1in; object-fit: contain; border-radius: 14px; }
  @media print {
    body { background: #fff !important; }
    .guia { margin: 0; box-shadow: none; }
    .sin-imprimir, nextjs-portal { display: none !important; }
    .hoja { min-height: 0; }
    .portada { height: 11in; }
    .seccion, .cierre { break-inside: avoid; }
  }
`;

function Seccion({ s, i }: { s: Seccion; i: number }) {
  return (
    <section className="seccion mt-7">
      <h2 className="m-0 flex items-center gap-3 font-titulo text-[22px] font-bold leading-tight text-[#0a559a]">
        <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[#f8a01d] text-[17px] text-[#0c1e33]">{i + 1}</span>
        {s.titulo}
      </h2>
      {s.texto && <p className="m-0 mt-2.5 text-[15.5px] leading-[1.55] text-[#45566a]">{s.texto}</p>}
      <ul className="m-0 mt-3 list-none space-y-2.5 p-0">
        {s.pasos.map((p, k) => (
          <li key={k} className="flex gap-3 text-[15.5px] leading-[1.5]">
            <svg viewBox="0 0 20 20" className="mt-[3px] size-[18px] shrink-0" aria-hidden>
              <circle cx="10" cy="10" r="9" fill="#e6f0fa" />
              <path d="M6 10.4l2.6 2.6L14 7.6" fill="none" stroke="#0a559a" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span>{p}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function UnaGuia({ g }: { g: Guia }) {
  return (
    <article className="guia" id={`guia-${g.numero}`}>
      <div className="hoja portada">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={g.portada} alt={`${g.titulo}. ${g.tema}`} />
      </div>
      <div className="hoja">
        <header className="flex items-center justify-between border-b-2 border-[#d9e2ec] pb-4">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={LOGO} alt="Diluvium" className="h-auto w-[150px]" />
          <span className="font-titulo text-[13px] font-semibold tracking-wide text-[#45566a] uppercase">Guía gratuita {g.numero} de 5</span>
        </header>
        <h1 className="m-0 mt-7 font-titulo text-[38px] leading-[1.05] font-extrabold tracking-[-0.02em]">{g.titulo}</h1>
        <p className="m-0 mt-2 font-titulo text-[20px] font-semibold text-[#0a559a]">{g.tema}</p>
        <p className="m-0 mt-5 rounded-xl bg-[#f2f5f9] p-5 text-[16px] leading-[1.6]">{g.intro}</p>
        {(g.secciones as Seccion[]).map((s, i) => (
          <Seccion key={i} s={s} i={i} />
        ))}
        <div className="cierre mt-9 rounded-xl bg-[#0a2d52] p-6 text-white">
          <p className="m-0 font-titulo text-[19px] font-bold">¿Tiene dudas sobre cómo proteger su entrada?</p>
          <p className="m-0 mt-2 text-[15.5px] leading-[1.5] text-[#d9e2ec]">
            Escríbanos por WhatsApp desde diluvium.com.mx y le ayudamos a elegir la medida correcta.
          </p>
        </div>
        <div className="cierre mt-6 text-[12.5px] leading-[1.5] text-[#45566a]">
          <p className="m-0 font-semibold text-[#0c1e33]">Fuentes</p>
          {g.fuentes.map((f) => (
            <p key={f.enlace} className="m-0 mt-1">
              <a href={f.enlace} className="text-[#0a559a] underline">
                {f.nombre}
              </a>
            </p>
          ))}
          <p className="m-0 mt-3">Si su vida corre peligro, llame al 911. Siga siempre las indicaciones de Protección Civil.</p>
        </div>
      </div>
    </article>
  );
}

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };

export default async function PaginaGuiasRegalo({ searchParams }: Props) {
  if (!editorDisponible() || !hostLocal((await headers()).get("host"))) notFound();
  const n = Number((await searchParams).guia);
  const guias = datos.guias.filter((g) => !n || g.numero === n);
  if (!guias.length) notFound();
  return (
    <main className="py-8">
      <style>{ESTILO}</style>
      {!n && (
        <div className="sin-imprimir mx-auto mb-6 w-[8.5in] max-w-full px-2">
          <h1 className="m-0 font-titulo text-[28px] font-bold">Las 5 guías del regalo</h1>
          <p className="m-0 mt-2 text-[16px] text-[#45566a]">
            Así se ve cada PDF que llega por correo cuando la persona confirma su suscripción. Cada guía empieza con su portada.
          </p>
        </div>
      )}
      {guias.map((g) => (
        <UnaGuia key={g.numero} g={g} />
      ))}
    </main>
  );
}
