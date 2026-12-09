// Piezas comunes de la versión F (4-dic-2026): la que replica cómo vende bebbia.com (docs/estudio-bebbia.md), contada
// con la compuerta. Aspecto de Bebbia: blanco y azul muy claro, títulos azul marino muy gruesos con una palabra en azul
// claro (se marca con ==así== en el texto), botones azules en forma de pastilla y tarjetas blancas muy redondas con
// sombra suave. Para el cliente ideal (40 a 60 años, en el celular): letra de 17 px o más y botones de 56 px. Se le
// habla de «usted». Nunca «:» ni «·» en los textos que se ven.

import { formato } from "../landing/formato";

export { rellenarE as rellenarF, mensualidad, RESENAS, totalResenas, type ResenaPublicada } from "../e/comun";

/** Colores de F (los de Bebbia con el azul marino de Diluvium). */
export const F = {
  marino: "#0b2545",
  azul: "#155eeb",
  azulEncima: "#0f4fd0",
  claro: "#2b8ce6",
  cielo: "#eef5ff",
  borde: "#dbe6f5",
};

/** Botón principal: pastilla azul. */
export const BOTON_F =
  "inline-flex min-h-[56px] cursor-pointer items-center justify-center gap-2 rounded-full bg-[#155eeb] px-8 text-center font-titulo text-[18px] font-bold text-white no-underline shadow-[0_10px_24px_-12px_rgba(21,94,235,0.9)] transition-colors hover:bg-[#0f4fd0] active:translate-y-px disabled:cursor-not-allowed disabled:opacity-50";

/** Botón blanco con borde azul (la otra acción). */
export const BOTON_F_CONTORNO =
  "inline-flex min-h-[52px] cursor-pointer items-center justify-center gap-2 rounded-full border-2 border-[#155eeb] bg-white px-6 text-center font-titulo text-[17px] font-bold text-[#155eeb] no-underline transition-colors hover:bg-[#eef5ff] disabled:cursor-not-allowed disabled:border-[#c9d6ea] disabled:text-[#9aabc4]";

/** Tarjeta blanca de F. */
export const TARJETA_F = "rounded-[22px] bg-white shadow-[0_12px_40px_-18px_rgba(11,37,69,0.28)]";

/**
 * Partes de un solo producto en la ficha de F, que sirve para todos (dueño, 7-dic-2026: la portada es la empresa y la
 * ficha el producto). Con «producto» puesto, la parte sale solo en la ficha de ese producto; sin producto (la portada)
 * o sin «producto», sale siempre.
 */
export function soloOtroProducto(ajustes: Record<string, unknown>, producto?: { nombre: string }): boolean {
  const propio = typeof ajustes.producto === "string" ? ajustes.producto.trim() : "";
  return !!propio && !!producto && producto.nombre !== propio;
}

/**
 * Fondo de cada parte (dueño, 9-dic-2026: ninguna parte es texto sobre blanco y nunca palabras en el fondo). «cielo»
 * (azul muy claro, liso), «brillo» (blanco con luces azules, una ola arriba y puntos) y «marino» (azul marino que se
 * aclara a azul, con letras blancas). «blanco» queda para las partes que ya traen su propio diseño (el cierre).
 */
export function claseFondoF(fondo: unknown): string {
  switch (fondo) {
    case "cielo":
      return "bg-[#eef5ff]";
    case "marino":
      return "relative isolate overflow-hidden bg-gradient-to-br from-[#0b2545] via-[#0e3367] to-[#1546b0]";
    case "brillo":
      return "relative isolate overflow-hidden bg-white bg-[radial-gradient(circle_at_4%_18%,rgba(43,140,230,0.3),transparent_42%),radial-gradient(circle_at_97%_82%,rgba(21,94,235,0.26),transparent_46%)]";
    default:
      return "bg-white";
  }
}

/** ¿El fondo es oscuro? (las letras van en blanco). */
export function oscuroF(fondo: unknown): boolean {
  return fondo === "marino";
}

/**
 * Adorno del fondo con diseño, detrás de todo (la parte lleva «isolate»). En «brillo», la ola de arriba (del color de
 * la parte de antes) y los puntos; en «marino», dos luces azules. Nunca palabras.
 */
export function AdornoF({ fondo, lado = "derecha", ola = F.cielo }: { fondo: unknown; lado?: "derecha" | "izquierda"; ola?: string | false }) {
  if (fondo === "marino") {
    return (
      <>
        <span aria-hidden="true" className="pointer-events-none absolute -top-24 -right-20 -z-10 size-72 rounded-full bg-[#2b8ce6]/25 blur-3xl md:size-[420px]" />
        <span aria-hidden="true" className="pointer-events-none absolute -bottom-28 -left-24 -z-10 size-72 rounded-full bg-[#155eeb]/30 blur-3xl md:size-[420px]" />
        <span aria-hidden="true" className={`pointer-events-none absolute bottom-6 -z-10 h-28 w-36 bg-[radial-gradient(rgba(159,208,255,0.5)_1.6px,transparent_1.7px)] bg-[size:16px_16px] md:bottom-8 md:h-40 md:w-56 md:bg-[size:18px_18px] ${lado === "derecha" ? "right-3 md:right-6" : "left-3 md:left-6"}`} />
      </>
    );
  }
  if (fondo === "brillo") {
    return (
      <>
        {ola && (
          <svg viewBox="0 0 1440 60" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-7 w-full md:h-12" aria-hidden="true" focusable="false">
            <path d="M0 0h1440v26c-120 20-240 30-360 22S840 14 720 20 480 50 360 50 120 34 0 26z" fill={ola} />
          </svg>
        )}
        <span aria-hidden="true" className={`pointer-events-none absolute bottom-6 -z-10 h-28 w-36 bg-[radial-gradient(#8db8f2_1.6px,transparent_1.7px)] bg-[size:16px_16px] opacity-70 md:bottom-8 md:h-40 md:w-56 md:bg-[size:18px_18px] ${lado === "derecha" ? "right-3 md:right-6" : "left-3 md:left-6"}`} />
      </>
    );
  }
  return null;
}

/** Título de cada parte: azul marino muy grueso; la palabra entre ==…== va en azul claro. */
export function TituloF({ id, children, centrado = false, oscuro = false, className = "" }: { id?: string; children: string; centrado?: boolean; oscuro?: boolean; className?: string }) {
  return (
    <h2
      id={id}
      className={`m-0 font-titulo text-[31px] leading-[1.12] font-black tracking-[-0.01em] md:text-[42px] ${oscuro ? "text-white [&_.text-boton]:text-[#9fd0ff]" : "text-[#0b2545] [&_.text-boton]:text-[#2b8ce6]"} ${centrado ? "text-center" : ""} ${className}`}
    >
      {formato(children)}
    </h2>
  );
}

/** Estrellas amarillas (llenas las que tiene). */
export function EstrellasF({ n = 5, className = "size-[18px]" }: { n?: number; className?: string }) {
  return (
    <span className="inline-flex" role="img" aria-label={`${n} de 5 estrellas`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <svg key={i} viewBox="0 0 20 20" className={`${className} ${i <= n ? "text-[#f5a623]" : "text-[#d5dce6]"}`} fill="currentColor" aria-hidden="true" focusable="false">
          <path d="M10 1.5l2.6 5.5 6 .7-4.5 4.1 1.2 5.9L10 14.8 4.7 17.7l1.2-5.9L1.4 7.7l6-.7L10 1.5z" />
        </svg>
      ))}
    </span>
  );
}

const TRAZOS: Record<string, React.ReactNode> = {
  herramienta: <path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4z" />,
  casa: <path d="M3 11l9-7 9 7M5 9.5V20h14V9.5M10 20v-6h4v6" />,
  agua: <path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z" />,
  caja: <path d="M3 7.5L12 3l9 4.5v9L12 21l-9-4.5v-9zM3 7.5l9 4.5 9-4.5M12 12v9" />,
  garantia: <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3zM8.5 12l2.5 2.5 4.5-5" />,
  envio: <path d="M3 6h11v10H3zM14 9h4l3 3v4h-7M7 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM17.5 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4z" />,
  pago: <path d="M3 6h18v12H3zM3 10h18M7 15h4" />,
  reloj: <path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2" />,
  medida: <path d="M3 8h18v8H3zM7 8v3M11 8v4M15 8v3M19 8v4" />,
  persona: <path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c1-4 4-6 8-6s7 2 8 6" />,
  chat: <path d="M4 5h16v11H9l-5 4V5z" />,
  palomita: <path d="M5 12.5l4.5 4.5L19 7.5" />,
  candado: <path d="M6 11h12v10H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3" />,
  estrella: <path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z" />,
  ubicacion: <path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21zM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z" />,
  negocio: <path d="M4 9h16v11H4zM8 9V6a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v3M4 13h16" />,
};

/** Ícono de línea de F (los nombres se eligen en el editor: herramienta, casa, agua, caja, garantía…). */
export function IconoF({ nombre, className = "size-6" }: { nombre: string; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      {TRAZOS[nombre] ?? TRAZOS.palomita}
    </svg>
  );
}

/** Círculo azul claro con su ícono (como los de Bebbia). */
export function InsigniaF({ nombre, className = "size-11" }: { nombre: string; className?: string }) {
  return (
    <span className={`flex shrink-0 items-center justify-center rounded-full bg-[#eef5ff] text-[#155eeb] ${className}`}>
      <IconoF nombre={nombre} className="size-[55%]" />
    </span>
  );
}
