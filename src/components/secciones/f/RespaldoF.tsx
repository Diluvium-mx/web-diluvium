// Sección «f-respaldo»: el respaldo de Bebbia (certificación y Asociación Mexicana de Pediatría, docs/estudio-bebbia.md
// › 5), con lo que respalda a Diluvium. A la izquierda el texto; a la derecha tarjetas de sello (piezas «seal»: foto,
// nombre y un enlace opcional, como «Ver el programa»).

import Image from "next/image";
import type { PropsSeccion } from "../registro";
import { texto } from "@/lib/contenido";
import { marcaEditar } from "@/lib/mapa";
import { tx } from "../landing/datos";
import { formato } from "../landing/formato";
import { AdornoF, claseFondoF, IconoF, oscuroF, rellenarF } from "./comun";

export function RespaldoF({ seccion }: PropsSeccion) {
  const a = seccion.ajustes;
  const sellos = seccion.bloques.filter((b) => b.tipo === "seal" && texto(b.ajustes, "label"));
  const fondo = texto(a, "fondo");
  const oscuro = oscuroF(fondo);
  const liso = !fondo || fondo === "blanco" || fondo === "cielo";
  return (
    <section data-seccion={seccion.tipo} className={`${claseFondoF(fondo)} ${liso ? "" : "pt-4"} pb-14 md:pb-20`}>
      <AdornoF fondo={fondo} palabra={tx(a, "watermark", "méxico")} lado="izquierda" ola={false} />
      <div className="marco-version">
        <div className={`grid gap-6 pt-10 md:grid-cols-[minmax(0,1fr)_auto] md:items-center md:gap-10 ${liso ? "border-t border-[#e6edf7]" : ""}`}>
          <p className={`m-0 max-w-[36em] text-[18px] leading-[1.6] ${oscuro ? "text-[#d3e2f7] [&_strong]:text-white" : "text-[#3b4a5e] [&_strong]:text-[#0b2545]"}`}>{formato(rellenarF(texto(a, "text")))}</p>
          <ul className="m-0 grid list-none grid-cols-2 gap-3 p-0 sm:flex">
            {sellos.map((b) => {
              const foto = texto(b.ajustes, "image");
              const enlace = texto(b.ajustes, "link");
              return (
                <li key={b.id} data-pieza={b.id} className="flex min-w-[150px] flex-col items-center justify-center gap-2 rounded-[20px] bg-[#eef5ff] px-4 py-4 text-center">
                  {foto ? (
                    <span className="relative block h-14 w-24">
                      <Image src={foto} alt="" fill sizes="96px" className="object-contain" {...marcaEditar(seccion.id, b.id, "image")} />
                    </span>
                  ) : (
                    <span className="flex size-14 items-center justify-center rounded-full bg-white text-[#155eeb]">
                      <IconoF nombre={texto(b.ajustes, "icon") || "garantia"} className="size-7" />
                    </span>
                  )}
                  <span className="font-titulo text-[15px] leading-tight font-bold text-[#0b2545]">{rellenarF(texto(b.ajustes, "label"))}</span>
                  {enlace && texto(b.ajustes, "link_text") && (
                    <a href={enlace} target={enlace.startsWith("http") ? "_blank" : undefined} rel="noopener" className="text-[14px] font-bold text-[#155eeb]">
                      {texto(b.ajustes, "link_text")} ↗
                    </a>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
