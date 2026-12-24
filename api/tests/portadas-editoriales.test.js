/**
 * Migración 272: la portada editorial (migración 118) reemplaza al archivo
 * subido que se perdió en la mudanza del 14-dic-2026 y daba 404.
 *
 * Se corren todas las migraciones hasta la 271, se arma un curso con archivo
 * subido y portada editorial, y se comprueba que la 272 deja la editorial,
 * guarda el id del archivo y no toca los cursos que no están en su lista.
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

const dir = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'migrations');
const MIGRACION = '272_portadas_editoriales_sobre_archivos_perdidos.sql';
const sql = (f) => cleanMigrationSql(readFileSync(path.join(dir, f), 'utf8'));

let db;

async function cursoConArchivo(titulo, coverUrl) {
  const { rows: [archivo] } = await db.query(
    `INSERT INTO aula_files (storage_key, original_name, mime_type, extension, size_bytes, purpose, status)
     VALUES ($1, 'portada.jpg', 'image/jpeg', 'jpg', 1000, 'portada', 'listo') RETURNING id`,
    [`prueba/${titulo}`],
  );
  const { rows: [curso] } = await db.query(
    `INSERT INTO aula_courses (kind, title, cover_file_id, cover_url)
     VALUES ('edvanta', $1, $2, $3) RETURNING id`,
    [titulo, archivo.id, coverUrl],
  );
  return { curso: curso.id, archivo: archivo.id };
}

const portadaDe = async (id) => (await db.query('SELECT cover_file_id, cover_url FROM aula_courses WHERE id = $1', [id])).rows[0];

beforeAll(async () => {
  db = new PGlite({ extensions: { pg_trgm, pgcrypto, unaccent, uuid_ossp } });
  for (const f of readdirSync(dir).filter((x) => x.endsWith('.sql') && x < MIGRACION).sort()) {
    await db.exec(sql(f));
  }
}, 240_000);

afterAll(async () => { await db?.close(); });

describe('migración 272: portadas editoriales sobre archivos perdidos', () => {
  it('deja la portada editorial, guarda el archivo y respeta los demás cursos', async () => {
    const validaciones = await cursoConArchivo(
      'Validaciones y Calificaciones en la Industria Farmacéutica',
      '/img/cursos/portadas-2026/validaciones-calificaciones.webp',
    );
    // Sin portada editorial: su archivo sigue siendo la portada.
    const sinEditorial = await cursoConArchivo('Autocuidado de la tiroides', null);
    // Con portada editorial pero fuera de la lista.
    const otro = await cursoConArchivo('Curso de prueba con portada propia', '/img/cursos/portadas-2026/oratoria.webp');
    // Sin portada editorial, pero en la lista: queda sin portada.
    const bpm = await cursoConArchivo('Buenas Prácticas de Manufactura (BPM) en la Industria Farmacéutica', null);

    await db.exec(sql(MIGRACION));

    expect(await portadaDe(validaciones.curso)).toEqual({
      cover_file_id: null,
      cover_url: '/img/cursos/portadas-2026/validaciones-calificaciones.webp',
    });
    expect((await portadaDe(sinEditorial.curso)).cover_file_id).toBe(sinEditorial.archivo);
    expect((await portadaDe(otro.curso)).cover_file_id).toBe(otro.archivo);

    expect(await portadaDe(bpm.curso)).toEqual({ cover_file_id: null, cover_url: null });

    const { rows } = await db.query('SELECT course_id, cover_file_id FROM aula_portadas_retiradas ORDER BY course_id');
    expect(rows).toEqual([
      { course_id: validaciones.curso, cover_file_id: validaciones.archivo },
      { course_id: bpm.curso, cover_file_id: bpm.archivo },
    ]);
    // El archivo no se borra.
    expect((await db.query('SELECT 1 FROM aula_files WHERE id = $1', [validaciones.archivo])).rows).toHaveLength(1);

    // Correrla otra vez no cambia nada.
    await db.exec(sql(MIGRACION));
    expect((await db.query('SELECT count(*)::int AS n FROM aula_portadas_retiradas')).rows[0].n).toBe(2);
  });
});
