// Sección «c-tapon»: «El agua también puede salir por la coladera» (dueño, 7-dic-2026: revisión de portada y ficha de
// C). Después de decidir la compuerta, el otro lugar por donde entra el agua: el tapón inflable con su foto, para qué
// sirve, su precio «Desde» (sale del catálogo) y el botón a su página. Con «video», el video de cómo se pone, que la
// persona pone cuando quiere.

import Image from "next/image";
import type { PropsSeccion } from "../registro";
import { texto } from "@/lib/contenido";
import { estiloFoto, marcaEditar } from "@/lib/mapa";
import { datosVenta, pesos, textoVersion, tx } from "../landing/datos";
import { formato } from "../landing/formato";
import { BOTON_C_SEC, claseFondoC, Etiqueta, TITULO_C } from "./comun";
import { VideoC } from "./VideoC";

export function TaponC({ seccion }: PropsSeccion) {
  const a = seccion.ajustes;
  const fondo = texto(a, "fondo") || "claro";
  const nombre = texto(a, "producto") || "tapon-inflable-anti-inundaciones";
  const venta = datosVenta(nombre);
  const foto = texto(a, "image");
  const video = texto(a, "video");
  const variosPrecios = !!venta && new Set(venta.tamanos.map((t) => t.precio)).size > 1;
  return (
    <section data-seccion="c-tapon" aria-labelledby={`titulo-${seccion.id}`} className={`${claseFondoC(fondo)} py-8 md:py-14`}>
      <div className="marco-version grid gap-6 lg:grid-cols-2 lg:items-center lg:gap-14">
        <div>
          <Etiqueta>{formato(textoVersion(a, "subheading"))}</Etiqueta>
          <h2 id={`titulo-${seccion.id}`} className={`${TITULO_C} titulo-c`}>
            {formato(textoVersion(a, "heading"))}
          </h2>
          {texto(a, "text") && <p className="m-0 mt-3 text-[19px] leading-[1.6]">{formato(textoVersion(a, "text"))}</p>}
        </div>
        <div className="rounded-3xl bg-white p-5 ring-1 ring-(--c-linea) md:p-6">
          {video ? (
            <VideoC src={video} poster={foto} alt={texto(a, "video_alt")} texto={tx(a, "play_text", "Ver cómo se coloca")} forma="aspect-square max-h-[420px] mx-auto" />
          ) : (
            foto && (
              <div className="relative mx-auto aspect-square w-full max-w-[200px]">
                <Image src={foto} alt={texto(a, "alt")} fill sizes="200px" className="object-contain" style={estiloFoto(a)} {...marcaEditar(seccion.id, "", "image")} />
              </div>
            )
          )}
          <p className="m-0 mt-4 font-titulo text-[22px] leading-snug font-medium text-(--c-tinta)">{formato(textoVersion(a, "card_heading"))}</p>
          {venta && (
            <p className="m-0 mt-1 flex flex-wrap items-baseline gap-x-2 text-(--c-tinta)">
              {variosPrecios && <span className="text-[17px] text-(--c-suave)">{tx(a, "from_text", "Desde")}</span>}
              <span className="font-titulo text-[28px] font-semibold">{pesos(venta.precio)}</span>
              {venta.precioAntes && <s className="text-[18px] text-(--c-suave)">{pesos(venta.precioAntes)}</s>}
            </p>
          )}
          <a href={venta?.enlace ?? `/products/${nombre}`} data-evento="boton_tapon" className={`${BOTON_C_SEC} mt-4 sm:w-full`}>
            {tx(a, "button_text", "Proteger también la coladera")}
          </a>
        </div>
      </div>
    </section>
  );
}
