// Íconos y logotipos de la pantalla de pago, dibujados aquí (nada se pide a otro sitio). Los íconos usan el color del
// texto; los logotipos de tarjetas y pasarelas van en 38 × 24 px, como en vivo.

type PropsIcono = { className?: string };

const TRAZO = { fill: "none", stroke: "currentColor", strokeWidth: 1.4, strokeLinecap: "round", strokeLinejoin: "round" } as const;

export function IconoBolsa({ className = "size-6" }: PropsIcono) {
  return (
    <svg viewBox="0 0 14 14" className={className} aria-hidden="true" focusable="false">
      <path {...TRAZO} d="M2.6 4.6h8.8l-.5 6.9a1.2 1.2 0 0 1-1.2 1.1H4.3a1.2 1.2 0 0 1-1.2-1.1z" />
      <path {...TRAZO} d="M4.9 6.4V3.6a2.1 2.1 0 0 1 4.2 0v2.8" />
    </svg>
  );
}

export function IconoFlecha({ className = "size-2.5", arriba = false }: PropsIcono & { arriba?: boolean }) {
  return (
    <svg viewBox="0 0 14 14" className={className} aria-hidden="true" focusable="false">
      <path {...TRAZO} strokeWidth={1.6} d={arriba ? "M2.5 9.5 7 5l4.5 4.5" : "M2.5 4.5 7 9l4.5-4.5"} />
    </svg>
  );
}

export function IconoAyuda({ className = "size-[18px]" }: PropsIcono) {
  return (
    <svg viewBox="0 0 14 14" className={className} aria-hidden="true" focusable="false">
      <circle {...TRAZO} strokeWidth={1.1} cx="7" cy="7" r="5.9" />
      <path {...TRAZO} strokeWidth={1.1} d="M5.4 5.5a1.65 1.65 0 0 1 3.2.5c0 1.1-1.6 1.4-1.6 2.3" />
      <circle cx="7" cy="10.1" r=".65" fill="currentColor" />
    </svg>
  );
}

export function IconoPalomita({ className = "size-2.5" }: PropsIcono) {
  return (
    <svg viewBox="0 0 14 14" className={className} aria-hidden="true" focusable="false">
      <path {...TRAZO} strokeWidth={2.2} d="m2.5 7.4 3 3 6-6.4" />
    </svg>
  );
}

export function IconoCandado({ className = "size-[18px]" }: PropsIcono) {
  return (
    <svg viewBox="0 0 14 14" className={className} aria-hidden="true" focusable="false">
      <rect {...TRAZO} strokeWidth={1.1} x="2.6" y="6" width="8.8" height="6.4" rx="1.3" />
      <path {...TRAZO} strokeWidth={1.1} d="M4.6 6V4.3a2.4 2.4 0 0 1 4.8 0V6" />
    </svg>
  );
}

export function IconoEtiqueta({ className = "size-3.5" }: PropsIcono) {
  return (
    <svg viewBox="0 0 14 14" className={className} aria-hidden="true" focusable="false">
      <path {...TRAZO} d="M7.6 1.5h4.1c.4 0 .8.4.8.8v4.1L6.6 12.3a1 1 0 0 1-1.4 0L1.7 8.8a1 1 0 0 1 0-1.4z" />
      <circle cx="10" cy="4" r=".9" fill="currentColor" />
    </svg>
  );
}

export function IconoError({ className = "size-3.5" }: PropsIcono) {
  return (
    <svg viewBox="0 0 14 14" className={className} aria-hidden="true" focusable="false">
      <circle cx="7" cy="7" r="6.3" fill="currentColor" />
      <path d="M7 3.8v3.8" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="7" cy="10" r=".85" fill="#fff" />
    </svg>
  );
}

const LOGO = "h-6 w-[38px] shrink-0";

export function LogoVisa({ className = LOGO }: PropsIcono) {
  return (
    <svg viewBox="0 0 38 24" className={className} role="img" aria-label="Visa">
      <rect width="38" height="24" rx="3" fill="#0e2ed8" />
      <text x="19" y="16.6" textAnchor="middle" fill="#fff" fontSize="11.5" fontWeight="800" fontStyle="italic" fontFamily="Arial, Helvetica, sans-serif" letterSpacing="-.3">
        VISA
      </text>
    </svg>
  );
}

export function LogoMastercard({ className = LOGO }: PropsIcono) {
  return (
    <svg viewBox="0 0 38 24" className={className} role="img" aria-label="Mastercard">
      <rect width="38" height="24" rx="3" fill="#1b1f1f" />
      <circle cx="15" cy="12" r="7" fill="#ff0207" />
      <circle cx="23" cy="12" r="7" fill="#ff9a00" />
      <path d="M19 6.3a7 7 0 0 1 0 11.4 7 7 0 0 1 0-11.4z" fill="#ff5f00" />
    </svg>
  );
}

export function LogoAmex({ className = LOGO }: PropsIcono) {
  return (
    <svg viewBox="0 0 38 24" className={className} role="img" aria-label="American Express">
      <rect width="38" height="24" rx="3" fill="#0472d1" />
      <g fill="none" stroke="#fff" strokeWidth=".9" fontFamily="Arial, Helvetica, sans-serif" fontWeight="700" fontSize="10.5" textAnchor="middle">
        <text x="25" y="11">AM</text>
        <text x="27" y="21.5">EX</text>
      </g>
    </svg>
  );
}

export function LogoMercadoPago({ className = LOGO }: PropsIcono) {
  return (
    <svg viewBox="0 0 38 24" className={className} role="img" aria-label="Mercado Pago">
      <rect width="38" height="24" rx="3" fill="#ffe508" />
      <ellipse cx="19" cy="12" rx="11" ry="7.2" fill="#0b3b8c" />
      <ellipse cx="19" cy="12" rx="9.6" ry="5.9" fill="#4fc3f7" />
      <path d="M10.5 11.2c2.2-1.6 4.6-2.4 6.4-1.4l2.3 1.2 2-1.3c1.7-.9 4.3-.4 6.3 1.4-1.6 2.6-5.3 4.2-8.4 4.2s-6.9-1.5-8.6-4.1z" fill="#fff" />
      <path d="M14.2 12.6 16 14M16.4 11.8l2 1.7M18.6 11.2l1.9 1.6" stroke="#0b3b8c" strokeWidth=".6" strokeLinecap="round" />
    </svg>
  );
}

/** OXXO (se paga dentro de Mercado Pago). Trazos del logo oficial, de dominio público en Wikimedia Commons
 * («File:Oxxo Logo.svg», bajado el 10-dic-2026 a pedido del dueño), sobre la misma tarjeta blanca de 38×24. */
export function LogoOxxo({ className = LOGO }: PropsIcono) {
  return (
    <svg viewBox="0 0 38 24" className={className} role="img" aria-label="OXXO">
      <rect width="38" height="24" rx="3" fill="#fff" />
      <svg x="2" y="2.9" width="34" height="18.2" viewBox="35.43 35.45 885.83 448.9" aria-hidden="true">
        <g transform="translate(827.88999,968.22013)">
          <path d="M -792.45694,-878.04836 C -792.45694,-907.6486 -768.68375,-931.6666 -739.32839,-931.6666 L 40.118862,-931.6666 C 69.449742,-931.6666 93.247422,-907.6486 93.247422,-878.04836 L 93.247422,-538.88255 C 93.247422,-509.28235 69.449742,-485.28882 40.118862,-485.28882 L -739.32839,-485.28882 C -768.68375,-485.28882 -792.45694,-509.28235 -792.45694,-538.88255 L -792.45694,-878.04836" fill="#ffffff" />
          <path d="M -791.84486,-883.45915 C -791.84486,-910.6845 -769.95688,-932.7683 -742.97638,-932.7683 L 44.525842,-932.7683 C 71.506332,-932.7683 93.369832,-910.6845 93.369832,-883.45915 L 93.369832,-881.89222 L -791.84486,-881.89222 L -791.84486,-883.45915" fill="#fbb110" />
          <path d="M 93.369832,-534.40212 L 93.369832,-533.17796 C 93.369832,-505.95264 71.506332,-483.86879 44.525842,-483.86879 L -742.97638,-483.86879 C -769.95688,-483.86879 -791.84486,-505.95264 -791.84486,-533.17796 L -791.84486,-534.40212 L 93.369832,-534.40212" fill="#fbb110" />
          <path d="M -179.20167,-708.84494 C -179.20167,-639.92473 -123.84515,-584.05406 -55.537008,-584.05406 C 12.746642,-584.05406 68.127652,-639.92473 68.127652,-708.84494 C 68.127652,-777.78964 12.746642,-833.66031 -55.537008,-833.66031 C -123.84515,-833.66031 -179.20167,-777.78964 -179.20167,-708.84494 z M -768.80617,-708.84494 C -768.80617,-639.92473 -713.42516,-584.05406 -645.11702,-584.05406 C -576.83337,-584.05406 -521.45236,-639.92473 -521.45236,-708.84494 C -521.45236,-777.78964 -576.83337,-833.66031 -645.11702,-833.66031 C -713.42516,-833.66031 -768.80617,-777.78964 -768.80617,-708.84494 z M 93.369832,-558.02841 L -516.38434,-558.02841 C -505.39138,-565.81407 -495.1574,-576.46426 -483.99306,-590.8359 L -421.87918,-670.82253 L -394.75179,-636.22776 L -364.564,-676.74746 L -390.95689,-710.6567 L -327.74126,-792.08783 C -307.66504,-817.91761 -346.0547,-848.27679 -366.13092,-822.44701 L -422.00159,-750.46639 L -478.80262,-823.40185 C -498.90333,-849.15818 -537.21955,-818.72556 -517.11884,-792.94475 L -452.92388,-710.63222 L -522.38273,-621.19508 C -547.0618,-589.41588 -571.6919,-560.28087 -620.58485,-558.02841 L -791.84486,-558.02841 L -791.84486,-858.26593 L -185.29799,-858.26593 C -195.72783,-850.57821 -205.57008,-840.27078 -216.24475,-826.51122 L -278.33416,-746.54908 L -305.48603,-781.11936 L -335.64934,-740.59966 L -309.25644,-706.7149 L -372.49656,-625.28377 C -392.5483,-599.45399 -354.15864,-569.09482 -334.10689,-594.9246 L -278.21174,-666.88073 L -221.41071,-593.96975 C -201.31,-568.18894 -162.99379,-598.62156 -183.0945,-624.40238 L -247.28946,-706.73939 L -177.83061,-796.15205 C -155.15916,-825.38499 -132.5122,-852.36548 -91.037651,-858.26593 L 93.369832,-858.26593 L 93.369832,-558.02841 z M -129.57422,-708.84494 C -129.57422,-750.12362 -96.423961,-783.56768 -55.537008,-783.56768 C -14.650058,-783.56768 18.475712,-750.12362 18.475712,-708.84494 C 18.475712,-667.59075 -14.650058,-634.14669 -55.537008,-634.14669 C -96.423961,-634.14669 -129.57422,-667.59075 -129.57422,-708.84494 z M -719.15423,-708.84494 C -719.15423,-750.12362 -686.00397,-783.56768 -645.11702,-783.56768 C -604.25456,-783.56768 -571.1043,-750.12362 -571.1043,-708.84494 C -571.1043,-667.59075 -604.25456,-634.14669 -645.11702,-634.14669 C -686.00397,-634.14669 -719.15423,-667.59075 -719.15423,-708.84494" fill="#e70020" />
        </g>
      </svg>
    </svg>
  );
}

/** «PayPal» en sus dos azules (el botón del carrito lo dibuja igual, con letra). */
export function LogoPaypal({ className = "text-[15px]" }: PropsIcono) {
  return (
    <span
      className={`leading-none font-bold tracking-[-0.4px] italic [font-family:Verdana,Helvetica,Arial,sans-serif] ${className}`}
      role="img"
      aria-label="PayPal"
    >
      <span className="text-[#003087]">Pay</span>
      <span className="text-[#009cde]">Pal</span>
    </span>
  );
}
