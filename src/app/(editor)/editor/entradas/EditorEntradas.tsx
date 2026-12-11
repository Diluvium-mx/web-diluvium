"use client";

// Editor de las 3 tarjetas de entradas (página en page.tsx). A la izquierda las 3 tarjetas de la versión elegida, cada
// una con su lista de fotos y videos; a la derecha la portada de verdad en un celular y en una computadora, en la parte
// de las tarjetas. Al elegir una pieza, las dos vistas la dejan fija (cd/CicloEntradaCD) y se acomoda arrastrándola
// dentro de su marco rojo o con los controles. Todo se guarda solo, en la portada y en el administrador
// (/editor/api/guardar). Los campos de cada pieza están en src/components/secciones/cd/medios-entrada.ts.

import { useCallback, useEffect, useRef, useState } from "react";
import type { MedioBiblioteca } from "@/lib/editor/archivos";
import type { Ajustes, PlantillaTema } from "@/lib/mapa";

type Archivo = "index.a1" | "index.b1" | "index.c1";
type Props = { plantillas: Record<Archivo, PlantillaTema>; biblioteca: MedioBiblioteca[] };
type Medio = { src: string; alt: string; poster: string; focal: string; zoom: number };

const MAX = 6;
const VERSIONES: { archivo: Archivo; letra: string; ruta: string; seccion: string }[] = [
  { archivo: "index.a1", letra: "A", ruta: "/v/a1", seccion: "c_categorias_portada" },
  { archivo: "index.b1", letra: "B", ruta: "/v/b1", seccion: "d_categorias_portada" },
  { archivo: "index.c1", letra: "C", ruta: "/v/c1", seccion: "e_categorias" },
];
const CEL = { ancho: 390, alto: 760 };
const COMPU = { ancho: 1280, alto: 820 };

const esVideo = (src: string) => /\.(mp4|webm)(\?|$)/i.test(src);
const copia = <T,>(x: T): T => JSON.parse(JSON.stringify(x)) as T;
const limpio = (s: unknown) => String(s ?? "").replace(/==|\*\*/g, "");

function leerMedios(a: Ajustes): Medio[] {
  const lista: Medio[] = [];
  for (let n = 1; n <= MAX; n++) {
    const src = String(a[`medio_${n}`] ?? "");
    if (!src) continue;
    const z = a[`zoom_medio_${n}`];
    lista.push({
      src,
      alt: String(a[`alt_medio_${n}`] ?? ""),
      poster: String(a[`poster_medio_${n}`] ?? ""),
      focal: String(a[`focal_medio_${n}`] ?? ""),
      zoom: typeof z === "number" ? z : 1,
    });
  }
  return lista;
}

function escribirMedios(a: Ajustes, lista: Medio[]) {
  for (let n = 1; n <= MAX; n++) for (const k of ["medio", "alt_medio", "poster_medio", "focal_medio", "zoom_medio"]) delete a[`${k}_${n}`];
  lista.slice(0, MAX).forEach((m, i) => {
    const n = i + 1;
    a[`medio_${n}`] = m.src;
    if (m.alt) a[`alt_medio_${n}`] = m.alt;
    if (m.poster) a[`poster_medio_${n}`] = m.poster;
    if (m.focal) a[`focal_medio_${n}`] = m.focal;
    if (m.zoom !== 1) a[`zoom_medio_${n}`] = Math.round(m.zoom * 100) / 100;
  });
}

function partirFocal(f: string): { x: number; y: number } {
  const m = /^\s*(-?[\d.]+)%\s+(-?[\d.]+)%\s*$/.exec(f);
  return m ? { x: Number(m[1]), y: Number(m[2]) } : { x: 50, y: 50 };
}

/** Lleva la vista a las tarjetas: en el celular, a la tarjeta elegida. */
function irATarjetas(m: HTMLIFrameElement, esCel: boolean, selBloque: string, primerBloque: string) {
  const d = m.contentDocument;
  const w = m.contentWindow;
  if (!d || !w) return;
  const objetivo = (esCel && selBloque ? d.querySelector(`[data-pieza="${selBloque}"]`) : null) ?? d.querySelector(`[data-pieza="${primerBloque}"]`);
  if (!objetivo) return;
  const arriba = objetivo.getBoundingClientRect().top + w.scrollY;
  w.scrollTo({ top: Math.max(0, arriba - (esCel ? 90 : 120)), behavior: "instant" as ScrollBehavior });
}

/** El mismo estilo que pone la página (estiloFoto de src/lib/mapa.ts), para verlo al momento mientras se acomoda. */
function aplicarEstilo(el: HTMLElement, m: Medio) {
  const pos = m.focal || "50% 50%";
  el.style.objectPosition = m.focal ? pos : "";
  el.style.transform = m.zoom > 1 ? `scale(${m.zoom})` : "";
  el.style.transformOrigin = m.zoom > 1 ? pos : "";
}

export function EditorEntradas({ plantillas: iniciales, biblioteca }: Props) {
  const [plantillas, setPlantillas] = useState(() => copia(iniciales));
  const guardadas = useRef(copia(iniciales));
  const [archivo, setArchivo] = useState<Archivo>("index.a1");
  const [sel, setSel] = useState<{ bloque: string; i: number } | null>(null);
  const [eligiendo, setEligiendo] = useState<{ bloque: string; video: boolean; cambiar?: number } | null>(null);
  const [medios, setMedios] = useState(biblioteca);
  const [estado, setEstado] = useState<"" | "guardando" | "guardado" | "error">("");
  const [mensaje, setMensaje] = useState("");
  const [recargas, setRecargas] = useState(0);
  const [escalaCompu, setEscalaCompu] = useState(0.5);
  const zonaVistas = useRef<HTMLDivElement>(null);
  const marcoCel = useRef<HTMLIFrameElement>(null);
  const marcoCompu = useRef<HTMLIFrameElement>(null);
  const pendiente = useRef<Set<Archivo>>(new Set());
  const enCurso = useRef(false);
  const reloj = useRef<number | undefined>(undefined);
  const plantillasRef = useRef(plantillas);

  const version = VERSIONES.find((v) => v.archivo === archivo)!;
  const seccion = plantillas[archivo].secciones.find((s) => s.id === version.seccion);
  const bloques = (seccion?.bloques ?? []).filter((b) => b.ajustes.medio_1 || b.ajustes.heading);
  const primerBloque = bloques[0]?.id ?? "";
  const selBloque = sel?.bloque ?? "";
  const marca = sel ? `${version.seccion}|${sel.bloque}|medio_${sel.i + 1}` : null;
  const medioSel = sel ? leerMedios(bloques.find((b) => b.id === sel.bloque)?.ajustes ?? {})[sel.i] : undefined;

  // ── Guardar: uno a la vez; si llegan cambios mientras guarda, guarda otra vez al terminar ──
  const guardar = useCallback(async () => {
    if (enCurso.current) return;
    enCurso.current = true;
    while (pendiente.current.size) {
      const lista = [...pendiente.current];
      pendiente.current.clear();
      for (const a of lista) {
        setEstado("guardando");
        const plantilla = copia(plantillasRef.current[a]);
        try {
          const r = await fetch("/editor/api/guardar", {
            method: "POST",
            headers: { "content-type": "application/json" },
            body: JSON.stringify({ archivo: a, plantilla, base: guardadas.current[a] }),
          });
          const j = (await r.json().catch(() => ({}))) as { ok?: boolean; mensaje?: string };
          if (!j.ok) throw new Error(j.mensaje ?? "No se pudo guardar.");
          guardadas.current[a] = plantilla;
          setEstado("guardado");
          setMensaje(j.mensaje ?? "");
        } catch (e) {
          setEstado("error");
          setMensaje((e as Error).message);
        }
      }
    }
    enCurso.current = false;
  }, []);

  /** Cambia la lista de una tarjeta. «recargar»: las vistas se vuelven a cargar después de guardar (pieza nueva,
   *  quitada o movida); sin él (acomodo), el cambio ya se ve al momento y solo se guarda. */
  function cambiarLista(bloque: string, fn: (l: Medio[]) => Medio[], recargar: boolean) {
    setPlantillas((p) => {
      const n = copia(p);
      const b = n[archivo].secciones.find((s) => s.id === version.seccion)?.bloques.find((x) => x.id === bloque);
      if (b) escribirMedios(b.ajustes, fn(leerMedios(b.ajustes)));
      plantillasRef.current = n;
      return n;
    });
    pendiente.current.add(archivo);
    window.clearTimeout(reloj.current);
    reloj.current = window.setTimeout(
      async () => {
        await guardar();
        if (recargar) setRecargas((r) => r + 1);
      },
      recargar ? 150 : 900,
    );
  }

  // ── Las vistas: la parte de las tarjetas, sin poder tocar enlaces, con la pieza elegida fija ──
  const marcos = useCallback(() => [marcoCel.current, marcoCompu.current].filter((m): m is HTMLIFrameElement => Boolean(m)), []);

  const avisarFija = useCallback(() => {
    for (const m of marcos()) m.contentWindow?.postMessage({ tipo: "fijar-entrada", marca }, window.location.origin);
  }, [marca, marcos]);

  function alCargar(m: HTMLIFrameElement, esCel: boolean) {
    const d = m.contentDocument;
    if (d?.head && !d.getElementById("editor-entradas")) {
      const e = d.createElement("style");
      e.id = "editor-entradas";
      e.textContent = "html{scrollbar-width:none}html::-webkit-scrollbar{display:none}a,button{pointer-events:none!important}";
      d.head.appendChild(e);
    }
    irATarjetas(m, esCel, selBloque, primerBloque);
    for (const t of [300, 1000, 2000]) window.setTimeout(() => {
      irATarjetas(m, esCel, selBloque, primerBloque);
      m.contentWindow?.postMessage({ tipo: "fijar-entrada", marca }, window.location.origin);
    }, t);
  }

  useEffect(() => {
    avisarFija();
  }, [avisarFija]);
  // Por si una vista terminó de cargar antes de que el editor estuviera listo (su «onLoad» se pierde): cada página nueva
  // dentro de una vista se prepara una vez.
  const preparadas = useRef(new WeakSet<Document>());
  const alCargarAhora = useRef(alCargar);
  useEffect(() => {
    alCargarAhora.current = alCargar;
  });
  useEffect(() => {
    const t = window.setInterval(() => {
      for (const [m, esCel] of [[marcoCel.current, true], [marcoCompu.current, false]] as const) {
        const d = m?.contentDocument;
        if (!m || !d || d.readyState !== "complete" || !d.querySelector("[data-pieza]") || preparadas.current.has(d)) continue;
        preparadas.current.add(d);
        alCargarAhora.current(m, esCel);
      }
    }, 400);
    return () => window.clearInterval(t);
  }, []);
  // Al elegir otra tarjeta, el celular baja a ella.
  useEffect(() => {
    const c = marcoCel.current;
    if (c) irATarjetas(c, true, selBloque, primerBloque);
  }, [selBloque, primerBloque]);

  // La computadora se achica para que quepa junto al celular.
  useEffect(() => {
    const z = zonaVistas.current;
    if (!z) return;
    const medir = () => setEscalaCompu(Math.max(0.3, Math.min(0.75, (z.clientWidth - CEL.ancho - 72) / COMPU.ancho)));
    medir();
    const o = new ResizeObserver(medir);
    o.observe(z);
    return () => o.disconnect();
  }, []);

  // El marco rojo sobre la pieza elegida, en las dos vistas; se sigue cada momento (la página puede moverse).
  const [cajas, setCajas] = useState<{ cel?: DOMRect; compu?: DOMRect }>({});
  useEffect(() => {
    if (!marca) return;
    const t = window.setInterval(() => {
      const caja = (m: HTMLIFrameElement | null) => m?.contentDocument?.querySelector(`[data-editar="${marca}"]`)?.getBoundingClientRect();
      setCajas({ cel: caja(marcoCel.current), compu: caja(marcoCompu.current) });
    }, 120);
    return () => window.clearInterval(t);
  }, [marca, recargas]);

  // Acomodo al momento en las dos vistas.
  function verAcomodo(m: Medio) {
    if (!marca) return;
    for (const f of marcos()) {
      const el = f.contentDocument?.querySelector<HTMLElement>(`[data-editar="${marca}"]`);
      if (el) aplicarEstilo(el, m);
    }
  }
  function acomodar(cambio: Partial<Medio>) {
    if (!sel || !medioSel) return;
    const nuevo = { ...medioSel, ...cambio };
    verAcomodo(nuevo);
    cambiarLista(sel.bloque, (l) => l.map((m, k) => (k === sel.i ? nuevo : m)), false);
  }

  const arrastre = useRef<{ px: number; py: number; x: number; y: number; ancho: number; alto: number; escala: number } | null>(null);
  function empezarArrastre(e: React.PointerEvent, caja: DOMRect, escala: number) {
    if (!medioSel) return;
    const { x, y } = partirFocal(medioSel.focal);
    arrastre.current = { px: e.clientX, py: e.clientY, x, y, ancho: caja.width, alto: caja.height, escala };
    e.currentTarget.setPointerCapture(e.pointerId);
  }
  function moverArrastre(e: React.PointerEvent) {
    const a = arrastre.current;
    if (!a) return;
    // Arrastrar a la derecha deja ver más del lado izquierdo de la foto: el punto se mueve al revés que la mano.
    const k = 1.4 / Math.max(1, medioSel?.zoom ?? 1);
    const x = Math.round(Math.min(100, Math.max(0, a.x - ((e.clientX - a.px) / a.escala / a.ancho) * 100 * k)));
    const y = Math.round(Math.min(100, Math.max(0, a.y - ((e.clientY - a.py) / a.escala / a.alto) * 100 * k)));
    acomodar({ focal: `${x}% ${y}%` });
  }

  function elegirDeBiblioteca(src: string) {
    if (!eligiendo) return;
    const video = esVideo(src);
    const base = src.split("/").pop()?.replace(/\.[^.]+$/, "") ?? "";
    const poster = video ? (medios.find((m) => !m.video && m.nombre.replace(/\.[^.]+$/, "") === base)?.src ?? "") : "";
    const { bloque, cambiar } = eligiendo;
    if (cambiar !== undefined) {
      cambiarLista(bloque, (l) => l.map((m, k) => (k === cambiar ? { ...m, src, poster, focal: "", zoom: 1 } : m)), true);
      setSel({ bloque, i: cambiar });
    } else {
      const largo = leerMedios(bloques.find((b) => b.id === bloque)?.ajustes ?? {}).length;
      cambiarLista(bloque, (l) => [...l, { src, alt: "", poster, focal: "", zoom: 1 }], true);
      setSel({ bloque, i: largo });
    }
    setEligiendo(null);
  }

  const escalaCel = 1;
  return (
    <div className="flex h-dvh flex-col">
      <header className="flex flex-wrap items-center gap-3 border-b border-linea bg-white px-4 py-2.5">
        <strong className="text-[18px]">Editor de las tarjetas de entradas</strong>
        <div className="flex gap-1 rounded-xl bg-niebla p-1" role="tablist" aria-label="Versión">
          {VERSIONES.map((v) => (
            <button
              key={v.archivo}
              type="button"
              role="tab"
              aria-selected={v.archivo === archivo}
              onClick={() => {
                setArchivo(v.archivo);
                setSel(null);
              }}
              className={`h-9 cursor-pointer rounded-lg px-4 font-semibold ${v.archivo === archivo ? "bg-marino text-white" : "text-tinta"}`}
            >
              Versión {v.letra}
            </button>
          ))}
        </div>
        <span className={`ml-auto text-[14px] font-semibold ${estado === "error" ? "text-[#b91c1c]" : "text-texto-suave"}`} title={mensaje}>
          {estado === "guardando" ? "Guardando…" : estado === "guardado" ? "Guardado en la página y en el administrador ✓" : estado === "error" ? `No se guardó: ${mensaje}` : "Los cambios se guardan solos"}
        </span>
      </header>

      <div className="flex min-h-0 flex-1">
        {/* ── Las 3 tarjetas con sus piezas ── */}
        <aside className="w-[430px] shrink-0 overflow-y-auto border-r border-linea bg-white p-4">
          <p className="m-0 mb-3 text-[14px] leading-snug text-texto-suave">
            Las 3 tarjetas tienen la misma estructura: hasta {MAX} fotos o videos que pasan uno tras otro. Toque una pieza para verla fija en las
            dos vistas y acomódela arrastrándola dentro del marco rojo.
          </p>
          {bloques.map((b) => {
            const lista = leerMedios(b.ajustes);
            return (
              <section key={b.id} className="mb-5 rounded-2xl border border-linea p-3">
                <h2 className="m-0 mb-2 text-[17px] font-bold">{limpio(b.ajustes.heading) || b.id}</h2>
                <ol className="m-0 grid list-none grid-cols-[minmax(0,1fr)] gap-2 p-0">
                  {lista.map((m, i) => {
                    const elegida = sel?.bloque === b.id && sel.i === i;
                    return (
                      <li key={`${m.src}-${i}`} className={`rounded-xl border-2 p-2 ${elegida ? "border-[#e11d48] bg-[#fff1f3]" : "border-linea"}`}>
                        <div className="flex items-center gap-2">
                          <button type="button" onClick={() => setSel(elegida ? null : { bloque: b.id, i })} className="flex min-w-0 flex-1 cursor-pointer items-center gap-2 text-left">
                            <span className="relative block size-16 shrink-0 overflow-hidden rounded-lg bg-tinta">
                              {esVideo(m.src) ? (
                                <video src={m.src} poster={m.poster || undefined} muted preload="metadata" className="size-full object-cover" style={{ objectPosition: m.focal || undefined }} />
                              ) : (
                                // eslint-disable-next-line @next/next/no-img-element
                                <img src={m.src} alt="" className="size-full object-cover" style={{ objectPosition: m.focal || undefined }} />
                              )}
                            </span>
                            <span className="min-w-0">
                              <span className="block text-[14px] font-bold">
                                {i + 1}. {esVideo(m.src) ? "Video" : "Foto"}
                              </span>
                              <span className="block truncate text-[12px] text-texto-suave">{m.src.split("/").pop()}</span>
                            </span>
                          </button>
                          <div className="flex shrink-0 gap-1">
                            <button type="button" title="Subir" disabled={i === 0} onClick={() => { cambiarLista(b.id, (l) => { const n = [...l]; [n[i - 1], n[i]] = [n[i], n[i - 1]]; return n; }, true); setSel({ bloque: b.id, i: i - 1 }); }} className="size-8 cursor-pointer rounded-lg border border-linea disabled:opacity-30">▲</button>
                            <button type="button" title="Bajar" disabled={i === lista.length - 1} onClick={() => { cambiarLista(b.id, (l) => { const n = [...l]; [n[i + 1], n[i]] = [n[i], n[i + 1]]; return n; }, true); setSel({ bloque: b.id, i: i + 1 }); }} className="size-8 cursor-pointer rounded-lg border border-linea disabled:opacity-30">▼</button>
                          </div>
                        </div>
                        {elegida && (
                          <div className="mt-2 grid gap-2 border-t border-linea pt-2 text-[14px]">
                            <label className="grid gap-1">
                              <span className="font-semibold">Acercar ({Math.round(m.zoom * 100)} %)</span>
                              <input type="range" min={1} max={3} step={0.05} value={m.zoom} onChange={(e) => acomodar({ zoom: Number(e.target.value) })} />
                            </label>
                            <label className="grid gap-1">
                              <span className="font-semibold">Izquierda ↔ derecha</span>
                              <input type="range" min={0} max={100} value={partirFocal(m.focal).x} onChange={(e) => acomodar({ focal: `${e.target.value}% ${partirFocal(m.focal).y}%` })} />
                            </label>
                            <label className="grid gap-1">
                              <span className="font-semibold">Arriba ↕ abajo</span>
                              <input type="range" min={0} max={100} value={partirFocal(m.focal).y} onChange={(e) => acomodar({ focal: `${partirFocal(m.focal).x}% ${e.target.value}%` })} />
                            </label>
                            <label className="grid gap-1">
                              <span className="font-semibold">Qué se ve (para quien no ve la imagen)</span>
                              <input value={m.alt} onChange={(e) => acomodar({ alt: e.target.value })} placeholder={limpio(b.ajustes.heading)} className="h-9 rounded-lg border border-linea px-2" />
                            </label>
                            <div className="flex flex-wrap gap-2">
                              <button type="button" onClick={() => acomodar({ focal: "", zoom: 1 })} className="h-9 cursor-pointer rounded-lg border border-linea px-3">Centrar</button>
                              <button type="button" onClick={() => setEligiendo({ bloque: b.id, video: esVideo(m.src), cambiar: i })} className="h-9 cursor-pointer rounded-lg border border-linea px-3">Cambiar {esVideo(m.src) ? "video" : "foto"}</button>
                              <button type="button" disabled={lista.length < 2} title={lista.length < 2 ? "La tarjeta necesita al menos una pieza" : undefined} onClick={() => { cambiarLista(b.id, (l) => l.filter((_, k) => k !== i), true); setSel(null); }} className="ml-auto h-9 cursor-pointer rounded-lg border border-[#e11d48] px-3 font-semibold text-[#b91c1c] disabled:opacity-30">Quitar</button>
                            </div>
                          </div>
                        )}
                      </li>
                    );
                  })}
                </ol>
                {lista.length < MAX && (
                  <div className="mt-2 flex gap-2">
                    <button type="button" onClick={() => setEligiendo({ bloque: b.id, video: false })} className="h-10 flex-1 cursor-pointer rounded-lg bg-marino font-semibold text-white">+ Agregar foto</button>
                    <button type="button" onClick={() => setEligiendo({ bloque: b.id, video: true })} className="h-10 flex-1 cursor-pointer rounded-lg bg-marino font-semibold text-white">+ Agregar video</button>
                  </div>
                )}
              </section>
            );
          })}
        </aside>

        {/* ── Celular y computadora juntos ── */}
        <div ref={zonaVistas} className="flex min-w-0 flex-1 items-start gap-6 overflow-auto bg-niebla p-4">
          {(
            [
              { ref: marcoCel, ancho: CEL.ancho, alto: CEL.alto, escala: escalaCel, caja: marca ? cajas.cel : undefined, nombre: "Celular", esCel: true },
              { ref: marcoCompu, ancho: COMPU.ancho, alto: COMPU.alto, escala: escalaCompu, caja: marca ? cajas.compu : undefined, nombre: "Computadora", esCel: false },
            ] as const
          ).map((v) => (
            <figure key={v.nombre} className="m-0 grid shrink-0 gap-1.5">
              <figcaption className="text-[14px] font-bold">{v.nombre}</figcaption>
              <div className={`relative overflow-hidden border-tinta bg-white ${v.esCel ? "rounded-[28px] border-[8px]" : "rounded-xl border-[6px]"}`} style={{ width: v.ancho * v.escala + (v.esCel ? 16 : 12), height: v.alto * v.escala + (v.esCel ? 16 : 12) }}>
                <iframe
                  ref={v.ref}
                  key={`${archivo}-${recargas}`}
                  title={`Portada ${version.letra} en ${v.nombre.toLowerCase()}`}
                  src={version.ruta}
                                    style={{ width: v.ancho, height: v.alto, transform: `scale(${v.escala})`, transformOrigin: "0 0" }}
                />
                {v.caja && v.caja.width > 0 && (
                  <div
                    className="absolute cursor-grab touch-none border-4 border-[#e11d48] active:cursor-grabbing"
                    style={{ top: v.caja.top * v.escala, left: v.caja.left * v.escala, width: v.caja.width * v.escala, height: v.caja.height * v.escala }}
                    onPointerDown={(e) => v.caja && empezarArrastre(e, v.caja, v.escala)}
                    onPointerMove={moverArrastre}
                    onPointerUp={() => (arrastre.current = null)}
                    onPointerCancel={() => (arrastre.current = null)}
                    title="Arrastre para acomodar"
                  />
                )}
              </div>
            </figure>
          ))}
        </div>
      </div>

      {eligiendo && (
        <Biblioteca
          medios={medios}
          video={eligiendo.video}
          alElegir={elegirDeBiblioteca}
          alCerrar={() => setEligiendo(null)}
          alSubir={(m) => setMedios((l) => [m, ...l])}
        />
      )}
    </div>
  );
}

function Biblioteca({ medios, video, alElegir, alCerrar, alSubir }: { medios: MedioBiblioteca[]; video: boolean; alElegir: (src: string) => void; alCerrar: () => void; alSubir: (m: MedioBiblioteca) => void }) {
  const [filtro, setFiltro] = useState("");
  const [aviso, setAviso] = useState("");
  const lista = medios
    .filter((m) => m.video === video && m.carpeta !== "resenas")
    .filter((m) => m.nombre.toLowerCase().includes(filtro.toLowerCase()))
    .slice(0, 400);

  async function subir(archivos: FileList | null) {
    const archivo = archivos?.[0];
    if (!archivo) return;
    setAviso(`Subiendo ${archivo.name}…`);
    const datos = new FormData();
    datos.append("archivo", archivo);
    const r = await fetch("/editor/api/subir", { method: "POST", body: datos });
    const j = (await r.json().catch(() => ({}))) as { ok?: boolean; src?: string; nombre?: string; video?: boolean; mensaje?: string };
    if (!j.ok || !j.src) {
      setAviso(j.mensaje ?? "No se pudo subir.");
      return;
    }
    alSubir({ src: j.src, carpeta: "editor", nombre: j.nombre ?? "", video: Boolean(j.video), fecha: Date.now() });
    alElegir(j.src);
  }

  return (
    <div role="dialog" aria-modal="true" aria-label={video ? "Elegir video" : "Elegir foto"} className="fixed inset-0 z-50 flex items-center justify-center bg-tinta/60 p-4" onClick={(e) => e.target === e.currentTarget && alCerrar()}>
      <div className="flex max-h-[90dvh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl">
        <div className="flex flex-wrap items-center gap-2 border-b border-linea p-3">
          <strong className="mr-auto text-[17px]">{video ? "Elegir video" : "Elegir foto"}</strong>
          <input value={filtro} onChange={(e) => setFiltro(e.target.value)} placeholder="Buscar por nombre…" className="h-10 w-56 rounded-lg border border-linea px-3" />
          <label className="inline-flex h-10 cursor-pointer items-center rounded-lg bg-marino px-4 font-semibold text-white">
            Subir desde la computadora
            <input type="file" accept={video ? "video/mp4" : "image/jpeg,image/png,image/webp"} className="sr-only" onChange={(e) => subir(e.target.files)} />
          </label>
          <button type="button" onClick={alCerrar} className="h-10 cursor-pointer rounded-lg border border-linea px-4">
            Cerrar
          </button>
        </div>
        {aviso && <p className="m-0 bg-[#fdf1dd] px-4 py-2 text-[14px] font-semibold">{aviso}</p>}
        <p className="m-0 px-4 pt-2 text-[13px] text-texto-suave">Lo que suba queda público en la página: nada de datos de clientes. {video ? "Videos MP4 de hasta 24 MB." : "Fotos de hasta 8 MB."}</p>
        <ul className="m-0 grid list-none grid-cols-3 gap-2 overflow-y-auto p-3 sm:grid-cols-4 lg:grid-cols-6">
          {lista.map((m) => (
            <li key={m.src}>
              <button type="button" onClick={() => alElegir(m.src)} className="block w-full cursor-pointer overflow-hidden rounded-lg border-2 border-transparent text-left hover:border-marino">
                {m.video ? (
                  <video src={m.src} muted preload="metadata" className="aspect-square w-full bg-tinta object-cover" />
                ) : (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={m.src} alt="" loading="lazy" className="aspect-square w-full bg-niebla object-cover" />
                )}
                <span className="block truncate px-1 py-0.5 text-[11px] text-texto-suave">{m.nombre}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
