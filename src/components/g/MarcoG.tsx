import type { ReactNode } from "react";
import { plantilla } from "@/lib/contenido";
import type { Producto } from "@/components/producto/catalogo";
import { Secciones } from "@/components/secciones/registro";
import { Medicion } from "@/components/secciones/landing/Medicion";
import { EXPERIMENTO } from "@/lib/versiones";
import { PastillaVersion } from "@/app/(versiones)/PastillaVersion";
import { EnlacesG } from "./EnlacesG";
import "./g.css";

// Marco de la versión G: el encabezado (con su carrito) y el pie son los de B1, sin los enlaces «En esta página». Lo de
// en medio es nuevo.

export function MarcoG({ children, producto }: { children: ReactNode; producto?: Producto }) {
  const b1 = plantilla("portada.b1").secciones;
  const encabezado = b1.filter((s) => s.tipo === "landing-encabezado").map((s) => ({ ...s, bloques: [] }));
  const pie = b1.filter((s) => s.tipo === "landing-pie");
  return (
    <div className="version g bg-white text-tinta">
      <a
        href="#contenido"
        className="sr-only z-50 rounded-lg bg-white px-4 py-3 font-semibold text-marino focus:not-sr-only focus:fixed focus:top-2 focus:left-2"
      >
        Saltar al contenido
      </a>
      <div data-prestada="" className="contents">
        <Secciones secciones={encabezado} producto={producto} />
      </div>
      <main id="contenido">{children}</main>
      <div data-prestada="" className="contents">
        <Secciones secciones={pie} producto={producto} />
      </div>
      <PastillaVersion etiqueta="G1" />
      <Medicion experimento={EXPERIMENTO} version="G1" />
      <EnlacesG />
    </div>
  );
}
