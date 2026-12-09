// Sección «f-prueba»: lo primero que ve quien llega directo a la ficha de F (dueño, 7-dic-2026: revisión de portada y
// ficha, G1-P2; docs/revision-portada-y-ficha.md). Antes, la ficha empezaba en «¿Cuánto mide su entrada?» con solo el
// dibujo de una puerta, sin ninguna prueba. Ahora, arriba del configurador: una foto real del producto, las estrellas
// con cuántas reseñas tiene la tienda (llevan a las reseñas de abajo) y el sello de Shark Tank, que abre el video.
// Sirve para todos los productos: en el de la plantilla («producto») sale su foto real («image»); en los demás, la
// primera foto de su catálogo. En la computadora, la foto a la izquierda y las estrellas y Shark Tank a su lado, para
// que «¿Cuánto mide su entrada?» se vea sin bajar.

import Image from "next/image";
import type { PropsSeccion } from "../registro";
import { texto } from "@/lib/contenido";
import { estiloFoto, marcaEditar } from "@/lib/mapa";
import { calificacion, datosVenta, PRODUCTO_PRINCIPAL, tx } from "../landing/datos";
import { VentanaSharkTank } from "../landing/VentanaSharkTank";
import { EstrellasF, rellenarF } from "./comun";
import { GaleriaF, type FotoGaleriaF } from "./GaleriaF";

export function PruebaF({ seccion, producto }: PropsSeccion) {
  const a = seccion.ajustes;
  const propio = texto(a, "producto") || PRODUCTO_PRINCIPAL;
  const nombre = producto?.nombre ?? propio;
  const venta = datosVenta(nombre);
  const esPropio = nombre === propio && !!texto(a, "image");
  // La galería: en el producto de la plantilla va primero su foto real («image») y luego las de su catálogo; en los
  // demás, las de su catálogo. Hasta 8.
  const titulo = venta?.nombre || producto?.titulo || "";
  const catalogo: FotoGaleriaF[] = (producto?.imagenes ?? []).map((f) => ({ src: f.src, alt: f.alt || titulo }));
  const primera: FotoGaleriaF[] = esPropio ? [{ src: texto(a, "image"), alt: texto(a, "alt"), cubre: true, estilo: estiloFoto(a), marca: marcaEditar(seccion.id, "", "image") }] : [];
  const fotos = [...primera, ...catalogo.filter((f) => !primera.some((x) => x.src === f.src))].slice(0, 8);
  const sharkVideo = texto(a, "shark_video");
  const sharkLogo = texto(a, "shark_logo");
  const sharkTexto = tx(a, "shark_text", "Así como lo vio en Shark Tank México");
  return (
    <section data-seccion={seccion.tipo} aria-label={tx(a, "label", "Fotos y reseñas")} className="bg-[#f7faff]">
      <div className="mx-auto w-full max-w-[640px] px-4 pt-5 md:flex md:max-w-[980px] md:items-center md:gap-8">
        {fotos.length > 0 && (
          <div className="md:w-[460px] md:shrink-0">
            <GaleriaF fotos={fotos} textos={{ anterior: tx(a, "prev_button", "Foto anterior"), siguiente: tx(a, "next_button", "Foto siguiente"), foto: tx(a, "photo_label", "Ver la foto") }} />
          </div>
        )}
        <div className="mt-3 md:mt-0 md:min-w-0 md:flex-1">
          {titulo && <p className="m-0 text-center font-titulo text-[27px] leading-[1.1] font-black tracking-[-0.01em] text-[#0b2545] md:text-left md:text-[36px]">{titulo}</p>}
        <div className="mt-2 flex flex-wrap items-center justify-center gap-x-5 gap-y-1 md:mt-3 md:flex-col md:items-start md:gap-2">
          <a href={tx(a, "rating_link", "#resenas")} data-evento="calificacion_ficha" className="inline-flex min-h-11 items-center gap-2 text-[17px] font-bold text-[#0b2545] no-underline">
            <EstrellasF className="size-5" />
            <span className="underline decoration-[#cfe0fa] decoration-2 underline-offset-4">{rellenarF(tx(a, "rating_text", "{calificacion} de 5 en {resenas} reseñas"), venta).replaceAll("{calificacion}", calificacion())}</span>
          </a>
          {sharkVideo && (
            <VentanaSharkTank
              className="inline-flex min-h-11 cursor-pointer items-center gap-2 text-left text-[17px] leading-tight font-bold text-[#0b2545]"
              etiqueta={sharkTexto}
              titulo={tx(a, "shark_popup_title", "Shark Tank México")}
              foto={texto(a, "shark_image") || undefined}
              alt={texto(a, "shark_alt") || undefined}
              video={sharkVideo}
              cerrar={tx(a, "shark_close", "Seguir viendo la página")}
            >
              {sharkLogo && (
                <span className="flex h-8 w-11 shrink-0 items-center justify-center">
                  <Image src={sharkLogo} alt="" width={160} height={128} className="h-full w-auto object-contain" />
                </span>
              )}
              <span className="underline decoration-[#155eeb] decoration-2 underline-offset-4">{sharkTexto}</span>
            </VentanaSharkTank>
          )}
        </div>
        </div>
      </div>
    </section>
  );
}
