// «Confirme su suscripción»: el enlace que recibe quien deja su correo para el boletín (doble confirmación, revisión de
// seguridad del 10-dic-2026, P5). De usted, como los textos de las versiones.

import { documento } from "./html";
import { Bloque, Boton, Marco, Parrafo, SITIO, Titulo, textoPie, type Correo } from "./comun";

/** conGuias: la persona dejó su correo en la ventana del regalo o el formulario de las portadas A, B y C (11-dic-2026). */
export function confirmacionBoletin(enlace: string, sitio = SITIO, conGuias = false): Correo {
  const asunto = conGuias ? "Confirme su correo y reciba sus 5 guías" : "Confirme su suscripción a Diluvium";
  const intro = conGuias
    ? "Toque el botón para confirmar su correo. Enseguida le llegan sus 5 guías gratuitas."
    : "Toque el botón para confirmar su correo y empezar a recibir las novedades y ofertas de Diluvium.";
  const aviso = "Si usted no lo pidió, ignore este mensaje y no recibirá nada más.";

  const html = documento(
    <Marco sitio={sitio}>
      <Bloque>
        <Titulo>Confirme su correo</Titulo>
        <Parrafo>{intro}</Parrafo>
        <Boton href={enlace}>Confirmar suscripción</Boton>
        <Parrafo>{aviso}</Parrafo>
      </Bloque>
    </Marco>,
    { titulo: asunto, preencabezado: intro },
  );

  const texto = ["Confirme su correo", intro, "", `Confirmar suscripción: ${enlace}`, "", aviso, "", textoPie()].join("\n");

  return { asunto, html, texto };
}
