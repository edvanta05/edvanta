/**
 * Minicasos de cierre → migración.
 *
 *   node scripts/generar-migracion-cierres.mjs            valida y escribe api/migrations/339_cierres_de_clases.sql
 *   node scripts/generar-migracion-cierres.mjs validar    solo valida
 *
 * Lee contenido/cierres/*.json (un archivo por curso):
 *   { "curso": <título exacto>, "clases": [{ unidad, titulo, tipo, situacion, pregunta }] }
 *
 * La migración busca cada clase por curso, unidad y título. Si alguien la
 * renombró en el panel, esa clase se queda con la pregunta general de
 * api/lib/aula/cierres.js. Una fila que ya exista no se toca. Reglas de
 * escritura: contenido/cierres/LEEME.md.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { leerCierres, revisarCurso } from './lib/cierres.mjs';

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DESTINO = path.join(raiz, 'api', 'migrations', '339_cierres_de_clases.sql');

const cursos = leerCierres();
const fallas = cursos.flatMap((c) => revisarCurso(c).map((f) => `${c.curso}: ${f}`));
if (fallas.length) {
  console.error(fallas.map((f) => `  ✗ ${f}`).join('\n'));
  process.exit(1);
}
const total = cursos.reduce((n, c) => n + c.clases.length, 0);
console.log(`${cursos.length} cursos · ${total} minicasos`);
if (process.argv[2] === 'validar') process.exit(0);

const q = (s) => `'${String(s).replaceAll("'", "''")}'`;
const filas = cursos.map((c) => `
-- ${c.curso}
INSERT INTO aula_cierres_de_clase (lesson_id, tipo, situacion, pregunta)
SELECT DISTINCT ON (l.id) l.id, v.tipo, v.situacion, v.pregunta
  FROM (VALUES
${c.clases.map((x) => `    (${[x.unidad, x.titulo, x.tipo, x.situacion, x.pregunta].map(q).join(', ')})`).join(',\n')}
  ) AS v(unidad, titulo, tipo, situacion, pregunta)
  JOIN aula_courses c ON c.title = ${q(c.curso)} AND c.kind = 'edvanta' AND c.deleted_at IS NULL
  JOIN aula_modules m ON m.course_id = c.id AND m.title = v.unidad AND m.deleted_at IS NULL
  JOIN aula_lessons l ON l.module_id = m.id AND l.title = v.titulo AND l.deleted_at IS NULL
ON CONFLICT (lesson_id) DO NOTHING;`);

writeFileSync(DESTINO, `-- ============================================================
--  339_cierres_de_clases.sql — Un minicaso propio para cerrar cada clase
--
--  Generado por scripts/generar-migracion-cierres.mjs a partir de
--  contenido/cierres. No editar a mano.
--
--  ${total} minicasos de ${cursos.length} cursos. Se responden en los comentarios de
--  la clase. Pedido por Karla Hernández.
-- ============================================================
${filas.join('\n')}
`);
console.log(`${path.relative(raiz, DESTINO)}: ${(readFileSync(DESTINO).length / 1e6).toFixed(2)} MB`);
