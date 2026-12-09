// Sección «f-confianza»: debajo del configurador de F (dueño, 7-dic-2026: revisión de portada y ficha, G1-P2). Tres
// reseñas con la foto que mandó el cliente y el aviso de garantía completo, para quien todavía duda antes de comprar.
// Sirve para todos los productos: primero salen las reseñas de 5 estrellas con foto de ese producto; si tiene menos de
// tres, se completan con las piezas «review» («photo» es la foto de la reseña publicada; el nombre, las estrellas y el
// texto salen de la reseña tal como está publicada).

import Image from "next/image";
import type { PropsSeccion } from "../registro";
import { texto } from "@/lib/contenido";
import { PRODUCTO_PRINCIPAL, tx } from "../landing/datos";
import { resenaPorFoto } from "../e/comun";
import { AdornoF, claseFondoF, EstrellasF, InsigniaF, oscuroF, RESENAS, TARJETA_F, TituloF, type ResenaPublicada } from "./comun";

const CUANTAS = 3;
// Las que salen al tocar «Ver más reseñas».
const MAS = 3;

export function ConfianzaF({ seccion, producto }: PropsSeccion) {
  const a = seccion.ajustes;
  const nombre = producto?.nombre ?? (texto(a, "producto") || PRODUCTO_PRINCIPAL);
  const elegidas = seccion.bloques
    .filter((b) => b.tipo === "review")
    .map((b) => ({ id: b.id, resena: resenaPorFoto(texto(b.ajustes, "photo")), foto: texto(b.ajustes, "photo") }))
    .filter((x): x is { id: string; resena: ResenaPublicada; foto: string } => !!x.resena);
  // Las del producto que se está viendo (de 5 estrellas, con foto y no muy largas), sin repetir las elegidas.
  const delProducto = RESENAS.filter(
    (r) => r.producto?.url === `/products/${nombre}` && Number(r.calificacion) === 5 && r.fotos.length > 0 && r.texto.trim().length >= 40 && r.texto.trim().length <= 260,
  ).map((r) => ({ id: `${nombre}-${r.fotos[0]}`, resena: r, foto: r.fotos[0] }));
  const lista = nombre === (texto(a, "producto") || PRODUCTO_PRINCIPAL) ? [...elegidas, ...delProducto] : [...delProducto, ...elegidas];
  const todas = lista.filter((x, i) => lista.findIndex((y) => y.foto === x.foto) === i).slice(0, CUANTAS + MAS);
  const tres = todas.slice(0, CUANTAS);
  const mas = todas.slice(CUANTAS);
  const garantia = texto(a, "guarantee_heading");
  const tarjeta = ({ id, resena, foto }: (typeof todas)[number]) => (
              <li key={id} data-pieza={id} className={`${TARJETA_F} flex overflow-hidden md:flex-col`}>
                <div className="relative aspect-[3/4] w-[38%] shrink-0 self-start md:aspect-square md:w-full">
                  <Image src={foto} alt={`Foto que mandó ${resena.nombre}`} fill sizes="(min-width: 768px) 340px, 38vw" className="object-cover" />
                </div>
                <div className="min-w-0 p-4 md:p-5">
                  <EstrellasF n={Math.round(Number(resena.calificacion))} />
                  <p className="m-0 mt-2 text-[17px] leading-[1.5] text-[#0b2545]">«{resena.texto.trim()}»</p>
                  <p className="m-0 mt-2 text-[16px] font-bold text-[#0b2545]">{resena.nombre}</p>
                  <p className="m-0 text-[15px] text-[#5b6b82]">{tx(a, "source_text", "Reseña en la tienda")}</p>
                </div>
              </li>
  );
  // Sin «fondo» en el administrador: va fijo con luces azules y ola, salvo que la plantilla traiga otro.
  const fondo = texto(a, "fondo") || "brillo";
  return (
    <section data-seccion={seccion.tipo} id="resenas" aria-labelledby={`titulo-${seccion.id}`} className={`${claseFondoF(fondo)} scroll-mt-28 py-10 md:py-14`}>
      <AdornoF fondo={fondo} lado="izquierda" />
      <div className="mx-auto w-full max-w-[1040px] px-4">
        <TituloF id={`titulo-${seccion.id}`} centrado oscuro={oscuroF(fondo)}>
          {tx(a, "heading", "Lo que dicen quienes ==ya la tienen==.")}
        </TituloF>
        {tres.length > 0 && <ul className="m-0 mt-7 grid list-none gap-4 p-0 md:grid-cols-3 md:gap-5">{tres.map(tarjeta)}</ul>}
        {mas.length > 0 && (
          <details className="group mt-4 md:mt-5">
            <summary className="mx-auto flex min-h-[52px] w-fit cursor-pointer list-none items-center gap-2 rounded-full border-2 border-[#155eeb] bg-white px-6 font-titulo text-[17px] font-bold text-[#155eeb] group-open:hidden [&::-webkit-details-marker]:hidden">
              {tx(a, "more_button", "Ver más reseñas")}
            </summary>
            <ul className="m-0 grid list-none gap-4 p-0 md:grid-cols-3 md:gap-5">{mas.map(tarjeta)}</ul>
          </details>
        )}
        {garantia && (
          <div className="mx-auto mt-8 flex max-w-[640px] items-start gap-4 rounded-[22px] bg-[#eef5ff] p-5 md:p-6">
            <InsigniaF nombre="garantia" className="size-12 shrink-0 bg-white!" />
            <div>
              <p className="m-0 font-titulo text-[21px] leading-snug font-black text-[#0b2545]">{garantia}</p>
              {texto(a, "guarantee_text") && <p className="m-0 mt-1 text-[17px] leading-[1.55] text-[#0b2545]">{texto(a, "guarantee_text")}</p>}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
