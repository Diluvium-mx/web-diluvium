import Image from "next/image";
import Link from "next/link";
import { conMensaje } from "@/components/secciones/landing/datos";
import { CLASE_BOTON, CLASE_ENLACE, Estrellas, IconoWhatsapp } from "@/components/secciones/landing/piezas";
import { VentanaSharkTank } from "@/components/secciones/landing/VentanaSharkTank";
import { FICHA_G, WHATSAPP, type Entrada, type Fondo } from "./config";
import { Adornos, claseSeccion, disenoDe, Resalta } from "./fondosG";
import { notaTienda } from "./datosG";
import { producto as buscarProducto } from "@/components/producto/catalogo";
import { ResenasProducto } from "@/components/resenas/ResenasProducto";
import { NivelAgua } from "./NivelAgua";

// Portada de la versión H. El trabajo de la portada (investigación del 1-dic-2026) es contestar «¿esto me sirve a mí?»
// y llevar a la compuerta. La entrada deja que el cliente ponga su caso (la altura del agua); lo demás va tranquilo y
// cada parte contesta la duda que deja la anterior.

const SHARK = {
  titulo: "Temporada 10 Shark Tank México",
  foto: "/media/files/Frame_864.jpg",
  alt: "Luis en el set de Shark Tank México",
  video: "https://www.youtube.com/watch?v=BZDYqZTzlzo",
};

function Titulo({ id, children, className = "", oscuro = false }: { id: string; children: React.ReactNode; className?: string; oscuro?: boolean }) {
  return (
    <h2 id={id} className={`m-0 font-titulo text-[28px] leading-[1.12] font-extrabold tracking-[-0.01em] sm:text-[36px] lg:text-[42px] ${oscuro ? "text-white" : "text-marino-hondo"} ${className}`}>
      {children}
    </h2>
  );
}

/** Opción sencilla de la entrada (sin el nivel del agua): foto, promesa y botón. */
function EntradaSencilla({ fondo }: { fondo: Fondo }) {
  const { oscuro } = disenoDe(fondo, "entrada");
  return (
    <section aria-labelledby="g-entrada-titulo" className={`${claseSeccion(fondo, "entrada")} pt-6 pb-10 lg:pt-14 lg:pb-16`}>
      <Adornos fondo={fondo} parte="entrada" />
      <div className="marco-version grid items-center gap-x-14 gap-y-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div>
          <h1 id="g-entrada-titulo" className={`m-0 font-titulo text-[34px] leading-[1.08] font-extrabold tracking-[-0.01em] sm:text-[44px] lg:text-[54px] ${oscuro ? "text-white" : "text-marino-hondo"}`}>
            Que el agua se quede <Resalta fondo={fondo} oscuro={oscuro}>afuera</Resalta> de su casa
          </h1>
          <p className={`m-0 mt-3 max-w-[34ch] text-[18px] leading-7 lg:text-[20px] lg:leading-8 ${oscuro ? "text-white/85" : "text-texto-suave"}`}>
            La compuerta aguanta hasta 50 cm de agua y se coloca en 10 minutos, sin perforar.
          </p>
          <Link href={FICHA_G} className={`${CLASE_BOTON} mt-6 w-full sm:w-auto`}>
            Ver la compuerta
          </Link>
        </div>
        <div className="relative -mx-4 aspect-[4/3] overflow-hidden sm:mx-0 sm:rounded-2xl">
          <Image
            src="/media/arcads/aprobadas/g20b-b1-portada79-despues-compuerta.webp"
            alt="Entrada de una casa con la compuerta colocada en la puerta"
            fill
            priority
            sizes="(min-width: 1024px) 680px, 100vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}

/** Calificación y Shark Tank, justo debajo de la entrada. */
function Confianza({ fondo }: { fondo: Fondo }) {
  const nota = notaTienda();
  return (
    <div className={claseSeccion(fondo, "confianza")}>
      <div className="marco-version flex flex-wrap items-center justify-between gap-x-8 gap-y-3 py-4">
        <p className="m-0 flex flex-wrap items-center gap-x-2 text-[16px] font-semibold text-tinta">
          <strong className="text-[20px] font-extrabold">{nota.numero}</strong>
          <Estrellas className="size-5" />
          <span>
            de 5 en más de 200 reseñas
          </span>
        </p>
        <VentanaSharkTank {...SHARK} etiqueta="Ver a Diluvium en Shark Tank México" className="flex cursor-pointer items-center gap-3 rounded-xl py-1 text-left">
          <Image src="/media/files/SHARK_TANK_LOGO.png" alt="" width={92} height={40} className="h-9 w-auto" />
          <span className="text-[16px] leading-tight font-semibold text-marino underline decoration-2 underline-offset-4">Así como lo vio en Shark Tank México</span>
        </VentanaSharkTank>
      </div>
    </div>
  );
}

/** La misma entrada sin compuerta y con ella (fotos reales). */
function ConYSin({ fondo }: { fondo: Fondo }) {
  const { oscuro } = disenoDe(fondo, "conysin");
  const fuerte = oscuro ? "text-white" : "text-tinta";
  const suave = oscuro ? "text-white/80" : "text-texto-suave";
  return (
    <section aria-labelledby="g-con-sin" className={`${claseSeccion(fondo, "conysin")} py-14 lg:py-24`}>
      <Adornos fondo={fondo} parte="conysin" />
      <div className="marco-version">
        <Titulo id="g-con-sin" className="max-w-[18ch]" oscuro={oscuro}>
          La misma entrada, el mismo <Resalta fondo={fondo} oscuro={oscuro}>aguacero</Resalta>
        </Titulo>
        <div className="mt-8 grid max-w-[920px] grid-cols-2 gap-3 sm:gap-6 lg:mt-10">
          <figure className="m-0">
            <div className="relative aspect-[3/4] overflow-hidden rounded-xl sm:rounded-2xl">
              <Image src="/media/arcads/aprobadas/g18a-d1-sin-compuerta.webp" alt="Agua de la calle metiéndose por la entrada de una casa" fill sizes="(min-width: 1240px) 600px, 50vw" className="object-cover" />
            </div>
            <figcaption className="mt-3 text-[16px] leading-6 sm:text-[19px] sm:leading-7">
              <strong className={`block font-titulo text-[19px] font-extrabold sm:text-[24px] ${fuerte}`}>Sin compuerta</strong>
              <span className={suave}>El agua entra hasta la cochera.</span>
            </figcaption>
          </figure>
          <figure className="m-0 sm:mt-16">
            <div className="relative aspect-[3/4] overflow-hidden rounded-xl ring-4 ring-boton sm:rounded-2xl">
              <Image src="/media/arcads/aprobadas/g18b-d1-con-diluvium-real.webp" alt="La misma entrada con la compuerta colocada y el piso seco" fill sizes="(min-width: 1240px) 600px, 50vw" className="object-cover" />
            </div>
            <figcaption className="mt-3 text-[16px] leading-6 sm:text-[19px] sm:leading-7">
              <strong className={`block font-titulo text-[19px] font-extrabold sm:text-[24px] ${fuerte}`}>Con la compuerta</strong>
              <span className={suave}>Afuera llueve. Adentro el piso sigue seco.</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}

const PASOS = [
  {
    titulo: "Mida el ancho de su puerta",
    texto: "Con una cinta, de un lado al otro del marco. Si tiene dudas, le ayudamos por WhatsApp.",
    foto: "/media/arcads/aprobadas/g03-c1-paso2-la-pone-afuera.webp",
    alt: "Compuerta del ancho de la puerta, entre los dos muros",
  },
  {
    titulo: "Le llega en 3 a 5 días",
    texto: "El envío es gratis a todo México y le mandamos la guía para que siga su paquete.",
    foto: "/media/arcads/aprobadas/g02-c1-paso1-lleva-frente.webp",
    alt: "Persona llevando la compuerta a su puerta",
  },
  {
    titulo: "La coloca en 10 minutos",
    texto: "Va a presión entre los muros. No hay que perforar ni llamar a nadie.",
    foto: "/media/arcads/aprobadas/g04-c1-paso3-agua-afuera-real.webp",
    alt: "Agua detenida afuera por la compuerta",
  },
];

function Pasos() {
  return (
    <section aria-labelledby="g-pasos" className="bg-marino-hondo py-14 text-white lg:py-24">
      <div className="marco-version">
        <h2 id="g-pasos" className="m-0 max-w-[20ch] font-titulo text-[28px] leading-[1.12] font-extrabold tracking-[-0.01em] sm:text-[36px] lg:text-[42px]">
          De su puerta a protegida en tres pasos
        </h2>
        <ol className="m-0 mt-10 grid list-none gap-10 p-0 lg:grid-cols-3 lg:gap-8">
          {PASOS.map((p, i) => (
            <li key={p.titulo} className="grid grid-cols-[56px_minmax(0,1fr)] gap-x-4 lg:block">
              <span aria-hidden="true" className="font-titulo text-[56px] leading-none font-black text-boton tabular-nums lg:text-[72px]">
                {i + 1}
              </span>
              <div className="lg:mt-4">
                <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
                  <Image src={p.foto} alt={p.alt} fill sizes="(min-width: 1024px) 380px, 80vw" className="object-cover" />
                </div>
                <h3 className="m-0 mt-4 font-titulo text-[22px] leading-tight font-bold">{p.titulo}</h3>
                <p className="m-0 mt-1.5 max-w-[36ch] text-[17px] leading-7 text-white/80">{p.texto}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

// Reseñas (dueño, 8-dic-2026: «todas las reseñas viven en portada»): todas las de la compuerta aquí mismo, con el
// mismo resumen, barras y «Ver más reseñas» de la ficha; ya no hay enlace que lleve a la ficha.
function Resenas({ fondo }: { fondo: Fondo }) {
  const compuerta = buscarProducto("compuerta-anti-inundaciones");
  if (!compuerta) return null;
  return (
    <section id="resenas" aria-labelledby="g-resenas" className={`${claseSeccion(fondo, "resenas")} scroll-mt-20 py-14 lg:py-24`}>
      <Adornos fondo={fondo} parte="resenas" />
      <div className="marco-version">
        <Titulo id="g-resenas" className="max-w-[18ch]">
          Lo dicen quienes <Resalta fondo={fondo}>ya la usan</Resalta>
        </Titulo>
        <div className={`mt-8 lg:mt-10 ${fondo === "hoy" ? "" : "overflow-hidden rounded-2xl shadow-[0_24px_60px_-34px_rgba(8,62,114,0.55)]"}`}>
          <ResenasProducto producto={compuerta} sinCifras />
        </div>
      </div>
    </section>
  );
}

// Reconocimientos (dueño, 7-dic-2026): la portada solo enseña la empresa; la familia de productos con precios ya no va
// aquí (va en las fichas). G ya tiene su historia (`Historia`), así que aquí van los premios, los mismos de
// Nosotros. Shark Tank abre su ventana con el video.
const PREMIOS = [
  { foto: "/media/files/efa26da4-9212-47bd-9505-e11b44a1a765_1.jpg", focal: "50% 20%", alt: "Luis con el premio a la calidad", titulo: "Premio Oro y Plata a la Calidad", texto: "Galardonados a nivel nacional en la Ciudad de México" },
  { foto: "/media/files/480881100_1042952801187486_2810394445159684620_n_1.jpg", focal: "50% 50%", alt: "Premio Acelera y Envía 2023, primer lugar Diluvium", titulo: "Ganador del premio «Acelera y Envía»", texto: "Elaborado por Wortev y Estafeta" },
  { foto: "/media/files/Frame_718.jpg", focal: "50% 30%", alt: "Luis presentando el proyecto Control de Inundaciones", titulo: "Primer lugar en Innovación Estatal", texto: "Instituto Sinaloense de la Juventud" },
  { foto: "/media/files/IMG_3514_2.jpg", focal: "50% 50%", alt: "Cartel del campamento POSiBLE", titulo: "Seleccionados en el campamento nacional POSiBLE", texto: "Programa nacional de emprendimiento" },
  { foto: "/media/files/Frame_721.jpg", focal: "50% 35%", alt: "Entrega de un reconocimiento a Luis", titulo: "Premio municipal de la juventud en emprendimiento", texto: "Instituto Municipal de la Juventud" },
];

function Reconocimientos() {
  return (
    <section aria-labelledby="g-premios" className="bg-niebla py-14 lg:py-24">
      <div className="marco-version">
        <Titulo id="g-premios">Reconocidos por nuestro trabajo</Titulo>
        <p className="m-0 mt-3 max-w-[52ch] text-[18px] leading-7 text-texto-suave">Premios y programas que han respaldado a Diluvium.</p>
        <ul className="m-0 mt-8 grid list-none grid-cols-2 gap-3 p-0 sm:gap-4 lg:mt-10 lg:grid-cols-3">
          <li className="overflow-hidden rounded-2xl bg-white">
            <VentanaSharkTank {...SHARK} etiqueta="Ver a Diluvium en Shark Tank México" className="group block w-full cursor-pointer text-left">
              <span className="relative block aspect-[4/3] overflow-hidden">
                <Image src={SHARK.foto} alt={SHARK.alt} fill sizes="(min-width: 1024px) 400px, 50vw" className="object-cover" style={{ objectPosition: "50% 15%" }} />
              </span>
              <span className="block p-4">
                <span className="block font-titulo text-[17px] leading-tight font-bold text-tinta group-hover:underline sm:text-[19px]">{SHARK.titulo}</span>
                <span className="mt-1 block text-[15px] font-semibold text-marino">Ver el video</span>
              </span>
            </VentanaSharkTank>
          </li>
          {PREMIOS.map((p) => (
            <li key={p.titulo} className="overflow-hidden rounded-2xl bg-white">
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image src={p.foto} alt={p.alt} fill sizes="(min-width: 1024px) 400px, 50vw" className="object-cover" style={{ objectPosition: p.focal }} />
              </div>
              <div className="p-4">
                <h3 className="m-0 font-titulo text-[17px] leading-tight font-bold text-tinta sm:text-[19px]">{p.titulo}</h3>
                <p className="m-0 mt-1 text-[15px] leading-5 text-texto-suave">{p.texto}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Historia({ fondo }: { fondo: Fondo }) {
  const { oscuro } = disenoDe(fondo, "historia");
  const texto = oscuro ? "text-white/90" : "text-tinta";
  return (
    <section aria-labelledby="g-historia" className={`${claseSeccion(fondo, "historia")} py-14 lg:py-24`}>
      <Adornos fondo={fondo} parte="historia" />
      <div className="marco-version grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
        <div className="relative aspect-[1551/820] overflow-hidden rounded-2xl">
          <Image src="/media/arcads/aprobadas/g21-nosotros-empleado-lentes-escritorio.webp" alt="Empleado de Diluvium sentado en su escritorio" fill sizes="(min-width: 1024px) 600px, 100vw" className="object-cover" style={{ objectPosition: "50% 35%" }} />
        </div>
        <div>
          <Titulo id="g-historia" className="max-w-[16ch]" oscuro={oscuro}>
            Hecha en México, para <Resalta fondo={fondo} oscuro={oscuro}>las casas de aquí</Resalta>
          </Titulo>
          <p className={`m-0 mt-4 max-w-[52ch] text-[18px] leading-8 ${texto}`}>
            Cada año veíamos a familias perder lo que les costó años. Las soluciones de otros países eran muy caras para México.
            Así que hicimos la nuestra.
          </p>
          <p className={`m-0 mt-3 max-w-[52ch] text-[18px] leading-8 ${texto}`}>
            Hoy protege a más de 2,000 familias.
          </p>
          <VentanaSharkTank {...SHARK} etiqueta="Ver a Diluvium en Shark Tank México" className={`${CLASE_ENLACE} mt-4 ${oscuro ? "text-white" : "text-marino"}`}>
            Vernos en Shark Tank México
          </VentanaSharkTank>
        </div>
      </div>
    </section>
  );
}

function Cierre() {
  return (
    <section aria-labelledby="g-cierre" className="bg-marino py-14 text-white lg:py-20">
      <div className="marco-version flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h2 id="g-cierre" className="m-0 max-w-[18ch] font-titulo text-[30px] leading-[1.1] font-extrabold sm:text-[40px]">
            Las lluvias regresan cada año
          </h2>
          <p className="m-0 mt-3 max-w-[44ch] text-[18px] leading-7 text-white/85">Mida su puerta hoy y tenga la compuerta lista antes de la temporada.</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <Link href={FICHA_G} className={`${CLASE_BOTON} w-full sm:w-auto`}>
            Ver la compuerta
          </Link>
          <a
            href={conMensaje(WHATSAPP, "Hola, quiero proteger mi casa de las lluvias, ¿me ayudan a saber qué compuerta me queda?")}
            target="_blank"
            rel="noopener"
            data-evento="toca_whatsapp"
            className={`${CLASE_ENLACE} justify-center text-white`}
          >
            <IconoWhatsapp className="size-6" />
            Preguntar por WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}

export function PortadaG({ entrada, fondo = "hoy" }: { entrada: Entrada; fondo?: Fondo }) {
  const { oscuro } = disenoDe(fondo, "entrada");
  return (
    <>
      {entrada === "nivel" ? (
        <NivelAgua
          fondo={fondo}
          titulo={
            <>
              ¿Hasta dónde llega <Resalta fondo={fondo} oscuro={oscuro}>el agua</Resalta> en su calle?
            </>
          }
          bajada="Suba la regla a la altura del agua y vea si la compuerta la detiene."
        />
      ) : (
        <EntradaSencilla fondo={fondo} />
      )}
      <Confianza fondo={fondo} />
      <ConYSin fondo={fondo} />
      <Pasos />
      <Resenas fondo={fondo} />
      <Historia fondo={fondo} />
      <Reconocimientos />
      <Cierre />
    </>
  );
}
