/**
 * La clase con podcast en el curso vigente de LIRATIDA® (migración 315): entra
 * de primera, es opcional, llega a quien ya estaba inscrito y nadie pierde
 * su avance.
 */
import { afterAll, beforeAll, expect, it } from 'vitest';
import { mkdtemp, readFile, rm, stat, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { seedUser, startTestApp } from './helpers.js';
import { DIR_PAQUETES, sembrarPaquetes } from '../lib/aula/paquetes-sembrados.js';
import { republicarAprobadas } from '../lib/aula/publicaciones.js';

const TITULO = 'Introducción al curso: por qué la liraglutida exige un visitador bien formado';
const MIGRACION = path.join(import.meta.dirname, '..', 'migrations', '315_liratida_clase_podcast.sql');

let t;
let dir;
let paquete;

beforeAll(async () => {
  t = await startTestApp();
  dir = await mkdtemp(path.join(tmpdir(), 'liratida-'));
  paquete = JSON.parse(await readFile(path.join(DIR_PAQUETES, 'liratida-pharmarket.json'), 'utf8'));
}, 120_000);
afterAll(async () => {
  await t?.close();
  await rm(dir, { recursive: true, force: true });
});

it('entra de primera, opcional, sin quitarle el avance a nadie ni duplicarse', async () => {
  // El curso como quedó en producción con la revisión 3: sin la clase.
  const antes = structuredClone(paquete);
  antes.unidades[0].clases = antes.unidades[0].clases.filter((c) => c.title !== TITULO);
  await writeFile(path.join(dir, 'liratida-pharmarket.json'), JSON.stringify(antes));
  const [{ courseId, clases }] = await sembrarPaquetes(t.db, { dir });
  expect(clases).toBe(22);

  const { rows: [{ company_id: empresa }] } = await t.db.query('SELECT company_id FROM aula_courses WHERE id = $1', [courseId]);
  const p = await seedUser(t.db, { email: 'equipo@prueba.co', companyId: empresa });
  const cli = t.client();
  await cli.login(p.email, p.password);
  expect((await cli.post(`/me/catalog/${courseId}/enroll`, {})).status).toBeLessThan(300);
  const { rows: [primera] } = await t.db.query(
    'SELECT l.id FROM aula_lessons l JOIN aula_modules m ON m.id = l.module_id WHERE l.course_id = $1 ORDER BY m.sort_order, l.sort_order LIMIT 1', [courseId],
  );
  const { rows: [ins] } = await t.db.query('SELECT id, course_version_id FROM aula_enrollments WHERE user_id = $1 AND course_id = $2', [p.id, courseId]);
  await t.db.query('UPDATE aula_enrollments SET first_access_at = NOW(), progress_status = $2 WHERE id = $1', [ins.id, 'en_progreso']);
  await t.db.query(
    `INSERT INTO aula_lesson_progress (enrollment_id, lesson_id, course_version_id, first_opened_at, last_activity_at, status, completed_at)
     VALUES ($1, $2, $3, NOW(), NOW(), 'completado', NOW())`, [ins.id, primera.id, ins.course_version_id],
  );

  const sql = await readFile(MIGRACION, 'utf8');
  await t.db.query(sql);
  expect(await republicarAprobadas(t.db)).toHaveLength(1);
  await t.db.query(sql);
  expect(await republicarAprobadas(t.db)).toEqual([]);

  const { data } = await cli.get(`/me/courses/${courseId}`);
  const [u1, ...otras] = data.snapshot.modules;
  expect(u1.lessons.map((l) => l.title)).toEqual([TITULO, ...antes.unidades[0].clases.map((c) => c.title)]);
  expect(u1.lessons[0].isRequired).toBe(false);
  expect(otras.map((m) => m.lessons.length)).toEqual(antes.unidades.slice(1).map((x) => x.clases.length));

  // Lo hecho sigue hecho, y la clase que sigue está abierta.
  const { rows: [av] } = await t.db.query('SELECT status FROM aula_lesson_progress WHERE enrollment_id = $1 AND lesson_id = $2', [ins.id, primera.id]);
  expect(av.status).toBe('completado');
  const clase = await cli.post(`/me/courses/${courseId}/lessons/${u1.lessons[2].id}/open`, {});
  expect(clase.status).toBe(200);

  const podcast = await cli.post(`/me/courses/${courseId}/lessons/${u1.lessons[0].id}/open`, {});
  expect(podcast.status).toBe(200);
  expect(JSON.stringify(u1.lessons[0].blocks)).toContain('/audio/clases/liraglutida-visita-1/');
});

it('el paquete lleva la misma clase que la migración, y el audio existe', async () => {
  const clase = paquete.unidades[0].clases[0];
  expect(clase).toMatchObject({ title: TITULO, isRequired: false });
  const datos = (await readFile(MIGRACION, 'utf8')).split('$j$').filter((_, i) => i % 2).map((x) => JSON.parse(x));
  expect(clase.bloques.map((b) => b.data)).toEqual(datos);
  const { url } = clase.bloques[1].data.audio;
  expect((await stat(path.join(import.meta.dirname, '..', '..', 'public', url))).size).toBeGreaterThan(1_000_000);
});
