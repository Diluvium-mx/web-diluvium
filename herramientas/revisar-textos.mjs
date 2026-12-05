#!/usr/bin/env node
// Revisor de textos de las versiones (npm run textos).
// Revisa los textos que se ven en la página, en las plantillas de cada versión
// (contenido/tema/*.<version>.json), contra las reglas del dueño:
//   1. Sin «:» ni «·» en textos visibles.
//   2. Siempre de «usted» (Elija, Mida, Escríbanos, su entrada), nunca de «tú».
//   3. Sin el juego de palabras «sin obras ni taladro» y sus variantes.
// Los mensajes de WhatsApp (van con la voz del cliente), enlaces, fotos, notas
// internas («fuente») y horas no cuentan.
// Uso: npm run textos            (b1, c1, d1, e1 y f1)
//      npm run textos -- b1 c1   (solo esas versiones)

import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const CARPETA = new URL('../contenido/tema/', import.meta.url).pathname;
const versiones = process.argv.slice(2).filter((a) => /^[a-z]\d$/.test(a));
const VERSIONES = versiones.length ? versiones : ['b1', 'c1', 'd1', 'e1', 'f1'];

// Campos que no se ven como texto (enlaces, fotos, ajustes, notas internas) o que
// son mensajes de WhatsApp con la voz del cliente.
const CAMPO_NO_VISIBLE =
  /^(id|tipo|x|y|number|spin|ola|group|layout|fuente|producto|fondo|poster|watermark)$|image|icon|focal|link|url|video|logo|style|sticky_bar|filter|scheme|action|message|^whatsapp_link$/;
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
// «sin obras ni taladro» y sus variantes. «Sin perforar» a secas sí se permite.
// B quedó como estaba por decisión del dueño (25-nov-2026), así que no se revisa ahí.
const RE_OBRAS = /sin\s+obras?\b|taladr\w*|ni\s+obras?\b/i;

const hallazgos = [];

for (const archivo of readdirSync(CARPETA).sort()) {
  const m = archivo.match(/\.([a-z]\d)(\.|$)/);
  if (!m || !VERSIONES.includes(m[1]) || !archivo.endsWith('.json')) continue;
  const datos = JSON.parse(readFileSync(join(CARPETA, archivo), 'utf8'));
  recorrer(datos, [], archivo);
}

function recorrer(valor, ruta, archivo) {
  if (typeof valor === 'string') return revisar(valor, ruta, archivo);
  if (!valor || typeof valor !== 'object') return;
  for (const [clave, hijo] of Object.entries(valor)) recorrer(hijo, [...ruta, clave], archivo);
}

function revisar(valor, ruta, archivo) {
  const campo = [...ruta].reverse().find((r) => !/^\d+$/.test(r)) || '';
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
  if (!archivo.includes('.b1') && RE_OBRAS.test(limpio)) problemas.push('usa «sin obras ni taladro»');
  if (problemas.length) hallazgos.push({ archivo, ruta: ruta.join('.'), valor: limpio, problemas });
}

if (!hallazgos.length) {
  console.log(`Textos en orden (${VERSIONES.join(', ')}).`);
  process.exit(0);
}

let anterior = '';
for (const h of hallazgos) {
  if (h.archivo !== anterior) console.log(`\n${h.archivo}`);
  anterior = h.archivo;
  const corto = h.valor.length > 110 ? h.valor.slice(0, 107) + '…' : h.valor;
  console.log(`  - ${h.problemas.join(', ')}\n    ${h.ruta}\n    «${corto}»`);
}
console.log(`\n${hallazgos.length} texto(s) por corregir en ${VERSIONES.join(', ')}.`);
process.exit(1);
