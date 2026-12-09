"use client";

// PROPUESTAS (dueño, 9-dic-2026): qué va al centro de la primera pantalla de la Portada de B1 en lugar de las fotos de
// antes y después. La portada habla de la empresa y de para qué existe, no del producto; ninguna de estas ideas está en
// otra versión (C carrusel de fotos, D antes y después con números, E video, F foto con la compuerta recortada, G nivel
// del agua). Solo se ven en /editor/propuestas-b-portada (la portada recibe «centro_propuesta» desde la vista de
// propuestas; la plantilla no lo trae). Al elegir, la que gana se queda y las demás salen de este archivo.
//   M1 · Mapa de México con las familias que ya se protegen (ciudades de reseñas publicadas).
//   M2 · Casa de noche, ilustrada: afuera llueve y el agua sube, adentro hay luz y calma.
//   M3 · Lo que dicen las familias: una reseña real en grande que cambia sola.
//   M4 · Gente real detrás de Diluvium: el empleado (foto aprobada G24, sin fondo) con lo que somos.
// Las cifras son las que B1 ya usa («Más de 2,000 compuertas vendidas», «más de 200 reseñas»).

import Image from "next/image";
import { useEffect, useState } from "react";

export type CentroPropuesta = "m1" | "m2" | "m3" | "m4";

const NARANJA = "#f8a01d";
const MARINO = "#0b3a6e";

/** Animaciones de las propuestas (quien pide menos movimiento las ve quietas). */
const ESTILOS = `
@keyframes pb-late { 0%,100% { transform: scale(.6); opacity: .9 } 70% { transform: scale(2.4); opacity: 0 } }
@keyframes pb-lluvia { from { transform: translateY(-40px) } to { transform: translateY(40px) } }
@keyframes pb-marea { from { transform: translateX(0) } to { transform: translateX(-200px) } }
@keyframes pb-sube { 0%,100% { transform: translateY(6px) } 50% { transform: translateY(-4px) } }
@keyframes pb-entra { from { opacity: 0; transform: translateY(10px) } to { opacity: 1; transform: none } }
.pb-late { transform-box: fill-box; transform-origin: center; animation: pb-late 2.4s ease-out infinite }
.pb-lluvia { animation: pb-lluvia .9s linear infinite }
.pb-marea { animation: pb-marea 6s linear infinite }
.pb-sube { animation: pb-sube 5s ease-in-out infinite }
.pb-entra { animation: pb-entra .5s cubic-bezier(.2,.7,.1,1) both }
@media (prefers-reduced-motion: reduce) { .pb-late, .pb-lluvia, .pb-marea, .pb-sube, .pb-entra { animation: none } }
`;

/** Caja del centro: el mismo tamaño que tenía el antes y después (4:3 en celular, cuadrada en computadora). */
function Caja({ children, className = "", forma = "aspect-[4/3]" }: { children: React.ReactNode; className?: string; forma?: string }) {
  return (
    <div className={`relative overflow-hidden rounded-2xl md:aspect-[16/10] md:rounded-3xl lg:aspect-square ${forma} ${className}`}>
      <style>{ESTILOS}</style>
      {children}
    </div>
  );
}

// ——— M1 · Mapa ———
// Contorno simplificado de México (longitud, latitud), para dibujarlo con puntos.
const CONTORNO: [number, number][] = [
  [-117.12, 32.53], [-114.72, 32.72], [-111.07, 31.33], [-108.21, 31.33], [-108.21, 31.78], [-106.5, 31.75], [-104.9, 30.6],
  [-104.4, 29.57], [-103.1, 28.98], [-102.4, 29.77], [-101.0, 29.37], [-100.5, 28.7], [-99.5, 27.5], [-99.1, 26.4], [-98.2, 26.06],
  [-97.5, 25.88], [-97.2, 25.0], [-97.7, 24.0], [-97.8, 22.3], [-97.3, 21.0], [-96.4, 19.9], [-96.1, 19.2], [-95.2, 18.7],
  [-94.4, 18.15], [-93.0, 18.4], [-91.8, 18.65], [-90.7, 19.3], [-90.5, 19.85], [-90.4, 21.0], [-89.6, 21.3], [-88.0, 21.6],
  [-87.0, 21.5], [-86.8, 21.1], [-87.4, 20.2], [-87.6, 19.3], [-87.8, 18.5], [-88.3, 18.48], [-89.15, 17.8], [-90.98, 17.82],
  [-90.98, 17.25], [-91.4, 17.25], [-90.4, 16.1], [-91.7, 16.07], [-92.2, 15.25], [-92.25, 14.55], [-93.5, 15.6], [-94.6, 16.2],
  [-95.2, 16.17], [-96.5, 15.65], [-98.0, 16.2], [-99.9, 16.8], [-101.5, 17.6], [-102.2, 17.95], [-103.5, 18.3], [-104.3, 19.1],
  [-105.0, 19.5], [-105.6, 20.4], [-105.3, 20.65], [-105.4, 21.5], [-105.8, 22.6], [-106.4, 23.2], [-107.5, 24.3], [-108.5, 25.2],
  [-109.1, 25.6], [-109.5, 26.5], [-110.9, 27.9], [-112.2, 29.0], [-112.8, 30.0], [-113.5, 31.3], [-114.8, 31.8], [-114.8, 31.0],
  [-114.4, 30.0], [-113.4, 29.0], [-112.7, 27.9], [-112.3, 27.3], [-111.6, 26.2], [-110.6, 24.6], [-110.3, 24.15], [-109.5, 23.4],
  [-109.9, 22.88], [-110.6, 23.6], [-111.6, 24.5], [-112.1, 25.3], [-112.1, 26.3], [-113.2, 26.8], [-114.0, 27.6], [-115.0, 27.8],
  [-114.3, 28.6], [-115.6, 29.8], [-116.0, 30.5], [-116.6, 31.85],
];
const px = (lon: number) => (lon + 118) * 18.4 + 20;
const py = (lat: number) => (33 - lat) * 20 + 30;
const POLIGONO = CONTORNO.map(([lo, la]) => [px(lo), py(la)] as const);

function dentro(x: number, y: number) {
  let si = false;
  for (let i = 0, j = POLIGONO.length - 1; i < POLIGONO.length; j = i++) {
    const [xi, yi] = POLIGONO[i];
    const [xj, yj] = POLIGONO[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) si = !si;
  }
  return si;
}

const PUNTOS: [number, number][] = [];
for (let y = 30; y < 430; y += 9) for (let x = 20; x < 640; x += 9) if (dentro(x, y)) PUNTOS.push([x, y]);

/** Ciudades y estados que salen en reseñas publicadas (Veracruz, Monterrey, Tabasco, Mérida, Acapulco, Sonora, CDMX,
 *  Mazatlán, Jalisco y Reynosa). */
const CLIENTES: [number, number][] = [
  [-96.13, 19.17], [-100.31, 25.67], [-92.93, 17.99], [-89.62, 20.97], [-99.88, 16.85], [-110.96, 29.07], [-99.13, 19.43],
  [-106.41, 23.25], [-103.35, 20.67], [-98.28, 26.08],
];

function Mapa() {
  return (
    <Caja forma="aspect-[6/5]" className="flex flex-col bg-gradient-to-br from-[#eaf3fd] via-white to-[#fdf3e3]">
      <svg viewBox="20 20 600 400" className="min-h-0 w-full flex-1 px-3 pt-3 md:px-6 md:pt-6" role="img" aria-label="Mapa de México con las ciudades donde ya hay familias protegidas con Diluvium">
        {PUNTOS.map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={2.6} fill={MARINO} opacity={0.2} />
        ))}
        {CLIENTES.map(([lo, la], i) => (
          <g key={i} transform={`translate(${px(lo)} ${py(la)})`}>
            <circle r={8} fill={NARANJA} className="pb-late" style={{ animationDelay: `${(i * 0.37) % 2.4}s` }} />
            <circle r={6.5} fill={NARANJA} stroke="#fff" strokeWidth={2.5} />
          </g>
        ))}
      </svg>
      <div className="m-3 flex items-center gap-3 rounded-xl bg-white px-4 py-3 shadow-[0_6px_20px_rgba(11,58,110,.12)] md:m-5">
        <svg viewBox="0 0 24 24" className="size-8 shrink-0 md:size-9" fill="none" stroke={MARINO} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M3 11l9-7 9 7" />
          <path d="M5 10v10h14V10" />
          <path d="M10 20v-5h4v5" />
        </svg>
        <p className="m-0 font-titulo text-[17px] leading-tight font-semibold text-marino md:text-[19px]">
          Casas protegidas en todo México
          <span className="mt-0.5 block text-[14px] font-normal text-texto-suave md:text-[15px]">Más de 2,000 compuertas, de Sonora a Yucatán</span>
        </p>
      </div>
    </Caja>
  );
}

// ——— M2 · Casa de noche ———
function Casa() {
  const gotas = Array.from({ length: 30 }, (_, i) => ({ x: (i * 67) % 800, y: (i * 89) % 330 }));
  return (
    <Caja forma="aspect-[6/5]" className="flex flex-col bg-[#0a2242]">
      <svg viewBox="100 110 600 380" preserveAspectRatio="xMidYMax slice" className="min-h-0 w-full flex-1" role="img" aria-label="Casa de noche bajo la lluvia, con la luz encendida y el agua detenida en la puerta">
        <defs>
          <linearGradient id="pb-cielo" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#081d39" />
            <stop offset="1" stopColor="#1b4677" />
          </linearGradient>
          <radialGradient id="pb-luz" cx=".5" cy=".5" r=".5">
            <stop offset="0" stopColor="#ffd88a" stopOpacity=".5" />
            <stop offset="1" stopColor="#ffd88a" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="800" height="520" fill="url(#pb-cielo)" />
        <circle cx="572" cy="170" r="24" fill="#f4f1e6" opacity=".9" />
        <circle cx="583" cy="163" r="21" fill="#0d264b" />
        <g className="pb-lluvia" stroke="#9cc3ee" strokeWidth="2" strokeLinecap="round" opacity=".4">
          {gotas.map((g, i) => (
            <path key={i} d={`M${g.x} ${g.y} l-5 16`} />
          ))}
        </g>
        {/* Casa de dos ventanas con la luz encendida. */}
        <path d="M232 250 L400 150 L568 250 Z" fill="#c8553d" />
        <path d="M222 252 L400 146 L578 252" fill="none" stroke="#a8432f" strokeWidth="10" strokeLinejoin="round" />
        <rect x="250" y="248" width="300" height="168" fill="#efe3cf" />
        {[282, 458].map((x) => (
          <g key={x}>
            <circle cx={x + 30} cy={308} r={64} fill="url(#pb-luz)" />
            <rect x={x} y={282} width={60} height={52} rx={4} fill="#ffd27a" />
            <path d={`M${x + 30} 282v52M${x} 308h60`} stroke="#c9a15a" strokeWidth="4" />
          </g>
        ))}
        <rect x="364" y="300" width="72" height="116" rx="3" fill="#7a4b2a" />
        <circle cx="424" cy="362" r="4" fill="#e7c27a" />
        {/* La compuerta, apenas una franja oscura al pie de la puerta. */}
        <rect x="358" y="384" width="84" height="32" rx="3" fill="#13243a" />
        {/* El agua de la calle llega a la puerta y no pasa; la luz de las ventanas se refleja. */}
        <g className="pb-marea">
          <path d="M-20 404 q50 -10 100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 V520 H-20 Z" fill="#2f78c4" opacity=".9" />
        </g>
        <rect x="0" y="414" width="800" height="106" fill="#245e9f" />
        <path d="M292 432h40M302 446h20M468 432h40M478 446h20" stroke="#ffcf6b" strokeWidth="3" strokeLinecap="round" opacity=".75" />
      </svg>
      <p className="m-0 bg-[#0a2242] px-4 py-3 font-titulo text-[17px] leading-snug font-semibold text-white md:px-6 md:py-4 md:text-[20px]">
        Afuera llueve. Adentro su familia duerme tranquila.
      </p>
    </Caja>
  );
}

// ——— M3 · Lo que dicen las familias ———
const CITAS = [
  { nombre: "Jose R. R.", texto: "No descansaba en las noches cuando había tormenta porque pensaba que se iba a meter mientras estaba dormido, ahora duermo como bebé." },
  { nombre: "Reina V.", texto: "En Mérida siempre sufrimos por la lluvia. Esta compuerta me ha quitado un gran pendiente." },
  { nombre: "Eduardo T.", texto: "En Monterrey no sabes si va a llover o a caer el cielo. Esto ya me dio tranquilidad." },
  { nombre: "Gustavo A.", texto: "Aquí en Tabasco ya sabemos lo que es sufrir por las lluvias. Con esto, al menos ya tenemos con qué protegernos." },
];

function Estrella() {
  return (
    <svg viewBox="0 0 20 20" className="size-5" fill={NARANJA} aria-hidden="true">
      <path d="M10 1.5l2.6 5.4 5.9.8-4.3 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8L1.5 7.7l5.9-.8z" />
    </svg>
  );
}

function Citas() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % CITAS.length), 6000);
    return () => clearInterval(t);
  }, []);
  const c = CITAS[i];
  return (
    <Caja className="bg-gradient-to-br from-marino to-[#1f6fc2]">
      <svg viewBox="0 0 120 120" className="absolute -top-4 -left-2 size-36 text-white/10 md:size-48" fill="currentColor" aria-hidden="true">
        <path d="M18 92c-6-8-8-17-8-26 0-22 14-40 36-46l4 10c-12 5-19 14-20 26h18v36H18zm56 0c-6-8-8-17-8-26 0-22 14-40 36-46l4 10c-12 5-19 14-20 26h18v36H74z" />
      </svg>
      <figure className="absolute inset-0 m-0 flex flex-col justify-center gap-4 p-6 text-white md:p-10">
        <div className="flex gap-1" aria-label="5 de 5 estrellas">
          {Array.from({ length: 5 }, (_, k) => (
            <Estrella key={k} />
          ))}
        </div>
        <blockquote key={i} className="pb-entra m-0 font-titulo text-[21px] leading-snug font-medium md:text-[28px]">
          {c.texto}
        </blockquote>
        <figcaption className="text-[16px] font-semibold text-white/85">{c.nombre}</figcaption>
        <div className="mt-1 flex gap-2">
          {CITAS.map((x, k) => (
            <button
              key={x.nombre}
              type="button"
              onClick={() => setI(k)}
              aria-label={`Reseña de ${x.nombre}`}
              aria-pressed={k === i}
              className={`h-2.5 cursor-pointer rounded-full transition-all ${k === i ? "w-7 bg-white" : "w-2.5 bg-white/40"}`}
            />
          ))}
        </div>
      </figure>
      <p className="absolute right-4 bottom-4 m-0 rounded-full bg-white/15 px-3 py-1 text-[13px] font-semibold text-white md:right-6 md:bottom-6">
        4.9 de 5 en más de 200 reseñas
      </p>
    </Caja>
  );
}

// ——— M4 · Gente real ———
function Equipo() {
  return (
    <Caja forma="aspect-square" className="bg-gradient-to-b from-[#e6f0fb] to-[#cfe2f7]">
      <div className="absolute -right-16 -bottom-20 size-72 rounded-full bg-white/60 md:size-96" aria-hidden="true" />
      <div className="absolute top-24 -left-10 size-40 rounded-full bg-[#fde7c2]/70" aria-hidden="true" />
      <Image
        src="/media/arcads/aprobadas/g24-empleado-40-b-lentes-sin-fondo.png"
        alt="Una persona del equipo de Diluvium"
        width={1217}
        height={941}
        sizes="(min-width: 1024px) 45vw, 92vw"
        className="pb-sube absolute right-0 bottom-0 h-auto w-[96%] max-w-none"
      />
      <div className="absolute inset-x-3 top-3 rounded-2xl rounded-bl-sm bg-white px-4 py-3 shadow-[0_6px_20px_rgba(11,58,110,.14)] md:inset-x-auto md:top-8 md:left-8 md:max-w-[62%]">
        <p className="m-0 font-titulo text-[16px] leading-snug font-semibold text-marino md:text-[20px]">Somos Diluvium. Fabricamos en México y le atendemos nosotros mismos.</p>
      </div>
      <ul className="absolute bottom-3 left-3 m-0 flex list-none flex-col gap-2 p-0 md:bottom-8 md:left-8">
        {["Hecha en México", "Salimos en Shark Tank México", "Más de 2,000 vendidas"].map((t, i) => (
          <li key={t} className={`w-fit rounded-full bg-marino px-3 py-1.5 text-[13px] font-semibold text-white md:text-[15px] ${i === 2 ? "max-md:hidden" : ""}`}>
            {t}
          </li>
        ))}
      </ul>
    </Caja>
  );
}

export function CentroPortadaB({ tipo }: { tipo: CentroPropuesta }) {
  if (tipo === "m1") return <Mapa />;
  if (tipo === "m2") return <Casa />;
  if (tipo === "m3") return <Citas />;
  return <Equipo />;
}
