"use client";

// El asistente de 3 pasos de D (propuesta T2, 25-nov-2026; como el recomendador de Andafacil): 1) ¿qué pasa en tu casa
// cuando llueve fuerte? (cada respuesta lleva a un producto: la compuerta, la mini o el tapón), 2) ¿qué tan ancha es
// tu entrada? (botones grandes con cada medida real y «Más de 120 cm»), 3) la recomendación con su precio y «Añadir al
// carrito». Los tres pasos están siempre en la página (solo se esconden), para que sus enlaces se queden en la versión.
// 28-nov-2026 (dueño): la coladera también tiene paso 2 (la medida de la tubería, con su propia pregunta) y su paso 3
// lleva a la página del tapón; «Más de 120 cm» solo sale en la compuerta estándar (la Mini no tiene más grande).
// Imagen chica del producto (dueño, 28-nov-2026): en el paso 2, junto a «Paso 2 de 3» con el nombre del producto (M1),
// y en el paso 3, a un lado del tamaño (R1). Mientras no estén los recortes sin fondo, va la foto del catálogo.

import Image from "next/image";
import { useRef, useState } from "react";
import { enlaceArticulo } from "@/components/carrito/catalogo";
import type { Tamano } from "../landing/datos";
import { BOTON_D, BOTON_D_CONTORNO } from "./comun";
import { DibujoProblema } from "./dibujos-problema";
import { anadirAlCarrito, BotonesTamanoD, PrecioD, type TextosElegirD } from "./ElegirTamanoD";

export type OpcionAsistente = {
  id: string;
  icono: string;
  texto: string;
  subtexto: string;
  /** Si la respuesta lleva directo a otra página (el tapón para la coladera). */
  enlace?: string;
  /** Si la respuesta lleva al paso 2: el producto y sus tamaños. */
  producto?: { nombre: string; handle: string; tamanos: Tamano[] };
  /** Pregunta y ayuda propias del paso 2 (p. ej. la medida de la tubería del tapón); si no, las de la compuerta. */
  pregunta?: string;
  ayuda?: string;
  /** El paso 3 lleva a la página del producto en lugar de «Añadir al carrito» (el tapón), con este texto. */
  verProducto?: string;
  /** Sale el cuadro «Más de 120 cm» (solo la compuerta estándar). */
  masAncha?: boolean;
  /** «Te recomendamos el» (el tapón es masculino); si no, el texto de siempre. */
  recomendamos?: string;
  /** La imagen chica del producto (recorte sin fondo o, si no hay, la foto del catálogo) y su nombre corto. */
  imagen?: string;
  corto?: string;
};

export type TextosAsistente = TextosElegirD & {
  paso: string;
  pregunta1: string;
  resultado: string;
  recomendamos: string;
  empezar: string;
  atras: string;
};

export function AsistenteDCliente({ opciones, textos, enlaceMasAncha }: { opciones: OpcionAsistente[]; textos: TextosAsistente; enlaceMasAncha?: string }) {
  const [paso, setPasoEstado] = useState(1);
  const caja = useRef<HTMLDivElement>(null);
  /** Cambia de paso y, si el principio del asistente quedó arriba de la pantalla, lo vuelve a mostrar. */
  const setPaso = (n: number) => {
    setPasoEstado(n);
    const top = caja.current?.getBoundingClientRect().top ?? 0;
    if (top < 80) caja.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  const [opcion, setOpcion] = useState<string | null>(null);
  const [tamano, setTamano] = useState<number | null>(null);
  const [aviso, setAviso] = useState("");
  const elegida = opciones.find((o) => o.id === opcion);
  const t = elegida?.producto?.tamanos.find((x) => x.id === tamano);

  return (
    <div ref={caja} className="scroll-mt-28 text-[#0b2545]">
      <div className="flex gap-2" aria-hidden="true">
        {[1, 2, 3].map((i) => (
          <span key={i} className={`h-2.5 flex-1 rounded-full ${i <= paso ? "bg-[#0b2545]" : "bg-[#dde2e8]"}`} />
        ))}
      </div>
      {!(paso === 2 && elegida?.imagen) && (
        <p className="m-0 mt-4 text-[16px] font-bold text-[#4a5568]" aria-live="polite">
          {textos.paso.replace("{n}", String(paso))}
        </p>
      )}

      {/* Paso 1 */}
      <div hidden={paso !== 1}>
        <p className="m-0 mt-1 font-titulo text-[24px] leading-tight font-semibold">{textos.pregunta1}</p>
        {/* S2 (dueño, 28-nov-2026): cada respuesta como tarjeta con el dibujo grande del problema arriba; la primera a lo
            ancho y las otras dos en fila. */}
        <div className="mt-4 grid grid-cols-2 gap-3">
          {opciones.map((o, i) => {
            const dentro = (
              <>
                <span className={`flex w-full items-center justify-center rounded-lg bg-[#eef4fb] ${i === 0 ? "h-36" : "h-28"}`}>
                  <DibujoProblema icono={o.icono} className={i === 0 ? "h-32 w-auto" : "h-24 w-auto"} />
                </span>
                <span className={`mt-2.5 block leading-snug font-bold ${i === 0 ? "text-[20px]" : "text-[17px]"}`}>{o.texto}</span>
                {i === 0 && o.subtexto && <span className="mt-0.5 block text-[16px] leading-snug text-[#4a5568]">{o.subtexto}</span>}
              </>
            );
            const clase = `flex w-full cursor-pointer flex-col items-center rounded-xl border-2 border-[#c9d1db] bg-white p-3 text-center hover:border-[#0b2545] ${i === 0 ? "col-span-2" : ""}`;
            return o.enlace ? (
              <a key={o.id} href={o.enlace} data-pieza={o.id} className={clase}>
                {dentro}
              </a>
            ) : (
              <button
                key={o.id}
                type="button"
                data-pieza={o.id}
                onClick={() => {
                  setOpcion(o.id);
                  setTamano(null);
                  setPaso(2);
                }}
                className={clase}
              >
                {dentro}
              </button>
            );
          })}
        </div>
      </div>

      {/* Paso 2: uno por cada producto (escondidos los demás) */}
      {opciones
        .filter((o) => o.producto)
        .map((o) => (
          <div key={o.id} hidden={paso !== 2 || opcion !== o.id}>
            {o.imagen && (
              // M1: la imagen chica a la izquierda de «Paso 2 de 3» y, debajo, el nombre del producto.
              <div className="mt-4 mb-1 flex items-center gap-2.5">
                <span className="relative block size-11 shrink-0">
                  <Image src={o.imagen} alt="" fill sizes="44px" className="object-contain" />
                </span>
                <p className="m-0 text-[16px] leading-tight font-bold text-[#4a5568]" aria-live="polite">
                  {textos.paso.replace("{n}", "2")}
                  {o.corto && <span className="block text-[16px] font-semibold text-[#0b2545]">{o.corto}</span>}
                </p>
              </div>
            )}
            <p className={`m-0 mt-1 font-titulo text-[24px] leading-tight font-semibold ${o.ayuda || textos.ayuda ? "" : "mb-4"}`}>{o.pregunta || textos.pregunta}</p>
            {(o.ayuda || textos.ayuda) && <p className="m-0 mt-1 mb-4 text-[17px] text-[#4a5568]">{o.ayuda || textos.ayuda}</p>}
            <BotonesTamanoD
              tamanos={o.producto!.tamanos}
              elegido={tamano ?? undefined}
              elegir={(id) => {
                setTamano(id);
                setAviso("");
                setPaso(3);
              }}
              textos={textos}
              enlaceMasAncha={o.masAncha ? enlaceMasAncha : undefined}
            />
            <button type="button" onClick={() => setPaso(1)} className="mt-4 min-h-12 cursor-pointer text-[17px] font-semibold text-[#0b2545] underline underline-offset-4">
              ← {textos.atras}
            </button>
          </div>
        ))}

      {/* Paso 3 */}
      <div hidden={paso !== 3}>
        <p className="m-0 mt-1 font-titulo text-[24px] leading-tight font-semibold">{textos.resultado}</p>
        {elegida?.producto && t && (
          <div className="mt-4 rounded-xl border-2 border-[#0b2545] bg-[#f4f6f8] p-5">
            <p className="m-0 text-[18px] leading-snug">
              {elegida.recomendamos || textos.recomendamos} <strong>{elegida.producto.nombre}</strong>
            </p>
            {/* R1: la imagen chica a la izquierda y, a su lado, el tamaño. */}
            <div className="mt-2 flex items-center gap-3">
              {elegida.imagen && (
                <span className="relative block size-16 shrink-0">
                  <Image src={elegida.imagen} alt="" fill sizes="64px" className="object-contain" />
                </span>
              )}
              <p className="m-0 text-[18px]">
                {textos.elegiste} <strong>{t.nombre}</strong>
                {t.medidas ? ` (${t.medidas})` : ""}
              </p>
            </div>
            <div className="mt-4">
              <PrecioD precio={t.precio} antes={t.precioAntes} />
            </div>
            {elegida.verProducto ? (
              <a href={enlaceArticulo({ id: t.id, producto: elegida.producto.handle } as Parameters<typeof enlaceArticulo>[0])} className={`${BOTON_D} mt-5 sm:w-full`}>
                {elegida.verProducto}
              </a>
            ) : (
              <button type="button" onClick={() => setAviso(anadirAlCarrito(t))} disabled={t.existencias === 0} data-evento="anadir_carrito" className={`${BOTON_D} mt-5 sm:w-full`}>
                {t.existencias === 0 ? textos.agotado : textos.anadir}
              </button>
            )}
            {aviso && (
              <p className="m-0 mt-2 text-[17px] font-semibold text-[#b42318]" role="status">
                {aviso}
              </p>
            )}
          </div>
        )}
        <div className="mt-4 grid gap-2 sm:flex sm:gap-3">
          <button type="button" onClick={() => setPaso(2)} className={BOTON_D_CONTORNO}>
            ← {textos.atras}
          </button>
          <button
            type="button"
            onClick={() => {
              setOpcion(null);
              setTamano(null);
              setPaso(1);
            }}
            className="min-h-12 cursor-pointer px-3 text-[17px] font-semibold text-[#0b2545] underline underline-offset-4"
          >
            {textos.empezar}
          </button>
        </div>
      </div>
    </div>
  );
}
