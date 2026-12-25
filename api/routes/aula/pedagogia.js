/**
 * Rutas del participante para la capa pedagógica.
 *
 * Montadas bajo /api/aula/me. Todas las operaciones exigen matrícula
 * abierta; el ID del estudiante nunca llega desde el cliente.
 */
import express from 'express';
import { id as idField, route } from '../../lib/aula/http.js';
import {
  activityForStudent, assessmentDetail, assessmentList, attemptResult, forumForStudent,
  pedagogyOverview, saveActivityDraft, saveAttempt, startAttempt, submitActivity, submitAttempt,
  createForumPost, replyForumPost,
} from '../../lib/aula/pedagogia.js';
import { exigirRevisionIncluida, revisionIncluida } from '../../lib/aula/checkout.js';
import { accesoAlCurso, exigirAccesoAlRecurso, recursoEnUnidadGratis } from '../../lib/aula/acceso-pago.js';
import {
  comentarActividad, comentariosDeActividad, compartirEntrega, dejarDeCompartir, editarDeActividad,
  grupoDeActividad, marcarUtil, ocultarEntrega, reportarEnActividad, retirarDeActividad,
} from '../../lib/aula/actividad-grupo.js';

const courseIdOf = (req) => idField(req.params.courseId, 'courseId', 'El curso');
const idOf = (req, name) => idField(req.params[name], name, 'El identificador');

// Cursos de pago (acceso-pago.js): los quizzes y foros de las unidades de
// pago piden el curso completo; los de la primera unidad, no.
const exigirQuiz = (req) => exigirAccesoAlRecurso(req.aula.db, req.aula.user.id, courseIdOf(req), 'quiz', idOf(req, 'assessmentId'));
const exigirForo = (req) => exigirAccesoAlRecurso(req.aula.db, req.aula.user.id, courseIdOf(req), 'foro', idOf(req, 'forumId'));
const exigirActividad = (req) => exigirAccesoAlRecurso(req.aula.db, req.aula.user.id, courseIdOf(req), 'actividad', idOf(req, 'activityId'));
const pagina = (v) => (Number.isInteger(Number(v)) && Number(v) > 0 ? Number(v) : 1);

export function pedagogiaRouter() {
  const router = express.Router();

  router.get('/courses/:courseId/pedagogy', route(async (req, res) => {
    res.json(await pedagogyOverview(req.aula.db, req.aula.user, courseIdOf(req), { now: req.aula.now }));
  }));

  // ── Quizzes ──────────────────────────────────────────────────────────
  router.get('/courses/:courseId/assessments', route(async (req, res) => {
    res.json(await assessmentList(req.aula.db, req.aula.user, courseIdOf(req), { now: req.aula.now }));
  }));

  router.get('/courses/:courseId/assessments/:assessmentId', route(async (req, res) => {
    await exigirQuiz(req);
    res.json(await assessmentDetail(
      req.aula.db, req.aula.user, courseIdOf(req), idOf(req, 'assessmentId'), { now: req.aula.now },
    ));
  }));

  router.post('/courses/:courseId/assessments/:assessmentId/attempts', route(async (req, res) => {
    await exigirQuiz(req);
    const result = await startAttempt(
      req.aula.db, req.aula.user, courseIdOf(req), idOf(req, 'assessmentId'), { now: req.aula.now },
    );
    res.status(result.resumed ? 200 : 201).json(result);
  }));

  router.get('/courses/:courseId/assessments/:assessmentId/attempt', route(async (req, res) => {
    const detail = await assessmentDetail(
      req.aula.db, req.aula.user, courseIdOf(req), idOf(req, 'assessmentId'), { now: req.aula.now },
    );
    res.json({ attempt: detail.openAttempt });
  }));

  router.put('/courses/:courseId/assessments/:assessmentId/attempt', route(async (req, res) => {
    await exigirQuiz(req);
    res.json(await saveAttempt(
      req.aula.db, req.aula.user, courseIdOf(req), idOf(req, 'assessmentId'), req.body?.answers,
      { now: req.aula.now },
    ));
  }));

  router.post('/courses/:courseId/assessments/:assessmentId/attempt/submit', route(async (req, res) => {
    await exigirQuiz(req);
    const result = await submitAttempt(
      req.aula.db, req.aula.user, courseIdOf(req), idOf(req, 'assessmentId'), req.body?.answers,
      { now: req.aula.now },
    );
    res.status(result.alreadySubmitted ? 200 : 201).json(result);
  }));

  router.get('/courses/:courseId/assessments/:assessmentId/attempts/:attemptId', route(async (req, res) => {
    res.json(await attemptResult(
      req.aula.db, req.aula.user, courseIdOf(req), idOf(req, 'assessmentId'), idOf(req, 'attemptId'),
      { now: req.aula.now },
    ));
  }));

  // ── Actividades ──────────────────────────────────────────────────────
  router.get('/courses/:courseId/activities/:activityId', route(async (req, res) => {
    const actividad = await activityForStudent(
      req.aula.db, req.aula.user, courseIdOf(req), idOf(req, 'activityId'), { now: req.aula.now },
    );
    // revisionIncluida: ¿la califica un docente? (certificado).
    // puedeTrabajar: ¿puede preparar su entrega y compartirla con el grupo?
    const { db, user } = req.aula;
    const [incluida, acceso] = await Promise.all([
      revisionIncluida(db, user.id, courseIdOf(req)), accesoAlCurso(db, user.id, courseIdOf(req)),
    ]);
    res.json({
      ...actividad,
      revisionIncluida: incluida,
      puedeTrabajar: incluida || acceso.completo
        || await recursoEnUnidadGratis(db, 'actividad', idOf(req, 'activityId'), courseIdOf(req)),
    });
  }));

  // Preparar la entrega (texto, enlace o PDF) no pide certificado en las
  // actividades a las que la persona tiene acceso; enviarla al docente, sí.
  router.put('/courses/:courseId/activities/:activityId/draft', route(async (req, res) => {
    if (!(await revisionIncluida(req.aula.db, req.aula.user.id, courseIdOf(req)))) await exigirActividad(req);
    res.json(await saveActivityDraft(
      req.aula.db, req.aula.user, courseIdOf(req), idOf(req, 'activityId'), req.body,
      { now: req.aula.now },
    ));
  }));

  router.post('/courses/:courseId/activities/:activityId/submissions', route(async (req, res) => {
    await exigirRevisionIncluida(req.aula.db, req.aula.user.id, courseIdOf(req));
    res.status(201).json(await submitActivity(
      req.aula.db, req.aula.user, courseIdOf(req), idOf(req, 'activityId'), req.body,
      { now: req.aula.now },
    ));
  }));

  // ── La actividad con compañeros (actividad-grupo.js) ─────────────────
  const GRUPO = '/courses/:courseId/activities/:activityId/grupo';
  const grupo = (accion) => route(async (req, res) => {
    const { db, user, now } = req.aula;
    res.json(await accion(db, user, courseIdOf(req), idOf(req, 'activityId'), req, { now }));
  });

  router.get(GRUPO, grupo((db, user, c, a, req, o) => grupoDeActividad(db, user, c, a, { ...o, pagina: pagina(req.query.pagina) })));
  router.put(`${GRUPO}/mi-entrega`, grupo((db, user, c, a, req, o) => compartirEntrega(db, user, c, a, req.body, o)));
  router.delete(`${GRUPO}/mi-entrega`, grupo((db, user, c, a, _req, o) => dejarDeCompartir(db, user, c, a, o)));
  router.put(`${GRUPO}/entregas/:entregaId/util`, grupo((db, user, c, a, req, o) => marcarUtil(
    db, user, c, a, idOf(req, 'entregaId'), req.body?.activo !== false, o,
  )));
  router.post(`${GRUPO}/entregas/:entregaId/ocultar`, grupo((db, user, c, a, req, o) => ocultarEntrega(db, user, c, a, idOf(req, 'entregaId'), o)));
  router.post(`${GRUPO}/entregas/:entregaId/reportar`, grupo((db, user, c, a, req, o) => reportarEnActividad(
    db, user, c, a, { entregaId: idOf(req, 'entregaId'), motivo: req.body?.motivo }, o,
  )));
  router.get(`${GRUPO}/comentarios`, grupo((db, user, c, a, req, o) => comentariosDeActividad(db, user, c, a, {
    ...o,
    pagina: pagina(req.query.pagina),
    entregaId: req.query.entrega ? idField(req.query.entrega, 'entrega', 'La entrega') : null,
  })));
  router.post(`${GRUPO}/comentarios`, grupo((db, user, c, a, req, o) => comentarActividad(db, user, c, a, {
    cuerpo: req.body?.cuerpo,
    padreId: req.body?.padreId ? idField(req.body.padreId, 'padreId', 'El comentario') : null,
    entregaId: req.body?.entregaId ? idField(req.body.entregaId, 'entregaId', 'La entrega') : null,
  }, o)));
  router.patch(`${GRUPO}/comentarios/:comentarioId`, grupo((db, user, c, a, req, o) => editarDeActividad(
    db, user, c, a, idOf(req, 'comentarioId'), req.body?.cuerpo, o,
  )));
  router.delete(`${GRUPO}/comentarios/:comentarioId`, grupo((db, user, c, a, req, o) => retirarDeActividad(db, user, c, a, idOf(req, 'comentarioId'), o)));
  router.post(`${GRUPO}/comentarios/:comentarioId/reportar`, grupo((db, user, c, a, req, o) => reportarEnActividad(
    db, user, c, a, { comentarioId: idOf(req, 'comentarioId'), motivo: req.body?.motivo }, o,
  )));

  // ── Foros ────────────────────────────────────────────────────────────
  router.get('/courses/:courseId/forums/:forumId', route(async (req, res) => {
    res.json(await forumForStudent(
      req.aula.db, req.aula.user, courseIdOf(req), idOf(req, 'forumId'), { now: req.aula.now },
    ));
  }));

  router.post('/courses/:courseId/forums/:forumId/posts', route(async (req, res) => {
    await exigirForo(req);
    res.status(201).json(await createForumPost(
      req.aula.db, req.aula.user, courseIdOf(req), idOf(req, 'forumId'), req.body, { now: req.aula.now },
    ));
  }));

  router.post('/courses/:courseId/forums/:forumId/posts/:postId/replies', route(async (req, res) => {
    await exigirForo(req);
    res.status(201).json(await replyForumPost(
      req.aula.db, req.aula.user, courseIdOf(req), idOf(req, 'forumId'), idOf(req, 'postId'),
      req.body, { now: req.aula.now },
    ));
  }));

  return router;
}
