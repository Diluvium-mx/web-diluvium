// Sección «f-pie»: el pie de Bebbia (docs/estudio-bebbia.md › 14). Fondo gris claro, el logo, el párrafo del respaldo,
// los sellos (piezas «seal»: foto), dos columnas de enlaces (piezas «link» con grupo «productos» o «ayuda») y a la
// derecha «Contáctenos» con WhatsApp, teléfono y correo (piezas «contact»). Abajo, los derechos y «Compra segura con».

import Image from "next/image";
import type { PropsSeccion } from "../registro";
import { texto } from "@/lib/contenido";
import { marcaEditar } from "@/lib/mapa";
import { tx } from "../landing/datos";
import { rellenarF } from "./comun";

export function PieF({ seccion }: PropsSeccion) {
  const a = seccion.ajustes;
  const enlaces = (grupo: string) => seccion.bloques.filter((b) => b.tipo === "link" && texto(b.ajustes, "group") === grupo && texto(b.ajustes, "text"));
  const sellos = seccion.bloques.filter((b) => b.tipo === "seal" && texto(b.ajustes, "image"));
  const contactos = seccion.bloques.filter((b) => b.tipo === "contact" && texto(b.ajustes, "text"));
  const columna = (titulo: string, grupo: string) => (
    <div>
      <h2 className="m-0 font-titulo text-[20px] font-black text-[#0b2545]">{titulo}</h2>
      <ul className="m-0 mt-3 list-none p-0">
        {enlaces(grupo).map((b) => (
          <li key={b.id} data-pieza={b.id}>
            <a href={texto(b.ajustes, "url") || "/"} className="flex min-h-11 items-center text-[16px] text-[#3b4a5e] no-underline hover:text-[#155eeb]">
              {texto(b.ajustes, "text")}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
  return (
    <footer data-seccion={seccion.tipo} className="bg-[#f0f2f5] pb-28 text-[#1f2a37] sm:pb-24">
      <div className="marco-version max-w-[1060px] pt-12">
        {texto(a, "logo") && <Image src={texto(a, "logo")} alt="Diluvium" width={300} height={80} className="h-10 w-auto" {...marcaEditar(seccion.id, "", "logo")} />}
        {texto(a, "text") && <p className="m-0 mt-5 max-w-[46em] text-[18px] leading-[1.55]">{rellenarF(texto(a, "text"))}</p>}
        {sellos.length > 0 && (
          <ul className="m-0 mt-6 flex list-none flex-wrap gap-3 p-0">
            {sellos.map((b) => (
              <li key={b.id} data-pieza={b.id} className="relative h-16 w-24 rounded-xl bg-white p-2 shadow-sm">
                <Image src={texto(b.ajustes, "image")} alt={texto(b.ajustes, "alt")} fill sizes="96px" className="object-contain p-2" {...marcaEditar(seccion.id, b.id, "image")} />
              </li>
            ))}
          </ul>
        )}
        <div className="mt-9 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {columna(tx(a, "products_heading", "Productos"), "productos")}
          {columna(tx(a, "pages_heading", "Ayuda"), "ayuda")}
          <div>
            <h2 className="m-0 font-titulo text-[20px] font-black text-[#0b2545]">{tx(a, "contact_heading", "Contáctenos")}</h2>
            <ul className="m-0 mt-3 list-none p-0">
              {contactos.map((b) => (
                <li key={b.id} data-pieza={b.id}>
                  <a href={texto(b.ajustes, "link")} target={texto(b.ajustes, "link").startsWith("http") ? "_blank" : undefined} rel="noopener" className="flex min-h-11 items-center text-[16px] font-semibold text-[#155eeb] no-underline hover:underline">
                    {texto(b.ajustes, "text")}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-9 flex flex-col gap-3 border-t border-[#cfd6df] pt-6 text-[15px] text-[#5b6b80] sm:flex-row sm:items-center sm:justify-between">
          <p className="m-0">{rellenarF(texto(a, "copyright"))}</p>
          {texto(a, "secure_text") && <p className="m-0 font-semibold text-[#0b2545]">{rellenarF(texto(a, "secure_text"))}</p>}
        </div>
      </div>
    </footer>
  );
}
