/** El plan de vuelta atrás funciona: revertir deja la base como estaba y Studio se puede reinstalar. */
import { readdirSync, readFileSync } from 'node:fs';
import { expect, it } from 'vitest';
import { cleanMigrationSql } from '../lib/sql-text.js';
import { createTestDb } from './helpers.js';

const DIR = new URL('../migrations/', import.meta.url);
const deStudio = readdirSync(DIR).filter((f) => /^\d+_aula_studio.*\.sql$/.test(f)).sort();
const leer = (f) => cleanMigrationSql(readFileSync(new URL(f, DIR), 'utf8'));
const revertir = readFileSync(new URL('../../scripts/studio-revertir.sql', import.meta.url), 'utf8');

const esquema = async (db) => JSON.stringify([
  (await db.query("SELECT table_name, column_name, data_type FROM information_schema.columns WHERE table_schema = 'public' ORDER BY 1, 2")).rows,
  (await db.query("SELECT conrelid::regclass::text t, conname, pg_get_constraintdef(oid) d FROM pg_constraint WHERE connamespace = 'public'::regnamespace ORDER BY 1, 2")).rows,
  (await db.query("SELECT indexname FROM pg_indexes WHERE schemaname = 'public' ORDER BY 1")).rows,
]);

it('revierte sin tocar el aula, y se niega si el aula ya usa bloques de Studio', async () => {
  const { pglite, db } = await createTestDb();
  const c = (await db.query("INSERT INTO aula_courses (title, kind, category) VALUES ('Prueba de reversión', 'edvanta', 'Calidad') RETURNING id")).rows[0].id;
  const m = (await db.query("INSERT INTO aula_modules (course_id, title) VALUES ($1, 'U') RETURNING id", [c])).rows[0].id;
  const l = (await db.query("INSERT INTO aula_lessons (course_id, module_id, title) VALUES ($1, $2, 'C') RETURNING id", [c, m])).rows[0].id;
  await db.query("INSERT INTO aula_lesson_blocks (lesson_id, type, data) VALUES ($1, 'documento', '{}')", [l]);
  await expect(pglite.exec(revertir)).rejects.toThrow(/bloques de Studio/);
  await pglite.exec('ROLLBACK');
  await db.query("DELETE FROM aula_lesson_blocks WHERE type = 'documento'");

  await pglite.exec("CREATE TABLE _migrations (name TEXT PRIMARY KEY, run_at TIMESTAMPTZ NOT NULL DEFAULT NOW()); INSERT INTO _migrations (name) VALUES ('316_aula_analitica.sql'), ('317_aula_studio.sql')");
  const clases = (await db.query('SELECT count(*)::int n FROM aula_lessons')).rows[0].n;
  const con = await esquema(db);
  await pglite.exec(revertir);
  expect((await db.query("SELECT count(*)::int n FROM pg_tables WHERE tablename LIKE 'aula\\_studio%'")).rows[0].n).toBe(0);
  expect((await db.query('SELECT count(*)::int n FROM aula_lessons')).rows[0].n).toBe(clases);
  expect((await db.query('SELECT name FROM _migrations')).rows).toEqual([{ name: '316_aula_analitica.sql' }]);
  expect(deStudio).toEqual([...revertir.matchAll(/'(\d+_aula_studio[^']*\.sql)'/g)].map((m) => m[1]));
  // Reinstalar deja exactamente lo mismo, y repetir una migración no falla.
  for (const f of [...deStudio, ...deStudio]) await pglite.exec(leer(f));
  expect(await esquema(db)).toBe(con);
  await pglite.close();
}, 60_000);
