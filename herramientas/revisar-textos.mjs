#!/usr/bin/env node
// Revisor de textos de las versiones (npm run textos).
// Revisa los textos que se ven en la página, en las plantillas de cada versión
// (contenido/tema/*.<version>.json), contra las reglas del dueño:
//   1. Sin «:» ni «·» en textos visibles.
//   2. Siempre de «usted» (Elija, Mida, Escríbanos, su entrada), nunca de «tú».
//   3. Sin el juego de palabras «sin obras ni taladro» y sus variantes, ni «sin obra».
//   4. Sin «hecha en Los Mochis» ni «vista en…» (dueño, 8-dic-2026). «Los Mochis» a
//      secas se avisa sin contar como error: el dueño pide mencionarlo lo menos posible.
// También busca las reglas 3 y 4 en el código de cada versión (src/components/…),
// porque G y algunas partes de las otras traen sus textos ahí.
// Los mensajes de WhatsApp (van con la voz del cliente), enlaces, fotos, notas
// internas («fuente») y horas no cuentan.
// También revisa el blog (contenido/blog.json; docs/blog.md › Reglas de textos): las
// mismas reglas salvo el «usted», porque el blog va de «tú» (dueño, 9-dic-2026), y sin
// precios. Solo los artículos nuevos o actualizados desde el 9-dic-2026.
// Uso: npm run textos              (las versiones y el blog)
//      npm run textos -- b1 c1     (solo esas versiones)
//      npm run textos -- blog      (solo el blog)
//      npm run textos -- guias     (solo las 5 guías del regalo, contenido/guias.json, de usted)

import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const CARPETA = new URL('../contenido/tema/', import.meta.url).pathname;
const PUBLICO = new URL('../public/', import.meta.url).pathname;
const versiones = process.argv.slice(2).filter((a) => /^[a-z]\d$/.test(a));
const soloBlog = process.argv.slice(2).includes('blog');
const soloGuias = process.argv.slice(2).includes('guias');
const VERSIONES = versiones.length ? versiones : soloBlog || soloGuias ? [] : ['f1', 'a1', 'b1', 'c1', 'g1', 'h1'];
const CON_BLOG = soloBlog || (!versiones.length && !soloGuias);
const CON_GUIAS = soloGuias || (!versiones.length && !soloBlog);
const REVISADO = [...VERSIONES, ...(CON_BLOG ? ['blog'] : []), ...(CON_GUIAS ? ['guías'] : [])].join(', ');

// Campos que no se ven como texto (enlaces, fotos, ajustes, notas internas) o que
// son mensajes de WhatsApp con la voz del cliente.
const CAMPO_NO_VISIBLE =
  /^(id|tipo|x|y|number|spin|ola|group|layout|fuente|producto|fondo|poster|watermark|words)$|image|icon|focal|link|url|video|logo|style|sticky_bar|filter|scheme|action|message|^whatsapp_link$/;
const VALOR_NO_TEXTO = /^(https?:|mailto:|tel:|wa\.me|\/|#[0-9a-f]{3,8}$|shopify:|[\w-]+\.(jpe?g|png|webp|avif|svg|mp4|webm|mov)$)/i;

// Solo imperativos que no se confunden con otra cosa. Los que también son
// sustantivo o tercera persona («Prueba real», «Compra segura», «Evita que el
// agua…», «Mide 90 cm») se dejan fuera; si van de «tú» casi siempre traen «tu».
const IMPERATIVOS_TU = [
  'elige', 'escoge', 'selecciona', 'escríbenos', 'escribenos', 'pregúntanos', 'preguntanos',
  'llámanos', 'llamanos', 'contáctanos', 'contactanos', 'cuéntanos', 'cuentanos', 'mándanos',
  'mandanos', 'envíanos', 'envianos', 'déjanos', 'dejanos', 'dinos', 'danos', 'descubre', 'checa',
  'añade', 'agrega', 'obtén', 'aprovecha', 'haz', 'ven', 'pon', 'dale', 'únete', 'unete',
  'olvídate', 'olvidate', 'despreocúpate', 'despreocupate', 'mantén', 'imagina', 'calcula',
  'ingresa', 'califica', 'comparte', 'desliza', 'arrastra', 'toca',
];
const PALABRAS_TU = [
  'tú', 'tu', 'tus', 'te', 'ti', 'contigo', 'tienes', 'puedes', 'quieres', 'necesitas', 'eres',
  'estás', 'sabes', 'buscas', 'vives', 'pagas', 'recibes', 'compras', 'instalas', 'mides',
  'tuyo', 'tuya', 'tuyos', 'tuyas',
];
// Las palabras de «tú» cuentan en cualquier lugar. Los imperativos solo al
// empezar una frase («Mide su puerta»), porque a media frase suelen ser otra cosa
// («la compuerta mide 90 cm», «se coloca a presión»).
const RE_TU = new RegExp(`(?<![\\p{L}])(${PALABRAS_TU.join('|')})(?![\\p{L}])`, 'iu');
const RE_IMPERATIVO = new RegExp(
  `(?:^|[.!?¿¡\\n]\\s*|^\\s*[-•]\\s*)(${IMPERATIVOS_TU.join('|')})(?![\\p{L}])`,
  'iu'
);
// «sin obras ni taladro», «sin obra» y sus variantes. «Sin perforar» a secas sí se
// permite. Desde el 8-dic-2026 también vale en B (el dueño lo pidió para todas).
const RE_OBRAS = /sin\s+obras?\b|taladr\w*|ni\s+obras?\b/i;
// Frases que el dueño descartó el 8-dic-2026 en todas las versiones.
const RE_MOCHIS_HECHA = /hech[oa]s?\s+en\s+los\s+mochis/i;
const RE_VISTA_EN = /(?<![\p{L}])vist[oa]s?\s+en(?![\p{L}])/iu;
const RE_MOCHIS = /los\s+mochis/gi;
// «para poner», «para ponerla»… El dueño (8-dic-2026, todas las versiones) prefiere «para colocar».
// Emojis (👇, 🏆, 🤔…). El dueño (8-dic-2026, todas las versiones) pide íconos dibujados, nunca emojis.
const RE_EMOJI = /(?![©®™\u2190-\u21FF])\p{Extended_Pictographic}/u; // © ® ™ y las flechas sí se permiten
// Reglas del dueño del 8-dic-2026 (dadas en D, para todas las versiones).
// «¿Tiene una duda? Le contesta alguien del equipo de Diluvium, no un robot.» y sus variantes.
const RE_ROBOT = /no\s+un\s+robot|le\s+(contesta|atiende)\s+(una\s+persona|alguien)(\s+de(l)?\s+(equipo|verdad|carne))?/i;
// Horario corto o partido («de 9 a 6», «9 de la mañana»). Va completo y en dos renglones
// «Lunes a viernes de 9:00 AM a 6:00 PM» y «Sábado de 9:00 AM a 1:00 PM».
const RE_HORARIO_CORTO = /(?<![\d:])9\s+a\s+[61](?![\d:])|9\s+de\s+la\s+mañana|\bL\s*-\s*V\b/iu;
// La foto del equipo en la oficina ya no se usa en ninguna versión (va el empleado de unos 40 años, G21, G22 o G24).
const RE_OFICINA = /oficina\.jpg/;
// Regla del dueño del 9-dic-2026: nunca la cifra exacta de reseñas; «más de 200 reseñas».
const RE_CIFRA_RESENAS = /(?<!más de )(?<!\+)\b\d{2,4}\s+(reseñas|opiniones|calificaciones)(?!\s+más)|\{(total|n)\}\s*(reseñas|opiniones)(?!\s+más)|reseñas más de \{(total|n)\}/iu;
const RE_PARA_PONER = /(?<![\p{L}])para\s+poner(?:l[oa]s?|se)?(?![\p{L}])/iu;
// Regla del dueño del 9-dic-2026 (dada en la versión B, antes D, en B1-I6.3): toda la familia de «poner» va con «colocar».
const RE_PONER = /(?<![\p{L}])(p[oó]n(?:e|en|er|emos|go|ga|gan)?(?:l[oa]s?|se|me)?|p[oó]ngal[oa]s?|puestas?)(?![\p{L}])/iu;
const menciones = {};

const hallazgos = [];

for (const archivo of readdirSync(CARPETA).sort()) {
  const m = archivo.match(/\.([a-z]\d)(\.|$)/);
  if (!m || !VERSIONES.includes(m[1]) || !archivo.endsWith('.json')) continue;
  const datos = JSON.parse(readFileSync(join(CARPETA, archivo), 'utf8'));
  recorrer(datos, [], archivo);
}

// Las 5 guías del regalo (contenido/guias.json, 11-dic-2026): de usted, con las mismas reglas que las versiones.
if (CON_GUIAS) {
  const { guias } = JSON.parse(readFileSync(new URL('../contenido/guias.json', import.meta.url), 'utf8'));
  recorrer(guias, [], 'contenido/guias.json');
}

function recorrer(valor, ruta, archivo) {
  if (typeof valor === 'string' && RE_OFICINA.test(valor))
    hallazgos.push({ archivo, ruta: ruta.join('.'), valor, problemas: ['usa la foto oficina.jpg (va el empleado de unos 40 años)'] });
  // Un cambio de palabras no debe tocar nombres de archivos (9-dic-2026: «asi-se-pone» quedó «asi-se-coloca»
  // y la recarga del administrador se cayó para todas las versiones).
  if (typeof valor === 'string' && /^\/media\//.test(valor) && !existsSync(join(PUBLICO, valor.split(/[?#]/)[0])))
    hallazgos.push({ archivo, ruta: ruta.join('.'), valor, problemas: ['la foto o el video no existe en public (¿se cambió el nombre del archivo?)'] });
  if (typeof valor === 'string') return revisar(valor, ruta, archivo);
  if (!valor || typeof valor !== 'object') return;
  for (const [clave, hijo] of Object.entries(valor)) recorrer(hijo, [...ruta, clave], archivo);
}

function revisar(valor, ruta, archivo) {
  const campo = [...ruta].reverse().find((r) => !/^\d+$/.test(r)) || '';
  // Los mensajes de WhatsApp van con la voz del cliente (de «tú» está bien), pero sin «:» (dueño, 9-dic-2026).
  if (/message/.test(campo) && typeof valor === 'string') {
    const sinHoras = valor.replace(/\d:\d/g, '').replace(/\b(https?|mailto|tel):\S*/g, '');
    if (/:/.test(sinHoras)) hallazgos.push({ archivo, ruta: ruta.join('.'), valor, problemas: ['mensaje de WhatsApp con «:»; mejor una pregunta completa'] });
    return;
  }
  if (CAMPO_NO_VISIBLE.test(campo)) return;
  const limpio = valor.replace(/<[^>]*>/g, ' ').replace(/&nbsp;/g, ' ').trim();
  if (!limpio || !/\p{L}/u.test(limpio) || VALOR_NO_TEXTO.test(limpio)) return;

  const problemas = [];
  // «:» que no sea una hora (10:00) ni parte de un enlace.
  const sinHoras = limpio.replace(/\d:\d/g, '').replace(/\b(https?|mailto|tel):\S*/g, '');
  // Los textos alternativos de las fotos (alt) no se ven, así que «:» ahí no cuenta.
  // En «guarantees» el «·» solo separa las garantías y la página no lo muestra.
  const revisable = campo === 'guarantees' ? sinHoras.replace(/·/g, '') : sinHoras;
  if (!/alt/.test(campo) && /[:·]/.test(revisable)) problemas.push('trae «:» o «·»');
  const tu = limpio.match(RE_TU) || limpio.match(RE_IMPERATIVO);
  if (tu) problemas.push(`está de «tú» («${tu[1]}»)`);
  problemas.push(...frasesDescartadas(limpio));
  contarMochis(limpio, archivo);
  if (problemas.length) hallazgos.push({ archivo, ruta: ruta.join('.'), valor: limpio, problemas });
}

// «ponerEn»: en el código, solo el texto entre comillas o entre etiquetas (no los nombres de variables).
function frasesDescartadas(texto, ponerEn = texto) {
  const p = [];
  if (RE_OBRAS.test(texto)) p.push('usa «sin obra» o «sin obras ni taladro»');
  if (RE_MOCHIS_HECHA.test(texto)) p.push('dice «hecha en Los Mochis»');
  if (RE_VISTA_EN.test(texto)) p.push('usa «vista en…»');
  if (RE_PARA_PONER.test(texto)) p.push('dice «para poner» (mejor «para colocar»)');
  else if (RE_PONER.test(ponerEn)) p.push(`dice «${ponerEn.match(RE_PONER)[1]}»; va con «colocar» (la coloca, se coloca, colocada)`);
  if (RE_EMOJI.test(texto)) p.push('trae un emoji (mejor un ícono dibujado)');
  if (RE_ROBOT.test(texto)) p.push('frase descartada («le contesta una persona del equipo» o «…no un robot»)');
  if (RE_HORARIO_CORTO.test(texto)) p.push('horario corto; va completo en dos renglones «Lunes a viernes de 9:00 AM a 6:00 PM» y «Sábado de 9:00 AM a 1:00 PM»');
  if (RE_OFICINA.test(texto)) p.push('usa la foto oficina.jpg (va el empleado de unos 40 años)');
  if (RE_CIFRA_RESENAS.test(texto)) p.push('dice cuántas reseñas son; va «más de 200 reseñas», nunca la cifra exacta');
  return p;
}

function contarMochis(texto, archivo) {
  const v = (archivo.match(/\.([a-z]\d)(\.|$)/) || [])[1] || archivo;
  const n = (texto.match(RE_MOCHIS) || []).length;
  if (n) menciones[v] = (menciones[v] ?? 0) + n;
}

// Las mismas frases en el código de cada versión (sin contar los comentarios).
const CODIGO = { f1: 'secciones/landing', a1: 'secciones/c', b1: 'secciones/d', c1: 'secciones/e', g1: 'secciones/f', h1: 'g' };
const COMPONENTES = new URL('../src/components/', import.meta.url).pathname;
const archivosDe = (carpeta) =>
  readdirSync(carpeta).flatMap((f) => {
    const p = join(carpeta, f);
    return statSync(p).isDirectory() ? archivosDe(p) : /\.tsx?$/.test(f) ? [p] : [];
  });
for (const v of VERSIONES) {
  if (!CODIGO[v]) continue;
  for (const ruta of archivosDe(join(COMPONENTES, CODIGO[v]))) {
    const sinComentarios = readFileSync(ruta, 'utf8')
      .replace(/\/\*[\s\S]*?\*\//g, (c) => c.replace(/[^\n]/g, ' '))
      .replace(/(^|[^:])\/\/.*$/gm, '$1');
    sinComentarios.split('\n').forEach((linea, i) => {
      // «frases» son las palabras con que la gente busca una pregunta: no se ven.
      const literales = (linea.match(/"[^"]*"|'[^']*'|`[^`]*`|>[^<>{}]*</g) || [])
        .filter((l) => !/^["'`]\/?[\w./-]+\.(jpe?g|png|webp|avif|svg|mp4|webm|mov)["'`]$/i.test(l))
        .join(' ');
      const problemas = /^\s*frases:/.test(linea) ? [] : frasesDescartadas(linea, literales);
      const nombre = ruta.replace(COMPONENTES, 'src/components/');
      if (problemas.length) hallazgos.push({ archivo: nombre, ruta: `renglón ${i + 1}`, valor: linea.trim(), problemas });
      const n = (linea.match(RE_MOCHIS) || []).length;
      if (n) menciones[v] = (menciones[v] ?? 0) + n;
    });
  }
}

// --- Blog (contenido/blog.json) ---------------------------------------------------------------
// Se revisan el título, el resumen, lo de Google, los textos alternativos y el cuerpo sin
// etiquetas, parte por parte. Los 3 artículos que vinieron de Shopify se quedan como están
// (solo se revisa que sus fotos existan); cuenta todo artículo publicado desde el 9-dic-2026
// o con fecha de actualización.
const BLOG_DESDE = '2026-12-09';
const RE_PRECIO = /\$\s?\d|(?<![\p{L}\d])\d[\d,.]*\s?(pesos|mxn)(?![\p{L}])/iu;
const RE_BLOQUE = /<\/?(?:p|h[1-6]|li|ul|ol|blockquote|figure|figcaption|div|table|thead|tbody|tr|td|th|br|hr)\b[^>]*>/gi;
const ENTIDADES = { nbsp: ' ', amp: '&', quot: '"', apos: "'", lt: '<', gt: '>', laquo: '«', raquo: '»', iquest: '¿', iexcl: '¡' };
const textoPlano = (html) =>
  html
    .replace(/<[^>]*>/g, ' ')
    .replace(/&(#x?[0-9a-f]+|[a-z]+);/gi, (e, n) =>
      n[0] === '#' ? String.fromCodePoint(n[1].toLowerCase() === 'x' ? parseInt(n.slice(2), 16) : Number(n.slice(1))) : (ENTIDADES[n.toLowerCase()] ?? e))
    .replace(/\s+/g, ' ')
    .trim();
const avisosBlog = [];
if (CON_BLOG) {
  const archivo = 'contenido/blog.json';
  const { articulos } = JSON.parse(readFileSync(new URL('../contenido/blog.json', import.meta.url), 'utf8'));
  for (const a of articulos) {
    const quien = `«${a.slug}»`;
    const cuerpo = a.cuerpo ?? '';
    const imagenes = [...cuerpo.matchAll(/<img\b[^>]*>/gi)].map((m) => m[0]);
    const atributo = (tag, nombre) => (tag.match(new RegExp(`\\b${nombre}=["']([^"']*)["']`, 'i')) || [])[1];
    for (const src of [a.imagen?.src, ...imagenes.map((t) => atributo(t, 'src'))]) {
      if (src?.startsWith('/') && !src.startsWith('/api/') && !existsSync(join(PUBLICO, decodeURIComponent(src.split(/[?#]/)[0]))))
        hallazgos.push({ archivo, ruta: `${quien} foto`, valor: src, problemas: ['la foto no existe en public (¿se cambió el nombre del archivo?)'] });
    }
    if (!((a.publicado ?? '') >= BLOG_DESDE || a.actualizado)) continue;

    const textos = [
      ['titulo', a.titulo],
      ['resumen', a.resumen],
      ['seo.titulo', a.seo?.titulo],
      ['seo.descripcion', a.seo?.descripcion],
      ['imagen.alt', a.imagen?.alt],
      ...imagenes.map((t, i) => [`cuerpo, foto ${i + 1} (alt)`, atributo(t, 'alt')]),
      ...cuerpo
        .replace(/<img\b[^>]*>/gi, ' ')
        .split(RE_BLOQUE)
        .map(textoPlano)
        .filter(Boolean)
        .map((t, i) => [`cuerpo, parte ${i + 1}`, t]),
    ];
    for (const [campo, valor] of textos) {
      const esAlt = campo.endsWith('alt') || campo.endsWith('(alt)');
      if (esAlt && (a.imagen || campo !== 'imagen.alt') && !valor?.trim()) {
        hallazgos.push({ archivo, ruta: `${quien} ${campo}`, valor: '', problemas: ['foto sin texto alternativo'] });
        continue;
      }
      const limpio = textoPlano(valor ?? '');
      if (!limpio) continue;
      const problemas = [];
      const sinHoras = limpio.replace(/\d:\d/g, '').replace(/\b(https?|mailto|tel):\S*/g, '');
      if (!esAlt && /[:·]/.test(sinHoras)) problemas.push('trae «:» o «·»');
      if (RE_PRECIO.test(limpio)) problemas.push('trae un precio (mejor el enlace a la ficha)');
      problemas.push(...frasesDescartadas(limpio));
      contarMochis(limpio, 'blog');
      if (problemas.length) hallazgos.push({ archivo, ruta: `${quien} ${campo}`, valor: limpio, problemas });
    }

    // Medidas para Google (docs/blog.md § 7): avisos, no errores.
    const tituloGoogle = `${(a.seo?.titulo || a.titulo || '').trim()} – Diluvium`;
    const descripcion = (a.seo?.descripcion || a.resumen || '').replace(/\s+/g, ' ').trim();
    if (tituloGoogle.length > 60) avisosBlog.push(`${quien}: el título de Google mide ${tituloGoogle.length} (60 o menos, con « – Diluvium»)`);
    if (descripcion.length < 120 || descripcion.length > 155) avisosBlog.push(`${quien}: la descripción de Google mide ${descripcion.length} (de 120 a 155)`);
    if ((a.resumen ?? '').length > 160) avisosBlog.push(`${quien}: el resumen mide ${a.resumen.length} (160 o menos)`);
  }
}

const avisoMochis = () => {
  const lista = Object.entries(menciones).map(([v, n]) => `${v} ${n}`).join(', ');
  if (lista) console.log(`\nAviso (no es error): «Los Mochis» sale así (${lista}). El dueño pide mencionarlo lo menos posible.`);
  for (const a of avisosBlog) console.log(`Aviso del blog (no es error): ${a}`);
};

if (!hallazgos.length) {
  console.log(`Textos en orden (${REVISADO}).`);
  avisoMochis();
  process.exit(0);
}

let anterior = '';
for (const h of hallazgos) {
  if (h.archivo !== anterior) console.log(`\n${h.archivo}`);
  anterior = h.archivo;
  const corto = h.valor.length > 110 ? h.valor.slice(0, 107) + '…' : h.valor;
  console.log(`  - ${h.problemas.join(', ')}\n    ${h.ruta}\n    «${corto}»`);
}
console.log(`\n${hallazgos.length} texto(s) por corregir en ${REVISADO}.`);
avisoMochis();
process.exit(1);
