// «Sus 5 guías gratuitas»: llega al confirmar la suscripción que se pidió desde la ventana del regalo o el formulario de
// correo de las portadas A, B y C (11-dic-2026). Cada guía con su portada chica y el enlace a su PDF (public/guias/,
// npm run guias:pdf). De usted, como los textos de las versiones.

/* eslint-disable @next/next/no-img-element -- en un correo solo sirve <img> con dirección completa (no next/image). */
import { documento } from "./html";
import { AZUL, Bloque, FUENTE, Marco, Parrafo, SITIO, Titulo, textoPie, type Correo } from "./comun";
import datos from "../../../contenido/guias.json";

export const enlaceGuia = (g: { numero: number; slug: string }, sitio = SITIO) => `${sitio}/guias/${g.numero}-${g.slug}.pdf`;

export function guiasRegalo(sitio = SITIO): Correo {
  const asunto = "Sus 5 guías gratuitas de Diluvium";
  const intro = "Gracias por confirmar su correo. Aquí están sus 5 guías para proteger su casa antes, durante y después de la lluvia. Toque cada una para abrirla.";
  const cierre = "También le avisaremos de las ofertas de temporada y de las lluvias que se acerquen a su ciudad.";

  const html = documento(
    <Marco sitio={sitio}>
      <Bloque>
        <Titulo>Sus 5 guías gratuitas</Titulo>
        <Parrafo>{intro}</Parrafo>
        <table cellPadding={0} cellSpacing={0} role="presentation" width="100%" style={{ borderCollapse: "collapse" }}>
          <tbody>
            {datos.guias.map((g) => (
              <tr key={g.numero}>
                <td width={76} valign="middle" style={{ padding: "0 0 16px" }}>
                  <a href={enlaceGuia(g, sitio)}>
                    <img
                      src={`${sitio}/media/regalo/guia-${g.numero}-mini.jpg`}
                      width={60}
                      height={80}
                      alt={g.titulo}
                      style={{ display: "block", width: 60, height: 80, objectFit: "cover", borderRadius: 6, border: 0 }}
                    />
                  </a>
                </td>
                <td valign="middle" style={{ padding: "0 0 16px", fontFamily: FUENTE }}>
                  <a href={enlaceGuia(g, sitio)} style={{ color: AZUL, fontSize: 17, lineHeight: "23px", fontWeight: 600, textDecoration: "none" }}>
                    {g.titulo}
                  </a>
                  <div style={{ fontSize: 15, lineHeight: "21px", color: "#6d7175", marginTop: 2 }}>{g.tema}</div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <Parrafo>{cierre}</Parrafo>
      </Bloque>
    </Marco>,
    { titulo: asunto, preencabezado: intro },
  );

  const texto = [
    "Sus 5 guías gratuitas",
    intro,
    "",
    ...datos.guias.map((g) => `${g.titulo}. ${g.tema}\n${enlaceGuia(g, sitio)}\n`),
    cierre,
    "",
    textoPie(),
  ].join("\n");

  return { asunto, html, texto };
}
