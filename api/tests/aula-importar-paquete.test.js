/**
 * Importar un curso desde un paquete (docs/aula/IMPORTAR-PAQUETE.md).
 *
 * El panel sube los archivos con propósito «contenido», revisa el paquete
 * y lo importa: un curso en borrador con sus unidades, clases y bloques,
 * y los quizzes, foros y actividades publicados. Si algo no cumple, no
 * queda nada a medias y el error dice dónde está.
 */
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { pdfBytes, seedUser, startTestApp, uploadFile } from './helpers.js';
import experiencia from '../../contenido/experiencias/liraglutida-visita-4/que-decir.mjs';

let t;
let admin;
let docente;
let a;
let d;

const rubrica = {
  scale: '0-4',
  criteria: [
    { id: 'c1', name: 'Exactitud', weight: 60, levels: [] },
    { id: 'c2', name: 'Claridad', weight: 40, levels: [] },
  ],
};

function paquete(extra = {}) {
  return {
    formato: 'edvanta-paquete-curso',
    version: 1,
    empresa: { nombre: 'Laboratorio de Prueba S.A.S.' },
    curso: {
      title: 'Entrenamiento privado de prueba',
      kind: 'empresa',
      shortDescription: 'Curso importado desde un paquete.',
      passingScore: 70,
      maxAttempts: 2,
    },
    archivos: [
      { clave: 'ficha', nombre: 'ficha.pdf' },
      { clave: 'sobrante', nombre: 'no-usado.pdf' },
    ],
    unidades: [
      {
        title: 'Unidad 1',
        description: 'La primera unidad.',
        clases: [
          {
            title: 'Clase 1',
            subtitle: 'Con experiencia y documento',
            durationMinutes: 30,
            bloques: [
              { type: 'destacado', data: { tone: 'advertencia', title: 'Uso interno', html: '<p>Material de entrenamiento.</p>' } },
              { type: 'experiencia', data: experiencia },
              { type: 'pdf', archivo: 'ficha', data: { title: 'Ficha del producto' } },
            ],
          },
          {
            title: 'Clase 2',
            bloques: [{ type: 'texto', data: { html: '<p>Texto de la clase 2.</p>' } }],
          },
        ],
        quiz: {
          title: 'Quiz de la unidad 1',
          weight: 30,
          questions: [1, 2].map((n) => ({
            promptHtml: `<p>Pregunta ${n}</p>`,
            points: 50,
            options: ['A', 'B', 'C', 'D'].map((l, i) => ({ text: `Opción ${l}${n}`, isCorrect: i === 0 })),
          })),
        },
        foros: [{
          title: 'Foro de la unidad 1',
          centralQuestion: '¿Qué le responderías al médico?',
          gradingMethod: 'directa',
          weight: 10,
        }],
        actividades: [{
          title: 'Simulación de visita',
          instructionsHtml: '<p>Graba o escribe tu visita.</p>',
          allowText: true,
          allowFile: false,
          weight: 60,
          gradingMethod: 'rubrica',
          rubric: rubrica,
        }],
      },
    ],
    calificacion: { components: { activities: 60, quizzes: 30, forums: 10 }, passingScore: 70, maxAttempts: 2 },
    ...extra,
  };
}

async function subirPdf(client, filename) {
  const up = await uploadFile(client, { purpose: 'contenido', filename, bytes: pdfBytes() });
  expect(up.done?.status).toBe(200);
  return up.id;
}

beforeAll(async () => {
  t = await startTestApp();
  admin = await seedUser(t.db, { email: 'admin@prueba.co', firstName: 'Admin', role: 'admin' });
  docente = await seedUser(t.db, { email: 'docente@prueba.co', firstName: 'Docente', role: 'docente' });
  a = t.client();
  d = t.client();
  await a.login(admin.email, admin.password);
  await d.login(docente.email, docente.password);
}, 120_000);

afterAll(async () => { await t?.close(); });

describe('importar un paquete de curso', () => {
  it('revisa el paquete y lista los archivos que pide', async () => {
    const res = await a.post('/admin/courses/importar/revisar', { paquete: paquete() });
    expect(res.status).toBe(200);
    expect(res.data).toMatchObject({ titulo: 'Entrenamiento privado de prueba', tipo: 'empresa', empresa: 'Laboratorio de Prueba S.A.S.' });
    expect(res.data.archivos).toEqual([
      { clave: 'ficha', nombre: 'ficha.pdf', usado: true, opcional: false },
      { clave: 'sobrante', nombre: 'no-usado.pdf', usado: false, opcional: false },
    ]);
  });

  it('rechaza lo que no es un paquete y los archivos que no se declararon', async () => {
    const otro = await a.post('/admin/courses/importar/revisar', { paquete: { titulo: 'x' } });
    expect(otro.status).toBe(400);
    expect(otro.data.error.message).toMatch(/no es un paquete de curso/);

    const malo = paquete();
    malo.unidades[0].clases[0].bloques[2].archivo = 'otra';
    const res = await a.post('/admin/courses/importar/revisar', { paquete: malo });
    expect(res.status).toBe(400);
    expect(res.data.error.message).toMatch(/Unidad 1, clase 1, bloque 3: el archivo «otra» no está/);
  });

  it('pide el archivo usado antes de crear nada', async () => {
    const res = await a.post('/admin/courses/importar', { paquete: paquete(), archivos: {} });
    expect(res.status).toBe(400);
    expect(res.data.error.message).toMatch(/Falta subir el archivo «ficha.pdf»/);
  });

  it('crea el curso de empresa con sus clases, archivos y recursos publicados', async () => {
    const ficha = await subirPdf(a, 'ficha.pdf');
    const res = await a.post('/admin/courses/importar', { paquete: paquete(), archivos: { ficha } });
    expect(res.status).toBe(201);
    expect(res.data.resumen).toEqual({ unidades: 1, clases: 2, bloques: 4, quizzes: 1, foros: 1, actividades: 1, archivos: 1, omitidos: 0 });

    const course = res.data.course;
    expect(course.status).toBe('borrador');
    expect(course.kind).toBe('empresa');

    const empresa = (await t.db.query('SELECT name FROM aula_companies WHERE id = $1', [course.companyId])).rows[0];
    expect(empresa.name).toBe('Laboratorio de Prueba S.A.S.');

    const bloques = (await t.db.query(
      `SELECT b.type, b.data, b.allow_download FROM aula_lesson_blocks b
         JOIN aula_lessons l ON l.id = b.lesson_id
        WHERE l.course_id = $1 ORDER BY l.sort_order, b.sort_order`,
      [course.id],
    )).rows;
    expect(bloques.map((b) => b.type)).toEqual(['destacado', 'experiencia', 'pdf', 'texto']);
    const pdf = bloques.find((b) => b.type === 'pdf');
    expect(Number(pdf.data.fileId)).toBe(Number(ficha));
    expect(pdf.allow_download).toBe(false);

    const recursos = (await t.db.query(
      `SELECT 'quiz' AS tipo, status FROM aula_assessments WHERE course_id = $1
       UNION ALL SELECT 'foro', status FROM aula_forums WHERE course_id = $1
       UNION ALL SELECT 'actividad', status FROM aula_activities WHERE course_id = $1`,
      [course.id],
    )).rows;
    expect(recursos.map((r) => `${r.tipo}:${r.status}`).sort()).toEqual(['actividad:publicado', 'foro:publicado', 'quiz:publicado']);

    const config = await a.get(`/admin/authoring/courses/${course.id}/academic-config`);
    expect(config.status).toBe(200);
    expect(config.data.configOk).toBe(true);

    const log = (await t.db.query("SELECT summary FROM aula_audit_log WHERE action = 'curso.importar' AND entity_id = $1", [String(course.id)])).rows;
    expect(log).toHaveLength(1);

    // La empresa ya existe: un segundo paquete la reutiliza en vez de duplicarla.
    const otra = await subirPdf(a, 'ficha.pdf');
    const again = await a.post('/admin/courses/importar', { paquete: paquete(), archivos: { ficha: otra } });
    expect(again.status).toBe(201);
    expect(again.data.course.companyId).toBe(course.companyId);
  });

  it('no deja nada a medias si una parte falla', async () => {
    const ficha = await subirPdf(a, 'ficha.pdf');
    const antes = (await t.db.query('SELECT count(*)::int AS n FROM aula_courses')).rows[0].n;
    const malo = paquete({ curso: { ...paquete().curso, title: 'Curso que no debe quedar' } });
    malo.unidades[0].quiz.questions[0].options.forEach((o) => { o.isCorrect = false; });
    const res = await a.post('/admin/courses/importar', { paquete: malo, archivos: { ficha } });
    expect(res.status).toBe(400);
    expect(res.data.error.message).toMatch(/^Unidad 1, quiz: La pregunta 1 debe tener exactamente una respuesta correcta/);
    const despues = (await t.db.query('SELECT count(*)::int AS n FROM aula_courses')).rows[0].n;
    expect(despues).toBe(antes);
  });

  it('solo lo usa quien administra', async () => {
    const res = await d.post('/admin/courses/importar', { paquete: paquete(), archivos: {} });
    expect(res.status).toBe(403);
  });
});

describe('archivos opcionales y reimportar sin duplicar', () => {
  const conTitulo = (title) => paquete({ curso: { ...paquete().curso, title } });

  it('un archivo opcional que no se sube deja la clase sin ese bloque', async () => {
    const p = conTitulo('Con una infografía que todavía no existe');
    p.archivos.push({ clave: 'info', nombre: 'info.png', opcional: true });
    p.unidades[0].clases[1].bloques.push({ type: 'infografia', archivo: 'info', data: { alt: 'Una infografía', caption: 'Infografía' }, allowDownload: true });

    const rev = await a.post('/admin/courses/importar/revisar', { paquete: p });
    expect(rev.status).toBe(200);
    expect(rev.data.archivos.find((x) => x.clave === 'info')).toMatchObject({ usado: true, opcional: true });

    const ficha = await subirPdf(a, 'ficha.pdf');
    const res = await a.post('/admin/courses/importar', { paquete: p, archivos: { ficha } });
    expect(res.status).toBe(201);
    expect(res.data.resumen.omitidos).toBe(1);
    const tipos = (await t.db.query(
      `SELECT b.type FROM aula_lesson_blocks b JOIN aula_lessons l ON l.id = b.lesson_id
         JOIN aula_modules m ON m.id = l.module_id WHERE m.course_id = $1 AND l.title = 'Clase 2'`,
      [res.data.course.id],
    )).rows.map((r) => r.type);
    expect(tipos).toEqual(['texto']);

    // Uno obligatorio sigue frenando la importación.
    const sinFicha = await a.post('/admin/courses/importar', { paquete: p, archivos: {} });
    expect(sinFicha.status).toBe(400);
    expect(sinFicha.data.error.message).toMatch(/Falta subir el archivo «ficha\.pdf»/);
  });

  it('al publicar la reimportación, la copia anterior se archiva y su equipo pasa a la nueva', async () => {
    const titulo = 'Capacitación que se vuelve a importar';
    const primera = await a.post('/admin/courses/importar', { paquete: conTitulo(titulo), archivos: { ficha: await subirPdf(a, 'ficha.pdf') } });
    expect(primera.status).toBe(201);
    const viejo = primera.data.course.id;
    const empresa = primera.data.course.companyId;
    const pub1 = await a.post(`/admin/courses/${viejo}/publish`, {});
    expect(pub1.status).toBe(201);
    expect(pub1.data.reemplazos).toEqual([]);
    const persona = await seedUser(t.db, { email: 'prueba.equipo@laboratorio.co', companyId: empresa });
    const c = t.client();
    await c.login(persona.email, persona.password);
    expect((await a.post('/admin/assignments', { targetType: 'empresa', targetIds: [empresa], courseIds: [viejo], dueAt: '2027-06-30T23:59:00.000Z' })).status).toBeLessThan(300);
    const enLista = async () => (await c.get('/me/courses')).data.map((x) => Number(x.courseId ?? x.id));
    expect(await enLista()).toEqual([viejo]);

    // Un curso de empresa que no salió de un paquete no reemplaza a nadie.
    const copia = await a.post(`/admin/courses/${viejo}/duplicate`, {});
    const duplicado = Number(copia.data.id ?? copia.data.course?.id);
    await t.db.query('UPDATE aula_courses SET title = $2 WHERE id = $1', [duplicado, titulo]);
    expect((await a.post(`/admin/courses/${duplicado}/publish`, {})).data.reemplazos).toEqual([]);
    await t.db.query("UPDATE aula_courses SET status = 'archivado' WHERE id = $1", [duplicado]);

    const segunda = await a.post('/admin/courses/importar', { paquete: conTitulo(titulo), archivos: { ficha: await subirPdf(a, 'ficha.pdf') } });
    const nuevo = segunda.data.course.id;
    expect(segunda.data.course.companyId).toBe(empresa);
    // En borrador no toca nada.
    expect((await t.db.query('SELECT status FROM aula_courses WHERE id = $1', [viejo])).rows[0].status).toBe('publicado');

    const pub2 = await a.post(`/admin/courses/${nuevo}/publish`, {});
    expect(pub2.status).toBe(201);
    expect(pub2.data.reemplazos).toMatchObject([{ id: viejo, title: titulo, asignaciones: 1, archivado: true }]);
    expect((await t.db.query('SELECT status FROM aula_courses WHERE id = $1', [viejo])).rows[0].status).toBe('archivado');
    const asignacion = (await t.db.query(
      "SELECT due_at FROM aula_assignments WHERE course_id = $1 AND target_type = 'empresa' AND revoked_at IS NULL", [nuevo],
    )).rows;
    expect(asignacion).toHaveLength(1);
    expect(new Date(asignacion[0].due_at).toISOString()).toBe('2027-06-30T23:59:00.000Z');
    expect(await enLista()).toEqual([nuevo]);
  });
});
