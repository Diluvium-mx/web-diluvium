// Banco de preguntas y respuestas de Diluvium. Desde el 1-dic-2026 (el dueño quitó la caja «Escriba su pregunta» de B)
// solo lo lee src/app/llms.txt (lo que leen los chats de IA y Google).
// REGLA: solo lo que Diluvium ya dice a sus clientes; nada inventado. Fuentes:
//   - las instrucciones (Goal) de Angela, la asistente del CRM (crm-diluvium, docs/agente-ia/angela-goal.md) y su base
//     de conocimiento (respaldo del 11-nov-2026), adaptadas a la página: de usted y sin «por este chat»;
//   - las preguntas frecuentes de la tienda de hoy y el catálogo (precios, contenido/productos.json).
// Cómo se escriben las respuestas (dueño, 28-nov-2026): cortas y en palabras de todos los días, sin «:», «·» ni «» (la
// gente no los entiende). Cuando hay pasos, cada uno en su renglón como «1. …», «2. …». «\n» = renglón aparte.
// «frases»: otras formas en que la gente lo pregunta (mientras más, mejor encuentra la respuesta). Los precios salen del
// catálogo con rellenarBanco(). Este archivo es público (repositorio público): nunca datos de clientes ni nada interno.

import { pesos, rellenar } from "./datos";
import { producto } from "@/components/producto/catalogo";

const A_LA_MEDIDA = { texto: "Ver la compuerta hecha a la medida", href: "/products/compuerta-anti-inundaciones-hecha-a-la-medida" };
const MINI = { texto: "Ver la Mini Compuerta", href: "/products/mini-compuerta" };
const TAPON = { texto: "Ver el tapón inflable", href: "/products/tapon-inflable-anti-inundaciones" };
const FUNDA = { texto: "Ver la funda de repuesto", href: "/products/funda-de-repuesto-compuerta-anti-inundaciones" };
const INSTALACION = { texto: "Ver cómo se instala", href: "/pages/instalacion" };

/** Llena {precio}, {desde}, {hasta}, {tamanos} y los precios de los otros productos con el catálogo. */
export function rellenarBanco(texto: string): string {
  const precio = (handle: string, i = 0) => {
    const v = producto(handle)?.variantes[i];
    return v ? pesos(v.precio) : null;
  };
  const tapon = producto("tapon-inflable-anti-inundaciones")?.variantes.map((v) => pesos(v.precio)) ?? [];
  const valores: Record<string, string | null> = {
    precio_medida: precio("compuerta-anti-inundaciones-hecha-a-la-medida"),
    precio_mini: precio("mini-compuerta"),
    precio_funda: precio("funda-de-repuesto-compuerta-anti-inundaciones"),
    precio_tira: precio("accesorio-tira-de-hule-de-repuesto"),
    precios_tapon: tapon.length === 3 ? `${tapon[0]}, ${tapon[1]} y ${tapon[2]}` : tapon.join(", ") || null,
  };
  return rellenar(texto).replace(/\{(\w+)\}/g, (todo, clave: string) => valores[clave] ?? todo);
}

/** Una pregunta con su respuesta. */
export type EntradaBanco = {
  pregunta: string;
  /** Texto plano. Cada «\n» es un renglón aparte; los pasos van como «1. …», «2. …», cada uno en su renglón. */
  respuesta: string;
  /** Otras formas en que la gente lo pregunta. */
  frases?: string[];
  claves?: string;
  enlace?: { texto: string; href: string };
  /** Mensaje ya escrito para WhatsApp cuando la respuesta pide escribir. */
  whatsapp?: string;
  /** Id de la pieza en la plantilla (las preguntas de la sección): conserva sus números en el mapa. */
  pieza?: string;
};

export const BANCO_EXTRA: EntradaBanco[] = [
  // ── Precio ──
  {
    pregunta: "¿Cuánto cuesta?",
    respuesta: "Todos los tamaños estándar cuestan {precio}, con envío gratis a todo México y el IVA incluido. Con tarjeta de crédito la puede pagar hasta en 6 meses sin intereses.",
    frases: ["Qué precio tiene", "Cuánto vale la compuerta", "Precio", "Costo", "Cuánto sale", "Cuánto cobran", "En cuánto la dan", "Cuánto cuesta la compuerta", "Precio de la compuerta estándar", "$"],
  },
  {
    pregunta: "¿Cuánto cuesta la hecha a la medida?",
    respuesta: "La compuerta hecha a la medida cuesta {precio_medida}, con envío incluido. Es para entradas de 121 a 250 cm de ancho.",
    frases: ["Precio de la compuerta a la medida", "Cuánto vale una especial", "Cuánto cuesta una más ancha", "Precio para cochera", "Cuánto cuesta para portón"],
    enlace: A_LA_MEDIDA,
  },
  {
    pregunta: "¿Cuánto cuesta la Mini Compuerta?",
    respuesta: "La Mini Compuerta cuesta {precio_mini}, con envío incluido. Mide 30 cm de alto y es para cuando el agua sube poco.",
    frases: ["Precio de la mini", "Cuánto vale la mini compuerta", "Precio de la más baja"],
    enlace: MINI,
  },
  {
    pregunta: "¿Tienen descuento?",
    respuesta:
      "Por ahora no manejamos descuentos. Lo que sí le ayuda es pagarla hasta en 6 meses sin intereses con tarjeta de crédito. Y si el agua no le sube mucho, la Mini Compuerta de 30 cm de alto cuesta {precio_mini}.",
    frases: ["Hay alguna promoción", "Me hacen descuento si compro dos", "Tienen ofertas", "Me la dejan más barata", "Rebaja", "Hay algo más económico", "Descuento por llevar varias"],
    enlace: MINI,
  },
  {
    pregunta: "Se me hace cara",
    respuesta:
      "Le entiendo. Es una inversión que le protege de daños en muebles, pisos o mercancía que suelen costar mucho más, y la usa cada temporada de lluvias durante 5 a 7 años. Además la puede pagar hasta en 6 meses sin intereses.",
    frases: ["Está muy cara", "Está carísima", "Es mucho dinero", "Se sale de mi presupuesto", "Es un robo", "No me alcanza", "Muy caro"],
  },
  {
    pregunta: "¿Cuánto es en dólares?",
    respuesta: "Cobramos en pesos mexicanos. Si paga con tarjeta, su banco hace la conversión al tipo de cambio del día.",
    frases: ["Precio en dólares", "Aceptan dólares", "Cuánto es en euros", "Qué moneda manejan"],
  },
  {
    pregunta: "¿El precio incluye IVA?",
    respuesta: "Sí, todos los precios ya incluyen IVA y le damos factura.",
    frases: ["Ya trae IVA", "Es más IVA", "Hay cargos extra", "Incluye impuestos", "Hay algún costo adicional"],
  },
  {
    pregunta: "¿Venden por mayoreo o para revender?",
    respuesta: "Para mayoreo, distribución o reventa le atiende un asesor por WhatsApp con toda la información.",
    frases: ["Precio de mayoreo", "Quiero ser distribuidor", "Puedo revender", "Tienen franquicias", "Quiero varias para mi empresa", "Cotización para empresa"],
    whatsapp: "Hola, me interesa comprar compuertas por mayoreo o para distribuir, ¿me pueden dar información?",
  },
  // ── Pago ──
  {
    pregunta: "¿Cómo puedo pagar?",
    respuesta:
      "Tiene dos formas de pagar.\n1. Con tarjeta de crédito o débito aquí en la página, por Mercado Pago.\n2. Por transferencia o depósito, escribiéndonos por WhatsApp para pasarle los datos.",
    frases: ["Qué formas de pago tienen", "Aceptan tarjeta", "Puedo pagar con transferencia", "Puedo hacer un depósito", "Métodos de pago", "Aceptan débito", "Pago con Mercado Pago"],
    whatsapp: "Hola, quiero pagar mi compuerta por transferencia o depósito, ¿me pasan los datos?",
  },
  {
    pregunta: "¿Tienen meses sin intereses?",
    respuesta: "Sí, hasta 6 meses sin intereses con tarjeta de crédito en las compuertas estándar. La Mini Compuerta y la hecha a la medida no tienen meses sin intereses.",
    frases: ["Puedo pagar a meses", "Manejan MSI", "A plazos", "En mensualidades", "Se puede diferir el pago", "A cuántos meses"],
  },
  {
    pregunta: "¿Puedo pagar en efectivo o en Oxxo?",
    respuesta: "Puede pagar por depósito o transferencia. Escríbanos por WhatsApp y le pasamos los datos.",
    frases: ["Pago en efectivo", "Aceptan Oxxo", "Puedo pagar en tienda", "Pago en ventanilla"],
    whatsapp: "Hola, quiero pagar mi compuerta con depósito, ¿me pasan los datos?",
  },
  {
    pregunta: "¿Aceptan PayPal?",
    respuesta: "Escríbanos por WhatsApp y un asesor le confirma si puede pagar con PayPal.",
    frases: ["Pago con PayPal", "Se puede con PayPal"],
    whatsapp: "Hola, ¿puedo pagar mi compuerta con PayPal?",
  },
  {
    pregunta: "¿Puedo pagar cuando me llegue?",
    respuesta: "No manejamos pago contra entrega. El pago se hace antes del envío y le mandamos el número de guía para que siga su paquete.",
    frases: ["Pago contra entrega", "Pago al recibir", "Pago cuando llegue", "Puedo pagar al repartidor"],
  },
  {
    pregunta: "¿Es seguro pagar aquí?",
    respuesta: "Sí. El pago con tarjeta lo procesa Mercado Pago, así que nosotros nunca vemos los datos de su tarjeta.",
    frases: ["Es confiable pagar en la página", "Pago seguro", "Me da miedo pagar en línea", "Es una estafa", "Es fraude"],
  },
  {
    pregunta: "¿Me la pueden apartar?",
    respuesta: "No apartamos compuertas, pero puede comprarla hoy y sale en cuanto se confirma su pago.",
    frases: ["Me la separan", "Me la reservan", "Me guardan una", "Puedo apartarla"],
  },
  // ── Medidas y modelos ──
  {
    pregunta: "¿Cómo mido mi entrada?",
    respuesta:
      "Mídala así.\n1. Coloque la cinta de un lado al otro del marco, justo donde se va a apoyar la compuerta.\n2. Anote el ancho en centímetros.\n3. Escríbalo aquí y le digo qué tamaño le queda.",
    frases: ["Cómo saco la medida", "Dónde mido", "Cómo sé qué tamaño necesito", "Qué medida tomo", "Cómo se mide la puerta", "Mido por dentro o por fuera"],
  },
  {
    pregunta: "¿Qué tamaños tienen?",
    respuesta: "Hay {tamanos} tamaños estándar para entradas de {desde} a {hasta} cm de ancho. Escriba aquí cuánto mide su entrada y le digo cuál le queda.",
    frases: ["Qué medidas manejan", "Tamaños disponibles", "De qué medidas son", "Cuál es la más grande", "Cuál es la más chica", "Me va a quedar en mi puerta", "Qué tamaño necesito"],
  },
  {
    pregunta: "¿Hacen compuertas a la medida?",
    respuesta:
      "Sí, para entradas de 121 a 250 cm de ancho. Cuesta {precio_medida} con envío incluido y tarda unas tres semanas en estar lista. Se paga la mitad para empezarla y el resto cuando está lista.",
    frases: ["Tienen más anchas", "Hacen especiales", "Mi entrada es muy ancha", "Fabrican sobre medida", "Mi puerta mide más de 120", "De dos metros"],
    enlace: A_LA_MEDIDA,
  },
  {
    pregunta: "¿Tienen para cochera o portón?",
    respuesta: "Depende del ancho. Las estándar son para entradas de {desde} a {hasta} cm y las hechas a la medida, de 121 a 250 cm. Escriba aquí cuánto mide su entrada y le digo cuál le sirve.",
    frases: ["Sirve para cochera", "Para el garage", "Para el zaguán", "Para una bodega", "Para portón eléctrico", "Para la entrada del carro"],
    enlace: A_LA_MEDIDA,
  },
  {
    pregunta: "Mi entrada mide más de 2.5 metros",
    respuesta:
      "La compuerta más ancha que fabricamos es de 2.5 metros. En entradas más anchas no la recomendamos porque es más fácil que se filtre el agua. Escríbanos con una foto y vemos su caso.",
    frases: ["Más de 250 cm", "Mi portón mide 3 metros", "Para entradas muy grandes", "Pueden unir dos compuertas"],
    whatsapp: "Hola, mi entrada mide más de 2.5 metros, ¿qué me recomiendan?",
  },
  {
    pregunta: "¿También es para negocios?",
    respuesta: "Sí, funciona en cualquier entrada con un marco firme, de casa, local o negocio. Si mide más de {hasta} cm, la hacemos a la medida.",
    frases: ["Sirve para mi local", "Para un comercio", "Para una oficina", "Para un restaurante", "Para mi tienda"],
  },
  {
    pregunta: "¿Qué altura tiene?",
    respuesta: "La compuerta estándar mide 60 cm de alto y la Mini Compuerta, 30 cm.",
    frases: ["Qué tan alta es", "Cuánto mide de alto", "Cuánta agua aguanta", "Cuánta agua detiene", "Hasta dónde llega el agua", "Hasta qué altura protege", "Dimensiones", "Qué medidas tiene la compuerta"],
  },
  {
    pregunta: "¿Hacen compuertas más altas?",
    respuesta: "Por ahora la más alta es de 60 cm. Con más altura la presión del agua aumenta mucho y solo vendemos lo que hemos probado a fondo.",
    frases: ["Tienen de un metro", "Más altas de 60", "El agua me sube más de 60 cm", "Necesito más altura", "Mi calle se inunda mucho"],
  },
  {
    pregunta: "¿Hay compuertas más bajas?",
    respuesta: "Sí, la Mini Compuerta mide 30 cm de alto y cuesta {precio_mini}. Es para cuando el agua sube poco.",
    frases: ["Tienen más chica", "Tienen más chiquitas", "Una más pequeña", "Más baja", "No necesito tan alta", "El agua me sube poquito", "De 30 cm"],
    enlace: MINI,
  },
  {
    pregunta: "¿Es ajustable?",
    respuesta: "Sí, dentro del rango de su tamaño. Su gato la abre hasta ajustarla a su entrada, por eso se elige el tamaño según el ancho.",
    frases: ["Se ajusta a mi puerta", "Es expandible", "Se adapta a cualquier medida", "Cómo se ajusta"],
  },
  {
    pregunta: "¿Cuánto pesa?",
    respuesta: "Las estándar pesan alrededor de 13 kg. Las hechas a la medida pueden llegar a 16 o 17 kg, según qué tan anchas sean.",
    frases: ["Qué peso tiene", "Es pesada", "Cuántos kilos pesa", "La puede poner una mujer sola"],
  },
  {
    pregunta: "¿Qué grosor tiene?",
    respuesta: "Tiene 4 cm de grosor.",
    frases: ["Qué tan gruesa es", "Espesor"],
  },
  {
    pregunta: "Tengo varias entradas, ¿cuántas necesito?",
    respuesta: "Una por cada entrada. Mida cada una, agregue cada tamaño al carrito y el envío sigue siendo gratis.",
    frases: ["Necesito dos compuertas", "Tengo tres puertas", "Puedo comprar varias", "Una sirve para dos puertas"],
  },
  // ── Material y sellado ──
  {
    pregunta: "¿De qué material está hecha?",
    respuesta: "De acero, para resistir la presión del agua y el golpe de las olas. Va cubierta con una funda impermeable de neopreno que sella el contorno de la entrada.",
    frases: ["De qué es", "Es de plástico", "Se oxida", "Es resistente", "Es de metal", "De qué está hecha la funda", "De qué es la funda"],
  },
  {
    pregunta: "¿De verdad no pasa el agua?",
    respuesta: "Bien colocada, con la tira de hule y la plastilina en las esquinas, sella el contorno y no entra agua, siempre que el agua no rebase la altura de la compuerta.",
    frases: ["Sella por completo", "Garantizan que no entra agua", "Es hermética", "Se filtra", "Escurre agua por abajo", "Sí funciona", "Detiene el agua"],
  },
  {
    pregunta: "¿Aguanta un huracán?",
    respuesta: "Está hecha de acero para resistir la presión del agua y el golpe de las olas, siempre que el agua no rebase su altura.",
    frases: ["Resiste una tormenta", "Aguanta la corriente", "Soporta mucha presión", "Con olas fuertes se cae"],
  },
  {
    pregunta: "¿Para qué es la plastilina?",
    respuesta: "Se coloca en las esquinas antes de la tira de hule. Se amolda y sella las grietas para que el agua no se filtre por ahí.",
    frases: ["Qué es la plastilina", "Para qué sirve la masilla", "Hay que poner silicón"],
  },
  {
    pregunta: "¿La plastilina se reutiliza?",
    respuesta: "Se coloca una sola vez y sirve todas las veces que use la compuerta, porque al secarse queda firme en las esquinas. Muchos clientes la pintan del color del piso o del marco.",
    frases: ["Cada vez hay que poner plastilina", "La plastilina se queda puesta"],
  },
  {
    pregunta: "¿De qué es la tira que sella?",
    respuesta: "Es una tira de hule parecida a la del contorno de las puertas de los carros. Hace que no entre el agua por las orillas y viene incluida.",
    frases: ["Para qué es la tira de hule", "El empaque viene incluido"],
  },
  {
    pregunta: "¿Y si mi piso o mi marco están chuecos?",
    respuesta: "La tira de hule absorbe pequeñas grietas y ligeros desniveles. Si el marco está muy irregular, mándenos una foto por WhatsApp y le decimos si se puede.",
    frases: ["Mi piso está disparejo", "Tiene desnivel", "El marco está torcido", "Mi piso tiene grietas", "Hay un escalón"],
    whatsapp: "Hola, mi piso o mi marco están un poco chuecos, ¿les mando una foto para ver si se puede colocar la compuerta?",
  },
  // ── Instalación ──
  {
    pregunta: "¿Cómo se instala?",
    respuesta:
      "Se instala así.\n1. Coloque la plastilina en las esquinas del piso, solo la primera vez.\n2. Meta la compuerta con su funda en el marco de la entrada.\n3. Gire los tornillos con la llave hasta que quede firme a presión.\nSe coloca en unos 10 minutos y se quita en 5.",
    frases: ["Cómo se coloca", "Cómo se pone", "Es difícil de instalar", "La puedo instalar yo solo", "Es fácil de instalar", "Es fácil de poner", "Pasos para instalar", "Cómo la armo", "Instrucciones de instalación"],
    enlace: INSTALACION,
  },
  {
    pregunta: "¿Hay que perforar o hacer obra?",
    respuesta: "No. Se ajusta a presión con su gato mecánico, sin perforar ni modificar su entrada. Solo necesita un marco firme de al menos 4 cm.",
    frases: ["Lleva tornillos en la pared", "Hay que taladrar", "Necesito albañil", "Se fija con taquetes", "Daña mi puerta", "Hay que romper"],
  },
  {
    pregunta: "¿Dónde se coloca?",
    respuesta: "Si su puerta abre hacia adentro, la compuerta va por fuera. Si abre hacia afuera, va por dentro. Solo necesita un marco firme de al menos 4 cm donde haga presión.",
    frases: ["Va por dentro o por fuera", "De qué lado se pone", "Dónde va la compuerta"],
  },
  {
    pregunta: "¿En qué entradas se puede instalar?",
    respuesta:
      "En entradas con un marco firme y plano de al menos 4 cm. En rejas, escalones, rampas, ventanales o puertas corredizas depende de cada caso. Mándenos una foto de frente donde se vean el piso y los dos lados y le decimos.",
    frases: ["En qué tipo de puertas funciona", "Funciona en puertas de madera", "Sirve en puerta de metal", "Sirve en puerta corrediza", "Se puede en una reja", "En un ventanal", "En una puerta de dos hojas", "En puerta de vidrio", "En mi puerta de herrería"],
    whatsapp: "Hola, quiero saber si la compuerta se puede colocar en mi entrada, ¿les mando una foto de frente donde se vean el piso y los dos lados?",
  },
  {
    pregunta: "¿Puedo cerrar la puerta con la compuerta colocada?",
    respuesta: "Sí, y se recomienda. La compuerta va en el marco, del lado contrario a donde abre la puerta, así que la puerta cierra normal.",
    frases: ["Se puede cerrar la puerta", "Puedo abrir la puerta con la compuerta", "Estorba para cerrar"],
  },
  {
    pregunta: "¿Ustedes la instalan?",
    respuesta: "No la instalamos nosotros, pero es muy fácil. Está hecha para colocarse en unos 10 minutos cuando va a llover y quitarse en 5 cuando pasa la lluvia.",
    frases: ["Quién la instala", "Vienen a instalarla", "Incluye instalación", "Mandan a alguien a ponerla", "Vienen a medir", "Miden a domicilio"],
    enlace: INSTALACION,
  },
  {
    pregunta: "¿Es fija o se puede quitar?",
    respuesta: "Es removible. La coloca cuando va a llover, la deja el tiempo que necesite y en cuanto pasa la lluvia la quita en 5 minutos para guardarla.",
    frases: ["Se queda puesta siempre", "Es permanente", "Se puede retirar", "Dónde la guardo", "Se puede quitar fácil"],
  },
  {
    pregunta: "¿Cuánto dura? ¿Se puede usar varias veces?",
    respuesta: "Sí, es reutilizable y la usa cada vez que llueva. Su vida útil es de 5 a 7 años.",
    frases: ["Es reutilizable", "Cuántos años dura", "Es desechable", "Sirve para varias temporadas", "Vida útil"],
  },
  {
    pregunta: "¿Tienen un video de cómo se instala?",
    respuesta: "Sí, en la página de instalación está el video paso a paso.",
    frases: ["Video de instalación", "Tienen tutorial", "Viene con instructivo", "Hay manual"],
    enlace: INSTALACION,
  },
  // ── Qué incluye y repuestos ──
  {
    pregunta: "¿Qué incluye?",
    respuesta:
      "Viene todo lo necesario.\n1. La compuerta de acero con su funda de neopreno.\n2. La tira de hule para el contorno.\n3. Plastilina para las esquinas.\n4. Una llave para girar los tornillos.\n5. Su instructivo.",
    frases: ["Qué trae la caja", "Qué viene en el paquete", "Viene completa", "Incluye herramientas", "Qué piezas trae", "Qué incluye la mini compuerta"],
  },
  {
    pregunta: "¿Venden funda o tira de repuesto?",
    respuesta: "Sí, con envío incluido. La funda de repuesto cuesta {precio_funda} y la tira de hule, {precio_tira}. La funda se recomienda cambiarla cada 4 a 5 años, según el uso.",
    frases: ["Tienen refacciones", "Venden la funda sola", "Se puede comprar la funda aparte", "Repuesto de tira de hule", "Se puede cambiar la funda", "Funda nueva"],
    enlace: FUNDA,
  },
  {
    pregunta: "¿Tienen algo para la coladera?",
    respuesta: "Sí, el tapón inflable tapa la coladera o el desagüe para que el agua no se regrese por ahí. Hay de 2, 3 y 4 pulgadas y cuestan {precios_tapon}, con envío incluido.",
    frases: ["Cuánto cuesta el tapón", "Precio del tapón inflable", "El agua sale por la coladera", "Se regresa el agua por el drenaje", "Tapón para desagüe", "Algo para el registro", "Tapón inflable"],
    enlace: TAPON,
  },
  {
    pregunta: "¿Qué medida de tapón necesito?",
    respuesta: "Mida el hueco de su tubería sin la rejilla. Hay de 2 pulgadas (5 cm), 3 pulgadas (7.5 cm) y 4 pulgadas (10 cm).",
    frases: ["Medida del tapón", "De cuántas pulgadas es mi coladera", "Qué tapón le queda a mi tubo"],
    enlace: TAPON,
  },
  {
    pregunta: "¿Puedo inflar el tapón con compresor?",
    respuesta: "No, use una bomba de aire manual pequeña. Un compresor puede reventar el tapón.",
    frases: ["Con qué se infla el tapón", "Bomba para el tapón"],
  },
  {
    pregunta: "¿Puedo usar el tapón en el baño?",
    respuesta: "Sí, también en el WC, siempre y cuando esté seco.",
    frases: ["Tapón para el inodoro", "Sirve en la regadera", "Tapón para la taza"],
    enlace: TAPON,
  },
  // ── Garantía y devoluciones ──
  {
    pregunta: "¿Qué garantía tiene?",
    respuesta: "Las compuertas estándar y la Mini tienen 1 año de garantía por defectos de fabricación. La hecha a la medida tiene 30 días y el tapón inflable, 3 meses.",
    frases: ["Tiene garantía", "Cuánto dura la garantía", "Y si sale defectuosa", "Si falla qué pasa", "Garantía del tapón", "Garantía de la hecha a la medida"],
  },
  {
    pregunta: "¿Y si no me convence?",
    respuesta: "Escríbanos por WhatsApp con un resumen de lo que pasó y fotos de cómo le llegó, y un asesor revisa su caso de cambio o devolución.",
    frases: ["Puedo devolverla", "Me regresan mi dinero", "Hacen reembolso", "Si no me gusta la regreso", "Quiero devolver mi compra"],
    whatsapp: "Hola, quiero revisar la devolución de mi compuerta, ¿me pueden ayudar?",
  },
  {
    pregunta: "No me quedó, ¿la puedo cambiar?",
    respuesta: "Sí le ayudamos con el cambio de tamaño. Escríbanos por WhatsApp y un asesor le atiende.",
    frases: ["Me llegó de otro tamaño", "Quiero cambiarla por otra medida", "Pedí el tamaño equivocado", "Me equivoqué de tamaño", "Cambio de talla"],
    whatsapp: "Hola, mi compuerta no me quedó y quiero cambiarla por otro tamaño, ¿me ayudan?",
  },
  // ── Envío ──
  {
    pregunta: "¿Cuánto tarda en llegar?",
    respuesta:
      "Si su pago se confirma en la mañana, sale ese mismo día por la tarde. Si es en la noche, sale al día siguiente. Ya en camino tarda de 3 a 5 días hábiles, y en zona extendida un poco más.",
    frases: ["En cuánto tiempo llega", "Cuántos días tarda el envío", "Cuándo me llega", "Cuándo la mandan", "Sale hoy", "Tiempo de entrega"],
  },
  {
    pregunta: "¿Cuánto cuesta el envío?",
    respuesta: "Nada. El envío es gratis a todo México, también a zona extendida.",
    frases: ["Cobran el envío", "El envío tiene costo", "Envío gratis", "Cobran zona extendida", "Envían a todo México", "Hacen envíos", "Llega a mi ciudad"],
  },
  {
    pregunta: "¿Con qué paquetería envían?",
    respuesta: "Por Paquetexpress o Estafeta, según su zona. Cuando sale le mandamos el número de guía por WhatsApp para que siga su paquete.",
    frases: ["Qué paquetería usan", "Por dónde la mandan", "Mandan por Estafeta", "Mandan por DHL"],
  },
  {
    pregunta: "¿Cómo sigo mi pedido?",
    respuesta: "Cuando sale su compuerta le mandamos el número de guía por WhatsApp para que la rastree. Si ya pasó un día hábil y no lo tiene, escríbanos.",
    frases: ["Dónde está mi pedido", "Número de guía", "Rastrear mi paquete", "No me ha llegado", "Ya pagué y no llega"],
    whatsapp: "Hola, quiero saber cómo va mi pedido, ¿me pasan el número de guía?",
  },
  {
    pregunta: "¿Me la pueden mandar urgente?",
    respuesta: "Escríbanos por WhatsApp y un asesor le dice qué opciones hay para que le llegue más rápido.",
    frases: ["Envío express", "La necesito para mañana", "Llega el mismo día", "Envío rápido", "Es urgente"],
    whatsapp: "Hola, necesito mi compuerta lo antes posible, ¿qué opciones de envío rápido tienen?",
  },
  {
    pregunta: "¿Hacen envíos fuera de México?",
    respuesta:
      "Solo enviamos a domicilios dentro de México. Si tiene una dirección en México, de un familiar, de un conocido o de su paquetería, se la mandamos ahí y usted la envía a su país.",
    frases: ["Envían al extranjero", "Envíos internacionales", "Mandan a otro país", "Envían a Estados Unidos", "Llega a mi país"],
    whatsapp: "Hola, estoy fuera de México y tengo una dirección en México donde me la pueden enviar, ¿cómo le hago?",
  },
  // ── Más dudas (30-nov-2026) ──
  {
    pregunta: "¿Cuál es la diferencia entre la estándar y la Mini?",
    respuesta:
      "La estándar mide 60 cm de alto y cuesta {precio}. La Mini mide 30 cm de alto y cuesta {precio_mini}. Si el agua le sube poco, le basta la Mini. Si sube más, conviene la estándar.",
    frases: ["Qué diferencia hay entre la mini y la normal", "Cuál me conviene, la mini o la grande", "Mini o estándar", "Qué cambia entre la mini y la estándar"],
  },
  {
    pregunta: "¿Cuál me recomiendan?",
    respuesta: "Depende del ancho de su entrada y de cuánto le sube el agua. Escriba aquí cuánto mide su entrada y le digo qué tamaño le queda.",
    frases: ["Qué compuerta me recomiendas", "Cuál necesito", "Cuál compro", "Cuál es la mejor para mí", "No sé cuál elegir"],
  },
  {
    pregunta: "¿Tienen en existencia?",
    respuesta: "Los tamaños que puede elegir arriba están disponibles y salen el mismo día si el pago se confirma en la mañana. Si alguno dice Agotado, escríbanos y le decimos cuándo vuelve a haber.",
    frases: ["Hay disponibles", "Tienen stock", "Está agotada", "Cuándo vuelve a haber", "Tienen inventario", "Hay del tamaño que necesito"],
    whatsapp: "Hola, el tamaño que necesito sale agotado, ¿cuándo vuelve a haber?",
  },
  {
    pregunta: "¿La venden en tiendas como Home Depot o Coppel?",
    respuesta: "No, solo la vendemos aquí en la página, por WhatsApp y en Mercado Libre y Amazon. Así le llega directo de nosotros.",
    frases: ["La venden en Home Depot", "Está en Coppel", "La venden en Liverpool", "Está en Walmart", "En qué tiendas la venden", "Tienen distribuidores en mi ciudad"],
  },
  {
    pregunta: "¿Ustedes la fabrican?",
    respuesta: "Sí. Somos Diluvium y fabricamos las compuertas en nuestro propio taller en Sinaloa. De ahí las enviamos a todo México.",
    frases: ["Quiénes son", "Son fabricantes", "Es importada", "Es hecha en México", "De dónde viene la compuerta", "Hace cuánto existen"],
  },
  {
    pregunta: "¿Sirve para inundaciones de río o de mar?",
    respuesta: "Sí. Detiene el agua que llega a su puerta, venga de la calle, de un río o del mar, mientras el agua no rebase la altura de la compuerta.",
    frases: ["Sirve si se desborda el río", "Vivo cerca del mar", "Sirve para marea alta", "Mi calle se convierte en río", "Sirve para el agua de la calle"],
  },
  {
    pregunta: "¿Viene armada?",
    respuesta: "Sí, viene lista para instalarse. Solo coloca la plastilina la primera vez, y la compuerta queda en el marco en unos 10 minutos.",
    frases: ["Hay que armarla", "Llega lista", "Viene en piezas", "Viene completa y armada"],
  },
  {
    pregunta: "¿Cuánto tiempo la puedo dejar colocada?",
    respuesta: "El tiempo que necesite. La puede dejar colocada varios días o toda la temporada de lluvias y quitarla cuando pase.",
    frases: ["La puedo dejar puesta", "La puedo dejar puesta toda la temporada", "Cuántos días puede estar puesta", "Se daña si la dejo mucho tiempo", "La dejo puesta al sol"],
  },
  {
    pregunta: "¿Funciona por dentro de la casa?",
    respuesta: "Sí. Si su puerta abre hacia afuera, la compuerta va por dentro. Lo importante es que haya un marco firme donde haga presión.",
    frases: ["Se puede poner adentro", "Va del lado de adentro", "La pongo por dentro"],
  },
  // ── Comprar, tienda, horario y contacto ──
  {
    pregunta: "¿Dónde la compro?",
    respuesta:
      "Puede comprarla de tres formas.\n1. Aquí en la página. Elija su tamaño arriba y toque Añadir al carrito.\n2. Por WhatsApp con un asesor.\n3. En Mercado Libre o Amazon.",
    frases: ["Cómo la compro", "Cómo hago mi pedido", "Dónde la consigo", "Cómo la puedo adquirir", "Quiero comprar una", "Cómo le hago para pedirla", "Cómo compro"],
    whatsapp: "Hola, quiero comprar una compuerta por WhatsApp, ¿cómo le hago?",
  },
  {
    pregunta: "¿Están en Mercado Libre o Amazon?",
    respuesta: "Sí, también nos encuentra en Mercado Libre y Amazon. Aquí en la página la compra directo con nosotros.",
    frases: ["La venden en Amazon", "Tienen Mercado Libre", "En Amazon está más barata", "Link de Mercado Libre"],
  },
  {
    pregunta: "¿Dónde están?",
    respuesta: "Estamos en Los Mochis, Sinaloa, y de aquí enviamos gratis a todo México.",
    frases: ["Dónde se ubican", "De dónde son", "Dónde los encuentro", "Dónde queda su local", "Tienen sucursal en mi ciudad", "Tienen tiendas", "Hay sucursales"],
  },
  {
    pregunta: "¿Cuál es su dirección? ¿Tienen tienda física?",
    respuesta:
      "Nuestra oficina está en la calle José María Morelos y Pavón #254, colonia Centro, en Los Mochis, Sinaloa. No tenemos sucursales en otras ciudades. Atendemos en este horario.\nLunes a viernes de 9:00 AM a 6:00 PM\nSábado de 9:00 AM a 1:00 PM",
    frases: ["Dirección de la oficina", "Tienen tienda física", "Puedo ir a verla", "Ubicación exacta", "En qué calle están"],
  },
  {
    pregunta: "¿Puedo recogerla en su oficina?",
    respuesta: "Sí, las compuertas estándar las puede recoger en nuestra oficina de Los Mochis en este horario.\nLunes a viernes de 9:00 AM a 6:00 PM\nSábado de 9:00 AM a 1:00 PM\nEscríbanos para tenerla lista.",
    frases: ["Puedo pasar por ella", "Entrega en oficina", "Recoger en tienda", "Voy por ella"],
    whatsapp: "Hola, quiero recoger mi compuerta en su oficina, ¿cuándo puedo pasar?",
  },
  {
    pregunta: "¿Qué horario tienen?",
    respuesta: "Lunes a viernes de 9:00 AM a 6:00 PM\nSábado de 9:00 AM a 1:00 PM\nDomingo cerrado.",
    frases: ["A qué hora abren", "A qué hora cierran", "Abren los sábados", "Trabajan en domingo", "Horario de atención"],
  },
  {
    pregunta: "¿Me dan factura?",
    respuesta: "Sí. Mándenos su constancia de situación fiscal por WhatsApp o a contacto@diluvium.com.mx y le enviamos su factura.",
    frases: ["Facturan", "Puedo pedir factura", "Necesito factura", "Datos para facturar", "Emiten CFDI"],
    whatsapp: "Hola, quiero la factura de mi compra, ¿les mando mi constancia de situación fiscal?",
  },
  {
    pregunta: "¿Cómo cambio o cancelo mi pedido?",
    respuesta:
      "Escríbanos lo antes posible, de preferencia antes de que se envíe. Si se cancela a tiempo, le devolvemos todo. Si ya salió, el reembolso se hace cuando la compuerta regresa a nuestro almacén.",
    frases: ["Quiero cancelar", "Me equivoqué en mi pedido", "Puedo modificar mi orden", "Cancelar compra"],
    whatsapp: "Hola, quiero cambiar o cancelar mi pedido, ¿me pueden ayudar?",
  },
  {
    pregunta: "¿Cómo los contacto?",
    respuesta: "Por WhatsApp o llamada al 668 241 9579, o al correo contacto@diluvium.com.mx.",
    frases: ["Cuál es su teléfono", "Número de WhatsApp", "Correo de contacto", "Puedo llamarles", "Cómo me comunico con ustedes"],
    whatsapp: "Hola, quiero hablar con alguien de Diluvium, ¿me pueden atender?",
  },
  {
    pregunta: "¿Puedo hablar con una persona?",
    respuesta: "Claro. Escríbanos por WhatsApp y un asesor le atiende.",
    frases: ["Eres un bot", "Quiero hablar con un asesor", "Quiero hablar con alguien", "Me atiende una persona", "Quiero un humano", "Hablar con un vendedor", "Esto es automático"],
    whatsapp: "Hola, quiero hablar con un asesor, ¿me pueden atender?",
  },
  {
    pregunta: "¿Tienen redes sociales?",
    respuesta: "Sí, nos encuentra como Diluvium en Facebook, Instagram, TikTok y YouTube.",
    frases: ["Tienen Facebook", "Su Instagram", "Están en TikTok", "Canal de YouTube"],
  },
  {
    pregunta: "¿Sí funciona? ¿Es confiable?",
    respuesta: "Sí. Ya protege casas y negocios en todo México. Más arriba puede ver las fotos y reseñas de clientes que ya la usan.",
    frases: ["Es real", "Qué opinan los clientes", "Tienen reseñas", "Alguien ya la probó", "Es de confianza"],
  },
  {
    pregunta: "¿Salieron en Shark Tank?",
    respuesta: "Sí, Diluvium se presentó en Shark Tank México.",
    frases: ["Estuvieron en Shark Tank", "Los vi en la tele", "Salieron en televisión"],
  },
];
