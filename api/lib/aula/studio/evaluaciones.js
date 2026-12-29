/**
 * Evaluaciones (quizzes) y actividades con rúbrica, desde Studio.
 *
 * Las reglas de crear, publicar y calificar son las del aula
 * (authoring.js). Allí solo entran administradores y docentes asignados;
 * aquí manda el permiso de Studio y el alcance por curso, que se
 * comprueban antes de actuar en nombre del curso. El autor que queda en la
 * bitácora es siempre la persona real.
 */
import {
  activityEditor, archiveActivity, archiveQuiz, createActivity, createQuiz, duplicateActivity, duplicateQuiz, publishActivity, publishQuiz, quizQuestions,
  readActivity, readQuiz, updateActivity, updateQuiz, validateQuizForPublish,
} from '../authoring.js';
import { audit } from '../audit.js';
import { many, one, whereBuilder } from '../db.js';
import { badRequest, id as idField, notFound, num, pageResult, paging } from '../http.js';
import { loadPolicy, round2 } from '../pedagogia-core.js';
import { problemasDePregunta, textoPlano } from '../tipos-de-pregunta.js';
import { exigir, exigirCurso } from './permisos.js';

const TABLA = { quiz: 'aula_assessments', actividad: 'aula_activities' };
const enNombreDelCurso = (actor) => ({ ...actor, role: 'admin' });
const lista = (v) => (Array.isArray(v) ? v : []);

async function cargar(db, clase, id, studio) {
  const r = await one(db, `SELECT x.id, x.course_id, x.module_id, x.title, x.status, x.weight FROM ${TABLA[clase]} x JOIN aula_courses c ON c.id = x.course_id AND c.deleted_at IS NULL WHERE x.id = $1 AND x.deleted_at IS NULL`, [id]);
  if (!r) throw notFound(clase === 'quiz' ? 'No encontramos esa evaluación.' : 'No encontramos esa actividad.');
  exigirCurso(studio, r.course_id);
  return r;
}

/** Cambiar algo publicado se ve enseguida en el aula: pide el permiso de publicar. */
function exigirEdicion(studio, r) {
  exigir(studio, 'preguntas.editar');
  if (r.status === 'publicado') exigir(studio, 'contenido.publicar');
}

export async function listarEvaluaciones(db, query, studio) {
  const p = paging(query, { defaultSize: 25, maxSize: 100 });
  const w = whereBuilder([]);
  if (studio.cursos) w.and(`e."cursoId" = ANY(${w.param(studio.cursos)}::bigint[])`);
  if (['quiz', 'actividad'].includes(query.clase)) w.and(`e.clase = ${w.param(query.clase)}`);
  if (query.estado) w.and(`e.estado = ${w.param(String(query.estado))}`); else w.and("e.estado <> 'archivado'");
  if (query.curso) w.and(`e."cursoId" = ${w.param(Number(query.curso) || 0)}`);
  if (query.q) { const x = w.param(`%${String(query.q).slice(0, 120).replace(/[\\%_]/g, '\\$&')}%`); w.and(`(e.titulo ILIKE ${x} OR e.curso ILIKE ${x})`); }
  const desde = `FROM (
      SELECT 'quiz' AS clase, a.id, a.title AS titulo, a.status AS estado, a.weight AS peso, a.course_id AS "cursoId", c.title AS curso, m.title AS unidad, a.updated_at AS "actualizadaEn", a.max_attempts AS intentos,
        (SELECT count(*)::int FROM aula_assessment_questions aq JOIN aula_questions q ON q.id = aq.question_id AND q.deleted_at IS NULL WHERE aq.assessment_id = a.id) AS preguntas, NULL::int AS criterios
      FROM aula_assessments a JOIN aula_courses c ON c.id = a.course_id AND c.deleted_at IS NULL LEFT JOIN aula_modules m ON m.id = a.module_id WHERE a.deleted_at IS NULL
      UNION ALL
      SELECT 'actividad', a.id, a.title, a.status, a.weight, a.course_id, c.title, m.title, a.updated_at, NULL, NULL, COALESCE(jsonb_array_length(CASE WHEN jsonb_typeof(a.rubric->'criteria') = 'array' THEN a.rubric->'criteria' END), 0)
      FROM aula_activities a JOIN aula_courses c ON c.id = a.course_id AND c.deleted_at IS NULL LEFT JOIN aula_modules m ON m.id = a.module_id WHERE a.deleted_at IS NULL
    ) e`;
  const { n } = await one(db, `SELECT count(*)::int AS n ${desde} ${w.sql}`, w.params);
  const filas = await many(db, `SELECT e.* ${desde} ${w.sql} ORDER BY e.curso, e.unidad NULLS LAST, e.clase DESC, e.id LIMIT ${w.param(p.size)} OFFSET ${w.param(p.offset)}`, w.params);
  return pageResult(filas.map((f) => ({ ...f, peso: f.peso === null ? null : Number(f.peso) })), n, p);
}

/** Cuánto pesan los recursos publicados del curso frente a lo que declara su política de nota. */
async function pesosDelCurso(db, courseId) {
  const { policy } = (await loadPolicy(db, courseId)) || {};
  const s = await one(db, `SELECT (SELECT COALESCE(sum(weight), 0) FROM aula_assessments WHERE course_id = $1 AND deleted_at IS NULL AND status = 'publicado') AS quizzes,
    (SELECT COALESCE(sum(weight), 0) FROM aula_activities WHERE course_id = $1 AND deleted_at IS NULL AND status = 'publicado') AS actividades`, [courseId]);
  return {
    configurada: Boolean(policy?.configured), notaMinima: policy?.passingScore ?? null,
    quizzes: { suma: round2(s.quizzes), declarado: policy?.components?.quizzes ?? 0 }, actividades: { suma: round2(s.actividades), declarado: policy?.components?.activities ?? 0 },
  };
}
const unidadesDe = (db, courseId) => many(db, 'SELECT id, title AS titulo FROM aula_modules WHERE course_id = $1 AND deleted_at IS NULL ORDER BY sort_order, id', [courseId]);

export async function obtenerEvaluacion(db, id, studio) {
  await cargar(db, 'quiz', id, studio);
  const q = await one(db, 'SELECT a.*, c.title AS curso FROM aula_assessments a JOIN aula_courses c ON c.id = a.course_id WHERE a.id = $1', [id]);
  const preguntas = await quizQuestions(db, id);
  const { n } = await one(db, "SELECT count(*)::int AS n FROM aula_attempts WHERE assessment_id = $1 AND status <> 'en_curso'", [id]);
  return {
    id: q.id, titulo: q.title, estado: q.status, cursoId: q.course_id, curso: q.curso, unidadId: q.module_id, instruccionesHtml: q.instructions_html || '', obligatoria: q.is_required,
    notaMinima: q.passing_score === null ? null : Number(q.passing_score), intentos: Number(q.max_attempts), mostrarRespuestas: q.show_answers_after_submit, peso: Number(q.weight) || 0,
    preguntas: preguntas.map((x) => ({ id: x.id, tipo: x.type, enunciado: textoPlano(x.promptHtml).slice(0, 260), puntos: x.points, problemas: problemasDePregunta(x) })),
    unidades: await unidadesDe(db, q.course_id), pesos: await pesosDelCurso(db, q.course_id), intentosEnviados: n,
  };
}

const leerCabecera = (b, parcial) => readQuiz(Object.fromEntries(Object.entries({
  title: b.titulo, moduleId: b.unidadId, instructionsHtml: b.instruccionesHtml, isRequired: b.obligatoria, passingScore: b.notaMinima, maxAttempts: b.intentos, showAnswersAfterSubmit: b.mostrarRespuestas, weight: b.peso,
}).filter(([, v]) => v !== undefined)), { partial: parcial });

/** Las preguntas de la evaluación, en orden y con su puntaje. No toca el banco. */
async function escribirPreguntas(tx, quiz, preguntas) {
  if (preguntas.length > 200) throw badRequest('Una evaluación admite como máximo 200 preguntas.', { field: 'preguntas' });
  const filas = preguntas.map((p, i) => ({ id: idField(p?.id, `preguntas.${i}`, 'La pregunta'), puntos: num(p?.puntos, `preguntas.${i}.puntos`, `Los puntos de la pregunta ${i + 1}`, { min: 0.01, max: 1000 }) }));
  const ids = filas.map((f) => f.id);
  if (new Set(ids).size !== ids.length) throw badRequest('Hay una pregunta repetida.', { field: 'preguntas' });
  const vivas = await many(tx, 'SELECT q.id FROM aula_questions q JOIN aula_question_banks b ON b.id = q.bank_id WHERE q.id = ANY($1::bigint[]) AND q.deleted_at IS NULL AND b.course_id = $2', [ids, quiz.course_id]);
  if (vivas.length !== ids.length) throw badRequest('Una de las preguntas no está en el banco de este curso. Duplícala en este curso para usarla.', { field: 'preguntas' });
  await tx.query('DELETE FROM aula_assessment_questions WHERE assessment_id = $1 AND NOT (question_id = ANY($2::bigint[]))', [quiz.id, ids]);
  for (const [i, f] of filas.entries()) {
    await tx.query('INSERT INTO aula_assessment_questions (assessment_id, question_id, sort_order, points_override) VALUES ($1, $2, $3, $4) ON CONFLICT (assessment_id, question_id) DO UPDATE SET sort_order = EXCLUDED.sort_order, points_override = EXCLUDED.points_override', [quiz.id, f.id, i, f.puntos]);
  }
}

export async function crearEvaluacion(db, body, { studio, actor, ip, now }) {
  exigir(studio, 'preguntas.editar');
  const cursoId = idField(body.cursoId, 'cursoId', 'El curso');
  exigirCurso(studio, cursoId);
  const r = await createQuiz(db, enNombreDelCurso(actor), cursoId, { ...leerCabecera(body, false), questions: undefined }, { ip, now });
  return obtenerEvaluacion(db, r.quiz.id, studio);
}

export async function guardarEvaluacion(db, id, body, { studio, actor, ip, now }) {
  await db.tx(async (tx) => {
    const quiz = await cargar(tx, 'quiz', id, studio);
    exigirEdicion(studio, quiz);
    await updateQuiz(tx, enNombreDelCurso(actor), id, leerCabecera(body, true), { ip, now });
    if (body.preguntas !== undefined) await escribirPreguntas(tx, quiz, lista(body.preguntas));
    // Publicada, no puede quedar a medias: quien la abra la recibe así.
    if (quiz.status === 'publicado') validateQuizForPublish(await quizQuestions(tx, id));
  });
  return obtenerEvaluacion(db, id, studio);
}

const ACCIONES = {
  quiz: { publicar: publishQuiz, archivar: archiveQuiz, duplicar: duplicateQuiz },
  actividad: { publicar: publishActivity, archivar: archiveActivity, duplicar: duplicateActivity },
};
export async function accionDeEvaluacion(db, clase, id, accion, body, { studio, actor, ip, now }) {
  const r = await cargar(db, clase, id, studio);
  exigir(studio, accion === 'duplicar' ? 'preguntas.editar' : 'contenido.publicar');
  const yo = enNombreDelCurso(actor);
  const hacer = ACCIONES[clase][accion];
  const out = accion === 'archivar' ? await hacer(db, yo, id, body?.motivo, { ip, now }) : await hacer(db, yo, id, { ip, now });
  await audit(db, { actor, ip, action: 'studio.evaluacion', entityType: clase, entityId: id, courseId: r.course_id, summary: `${clase === 'quiz' ? 'Evaluación' : 'Actividad'} «${r.title}»: ${accion}.` });
  return { id: accion === 'duplicar' ? (out.quiz?.id ?? out.activity?.id) : id };
}

// ── Actividades con rúbrica ─────────────────────────────────
export async function obtenerActividad(db, id, studio) {
  const r = await cargar(db, 'actividad', id, studio);
  const { activity: a } = await activityEditor(db, { role: 'admin' }, id);
  const { n } = await one(db, 'SELECT count(*)::int AS n FROM aula_submissions WHERE activity_id = $1 AND current_revision > 0', [id]);
  const { title: curso } = await one(db, 'SELECT title FROM aula_courses WHERE id = $1', [r.course_id]);
  return {
    id, titulo: a.title, estado: r.status, cursoId: r.course_id, curso, unidadId: r.module_id, consignaHtml: a.instructionsHtml, casoHtml: a.caseHtml, producto: a.expectedProduct, guiaHtml: a.teacherGuideHtml,
    texto: a.allowText, enlace: a.allowLink, archivo: a.allowFile, obligatoria: a.isRequired, peso: Number(r.weight) || 0,
    rubrica: { escala: a.rubric?.scale || '0-4', criterios: (a.rubric?.criteria || []).map((c) => ({ id: c.id, nombre: c.name, peso: Number(c.weight), niveles: (c.levels || []).map((l) => ({ nivel: l.level, nombre: l.label || '', descripcion: l.description || '' })) })) },
    unidades: await unidadesDe(db, r.course_id), pesos: await pesosDelCurso(db, r.course_id), entregas: n,
  };
}

const leerActividad = (b, parcial) => {
  const crudo = {
    title: b.titulo, moduleId: b.unidadId, instructionsHtml: b.consignaHtml, caseHtml: b.casoHtml, expectedProduct: b.producto, teacherGuideHtml: b.guiaHtml,
    allowText: b.texto, allowLink: b.enlace, allowFile: b.archivo, isRequired: b.obligatoria, weight: b.peso,
    ...(b.rubrica === undefined ? {} : {
      // Sin criterios, el docente pone la nota directa.
      gradingMethod: lista(b.rubrica?.criterios).length ? 'rubrica' : 'directa',
      rubric: { scale: b.rubrica?.escala, criteria: lista(b.rubrica?.criterios).map((c) => ({ id: c?.id, name: c?.nombre, weight: c?.peso, levels: lista(c?.niveles).map((l) => ({ level: l?.nivel, label: l?.nombre, description: l?.descripcion })) })) },
    }),
  };
  return readActivity(Object.fromEntries(Object.entries(crudo).filter(([, v]) => v !== undefined)), { partial: parcial });
};

export async function crearActividad(db, body, { studio, actor, ip }) {
  exigir(studio, 'preguntas.editar');
  const cursoId = idField(body.cursoId, 'cursoId', 'El curso');
  exigirCurso(studio, cursoId);
  const r = await createActivity(db, enNombreDelCurso(actor), cursoId, leerActividad(body, false), { ip });
  return obtenerActividad(db, r.activity.id, studio);
}

export async function guardarActividad(db, id, body, { studio, actor, ip }) {
  await db.tx(async (tx) => {
    const a = await cargar(tx, 'actividad', id, studio);
    exigirEdicion(studio, a);
    await updateActivity(tx, enNombreDelCurso(actor), id, leerActividad(body, true), { ip });
  });
  return obtenerActividad(db, id, studio);
}
