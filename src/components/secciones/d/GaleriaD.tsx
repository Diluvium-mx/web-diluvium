"use client";

// Galería de la ficha de D (25-nov-2026): una foto grande con flechas a los lados, «Foto 1 de 5» y el botón «Ampliar»,
// que abre la foto a pantalla completa (con sus flechas y «Cerrar»). Abajo, las miniaturas en un renglón para saltar a
// cualquier foto. También se puede deslizar con el dedo.
// 28-nov-2026 (dueño): se quitó el brinco al pasar de foto (mientras la tira se deslizaba, el contador iba saltando por
// las fotos de en medio). Ahora, al pasar con flecha o miniatura, el número cambia una vez y espera a que la tira llegue.
// Ampliada, también se desliza con el dedo, y detrás se ve la misma página, difuminada.
// 3-dic-2026 (dueño): la funda de repuesto lleva una foto que gira con el dedo (Funda3D); ahí deslizar de lado la gira y
// se pasa de foto con las flechas o las miniaturas.

import Image from "next/image";
import { useRef, useState, type CSSProperties, type UIEvent } from "react";
import { Funda3D } from "../landing/Funda3D";
import { VideoGaleria } from "../landing/VideoGaleria";
import { IconoTache } from "../landing/piezas";

type Foto = { src: string; alt: string; estilo?: CSSProperties; marca?: Record<string, string>; giro?: { carpeta: string; cuadros: number }; video?: { src: string; sinSonido?: boolean } };

function Flecha({ lado, etiqueta, alTocar, oculta, grande = false }: { lado: "izq" | "der"; etiqueta: string; alTocar: () => void; oculta: boolean; grande?: boolean }) {
  return (
    <button
      type="button"
      aria-label={etiqueta}
      onClick={alTocar}
      disabled={oculta}
      className={`absolute top-1/2 ${lado === "izq" ? "left-3" : "right-3"} flex ${grande ? "size-16" : "size-14"} -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white text-[#0b2545] shadow-[0_6px_18px_rgba(11,37,69,0.35)] disabled:opacity-0`}
    >
      <svg viewBox="0 0 24 24" className="size-8" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
        <path d={lado === "izq" ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"} />
      </svg>
    </button>
  );
}

export function GaleriaD({ fotos, textos }: { fotos: Foto[]; textos: { contador: string; ampliar: string; cerrar: string } }) {
  const tira = useRef<HTMLDivElement>(null);
  const tiraGrande = useRef<HTMLDivElement>(null);
  const ventana = useRef<HTMLDialogElement>(null);
  const [actual, setActual] = useState(0);
  // A qué foto va una tira que se desliza sola (flecha o miniatura): mientras no llega, su desplazamiento no cambia el número.
  const destino = useRef<{ chica: number | null; grande: number | null }>({ chica: null, grande: null });
  const llevar = (cual: "chica" | "grande", n: number, suave: boolean) => {
    const el = cual === "chica" ? tira.current : tiraGrande.current;
    if (!el) return;
    destino.current[cual] = suave ? n : null;
    el.scrollTo({ left: n * el.clientWidth, behavior: suave ? "smooth" : "instant" });
  };
  const ir = (i: number) => {
    const n = Math.max(0, Math.min(fotos.length - 1, i));
    setActual(n);
    const abierta = ventana.current?.open;
    llevar("chica", n, !abierta);
    if (abierta) llevar("grande", n, true);
  };
  const deslizar = (cual: "chica" | "grande", el: HTMLDivElement) => {
    const i = Math.round(el.scrollLeft / Math.max(1, el.clientWidth));
    const meta = destino.current[cual];
    if (meta !== null) {
      if (i === meta) destino.current[cual] = null;
      return;
    }
    if (i === actual) return;
    setActual(i);
    // La otra tira se acomoda sin animación, para que al cerrar o abrir esté en la misma foto.
    llevar(cual === "chica" ? "grande" : "chica", i, false);
  };
  const alDeslizarChica = (e: UIEvent<HTMLDivElement>) => deslizar("chica", e.currentTarget);
  const alDeslizarGrande = (e: UIEvent<HTMLDivElement>) => deslizar("grande", e.currentTarget);
  const ampliar = () => {
    ventana.current?.showModal();
    requestAnimationFrame(() => llevar("grande", actual, false));
  };
  if (!fotos.length) return null;
  const contador = textos.contador.replace("{n}", String(actual + 1)).replace("{total}", String(fotos.length));
  return (
    <div>
      <div className="relative">
        <div
          ref={tira}
          onScroll={alDeslizarChica}
          className="flex snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] lg:rounded-xl lg:border lg:border-[#dde2e8] [&::-webkit-scrollbar]:hidden"
        >
          {fotos.map((f, i) => (
            <div key={f.src + i} className="relative aspect-square w-full shrink-0 snap-start overflow-hidden bg-[#f4f6f8]">
              {f.giro ? (
                <Funda3D carpeta={f.giro.carpeta} cuadros={f.giro.cuadros} alt={f.alt} marca={f.marca} />
              ) : f.video ? (
                // Dueño, 11-dic-2026: las mismas fotos y videos en A, B y C. Corre solo al llegar a él.
                <VideoGaleria src={f.video.src} poster={f.src} alt={f.alt} activo={i === actual} estilo={f.estilo} marca={f.marca} sinSonido={f.video.sinSonido} />
              ) : (
                <Image src={f.src} alt={f.alt} fill sizes="(min-width: 1024px) 620px, 100vw" preload={i === 0} loading={i < 2 ? "eager" : "lazy"} className="object-cover" style={f.estilo} {...f.marca} />
              )}
            </div>
          ))}
        </div>
        {fotos.length > 1 && (
          <>
            <p className="absolute top-3 left-3 m-0 rounded-md bg-[#0b2545] px-3 py-1.5 text-[16px] font-semibold text-white" aria-live="polite">
              {contador}
            </p>
            <Flecha lado="izq" etiqueta="Foto anterior" alTocar={() => ir(actual - 1)} oculta={actual === 0} />
            <Flecha lado="der" etiqueta="Foto siguiente" alTocar={() => ir(actual + 1)} oculta={actual === fotos.length - 1} />
          </>
        )}
        <button
          type="button"
          onClick={ampliar}
          // En la funda que gira, «Ampliar» se esconde: taparía «Frente» y «Atrás» (y ahí no hace falta).
          className={`absolute right-3 bottom-3 flex min-h-12 cursor-pointer items-center gap-2 rounded-xl bg-white px-4 text-[17px] font-semibold text-[#0b2545] shadow-[0_6px_18px_rgba(11,37,69,0.3)] ${fotos[actual]?.giro || fotos[actual]?.video ? "hidden" : ""}`}
        >
          <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
            <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
          </svg>
          {textos.ampliar}
        </button>
      </div>
      {fotos.length > 1 && (
        <div className="marco-version mt-3 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] lg:px-0 [&::-webkit-scrollbar]:hidden">
          {fotos.map((f, i) => (
            <button
              key={f.src + i}
              type="button"
              onClick={() => ir(i)}
              aria-label={`Ver la foto ${i + 1}`}
              aria-current={i === actual || undefined}
              className={`relative size-[68px] shrink-0 cursor-pointer overflow-hidden rounded-lg border-2 ${i === actual ? "border-[#0b2545]" : "border-transparent opacity-75"}`}
            >
              <Image src={f.src} alt="" fill sizes="68px" className="object-cover" />
              {f.video && <span aria-hidden="true" className="absolute inset-0 flex items-center justify-center"><span className="flex size-7 items-center justify-center rounded-full bg-black/60"><svg viewBox="0 0 24 24" className="ml-0.5 size-4" fill="white"><path d="M8 5v14l11-7z" /></svg></span></span>}
            </button>
          ))}
        </div>
      )}
      <dialog
        ref={ventana}
        aria-label={textos.ampliar}
        className="version m-0 h-dvh max-h-none w-full max-w-none bg-transparent p-0 text-[#0b2545] backdrop:bg-white/45 backdrop:backdrop-blur-xl"
      >
        <div className="flex h-16 items-center justify-between px-4">
          <p className="m-0 rounded-md bg-[#0b2545] px-3 py-1.5 text-[16px] font-semibold text-white">{contador}</p>
          <button type="button" onClick={() => ventana.current?.close()} className="flex h-12 cursor-pointer items-center gap-2 rounded-xl bg-white px-4 text-[17px] font-semibold shadow-[0_6px_18px_rgba(11,37,69,0.25)]">
            <IconoTache className="size-6" />
            {textos.cerrar}
          </button>
        </div>
        <div className="relative h-[calc(100dvh-64px)]">
          <div ref={tiraGrande} onScroll={alDeslizarGrande} className="flex h-full snap-x snap-mandatory overflow-x-auto overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {fotos.map((f, i) => (
              <div key={f.src + i} className="relative h-full w-full shrink-0 snap-center">
                {f.giro ? (
                  <Funda3D carpeta={f.giro.carpeta} cuadros={f.giro.cuadros} alt={f.alt} />
                ) : f.video ? (
                  <Image src={f.src} alt={f.alt} fill sizes="100vw" loading="lazy" className="object-contain p-2" />
                ) : (
                  <Image src={f.src} alt={f.alt} fill sizes="100vw" loading={Math.abs(i - actual) <= 1 ? "eager" : "lazy"} className="object-contain p-2" />
                )}
              </div>
            ))}
          </div>
          {fotos.length > 1 && (
            <>
              <Flecha lado="izq" etiqueta="Foto anterior" alTocar={() => ir(actual - 1)} oculta={actual === 0} grande />
              <Flecha lado="der" etiqueta="Foto siguiente" alTocar={() => ir(actual + 1)} oculta={actual === fotos.length - 1} grande />
            </>
          )}
        </div>
      </dialog>
    </div>
  );
}
