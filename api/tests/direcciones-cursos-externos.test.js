/**
 * Migración 273: cinco cursos externos estrenan una dirección bien escrita y
 * la anterior queda en el historial para redirigir.
 */
import { PGlite } from '@electric-sql/pglite';
import { pg_trgm } from '@electric-sql/pglite/contrib/pg_trgm';
import { pgcrypto } from '@electric-sql/pglite/contrib/pgcrypto';
import { unaccent } from '@electric-sql/pglite/contrib/unaccent';
import { uuid_ossp } from '@electric-sql/pglite/contrib/uuid_ossp';
import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { beforeAll, afterAll, describe, expect, it } from 'vitest';
import { cleanMigrationSql } from '../lib/sql-text.js';
import { resolverSlug } from '../lib/slugs-publicos.js';

const dir = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'migrations');
const MIGRACION = '273_direcciones_de_cinco_cursos_externos.sql';
const sql = (f) => cleanMigrationSql(readFileSync(path.join(dir, f), 'utf8'));

let db;

beforeAll(async () => {
  db = new PGlite({ extensions: { pg_trgm, pgcrypto, unaccent, uuid_ossp } });
  for (const f of readdirSync(dir).filter((x) => x.endsWith('.sql') && x < MIGRACION).sort()) {
    await db.exec(sql(f));
  }
}, 240_000);

afterAll(async () => { await db?.close(); });

const slugs = async (id) => (await db.query(
  "SELECT slug, is_current FROM public_slugs WHERE entity = 'curado' AND entity_id = $1 ORDER BY slug", [id],
)).rows;

describe('migración 273: direcciones de cinco cursos externos', () => {
  it('cambia la vigente, conserva la anterior y no toca lo que no coincide', async () => {
    await db.query(`INSERT INTO public_slugs (slug, entity, entity_id, is_current) VALUES
      ('cursos-udemy-certificate-course-in-pharmacovigilance', 'curado', 9054, FALSE),
      ('curso-de-certificate-course-in-pharmacovigilance', 'curado', 9054, TRUE),
      ('curso-de-escuela-de-salud', 'curado', 9090, TRUE),
      -- La nueva ya es de otro curso: este no cambia.
      ('curso-de-basic-course-in-drug-regulatory-affairs', 'curado', 9052, TRUE),
      ('curso-de-drug-regulatory-affairs-basico', 'curado', 9999, TRUE),
      -- La vieja ya no es la vigente: tampoco cambia.
      ('curso-de-ai-coding-mastery-2026-claude-code-and-multi-model-stack', 'curado', 9067, FALSE),
      ('curso-de-ai-coding-a-mano', 'curado', 9067, TRUE)`);

    await db.exec(sql(MIGRACION));

    expect(await slugs(9054)).toEqual([
      { slug: 'curso-de-certificate-course-in-pharmacovigilance', is_current: false },
      { slug: 'curso-de-pharmacovigilance', is_current: true },
      { slug: 'cursos-udemy-certificate-course-in-pharmacovigilance', is_current: false },
    ]);
    expect(await resolverSlug(db, 'curso-de-certificate-course-in-pharmacovigilance'))
      .toMatchObject({ vigente: 'curso-de-pharmacovigilance', esVigente: false });
    expect((await slugs(9090)).find((s) => s.is_current).slug).toBe('curso-de-fundamentos-de-salud-en-edutin');
    expect((await slugs(9052)).find((s) => s.is_current).slug).toBe('curso-de-basic-course-in-drug-regulatory-affairs');
    expect((await slugs(9067)).find((s) => s.is_current).slug).toBe('curso-de-ai-coding-a-mano');

    // Correrla otra vez no cambia nada.
    const antes = (await db.query('SELECT count(*)::int AS n FROM public_slugs')).rows[0].n;
    await db.exec(sql(MIGRACION));
    expect((await db.query('SELECT count(*)::int AS n FROM public_slugs')).rows[0].n).toBe(antes);
    expect((await slugs(9054)).filter((s) => s.is_current)).toHaveLength(1);
  });
});
