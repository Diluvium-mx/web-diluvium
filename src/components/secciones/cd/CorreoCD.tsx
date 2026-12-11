// Sección «correo» (S9 de docs/cro.md, dueño 9-dic-2026): formulario para dejar el correo, basado en el «¡Hola!» de
// la portada de hoy (FormularioWhatsapp), con la foto del empleado de unos 40 años aprobado (G24, sin fondo) saliendo
// por arriba de la tarjeta. Sirve para el email marketing. Además trae la ventana del regalo que invita a dejar el
// correo (cd/regalo/VentanaRegalo.tsx, dueño 10-dic-2026: R2 «Toque y ábralo»; A con la pantalla de historias, B y C
// con la de cajas), que sale una vez por persona al pasar la primera pantalla; se apaga con «popup» en falso.
//
// Pieza compartida de A, B y C: «c-correo» (A) y «d-correo» (B) en cd/registro.tsx, «e-correo» (C) en e/registro.tsx.
// Todos los textos se editan en el administrador; los de aquí son los de por omisión. Desde el 10-dic-2026 la ventana
// ya no usa «popup_on_arrival» ni las piezas «perk» (eran de la ventana de antes; si quedan en el contenido, no se ven).

import Image from "next/image";
import type { PropsSeccion } from "../registro";
import { texto } from "@/lib/contenido";
import { estiloFoto, marcaEditar } from "@/lib/mapa";
import { textoVersion, tx } from "../landing/datos";
import { formato } from "../landing/formato";
import { claseFondo, ESTILOS, type Estilo } from "./estilo";
import { FormularioCorreo, IconoCorreo, type ClasesCorreo, type TextosCorreo } from "./CorreoCDCliente";
import { VentanaRegalo, type TemaRegalo, type TextosRegalo } from "./regalo/VentanaRegalo";
import type { EstiloVitrina } from "./regalo/Vitrina";

/** Foto por omisión: el empleado de unos 40 años aprobado por el dueño (G24 B, con lentes, sin fondo). */
const FOTO = "/media/arcads/aprobadas/g24-empleado-40-b-lentes-sin-fondo.png";
const FOTO_ANCHO = 1217;
const FOTO_ALTO = 941;

/** Las clases del formulario con el estilo de C o de D. */
export function clasesCorreo(estilo: Estilo): ClasesCorreo {
  const s = ESTILOS[estilo];
  const redondo = estilo === "c" ? "rounded-2xl" : "rounded-xl";
  return {
    campo: `block min-h-[58px] w-full ${redondo} border-2 border-[#9aa8b8] bg-white px-4 text-[18px] text-[#0b2545] placeholder:text-[#5b6b7d] focus:border-[#0b2545] focus:outline-3 focus:outline-offset-1 focus:outline-[#0c559a]/40`,
    etiqueta: "mb-2 block text-[17px] font-bold",
    boton: `${s.boton} sm:min-w-[13rem]`,
    nota: `m-0 mt-3 text-[16px] leading-[1.5] ${s.suave}`,
    enlace: s.enlace,
    gracias: `titulo-version m-0 ${estilo === "d" ? "font-extrabold! tracking-[-0.02em]" : ""} text-[22px] leading-[1.25] md:text-[24px] ${estilo === "c" ? s.fuerte : "text-[#0b2545]"}`,
  };
}

/** Textos del formulario (los mismos en la sección y en la ventana). */
export function textosCorreo(a: Record<string, unknown>): TextosCorreo {
  return {
    etiqueta: tx(a, "email_label", "Su correo electrónico"),
    placeholder: tx(a, "email_placeholder", "nombre@correo.com"),
    boton: tx(a, "button_text", "Quiero mi guía gratis"),
    enviando: tx(a, "sending_text", "Enviando…"),
    baja: tx(a, "unsubscribe_text", "Puede darse de baja cuando quiera."),
    privacidad: tx(a, "privacy_text", "Vea nuestra"),
    privacidadEnlace: tx(a, "privacy_link_text", "Política de privacidad"),
    gracias: tx(a, "success_message", "¡Gracias! Le mandamos un correo. Ábralo y toque «Confirmar suscripción» para recibir sus 5 guías."),
    prueba: tx(a, "test_message", "Esta es la copia de prueba de la página y aquí los correos no se guardan. Escríbanos por WhatsApp."),
  };
}

/** Textos de la ventana del regalo. */
export function textosVentana(a: Record<string, unknown>): TextosRegalo {
  return {
    aviso: tx(a, "popup_teaser", "Tiene un regalo"),
    abrir: tx(a, "popup_open_text", "Ábralo"),
    titulo: tx(a, "popup_heading", "Su regalo de Diluvium"),
    texto: tx(a, "popup_text", "Deje su correo y se lo mandamos gratis"),
    cerrar: tx(a, "close_text", "Cerrar"),
  };
}

/** Cada versión con sus colores y su pantalla (dueño, 10-dic-2026): A historias, B y C cajas. «abajo» es lo que sube
 *  la ventana mientras se ve el botón fijo de WhatsApp de la portada de B. */
function versionVentana(tipo: string): { tema: TemaRegalo; vitrina: EstiloVitrina; abajo: number } {
  if (tipo.startsWith("e-")) return { tema: "c", vitrina: "cajas", abajo: 0 };
  if (tipo.startsWith("d-")) return { tema: "b", vitrina: "cajas", abajo: 84 };
  return { tema: "a", vitrina: "historias", abajo: 0 };
}

/** «fotoMarco» (C, dueño 11-dic-2026, Mapa 443): la foto, con su fondo, va dentro de la tarjeta en un marco blanco con
 *  aro azul (arriba en el celular, a la derecha en la computadora), en lugar del recorte que sale por arriba, para que
 *  no se vea igual que la nota del equipo (128). A y B no lo usan. */
export function CorreoCD({ seccion, estilo, fotoMarco = false }: PropsSeccion & { estilo: Estilo; fotoMarco?: boolean }) {
  const a = seccion.ajustes;
  const s = ESTILOS[estilo];
  const clases = clasesCorreo(estilo);
  const textos = textosCorreo(a);
  const foto = texto(a, "image") || FOTO;
  const alt = tx(a, "alt", "Empleado de Diluvium con su teléfono, listo para ayudarle");
  const prueba = process.env.SITIO_PRUEBA === "1";
  const puntos = seccion.bloques.filter((b) => b.tipo === "point" && texto(b.ajustes, "text"));
  // A (dueño, 9-dic-2026): sin el texto chico de baja y privacidad.
  const sinNota = a.nota === false;
  return (
    <section data-seccion={seccion.tipo} id="correo" aria-labelledby={`titulo-${seccion.id}`} className={`${claseFondo(estilo, texto(a, "fondo"))} scroll-mt-24 ${s.seccion}`}>
      <div className="marco-version">
        {/* Celular: la foto arriba, recortada a la cintura, apoyada en la tarjeta. Computadora: la foto a la derecha,
            saliendo por arriba de la tarjeta, como la del «¡Hola!» de hoy. */}
        <div className={fotoMarco ? "relative" : "relative md:pt-12"}>
          <div className={fotoMarco ? "hidden" : "mx-auto w-[min(78%,340px)] md:hidden"}>
            <Image src={foto} alt="" width={FOTO_ANCHO} height={FOTO_ALTO} sizes="340px" className="block h-auto w-full" style={estiloFoto(a)} />
          </div>
          <div className={`${s.tarjeta} relative p-5 md:min-h-[380px] md:p-10 md:pr-[46%] lg:pr-[44%]`}>
            {fotoMarco && (
              <div className="relative -mx-1 mb-5 aspect-[4/3] -rotate-1 overflow-hidden rounded-2xl border-[6px] border-white shadow-[0_0_0_3px_#0b2545,0_18px_36px_-18px_rgba(11,37,69,0.7)] md:absolute md:top-8 md:right-8 md:bottom-8 md:mx-0 md:mb-0 md:aspect-auto md:w-[38%] md:rotate-2">
                <Image src={foto} alt={alt} fill sizes="(min-width: 768px) 440px, calc(100vw - 48px)" className="object-cover" style={estiloFoto(a)} {...marcaEditar(seccion.id, "", "image")} />
              </div>
            )}
            <h2 id={`titulo-${seccion.id}`} className={`${s.h2} mt-0!`}>
              {formato(textoVersion(a, "heading") || "¡Hola! Le avisamos antes de que llueva")}
            </h2>
            <p className={`m-0 mt-3 ${s.texto}`}>
              {formato(tx(a, "text", "Deje su correo y le mandamos gratis una guía para proteger su casa, ofertas de temporada y avisos cuando se acerquen las lluvias."))}
            </p>
            {puntos.length > 0 && (
              <ul className="m-0 mt-4 grid list-none gap-2 p-0">
                {puntos.map((b) => (
                  <li key={b.id} data-pieza={b.id} className={`flex items-center gap-3 text-[18px] leading-snug font-semibold ${s.fuerte}`}>
                    <span className={`flex size-9 shrink-0 items-center justify-center rounded-full ${s.icono}`}>
                      <IconoCorreo nombre={texto(b.ajustes, "icon") || "correo"} className="size-5" />
                    </span>
                    {formato(textoVersion(b.ajustes, "text"))}
                  </li>
                ))}
              </ul>
            )}
            <div className="mt-6">
              <FormularioCorreo origen="portada" textos={textos} clases={clases} prueba={prueba} sinNota={sinNota} />
            </div>
            {/* La foto sale por arriba de la tarjeta. Como es más ancha que alta, se recorta a los lados: a la derecha
                la corta el borde de la tarjeta y a la izquierda se desvanece. */}
            <div className={fotoMarco ? "hidden" : "pointer-events-none absolute right-0 bottom-0 -top-12 hidden w-[46%] overflow-hidden rounded-br-xl md:block lg:w-[44%]"}>
              <Image
                src={foto}
                alt={alt}
                fill
                sizes="520px"
                className="object-cover object-[62%_100%] [mask-image:linear-gradient(to_right,transparent,black_22%)]"
                style={estiloFoto(a)}
                {...marcaEditar(seccion.id, "", "image")}
              />
            </div>
          </div>
        </div>
      </div>
      {a.popup !== false && (
        <VentanaRegalo
          {...versionVentana(seccion.tipo)}
          textos={textosVentana(a)}
          textosFormulario={{ ...textos, boton: tx(a, "popup_button_text", "Quiero mi regalo") }}
          prueba={prueba}
          ejemplos={process.env.NODE_ENV === "development"}
        />
      )}
    </section>
  );
}
