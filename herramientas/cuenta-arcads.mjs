#!/usr/bin/env node
// Cuenta compartida de las generaciones gratis de Arcads (npm run arcads).
// Arcads da 100 generaciones gratis al día para todos los chats juntos. Antes de
// CADA generación, el chat de fotos aparta una aquí. Si ya van 90 en el día, el
// script dice ALTO y sale con error: ese chat no genera más hasta mañana. Así varios
// chats pueden generar al mismo tiempo sin pasarse a los créditos de pago.
// La revisión de Arcads sigue igual: después de cada generación, arcads_get_asset
// debe decir creditsCharged: 0 y usedDailyLimit: true.
//
// Uso: npm run arcads -- usar <version> <codigo>   (aparta una; p. ej. «usar c G7»)
//      npm run arcads                              (cuántas van hoy, por versión)
//
// El registro vive en docs/imagenes/cuenta-arcads.log (solo en esta Mac, fuera de git).

import { appendFileSync, existsSync, mkdirSync, readFileSync } from 'node:fs';
import { dirname } from 'node:path';

const LIMITE = 90; // de 100: deja margen por si el día de Arcads cambia a otra hora
const REGISTRO = new URL('../docs/imagenes/cuenta-arcads.log', import.meta.url).pathname;

const ahora = new Date();
const dos = (n) => String(n).padStart(2, '0');
const hoy = `${ahora.getFullYear()}-${dos(ahora.getMonth() + 1)}-${dos(ahora.getDate())}`;
const hora = `${dos(ahora.getHours())}:${dos(ahora.getMinutes())}`;

const lineasDeHoy = () =>
  existsSync(REGISTRO)
    ? readFileSync(REGISTRO, 'utf8')
        .split('\n')
        .filter((l) => l.startsWith(hoy))
    : [];
// Una apartada que llegó tarde se devuelve con otra línea «devuelta»: no cuenta.
const DEVUELTA = '\tdevuelta\t';
const apartadas = (lineas) => lineas.filter((l) => !l.includes(DEVUELTA)).length - lineas.filter((l) => l.includes(DEVUELTA)).length;

const [orden, version, ...resto] = process.argv.slice(2);

if (orden === 'usar') {
  const codigo = resto.join(' ').trim();
  if (!version || !codigo) {
    console.error('Falta la versión o el código. Ejemplo: npm run arcads -- usar c G7');
    process.exit(2);
  }
  mkdirSync(dirname(REGISTRO), { recursive: true });
  // Una sola línea con O_APPEND: dos chats que apartan a la vez no se pisan.
  appendFileSync(REGISTRO, `${hoy} ${hora}\t${version.toLowerCase()}\t${codigo}\n`);
  const van = apartadas(lineasDeHoy());
  if (van > LIMITE) {
    appendFileSync(REGISTRO, `${hoy} ${hora}${DEVUELTA}${version.toLowerCase()} ${codigo}\n`);
    console.error(`ALTO: ya se usaron las ${LIMITE} de hoy. No generes más hasta mañana y avísale al dueño.`);
    process.exit(1);
  }
  console.log(`Apartada la ${van} de ${LIMITE} de hoy (quedan ${LIMITE - van}). Ya puedes generar.`);
} else if (!orden || orden === 'ver') {
  const lineas = lineasDeHoy();
  const porVersion = {};
  for (const l of lineas) {
    const [, v = '?', resto = ''] = l.split('\t');
    const quien = v === 'devuelta' ? resto.split(' ')[0] : v;
    porVersion[quien] = (porVersion[quien] ?? 0) + (v === 'devuelta' ? -1 : 1);
  }
  const detalle = Object.entries(porVersion)
    .filter(([, n]) => n !== 0)
    .map(([v, n]) => `${v} ${n}`)
    .join(', ');
  console.log(`Hoy (${hoy}) van ${apartadas(lineas)} de ${LIMITE}${detalle ? ` (${detalle})` : ''}.`);
} else {
  console.error('Orden desconocida. Usa «npm run arcads» o «npm run arcads -- usar <version> <codigo>».');
  process.exit(2);
}
