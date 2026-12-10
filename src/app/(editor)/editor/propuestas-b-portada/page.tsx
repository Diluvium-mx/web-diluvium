import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { editorDisponible, hostLocal } from "@/lib/editor/guardia";
import { PropuestasPortadaB, type Opcion } from "./PropuestasPortadaB";

// Propuestas para la Portada de B1 (dueño, 9-dic-2026): qué va al centro de la primera pantalla en lugar de las fotos
// de antes y después (habla de la empresa, casi nada del producto, y no está en otra versión) y otro diseño para la
// división entre partes (hoy la línea azul en ola). Cada opción es la portada de B1 de verdad (vista/?centro=…&ola=…).
// Solo en esta Mac: /editor/propuestas-b-portada. Al elegir, la carpeta se mueve a _para-borrar (docs/editor.md ›
// Propuestas).

export const dynamic = "force-dynamic";

const CENTROS: Opcion[] = [
  {
    codigo: "M1",
    valor: "m1",
    nombre: "Mapa de México",
    idea: "Un mapa de México hecho de puntos, con puntos naranjas que laten en las ciudades de donde nos han escrito reseñas (Veracruz, Monterrey, Tabasco, Mérida, Acapulco, Sonora y más). Abajo, «Casas protegidas en todo México» y «Más de 2,000 compuertas, de Sonora a Yucatán». Dice que somos una empresa con clientes en todo el país.",
  },
  {
    codigo: "M2",
    valor: "m2",
    nombre: "Casa tranquila de noche",
    idea: "Un dibujo de una casa de noche. Afuera llueve y el agua corre por la calle, adentro hay luz en las ventanas. La compuerta apenas se ve, como una franja oscura en la puerta. Abajo, «Afuera llueve. Adentro su familia duerme tranquila». Vende la tranquilidad, no la pieza.",
  },
  {
    codigo: "M3",
    valor: "m3",
    nombre: "Lo que dicen las familias",
    idea: "Una reseña real en letra grande sobre azul, con sus 5 estrellas y el nombre. Cambia sola cada 6 segundos entre 4 reseñas de Veracruz, Mérida, Monterrey y Tabasco. Abajo, «4.9 de 5 en más de 200 reseñas». Habla la gente, no nosotros.",
  },
  {
    codigo: "M4",
    valor: "m4",
    nombre: "La gente de Diluvium",
    idea: "La foto del empleado ya aprobada (con lentes, sin fondo) sobre un fondo azul claro, con un globo que dice «Somos Diluvium. Fabricamos en México y le atendemos nosotros mismos» y tres datos, Hecha en México, Salimos en Shark Tank México y Más de 2,000 vendidas (en celular van los dos primeros). Le da cara a la empresa.",
  },
  { codigo: "Hoy", valor: "", nombre: "Como está hoy", idea: "Para comparar. Las fotos de antes y después que se deslizan." },
];

const OLAS: Opcion[] = [
  {
    codigo: "O1",
    valor: "o1",
    nombre: "Marea en capas",
    idea: "Tres olas encimadas, cada una un poco más clara, como el agua que llega a la orilla. Sin la línea azul.",
  },
  {
    codigo: "O2",
    valor: "o2",
    nombre: "Ola de puntos",
    idea: "La misma forma de ola, pero dibujada con puntos redondos en lugar de la línea. Más ligera.",
  },
  {
    codigo: "O3",
    valor: "o3",
    nombre: "Loma con filo naranja",
    idea: "Una sola curva amplia y suave, con un filo naranja delgado. Usa el naranja de los botones.",
  },
  {
    codigo: "O4",
    valor: "o4",
    nombre: "Corte inclinado",
    idea: "Un corte recto en diagonal que cambia de lado en cada parte. Sin olas, más moderno.",
  },
  { codigo: "Hoy", valor: "", nombre: "Como está hoy", idea: "Para comparar. La línea azul en ola." },
];

export default async function PaginaPropuestasPortadaB() {
  if (!editorDisponible() || !hostLocal((await headers()).get("host"))) notFound();
  return <PropuestasPortadaB centros={CENTROS} olas={OLAS} />;
}
