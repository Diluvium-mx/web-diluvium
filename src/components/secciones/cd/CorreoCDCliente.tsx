"use client";

// Formulario de correo (S9 de docs/cro.md, dueño 9-dic-2026). Pieza compartida de A, B y C: cada versión le pasa sus
// clases (campo, botón…) y sus textos. El correo se guarda en el administrador (Ventas › Suscriptores del boletín) con
// suscribir(), con la misma trampa contra robots que el «¡Hola!» de hoy. Mandar los correos necesita un servicio de
// correo (paso 3, con OK del dueño). La ventana que invita a dejarlo es la del regalo (cd/regalo/VentanaRegalo.tsx,
// dueño 10-dic-2026). Con «sinNota» no lleva el texto chico de darse de baja y privacidad (A, dueño 9-dic-2026,
// Mapa 1228); con «notaAlEnviar» ese texto sale solo después de dejar el correo (la ventana del regalo).

import { useId, useState, useTransition, type FormEvent } from "react";
import Link from "next/link";
import { suscribir, type OrigenSuscripcion } from "@/lib/formularios/acciones";
import { useTrampa } from "@/components/comunes/Trampa";

/** El aspecto de cada versión. */
export type ClasesCorreo = {
  /** Caja del campo de correo. */
  campo: string;
  /** Etiqueta encima del campo. */
  etiqueta: string;
  /** Botón de enviar. */
  boton: string;
  /** Texto chico (darse de baja, privacidad). */
  nota: string;
  /** Enlace a la Política de privacidad. */
  enlace: string;
  /** Mensaje de gracias. */
  gracias: string;
};

export type TextosCorreo = {
  etiqueta: string;
  placeholder: string;
  boton: string;
  enviando: string;
  baja: string;
  privacidad: string;
  privacidadEnlace: string;
  gracias: string;
  prueba: string;
};

/** Se guarda en el navegador: la ventana ya salió (o la persona ya dejó su correo) y no vuelve a salir. */
const CLAVE = "diluvium-ventana-correo";

export function marcarVista() {
  try {
    localStorage.setItem(CLAVE, new Date().toISOString().slice(0, 10));
  } catch {
    // Navegador sin almacenamiento (modo privado estricto): la ventana puede volver a salir, no pasa nada.
  }
}

export function yaVista(): boolean {
  try {
    return Boolean(localStorage.getItem(CLAVE));
  } catch {
    return false;
  }
}

/** Íconos de línea de los puntos de la sección, propios de esta pieza (A, B y C la usan igual). */
const TRAZOS: Record<string, string> = {
  guia: "M7 3h7l5 5v12a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zM14 3v5h5M9 13h6M9 17h6",
  oferta: "M3 12V4a1 1 0 0 1 1-1h8l9 9-9 9zM7.5 7.5h.01",
  lluvia: "M7 15a4 4 0 1 1 .9-7.9A5 5 0 0 1 17.5 9a3.5 3.5 0 0 1-.5 6H7zM8 18l-1 3M12 18l-1 3M16 18l-1 3",
  consejos: "M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.4 1 1.1 1 1.8V16h5v-.3c0-.7.4-1.4 1-1.8A6 6 0 0 0 12 3z",
  correo: "M3 6h18v12H3zM3 7l9 6 9-6",
};

export function IconoCorreo({ nombre, className = "size-6" }: { nombre: string; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={`${className} shrink-0`} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d={TRAZOS[nombre] ?? TRAZOS.correo} />
    </svg>
  );
}

/** El formulario: un solo campo (el correo) y el botón. Al enviarse cambia por el mensaje de gracias. */
export function FormularioCorreo({
  origen,
  textos,
  clases,
  prueba = false,
  alEnviar,
  sinNota = false,
  notaAlEnviar = false,
}: {
  origen: OrigenSuscripcion;
  textos: TextosCorreo;
  clases: ClasesCorreo;
  prueba?: boolean;
  alEnviar?: () => void;
  /** Sin el texto chico de darse de baja y privacidad. */
  sinNota?: boolean;
  /** El texto chico de darse de baja y privacidad sale solo con el mensaje de gracias. */
  notaAlEnviar?: boolean;
}) {
  const id = useId();
  const [enviado, setEnviado] = useState(false);
  const [error, setError] = useState("");
  const [enviando, iniciar] = useTransition();
  const { CampoTrampa, datos } = useTrampa();

  function enviar(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const correo = String(new FormData(e.currentTarget).get("correo") ?? "");
    // En la copia de prueba las páginas son archivos fijos: el correo no tiene a dónde ir (docs/despliegue.md).
    if (prueba) {
      setError(textos.prueba);
      return;
    }
    iniciar(async () => {
      try {
        const r = await suscribir(correo, origen, datos());
        if (r.ok) {
          setEnviado(true);
          setError("");
          marcarVista();
          alEnviar?.();
        } else setError(r.error);
      } catch {
        setError(textos.prueba);
      }
    });
  }

  const nota = sinNota ? null : (
    <p className={clases.nota}>
      {textos.baja}{" "}
      {textos.privacidad}{" "}
      <Link href="/policies/privacy-policy" className={clases.enlace}>
        {textos.privacidadEnlace}
      </Link>
      .
    </p>
  );

  if (enviado) {
    return (
      <div role="status">
        <p className={clases.gracias}>{textos.gracias}</p>
        {nota}
      </div>
    );
  }

  return (
    <form onSubmit={enviar} noValidate className="relative">
      {CampoTrampa}
      <label htmlFor={`${id}-correo`} className={clases.etiqueta}>
        {textos.etiqueta}
      </label>
      <div className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_auto]">
        <input
          id={`${id}-correo`}
          className={clases.campo}
          type="email"
          name="correo"
          inputMode="email"
          autoComplete="email"
          placeholder={textos.placeholder}
          maxLength={160}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
        />
        <button type="submit" disabled={enviando} className={clases.boton} data-evento={origen === "ventana" ? "deja_correo_ventana" : "deja_correo"}>
          {enviando ? textos.enviando : textos.boton}
        </button>
      </div>
      {error && (
        <p id={`${id}-error`} role="alert" className="m-0 mt-2 text-[17px] font-semibold text-[#b42318]">
          {error}
        </p>
      )}
      {!notaAlEnviar && nota}
    </form>
  );
}
