"use client";

// La ventana del regalo que invita a dejar el correo (dueño, 10-dic-2026: propuesta R2 «Toque y ábralo»). Es de A, B y
// C (cd/CorreoCD); cada versión le pasa sus colores («tema») y su manera de mover la pantalla («vitrina»: A historias,
// B y C cajas).
//
// 1. Al pasar la primera pantalla sale abajo a la izquierda un aviso chico, «Tiene un regalo» con «Ábralo», sin X: no
//    tapa la página y se queda ahí hasta que la persona lo toca. Se sacude al llegar y otra vez a los 9 segundos. Se
//    esconde mientras el formulario de correo de la portada está a la vista (ahí sobra).
// 2. Al tocarlo, la tapa de la caja sale volando y crece la tarjeta: «Su regalo de Diluvium», la pantalla animada con
//    las lluvias de su estado, las guías y las ofertas (Vitrina.tsx), «Deje su correo y se lo mandamos gratis», el
//    campo y el botón. La tarjeta sí lleva X y también se cierra con Esc.
// Reglas de siempre (docs/cro.md › S9): sale una sola vez por persona (se guarda en el navegador), nunca si ya dejó su
// correo, ni si el formulario de la portada (id «correo») está a la vista, ni en «?mapa» ni dentro del editor. En el
// celular nunca tapa la página (Google castiga las ventanas que tapan todo).
//
// Solo en esta Mac (para revisarla): «?regalo» la saca aunque ya haya salido, «?regalo=abierto» la abre de una vez,
// «?estado=OAX» (o «ninguno») elige el estado, «?lluvia=no» enseña el ejemplo sin lluvia y «?lluvia=temporada» enseña
// lo que ve el público mientras no esté conectado el pronóstico (la temporada de lluvias, sin números de ejemplo).

import { useCallback, useEffect, useId, useRef, useState, type CSSProperties } from "react";
import { createPortal } from "react-dom";
import "./regalo.css";
import { FormularioCorreo, marcarVista, yaVista, type ClasesCorreo, type TextosCorreo } from "../CorreoCDCliente";
import { CajaRegalo } from "./dibujos";
import { claveEstado, estadoDe, resolverEstado, type ClaveEstado, type DatosConexion } from "./estados";
import { Vitrina, type EstiloVitrina } from "./Vitrina";

export type TemaRegalo = "a" | "b" | "c";

export type TextosRegalo = {
  /** El aviso chico: «Tiene un regalo». */
  aviso: string;
  /** El botoncito del aviso: «Ábralo». */
  abrir: string;
  /** «Su regalo de Diluvium» (la palabra «regalo» va en el color de la versión). */
  titulo: string;
  /** «Deje su correo y se lo mandamos gratis». */
  texto: string;
  /** Lo que dice el lector de pantalla en la X. */
  cerrar: string;
};

/** Se guarda en el navegador el estado que la persona eligió en «¿No es su estado? Cámbielo». */
const CLAVE_ESTADO = "diluvium-estado";

const ABAJO = "bottom-[calc(12px+var(--abajo))] md:bottom-[calc(24px+var(--abajo))]";

/** El formulario con el aspecto de la ventana (regalo.css). El texto de baja y privacidad sale al dejar el correo. */
const CLASES: ClasesCorreo = {
  campo: "r-campo",
  etiqueta: "sr-only",
  boton: "r-boton sm:w-auto!",
  nota: "m-0 mt-2 text-[16px] leading-snug text-(--r-suave)",
  enlace: "font-semibold text-(--r-acento) underline underline-offset-4",
  gracias: "r-titulo m-0 text-[21px] leading-snug",
};

function leerEstado(): ClaveEstado | null {
  try {
    return claveEstado(localStorage.getItem(CLAVE_ESTADO));
  } catch {
    return null;
  }
}

function guardarEstado(clave: ClaveEstado) {
  try {
    localStorage.setItem(CLAVE_ESTADO, clave);
  } catch {
    // Sin almacenamiento (modo privado estricto): vale para esta visita.
  }
}

function zonaHoraria(): string | undefined {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone;
  } catch {
    return undefined;
  }
}

/** Saca el aviso al pasar la primera pantalla. Regresa si está a la vista, si va saliendo y cómo cerrarlo. */
function useAparecer(ejemplos: boolean, alAparecer: () => void) {
  const [abierta, setAbierta] = useState(false);
  const [saliendo, setSaliendo] = useState(false);
  const [deUna, setDeUna] = useState(false);
  const aparecer = useRef(alAparecer);
  useEffect(() => {
    aparecer.current = alAparecer;
  });

  useEffect(() => {
    const q = new URLSearchParams(location.search);
    // Solo en esta Mac: «?regalo» la saca aunque ya haya salido, sin bajar y sin guardar nada.
    if (ejemplos && q.has("regalo")) {
      const t = window.setTimeout(() => {
        aparecer.current();
        setDeUna(q.get("regalo") === "abierto");
        setAbierta(true);
      }, 600);
      return () => window.clearTimeout(t);
    }
    if (yaVista()) return;
    // En el mapa de la página y dentro del editor no sale: estorbaría para pedir cambios.
    if (q.has("mapa") || window.self !== window.top) return;
    let hecho = false;
    const revisar = () => {
      if (hecho || yaVista() || scrollY <= innerHeight * 0.9) return;
      // Si el formulario de la portada está a la vista, la ventana sobra: se espera a que siga bajando o subiendo.
      const f = document.getElementById("correo")?.getBoundingClientRect();
      if (f && f.top < innerHeight && f.bottom > 0) return;
      hecho = true;
      marcarVista();
      aparecer.current();
      setAbierta(true);
      window.removeEventListener("scroll", revisar);
    };
    window.addEventListener("scroll", revisar, { passive: true });
    return () => window.removeEventListener("scroll", revisar);
  }, [ejemplos]);

  const cerrar = useCallback(() => {
    setSaliendo(true);
    window.setTimeout(() => {
      setAbierta(false);
      setSaliendo(false);
    }, 280);
  }, []);

  return { abierta, saliendo, cerrar, deUna };
}

/** El estado de quien visita (estados.ts): el que eligió, o la conexión con la zona horaria. Se pide al salir el aviso,
 *  para que ya esté al abrir la tarjeta; mientras llega, la pantalla dice «México». */
function useEstado(activo: boolean, ejemplos: boolean) {
  const [estado, setEstado] = useState<ClaveEstado | null>(null);
  useEffect(() => {
    if (!activo) return;
    let vivo = true;
    const q = new URLSearchParams(location.search);
    const buscar = async (): Promise<ClaveEstado | null> => {
      if (ejemplos && q.has("estado")) return claveEstado(q.get("estado"));
      const elegido = leerEstado();
      if (elegido) return elegido;
      const conexion = await fetch("/ubicacion", { cache: "no-store" })
        .then((r) => (r.ok ? (r.json() as Promise<DatosConexion>) : null))
        .catch(() => null);
      return resolverEstado(conexion, zonaHoraria());
    };
    buscar().then((clave) => {
      if (vivo) setEstado(clave);
    });
    return () => {
      vivo = false;
    };
  }, [activo, ejemplos]);
  const elegir = useCallback((clave: ClaveEstado) => {
    setEstado(clave);
    guardarEstado(clave);
  }, []);
  return { estado, elegir };
}

/** Cuánto subir lo de abajo: lo que pide la versión solo mientras su botón fijo de WhatsApp («-barra», en B) está a la
 *  vista y le queda debajo (en la portada de B sale hasta bajar un poco; en la computadora va a la derecha y no
 *  estorba); si no, nada. */
function useBotonFijo(alto: number, activo: boolean) {
  const [abajo, setAbajo] = useState(0);
  useEffect(() => {
    if (!alto || !activo) return;
    let cuadro = 0;
    const medir = () => {
      cancelAnimationFrame(cuadro);
      cuadro = requestAnimationFrame(() => {
        const b = document.querySelector<HTMLElement>('[data-seccion$="-barra"]');
        const r = b?.getBoundingClientRect();
        // La ventana ocupa todo el ancho en el celular y 440 px a la izquierda en la computadora.
        const derecha = innerWidth >= 768 ? 24 + 440 : innerWidth;
        let visible = Boolean(b && r && r.height > 0 && r.top < innerHeight && r.bottom > 0 && r.left < derecha);
        for (let e: HTMLElement | null = b ?? null; visible && e; e = e.parentElement) {
          const cs = getComputedStyle(e);
          if (cs.visibility === "hidden" || Number(cs.opacity) < 0.2 || cs.display === "none") visible = false;
        }
        setAbajo(visible ? alto : 0);
      });
    };
    medir();
    const reloj = window.setInterval(medir, 800);
    window.addEventListener("scroll", medir, { passive: true });
    return () => {
      cancelAnimationFrame(cuadro);
      window.clearInterval(reloj);
      window.removeEventListener("scroll", medir);
    };
  }, [alto, activo]);
  return abajo;
}

/** Mientras el formulario de correo de la portada está a la vista, el aviso chico se esconde. */
function useFormularioVisible(activo: boolean) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const f = document.getElementById("correo");
    if (!activo || !f) return;
    const o = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.2 });
    o.observe(f);
    return () => o.disconnect();
  }, [activo]);
  return visible;
}

/** «Su regalo de Diluvium» con la palabra «regalo» en el color de la versión. */
function Titulo({ texto }: { texto: string }) {
  return texto.split(/(regalo)/i).map((parte, k) =>
    /^regalo$/i.test(parte) ? (
      <span key={k} className="r-marca">
        {parte}
      </span>
    ) : (
      parte
    ),
  );
}

/** El adorno de cada versión al fondo de la tarjeta: el nivel del agua (A), la franja amarilla (B) o la placa en
 *  diagonal (C). */
function Adorno() {
  return (
    <span className="r-deco" aria-hidden="true">
      <span className="r-deco-agua">
        <svg viewBox="0 0 800 34" preserveAspectRatio="none">
          <path d="M0 14 C 100 2, 200 26, 300 14 S 500 2, 600 14 S 700 26, 800 14 V34 H0 Z" fill="rgba(159,210,251,0.38)" />
          <path d="M0 20 C 100 10, 200 30, 300 20 S 500 10, 600 20 S 700 30, 800 20 V34 H0 Z" fill="rgba(22,99,168,0.16)" />
        </svg>
      </span>
      <span className="r-deco-franja" />
      <span className="r-deco-corte" />
    </span>
  );
}

export function VentanaRegalo({
  tema,
  vitrina,
  abajo,
  textos,
  textosFormulario,
  prueba,
  ejemplos,
}: {
  tema: TemaRegalo;
  vitrina: EstiloVitrina;
  /** Lo que sube lo de abajo mientras se ve el botón fijo de WhatsApp de la versión (B). */
  abajo: number;
  textos: TextosRegalo;
  textosFormulario: TextosCorreo;
  /** Copia de prueba publicada: el correo no se guarda y el formulario lo dice. */
  prueba: boolean;
  /** Solo en esta Mac (npm run dev): lluvias con números de ejemplo y los atajos para revisarla. */
  ejemplos: boolean;
}) {
  const id = useId();
  const marca = useRef<HTMLSpanElement>(null);
  const tarjeta = useRef<HTMLElement>(null);
  const [letras, setLetras] = useState<CSSProperties>({});
  const [etapa, setEtapa] = useState<"cerrado" | "abriendo" | "abierto">("cerrado");
  const [sacudida, setSacudida] = useState(0);

  // La ventana va en <body>, fuera de la versión: se lleva sus letras (--font-titulo y --font-texto).
  const tomarLetras = useCallback(() => {
    if (!marca.current) return;
    const c = getComputedStyle(marca.current);
    setLetras({
      ["--font-titulo" as string]: c.getPropertyValue("--font-titulo"),
      ["--font-texto" as string]: c.getPropertyValue("--font-texto"),
      fontFamily: c.fontFamily,
    });
  }, []);

  const { abierta, saliendo, cerrar, deUna } = useAparecer(ejemplos, tomarLetras);
  const { estado, elegir } = useEstado(abierta, ejemplos);
  const subir = useBotonFijo(abajo, abierta);
  const formularioVisible = useFormularioVisible(abierta && etapa === "cerrado");
  const abiertaYa = etapa === "abierto" || deUna;

  useEffect(() => {
    if (!abierta || abiertaYa) return;
    // Se sacude una vez al llegar y otra a los 9 segundos si no lo han tocado. Nada más.
    const t = window.setTimeout(() => setSacudida(1), 9000);
    return () => window.clearTimeout(t);
  }, [abierta, abiertaYa]);

  useEffect(() => {
    if (!abierta || !abiertaYa) return;
    // La tarjeta toma el foco (sin mover la página ni abrir el teclado) y se cierra con Esc.
    tarjeta.current?.focus({ preventScroll: true });
    const tecla = (e: KeyboardEvent) => {
      if (e.key === "Escape") cerrar();
    };
    window.addEventListener("keydown", tecla);
    return () => window.removeEventListener("keydown", tecla);
  }, [abierta, abiertaYa, cerrar]);

  const abrirla = () => {
    setEtapa("abriendo");
    window.setTimeout(() => setEtapa("abierto"), 480);
  };

  const ventana =
    abierta && typeof document !== "undefined"
      ? createPortal(
          <div data-tema={tema} className="regalo pointer-events-none fixed inset-0 z-[90]" style={{ ["--abajo" as string]: `${subir}px`, ...letras }}>
            {!abiertaYa ? (
              <div data-tapado={formularioVisible} inert={formularioVisible} className={`r-aviso absolute left-3 ${ABAJO} md:left-6`}>
                <div className={`r2-entra ${saliendo ? "r-sale" : ""} pointer-events-auto rounded-full border border-(--r-linea) bg-white p-1.5 shadow-[0_14px_30px_-12px_rgba(6,24,47,0.5)]`}>
                  <button type="button" onClick={abrirla} aria-haspopup="dialog" className="flex min-h-[56px] cursor-pointer items-center gap-2.5 rounded-full pr-4 text-left">
                    <span key={sacudida} className={`${sacudida ? "r2-sacude-otra" : "r2-sacude"} ${etapa === "abriendo" ? "r-tapa-sale" : ""} flex size-14 items-center justify-center rounded-full bg-(--r-claro)`}>
                      <CajaRegalo className="size-11" />
                    </span>
                    <span className="flex flex-col">
                      <span className="r-titulo text-[19px] leading-tight">{textos.aviso}</span>
                      <span className="mt-0.5 inline-flex w-fit items-center rounded-full bg-(--r-boton) px-2.5 py-0.5 text-[16px] font-bold text-white">{textos.abrir}</span>
                    </span>
                  </button>
                </div>
              </div>
            ) : (
              <section
                ref={tarjeta}
                role="dialog"
                aria-labelledby={`${id}-titulo`}
                tabIndex={-1}
                className={`r2-crece ${saliendo ? "r-sale" : ""} r-claro r-borde r-redondo r-sombra pointer-events-auto absolute inset-x-3 ${ABAJO} max-h-[calc(100svh-24px-var(--abajo))] overflow-x-hidden overflow-y-auto overscroll-contain outline-none md:inset-x-auto md:left-6 md:w-[440px]`}
              >
                <Adorno />
                <button type="button" onClick={cerrar} aria-label={textos.cerrar} className="r-cerrar absolute top-2 right-2 z-[3]">
                  <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true" focusable="false">
                    <path d="M6 6l12 12M18 6L6 18" />
                  </svg>
                </button>
                <div className="relative z-[1] p-3.5 pb-4 md:p-5 md:pb-7">
                  <div className="flex items-center gap-2.5 pr-11 md:gap-3 md:pr-12">
                    <span className="r-tapa-abierta flex size-11 shrink-0 items-center justify-center rounded-full bg-(--r-claro) md:size-14">
                      <CajaRegalo className="size-9 overflow-visible md:size-12" />
                    </span>
                    <h2 id={`${id}-titulo`} className="r-titulo r-titulo-ventana m-0">
                      <Titulo texto={textos.titulo} />
                    </h2>
                  </div>
                  <div className="mt-2.5 md:mt-3">
                    <Vitrina
                      estilo={vitrina}
                      estado={estadoDe(estado)}
                      ejemplos={ejemplos && new URLSearchParams(location.search).get("lluvia") !== "temporada"}
                      conLluvia={!(ejemplos && new URLSearchParams(location.search).get("lluvia") === "no")}
                      alElegir={elegir}
                    />
                  </div>
                  <p className="m-0 mt-2.5 text-[17px] leading-snug font-semibold md:mt-3 md:text-[18px]">{textos.texto}</p>
                  <div className="mt-2 md:mt-2.5">
                    <FormularioCorreo origen="ventana" textos={textosFormulario} clases={CLASES} prueba={prueba} notaAlEnviar />
                  </div>
                </div>
              </section>
            )}
          </div>,
          document.body,
        )
      : null;

  return (
    <>
      <span ref={marca} hidden />
      {ventana}
    </>
  );
}
