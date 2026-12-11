// Sección «e-despues»: lo que va a necesitar después (investigación, producto › 13): el tapón para la coladera, en una
// tarjeta con su foto, su precio del catálogo y su botón. El paquete compuerta y tapón (aprobado por el dueño el
// 1-dic-2026) espera su precio: solo se ve con «show_bundle» encendido y «bundle_price» escrito. Entre el título y la
// tarjeta, un video que corre solo y se pausa al tocarlo («video», como Portada 29; dueño 4-dic-2026).

import Image from "next/image";
import type { PropsSeccion } from "../registro";
import { texto } from "@/lib/contenido";
import { estiloFoto, marcaEditar } from "@/lib/mapa";
import { tieneSonido } from "@/lib/videos";
import { datosVenta, pesos, tx } from "../landing/datos";
import { VideoAutomatico } from "../landing/VideoAutomatico";
import { formatoE as formato } from "./formatoE";
import { BOTON_E, BOTON_E_MARINO, claseFondoE, rellenarE, TARJETA_E, TituloE } from "./comun";

export function DespuesE({ seccion, producto }: PropsSeccion) {
  const a = seccion.ajustes;
  const t = (clave: string) => rellenarE(texto(a, clave));
  const otro = texto(a, "producto");
  const venta = otro && otro !== producto?.nombre ? datosVenta(otro) : null;
  const foto = texto(a, "image");
  const paquete = a.show_bundle === true && texto(a, "bundle_price");
  if (!venta) return null;
  const varios = new Set(venta.tamanos.map((x) => x.precio)).size > 1;
  return (
    <section data-seccion={seccion.tipo} id={seccion.id} aria-labelledby={`titulo-${seccion.id}`} className={`${claseFondoE(texto(a, "fondo") || "gris")} py-12 md:py-20`}>
      <div className="marco-version max-w-[900px]">
        <TituloE id={`titulo-${seccion.id}`}>{formato(t("heading"))}</TituloE>
        {texto(a, "video") && (
          <div className="relative mx-auto mt-7 aspect-square max-w-[480px] overflow-hidden rounded-xl bg-[#0b2545]">
            <VideoAutomatico
              src={texto(a, "video")}
              poster={texto(a, "video_poster")}
              alt={texto(a, "video_alt")}
              estilo={estiloFoto(a, "video")}
              tocaParaOir={tx(a, "sound_hint", "Toque para oír")}
              sinSonido={!tieneSonido(texto(a, "video"))}
              marca={marcaEditar(seccion.id, "", "video")}
              tamanos="(min-width: 640px) 480px, calc(100vw - 32px)"
            />
          </div>
        )}
        <div className={`${TARJETA_E} mt-7 grid overflow-hidden sm:grid-cols-[220px_minmax(0,1fr)]`}>
          <div className="relative aspect-[4/3] bg-white sm:aspect-auto sm:min-h-[220px]">
            {foto && <Image src={foto} alt={texto(a, "alt")} fill sizes="(min-width: 640px) 220px, calc(100vw - 32px)" className="object-contain p-4" style={estiloFoto(a)} {...marcaEditar(seccion.id, "", "image")} />}
          </div>
          <div className="p-5">
            <h3 className="titulo-version m-0 text-[24px] leading-[1.2] text-[#0b2545]">{formato(t("card_heading")) || venta.nombre}</h3>
            {texto(a, "text") && <p className="m-0 mt-2 text-[18px] leading-[1.55]">{formato(t("text"))}</p>}
            <p className="m-0 mt-3">
              {varios && <span className="text-[16px] text-[#4a5568]">{tx(a, "from_text", "Desde")} </span>}
              <span className="font-titulo text-[28px] font-bold text-[#0b2545]">{pesos(venta.precio)}</span>
            </p>
            <a href={venta.enlace} data-evento="ver_complemento" className={`${BOTON_E_MARINO} mt-4`}>
              {tx(a, "button_text", "Proteger también la coladera")}
            </a>
          </div>
        </div>
        {paquete && (
          <div className="mt-5 rounded-xl border-2 border-dashed border-[#9a6700] bg-[#fffaeb] p-5">
            <p className="m-0 font-titulo text-[22px] font-semibold text-[#0b2545]">{formato(t("bundle_heading"))}</p>
            {texto(a, "bundle_text") && <p className="m-0 mt-1.5 text-[18px] leading-[1.55]">{formato(t("bundle_text"))}</p>}
            <p className="m-0 mt-2 font-titulo text-[30px] font-bold text-[#0b2545]">{t("bundle_price")}</p>
            {texto(a, "bundle_link") && (
              <a href={texto(a, "bundle_link")} className={`${BOTON_E} mt-3`}>
                {tx(a, "bundle_button", "Quiero el paquete")}
              </a>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
