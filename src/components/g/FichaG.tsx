import Image from "next/image";
import type { Producto } from "@/components/producto/catalogo";
import { ResenasProducto } from "@/components/resenas/ResenasProducto";
import { datosVenta, pesos } from "@/components/secciones/landing/datos";
import { BANCO_EXTRA, rellenarBanco } from "@/components/secciones/landing/preguntas-banco";
import { Estrellas, IconoPalomita } from "@/components/secciones/landing/piezas";
import { VentanaSharkTank } from "@/components/secciones/landing/VentanaSharkTank";
import { BarraFijaG } from "./BarraFijaG";
import { CintaMedir } from "./CintaMedir";
import { GARANTIA, type Fondo, type Selector } from "./config";
import { Adornos, claseSeccion, disenoDe, Resalta } from "./fondosG";
import { notaCompuerta } from "./datosG";

// Ficha de la compuerta en la versión G. Su trabajo (investigación del 1-dic-2026) es ayudar a decidir y comprar hoy:
// precio grande junto a la foto, el tamaño con la cinta, el botón, y abajo todo lo que da confianza. En computadora el
// cuadro de compra se queda fijo mientras bajan las fotos.

const PREGUNTAS = [
  "¿Cómo se instala?",
  "¿Hay que perforar o hacer obra?",
  "¿Y si mi piso o mi marco están chuecos?",
  "¿Puedo cerrar la puerta con la compuerta colocada?",
  "¿Cuánto dura? ¿Se puede usar varias veces?",
  "¿Cuánto tarda en llegar?",
  "¿Tienen meses sin intereses?",
  "¿Me dan factura?",
];

const BENEFICIOS = [
  {
    titulo: "Aguanta hasta 50 cm de agua",
    texto: "Es de acero y mide 60 cm de alto. La funda de neopreno sella todo el contorno de la entrada.",
    foto: "/media/arcads/aprobadas/g04-c1-paso3-agua-afuera-real.webp",
    alt: "Agua de la calle detenida por la compuerta en la entrada",
  },
  {
    titulo: "Se coloca sin perforar",
    texto: "Se ajusta a presión con su gato mecánico. Se coloca en unos 10 minutos y se quita en 5.",
    foto: "/media/arcads/aprobadas/tipoD-5-tira-dos-lados-casa-verde.webp",
    alt: "Compuerta ajustada entre los dos lados del marco de la puerta",
  },
  {
    titulo: "La usa de 5 a 7 años",
    texto: "Se quita cuando pasa la lluvia, se guarda y la vuelve a colocar en la siguiente.",
    foto: "/media/arcads/aprobadas/g05-c1-paso4-la-guarda.webp",
    alt: "Compuerta guardada después de la lluvia",
  },
];

const SHARK = {
  titulo: "Temporada 10 Shark Tank México",
  foto: "/media/files/Frame_864.jpg",
  alt: "Luis en el set de Shark Tank México",
  video: "https://www.youtube.com/watch?v=BZDYqZTzlzo",
};

function Renglones({ texto }: { texto: string }) {
  return (
    <>
      {texto.split("\n").map((r, i) => (
        <p key={i} className="m-0 mt-2 first:mt-0">
          {r}
        </p>
      ))}
    </>
  );
}

function Plegable({ titulo, children, abierto = false, oscuro = false }: { titulo: string; children: React.ReactNode; abierto?: boolean; oscuro?: boolean }) {
  const raya = oscuro ? "bg-boton" : "bg-marino";
  return (
    <details open={abierto} className={`group border-b ${oscuro ? "border-white/20" : "border-linea"}`}>
      <summary className={`flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 py-3 font-titulo text-[18px] leading-snug font-bold [&::-webkit-details-marker]:hidden ${oscuro ? "text-white" : "text-tinta"}`}>
        {titulo}
        <span aria-hidden="true" className="relative size-5 shrink-0">
          <span className={`absolute top-1/2 left-0 h-[2.5px] w-5 -translate-y-1/2 rounded ${raya}`} />
          <span className={`absolute top-0 left-1/2 h-5 w-[2.5px] -translate-x-1/2 rounded ${raya} transition-transform group-open:scale-y-0`} />
        </span>
      </summary>
      <div className={`pb-5 text-[17px] leading-7 ${oscuro ? "text-white/90" : "text-tinta"}`}>{children}</div>
    </details>
  );
}

export function FichaG({ producto, selector, fondo = "hoy" }: { producto: Producto; selector: Selector; fondo?: Fondo }) {
  const venta = datosVenta(producto.nombre);
  const nota = notaCompuerta();
  if (!venta) return null;
  const fotos = producto.imagenes.slice(0, 8);
  const descuento = venta.precioAntes ? Math.round(((venta.precioAntes - venta.precio) / venta.precioAntes) * 100) : 0;
  const mensualidad = (venta.precio / 6).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const video = producto.videos?.[0];
  const banco = new Map(BANCO_EXTRA.map((e) => [e.pregunta, e]));
  const incluye = banco.get("¿Qué incluye?");
  const beneficiosOscuro = disenoDe(fondo, "beneficios").oscuro ?? false;
  const detallesOscuro = disenoDe(fondo, "detalles").oscuro ?? false;

  return (
    <>
      {/* Primera parte. Fotos a la izquierda (bajan en computadora) y cuadro de compra fijo a la derecha. */}
      <section aria-labelledby="g-ficha-titulo" className={`${claseSeccion(fondo, "fichaArriba")} pt-3 pb-12 lg:pt-10 lg:pb-20`}>
        <Adornos fondo={fondo} parte="fichaArriba" />
        <div className="marco-version grid gap-x-12 gap-y-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          <div className="-mx-4 min-w-0 sm:mx-0">
            <ul aria-label="Fotos de la compuerta" className="m-0 flex snap-x snap-mandatory list-none gap-2 overflow-x-auto p-0 px-4 [scrollbar-width:none] sm:px-0 lg:grid lg:grid-cols-2 lg:gap-3 lg:overflow-visible">
              {fotos.map((f, i) => (
                <li key={f.src} className={`relative aspect-square w-[86%] shrink-0 snap-center overflow-hidden rounded-xl bg-niebla lg:w-auto ${i === 0 ? "lg:col-span-2" : ""}`}>
                  <Image
                    src={f.src}
                    alt={i === 0 ? "Compuerta Anti-Inundaciones colocada en una puerta" : `${f.alt}, foto ${i + 1}`}
                    fill
                    priority={i === 0}
                    sizes={i === 0 ? "(min-width: 1024px) 700px, 86vw" : "(min-width: 1024px) 345px, 86vw"}
                    className="object-cover"
                  />
                </li>
              ))}
            </ul>
            <p className="m-0 mt-2 px-4 text-[14px] text-texto-suave lg:hidden">Deslice para ver las {fotos.length} fotos</p>
          </div>

          <div className="lg:sticky lg:top-24 lg:self-start">
            <h1 id="g-ficha-titulo" className="m-0 font-titulo text-[30px] leading-[1.1] font-extrabold tracking-[-0.01em] text-marino-hondo lg:text-[38px]">
              {venta.nombre}
            </h1>
            <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1">
              <a href="#resenas" className="flex items-center gap-2 text-[16px] font-semibold text-tinta underline-offset-4 hover:underline">
                <strong className="font-extrabold">{nota.numero}</strong>
                <Estrellas className="size-[18px]" />
                <span>más de 200 reseñas</span>
              </a>
              <VentanaSharkTank {...SHARK} etiqueta="Ver a Diluvium en Shark Tank México" className="flex cursor-pointer items-center gap-2 py-1">
                <Image src="/media/files/SHARK_TANK_LOGO.png" alt="" width={74} height={32} className="h-7 w-auto" />
                <span className="text-[15px] font-semibold text-marino underline underline-offset-4">Así como lo vio en Shark Tank</span>
              </VentanaSharkTank>
            </div>

            {/* Precio pegado al título: lo primero que se busca (Baymard). */}
            <div className={`mt-5 rounded-2xl p-5 ${fondo === "hoy" ? "bg-niebla" : "bg-white shadow-[0_18px_40px_-28px_rgba(8,62,114,0.6)]"}`}>
              <p className="m-0 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <span className="font-titulo text-[44px] leading-none font-black text-tinta">{pesos(venta.precio)}</span>
                {venta.precioAntes && (
                  <>
                    <s className="text-[20px] text-texto-suave">{pesos(venta.precioAntes)}</s>
                    <span className="rounded-md bg-oferta-fondo px-2 py-0.5 text-[15px] font-bold text-oferta-texto">Ahorra {descuento}%</span>
                  </>
                )}
              </p>
              <p className="m-0 mt-2 text-[17px] leading-6 text-tinta">
                O 6 meses sin intereses de <strong>${mensualidad}</strong>
              </p>
              <p className="m-0 mt-1 flex items-center gap-2 text-[17px] leading-6 font-semibold text-oferta-texto">
                <IconoPalomita className="size-5" />
                Envío gratis. Llega en 3 a 5 días hábiles.
              </p>
            </div>

            <div className="mt-6">
              <CintaMedir
                tamanos={venta.tamanos}
                selector={selector}
                mensajeWhatsapp="Hola, estoy viendo la compuerta y tengo una duda antes de comprar, ¿me pueden ayudar?"
              />
            </div>

            <ul className="m-0 mt-5 list-none space-y-2.5 border-t border-linea p-0 pt-5 text-[16px] leading-6 text-tinta">
              <li className="flex gap-3">
                <IconoPalomita className="mt-0.5 size-5 shrink-0 text-marino" />
                <span>{GARANTIA}</span>
              </li>
              <li className="flex gap-3">
                <IconoPalomita className="mt-0.5 size-5 shrink-0 text-marino" />
                <span>Pago seguro con Mercado Pago. Nunca vemos los datos de su tarjeta.</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Lo que recibe, en una pila (Hormozi). */}
      <section aria-labelledby="g-recibe" className="bg-marino-hondo py-14 text-white lg:py-20">
        <div className="marco-version grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14">
          <div>
            <h2 id="g-recibe" className="m-0 max-w-[16ch] font-titulo text-[28px] leading-[1.12] font-extrabold sm:text-[36px]">
              Todo lo que le llega en la caja
            </h2>
            <p className="m-0 mt-3 max-w-[40ch] text-[18px] leading-7 text-white/80">No necesita comprar nada más ni llamar a nadie para colocarla.</p>
          </div>
          <ol className="m-0 list-none divide-y divide-white/15 p-0">
            {(incluye?.respuesta.split("\n").slice(1) ?? []).map((r) => (
              <li key={r} className="flex items-center gap-4 py-4 text-[19px] leading-snug">
                <span aria-hidden="true" className="flex size-10 shrink-0 items-center justify-center rounded-full bg-white/10 font-titulo text-[18px] font-bold text-boton">
                  {r.match(/^(\d+)\./)?.[1]}
                </span>
                {r.replace(/^\d+\.\s*/, "").replace(/\.$/, "")}
              </li>
            ))}
            <li className="flex items-center gap-4 py-4 text-[19px] leading-snug">
              <span aria-hidden="true" className="flex size-10 shrink-0 items-center justify-center rounded-full bg-boton text-white">
                <IconoPalomita className="size-5" />
              </span>
              Y además, envío gratis y 1 año de garantía
            </li>
          </ol>
        </div>
      </section>

      {/* Beneficios, cada uno con su prueba en foto. */}
      <section aria-labelledby="g-beneficios" className={`${claseSeccion(fondo, "beneficios")} py-14 lg:py-24`}>
        <Adornos fondo={fondo} parte="beneficios" />
        <div className="marco-version">
          <h2 id="g-beneficios" className={`m-0 max-w-[20ch] font-titulo text-[28px] leading-[1.12] font-extrabold sm:text-[36px] lg:text-[42px] ${beneficiosOscuro ? "text-white" : "text-marino-hondo"}`}>
            Por qué se queda <Resalta fondo={fondo} oscuro={beneficiosOscuro}>seca</Resalta> su casa
          </h2>
          <div className="mt-10 space-y-12 lg:space-y-20">
            {BENEFICIOS.map((b, i) => (
              <article key={b.titulo} className="grid items-center gap-5 sm:grid-cols-2 sm:gap-10 lg:gap-16">
                <div className={`relative aspect-[4/3] overflow-hidden rounded-2xl ${i % 2 ? "sm:order-2" : ""}`}>
                  <Image src={b.foto} alt={b.alt} fill sizes="(min-width: 1240px) 590px, (min-width: 640px) 50vw, 100vw" className="object-cover" />
                </div>
                <div>
                  <h3 className={`m-0 font-titulo text-[24px] leading-tight font-extrabold sm:text-[30px] ${beneficiosOscuro ? "text-white" : "text-tinta"}`}>{b.titulo}</h3>
                  <p className={`m-0 mt-3 max-w-[44ch] text-[18px] leading-8 ${beneficiosOscuro ? "text-white/80" : "text-texto-suave"}`}>{b.texto}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {video && (
        <section aria-labelledby="g-video" className="bg-niebla py-14 lg:py-20">
          <div className="marco-version grid items-center gap-8 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-14">
            <div>
              <h2 id="g-video" className="m-0 max-w-[14ch] font-titulo text-[28px] leading-[1.12] font-extrabold text-marino-hondo sm:text-[36px]">
                Véala colocada en un minuto
              </h2>
              <p className="m-0 mt-3 max-w-[36ch] text-[18px] leading-7 text-texto-suave">Así se coloca en una entrada de verdad, sin herramientas especiales.</p>
            </div>
            <video controls preload="none" playsInline poster={video.poster} className="aspect-video w-full rounded-2xl bg-tinta object-cover">
              <source src={video.src} type="video/mp4" />
            </video>
          </div>
        </section>
      )}

      <section id="resenas" aria-label="Reseñas" className="scroll-mt-20 py-14 lg:py-20">
        <div className="marco-version">
          <ResenasProducto producto={producto} sinCifras />
        </div>
      </section>

      <section aria-labelledby="g-detalles" className={`${claseSeccion(fondo, "detalles")} py-14 lg:py-20`}>
        <Adornos fondo={fondo} parte="detalles" />
        <div className="marco-version grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 id="g-detalles" className={`m-0 font-titulo text-[28px] leading-[1.12] font-extrabold sm:text-[34px] ${detallesOscuro ? "text-white" : "text-marino-hondo"}`}>
              Los <Resalta fondo={fondo} oscuro={detallesOscuro}>detalles</Resalta>
            </h2>
            <div className={`mt-4 border-t ${detallesOscuro ? "border-white/20" : "border-linea"}`}>
              <Plegable titulo="Medidas y materiales" abierto oscuro={detallesOscuro}>
                <dl className="m-0 grid grid-cols-[auto_minmax(0,1fr)] gap-x-6 gap-y-2">
                  <dt className="font-semibold">Alto</dt>
                  <dd className="m-0">60 cm. Aguanta hasta 50 cm de agua.</dd>
                  <dt className="font-semibold">Ancho</dt>
                  <dd className="m-0">
                    {venta.tamanos.map((t) => `${t.nombre} ${t.medidas.replace("–", " a ")}`).join(". ")}.
                  </dd>
                  <dt className="font-semibold">Material</dt>
                  <dd className="m-0">Acero con funda impermeable de neopreno.</dd>
                  <dt className="font-semibold">Duración</dt>
                  <dd className="m-0">De 5 a 7 años.</dd>
                </dl>
              </Plegable>
              <Plegable titulo="Envío" oscuro={detallesOscuro}>
                <Renglones texto={rellenarBanco(banco.get("¿Cuánto tarda en llegar?")?.respuesta ?? "")} />
                <Renglones texto={rellenarBanco(banco.get("¿Cuánto cuesta el envío?")?.respuesta ?? "")} />
              </Plegable>
              <Plegable titulo="Garantía" oscuro={detallesOscuro}>
                <p className="m-0">{GARANTIA}</p>
              </Plegable>
            </div>
          </div>
          <div>
            <h2 className={`m-0 font-titulo text-[28px] leading-[1.12] font-extrabold sm:text-[34px] ${detallesOscuro ? "text-white" : "text-marino-hondo"}`}>Preguntas frecuentes</h2>
            <div className={`mt-4 border-t ${detallesOscuro ? "border-white/20" : "border-linea"}`}>
              {PREGUNTAS.map((p) => {
                const e = banco.get(p);
                return e ? (
                  <Plegable key={p} titulo={p} oscuro={detallesOscuro}>
                    <Renglones texto={rellenarBanco(e.respuesta)} />
                  </Plegable>
                ) : null;
              })}
            </div>
          </div>
        </div>
      </section>

      <BarraFijaG tamanos={venta.tamanos} precio={venta.precio} precioAntes={venta.precioAntes} />
    </>
  );
}
