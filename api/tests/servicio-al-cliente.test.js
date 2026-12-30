/** Servicio al cliente (322 y 323): clases con láminas y audio, y actividades que se actualizan en su sitio. */
import { PGlite } from '@electric-sql/pglite';
import { pg_trgm } from '@electric-sql/pglite/contrib/pg_trgm';
import { pgcrypto } from '@electric-sql/pglite/contrib/pgcrypto';
import { unaccent } from '@electric-sql/pglite/contrib/unaccent';
import { uuid_ossp } from '@electric-sql/pglite/contrib/uuid_ossp';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { sanitizeRichText } from '../lib/aula/richtext.js';
import { cleanMigrationSql } from '../lib/sql-text.js';
import { ordenarConsigna } from '../../src/aula/entregas/consigna.js';

const raiz = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const dir = path.join(raiz, 'api', 'migrations');
const sql = (f) => cleanMigrationSql(readFileSync(path.join(dir, f), 'utf8'));
const TITULO = 'Curso de Servicio al Cliente y Comunicación con el Paciente';
const ACTIVIDADES = `SELECT a.* FROM aula_activities a JOIN aula_courses c ON c.id = a.course_id
  WHERE c.kind = 'edvanta' AND c.title = '${TITULO}' AND a.deleted_at IS NULL ORDER BY a.sort_order`;

let db;
let antes;
let ahora;
beforeAll(async () => {
  db = new PGlite({ extensions: { pg_trgm, pgcrypto, unaccent, uuid_ossp } });
  const archivos = readdirSync(dir).filter((x) => x.endsWith('.sql')).sort();
  const corte = archivos.indexOf('323_actividades_servicio_al_cliente.sql');
  for (const f of archivos.slice(0, corte)) await db.exec(sql(f));
  antes = (await db.query(ACTIVIDADES)).rows;
  await db.exec(sql(archivos[corte]));
  ahora = (await db.query(ACTIVIDADES)).rows;
}, 240_000);
afterAll(async () => { await db?.close(); });

describe('las actividades de servicio al cliente', () => {
  it('conservan id, título, rúbrica, peso y formas de entrega', () => {
    const fijo = (a) => [a.id, a.title, a.module_id, a.rubric, a.weight, a.max_points, a.status, a.allow_link, a.allow_file];
    expect(antes).toHaveLength(4);
    expect(ahora.map(fijo)).toEqual(antes.map(fijo));
  });

  it('piden un PDF y al menos un video por enlace privado, sin datos de pacientes', () => {
    for (const a of ahora) {
      const c = ordenarConsigna({ caseHtml: a.case_html, instructionsHtml: a.instructions_html, rubric: a.rubric });
      expect(c.entregas).toMatch(/Un PDF/);
      expect(c.entregas).toMatch(/video/i);
      expect(c.entregas).toMatch(/enlace privado\. No incluyas datos de pacientes/);
      expect(c.instrucciones).toMatch(/Paso a paso.*<ol>/);
      expect(c.caso).not.toBe('');
      expect(c.apoyo).toEqual([]);
      expect(a.points_to_solve.length).toBeGreaterThan(3);
    }
  });

  it('nombran los criterios y pesos de su rúbrica', () => {
    for (const a of ahora) {
      for (const k of a.rubric.criteria) expect(a.instructions_html).toContain(`(${k.weight} %)`);
      expect(a.rubric.criteria.reduce((s, k) => s + k.weight, 0)).toBe(100);
    }
  });

  it('usan solo HTML que el aula admite y un cuaderno que existe', () => {
    for (const a of ahora) {
      for (const h of [a.instructions_html, a.case_html]) expect(sanitizeRichText(h)).toBe(h);
      expect(a.materials).toHaveLength(1);
      expect(existsSync(path.join(raiz, 'public', new URL(a.materials[0].url).pathname))).toBe(true);
    }
  });

  it('se pueden aplicar otra vez y no pisan una consigna editada en el aula', async () => {
    await db.query('UPDATE aula_activities SET instructions_html = $1 WHERE id = $2', ['<p>Editada</p>', ahora[0].id]);
    await db.exec(sql('323_actividades_servicio_al_cliente.sql'));
    const { rows } = await db.query(ACTIVIDADES);
    expect(rows[0].instructions_html).toBe('<p>Editada</p>');
    expect(rows.slice(1)).toEqual(ahora.slice(1));
  });
});

it('las ocho clases quedan con láminas y con su audio', async () => {
  const { rows } = await db.query(`SELECT b.data FROM aula_lesson_blocks b JOIN aula_lessons l ON l.id = b.lesson_id
    JOIN aula_modules m ON m.id = l.module_id JOIN aula_courses c ON c.id = m.course_id
    WHERE c.kind = 'edvanta' AND c.title = '${TITULO}' AND b.type = 'experiencia' AND b.deleted_at IS NULL`);
  expect(rows).toHaveLength(8);
  for (const { data } of rows) {
    expect(data.presentaciones[0].estilo).toBe('lamina');
    expect(existsSync(path.join(raiz, 'public', data.audio.url))).toBe(true);
  }
});
