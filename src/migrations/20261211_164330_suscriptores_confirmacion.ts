import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-d1-sqlite'

// Doble confirmación del boletín (revisión de seguridad del 10-dic-2026, P5): tres columnas nuevas en «suscriptores».
// Escrita a mano: la que generó Payload volvía a crear la tabla y copiaba columnas que todavía no existían. «Suscrito»
// (activo) ahora vale «no» al crearse; eso lo pone el administrador al guardar, así que la columna no cambia.

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.run(sql`ALTER TABLE \`suscriptores\` ADD \`confirmado\` integer DEFAULT false;`)
  await db.run(sql`ALTER TABLE \`suscriptores\` ADD \`confirmado_el\` text;`)
  await db.run(sql`ALTER TABLE \`suscriptores\` ADD \`confirmacion_enviada\` text;`)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.run(sql`ALTER TABLE \`suscriptores\` DROP COLUMN \`confirmacion_enviada\`;`)
  await db.run(sql`ALTER TABLE \`suscriptores\` DROP COLUMN \`confirmado_el\`;`)
  await db.run(sql`ALTER TABLE \`suscriptores\` DROP COLUMN \`confirmado\`;`)
}
