import express from 'express';
import { closedReason } from '../../lib/aula/access.js';
import { many } from '../../lib/aula/db.js';
import { applyStandingAssignments, enrollUsers } from '../../lib/aula/enrollments.js';
import { asignarEmpresaPorDominio, dominioDe } from '../../lib/aula/dominios-empresa.js';
import { AulaError, badRequest, id as idField, int, notFound, route } from '../../lib/aula/http.js';
import {
  addLessonTime, completeLesson, courseForParticipant, openLesson, reportVideo,
} from '../../lib/aula/learning.js';
import { participantResources } from '../../lib/aula/resources.js';
import { createRequest, listRequests, materialsForUser, publicRequest } from '../../lib/aula/materiales.js';
import { certificadoDelCurso, emitirCertificado } from '../../lib/aula/certificados.js';
import { iniciarPago } from '../../lib/aula/checkout.js';
import { crearPreferenciaMercadoPago } from '../../lib/pagos.js';
import { capturarOrdenPayPal, crearOrdenPayPal } from '../../lib/paypal-tienda.js';
import { clienteDe, entregaDe } from './paypal.js';
import { paisDeSolicitud } from '../../lib/precio-certificado.js';
import { resolverSlug } from '../../lib/slugs-publicos.js';
import { anotarInscripcion, sinTumbar } from '../../lib/afiliados.js';
import { enviarCorreoEmbudo } from '../../lib/aula/correos-embudo.js';

const ids = (req) => ({
  courseId: idField(req.params.courseId, 'courseId', 'El curso'),
  lessonId: req.params.lessonId ? idField(req.params.lessonId, 'lessonId', 'La clase') : null,
});

/**
 * El curso que se abre en el aula, por su dirección (/aula/curso-de-…,
 * también un nombre anterior) o por su id. Si el nombre no existe, la misma
 * respuesta que si no es tuyo: no se puede averiguar qué cursos hay.
 */
async function cursoPedido(db, ref) {
  const texto = String(ref ?? '').toLowerCase();
  if (/^\d+$/.test(texto)) return reemplazoDe(db, idField(texto, 'courseId', 'El curso'));
  const r = /^curso-[a-z0-9-]+$/.test(texto) ? await resolverSlug(db, texto) : null;
  if (r?.entidad !== 'aula') throw notFound('No encontramos este curso entre los que tienes asignados.');
  return reemplazoDe(db, r.id);
}

/**
 * Un curso archivado que se reemplazó por otro publicado con el mismo
 * título, de la misma empresa: su enlace abre el nuevo. Pasa cuando una
 * capacitación se vuelve a importar con sus archivos y la versión vieja se
 * archiva; los enlaces que ya circulan en el equipo siguen sirviendo.
 */
async function reemplazoDe(db, courseId) {
  const [nuevo] = await many(
    db,
    `SELECT n.id
       FROM aula_courses o
       JOIN aula_courses n
         ON n.id <> o.id AND n.kind = o.kind
        AND n.company_id IS NOT DISTINCT FROM o.company_id
        AND lower(btrim(n.title)) = lower(btrim(o.title))
      WHERE o.id = $1 AND (o.status = 'archivado' OR o.deleted_at IS NOT NULL)
        AND n.status = 'publicado' AND n.deleted_at IS NULL AND n.current_version_id IS NOT NULL
      ORDER BY n.published_at DESC NULLS LAST, n.id DESC
      LIMIT 1`,
    [courseId],
  );
  return nuevo ? Number(nuevo.id) : courseId;
}

/** Slug vigente de cada curso, para los enlaces de la lista. */
const SLUG_DEL_CURSO = `(SELECT ps.slug FROM public_slugs ps
   WHERE ps.entity = 'aula' AND ps.entity_id = c.id AND ps.is_current LIMIT 1)`;

export function meRouter(deps = {}) {
  const router = express.Router();

  // ── Materiales de campo de la empresa ─────────────────────────
  // Lo que el visitador se lleva a la visita, con su clasificación de canal.

  router.get('/materiales', route(async (req, res) => {
    res.json({ items: await materialsForUser(req.aula.db, req.aula.user) });
  }));

  router.get('/materiales/solicitudes', route(async (req, res) => {
    const companyId = req.aula.user.companyId;
    if (!companyId) return res.json({ items: [] });
    const rows = await listRequests(req.aula.db, { companyId });
    return res.json({ items: rows.filter((r) => r.user_id === req.aula.user.id).map(publicRequest) });
  }));

  router.post('/materiales/solicitudes', route(async (req, res) => {
    res.status(201).json(await createRequest(req.aula.db, req.aula.user, req.body));
  }));

  // ── Pago de certificados (y productos de la tienda) ───────────
  // El precio lo pone el servidor; el navegador solo manda ids.
  router.post('/checkout', route(async (req, res) => {
    const siteUrl = process.env.SITE_URL || deps.siteUrl || 'https://edvanta.co';
    const apiUrl = process.env.API_URL || siteUrl;
    const crearPreferencia = deps.crearPreferencia || crearPreferenciaMercadoPago(process.env.MP_ACCESS_TOKEN);
    // Comprar un curso exige la aceptación expresa de los términos y del
    // inicio inmediato del acceso (checkout.js, Ley 1480 arts. 47 y 50).
    const pago = await iniciarPago(req.aula.db, req.aula.user, req.body?.items, {
      crearPreferencia, siteUrl, apiUrl, volverA: req.body?.volverA, pais: paisDeSolicitud(req),
      aceptaTerminos: req.body?.aceptaTerminos === true, ip: req.ip || null, medio: req.body?.medio, visitante: req.body?.visitante,
    });
    res.status(201).json(pago);
  }));

  // ── Pago con PayPal desde la cuenta (USD) ────────────────────
  // La ficha del curso y «Tu certificado» abren PayPal en su página
  // (redirección). Es el mismo servicio de /api/aula/paypal (lib/paypal-tienda.js):
  // misma orden, mismas verificaciones y una sola entrega.
  // Sin PAYPAL_CLIENT_ID/SECRET el cliente es null y responde 503.
  const clientePayPal = clienteDe(deps);
  router.post('/paypal/orden', route(async (req, res) => {
    const orden = await crearOrdenPayPal(req.aula.db, {
      paypal: clientePayPal(), user: req.aula.user, items: req.body?.items, intento: req.body?.intento,
      volverA: req.body?.volverA, pais: paisDeSolicitud(req), aceptaTerminos: req.body?.aceptaTerminos === true,
      ip: req.aula.ip || null, siteUrl: entregaDe(deps).siteUrl, visitante: req.body?.visitante, trmFn: deps.trm || undefined, ahora: req.aula.now,
    });
    res.status(201).json({ ...orden, referencia: orden.id, total: orden.totalUsd });
  }));
  // Al volver de PayPal (?paypal=retorno&token=<orden>): captura y entrega.
  router.post('/paypal/capturar', route(async (req, res) => {
    const r = await capturarOrdenPayPal(req.aula.db, {
      paypal: clientePayPal(), ordenId: req.body?.ordenId, user: req.aula.user, entrega: entregaDe(deps),
    });
    // Forma de antes: «COMPLETED» si quedó pagado.
    res.json({ estado: r.estado === 'completada' ? 'COMPLETED' : r.estado, aprobados: r.aprobados || 0, mensaje: r.mensaje });
  }));

  // Cursos asignados al participante (sin los retirados).
  router.get('/courses', route(async (req, res) => {
    const { db, user, now } = req.aula;
    const rows = await many(
      db,
      `SELECT e.id AS enrollment_id, e.course_id, e.effective_status, e.progress_pct,
              e.lessons_done, e.lessons_required, e.assessments_passed, e.assessments_required,
              e.activities_approved, e.activities_required, e.due_at, e.starts_at,
              e.last_access_at, e.completed_at, e.course_version_id, e.assignment_id,
              c.title, c.short_description, c.cover_file_id, c.cover_url, c.kind, c.category, c.duration_minutes,
              c.status AS course_status, c.deleted_at AS course_deleted_at, c.current_version_id,
              c.available_from, c.available_until, co.name AS company_name,
              ${SLUG_DEL_CURSO} AS slug
         FROM aula_enrollments_v e
         JOIN aula_courses c ON c.id = e.course_id
         LEFT JOIN aula_companies co ON co.id = c.company_id
        WHERE e.user_id = $1 AND e.withdrawn_at IS NULL AND c.deleted_at IS NULL
          -- Un curso archivado que se reemplazó por otro en el que la persona
          -- ya está (misma empresa, mismo título) no se muestra dos veces.
          AND NOT (c.status = 'archivado' AND EXISTS (
            SELECT 1 FROM aula_enrollments e2 JOIN aula_courses n ON n.id = e2.course_id
             WHERE e2.user_id = e.user_id AND e2.withdrawn_at IS NULL AND n.id <> c.id
               AND n.status = 'publicado' AND n.deleted_at IS NULL AND n.kind = c.kind
               AND n.company_id IS NOT DISTINCT FROM c.company_id
               AND lower(btrim(n.title)) = lower(btrim(c.title))
          ))
        ORDER BY (e.effective_status IN ('completado')) ASC, e.due_at ASC NULLS LAST, e.assigned_at DESC`,
      [user.id],
    );
    res.json(rows.map((r) => {
      const closed = closedReason(r, now);
      return {
        enrollmentId: r.enrollment_id,
        courseId: r.course_id,
        // Su dirección en el aula: /aula/<slug> (sin slug, /aula/curso/<id>).
        slug: r.slug || null,
        title: r.title,
        shortDescription: r.short_description,
        coverFileId: r.cover_file_id,
        // La portada también puede venir de un enlace, como en los curados.
        coverUrl: r.cover_url,
        kind: r.kind,
        category: r.category,
        companyName: r.company_name,
        // Lo asignó su institución: el certificado va incluido y no se le
        // vende nada dentro de ese curso (docs/aula/PROFESIONALES-E-INSTITUCIONES.md).
        institucional: r.assignment_id != null,
        durationMinutes: r.duration_minutes,
        status: r.effective_status,
        progressPct: r.progress_pct,
        lessons: { done: r.lessons_done, required: r.lessons_required },
        assessments: { passed: r.assessments_passed, required: r.assessments_required },
        activities: { approved: r.activities_approved, required: r.activities_required },
        dueAt: r.due_at,
        lastAccessAt: r.last_access_at,
        completedAt: r.completed_at,
        open: !closed,
        closedMessage: closed?.message || null,
      };
    }));
  }));

  // La institución de quien estudia, para que el aula le hable como parte
  // de su equipo y no como cliente suelto. null si estudia por su cuenta.
  router.get('/institucion', route(async (req, res) => {
    const { db, user } = req.aula;
    const [fila] = await many(
      db,
      `SELECT co.id, co.name
         FROM aula_users u
         JOIN aula_companies co ON co.id = u.company_id AND co.deleted_at IS NULL
        WHERE u.id = $1`,
      [user.id],
    );
    res.json({ institucion: fila ? { id: fila.id, nombre: fila.name } : null });
  }));

  // ── Aula de un curso ──────────────────────────────────────
  router.get('/courses/:courseId', route(async (req, res) => {
    const courseId = await cursoPedido(req.aula.db, req.params.courseId);
    res.json(await courseForParticipant(req.aula.db, req.aula.user, courseId, { now: req.aula.now }));
  }));

  router.get('/courses/:courseId/resources', route(async (req, res) => {
    const { courseId } = ids(req);
    res.json(await participantResources(req.aula.db, req.aula.user, courseId, { now: req.aula.now }));
  }));

  // ── Certificado de aprobación ─────────────────────────────
  router.get('/courses/:courseId/certificate', route(async (req, res) => {
    const { courseId } = ids(req);
    res.json(await certificadoDelCurso(req.aula.db, req.aula.user, courseId, { pais: paisDeSolicitud(req), ahora: req.aula.now }));
  }));

  router.post('/courses/:courseId/certificate', route(async (req, res) => {
    const { courseId } = ids(req);
    const certificado = await emitirCertificado(req.aula.db, req.aula.user, courseId, {
      documento: req.body?.documento, now: req.aula.now,
    });
    res.status(201).json({ certificado });
  }));

  router.post('/courses/:courseId/lessons/:lessonId/open', route(async (req, res) => {
    const { courseId, lessonId } = ids(req);
    res.json(await openLesson(req.aula.db, req.aula.user, courseId, lessonId, { now: req.aula.now }));
  }));

  router.post('/courses/:courseId/lessons/:lessonId/time', route(async (req, res) => {
    const { courseId, lessonId } = ids(req);
    const seconds = int(req.body?.seconds, 'seconds', 'El tiempo', { min: 0, max: 3600 });
    res.json(await addLessonTime(req.aula.db, req.aula.user, courseId, lessonId, seconds, { now: req.aula.now }));
  }));

  router.post('/courses/:courseId/lessons/:lessonId/video', route(async (req, res) => {
    const { courseId, lessonId } = ids(req);
    res.json(await reportVideo(req.aula.db, req.aula.user, courseId, lessonId, req.body, { now: req.aula.now }));
  }));

  router.post('/courses/:courseId/lessons/:lessonId/complete', route(async (req, res) => {
    const { courseId, lessonId } = ids(req);
    res.json(await completeLesson(req.aula.db, req.aula.user, courseId, lessonId, { now: req.aula.now }));
  }));

  // ── Apuntes de la clase ───────────────────────────────────
  //
  // Privados. Se buscan y se guardan siempre a través de la matrícula
  // de quien pregunta, así que nadie puede leer ni pisar los de otro
  // cambiando el identificador en la dirección.

  const matriculaDe = async (db, userId, courseId) => {
    const [fila] = await many(
      db,
      `SELECT id FROM aula_enrollments
        WHERE user_id = $1 AND course_id = $2 AND withdrawn_at IS NULL
        LIMIT 1`,
      [userId, courseId],
    );
    if (!fila) throw notFound('No encontramos este curso entre los que tienes asignados.');
    return fila.id;
  };

  router.get('/courses/:courseId/lessons/:lessonId/note', route(async (req, res) => {
    const { db, user } = req.aula;
    const { courseId, lessonId } = ids(req);
    const enrollmentId = await matriculaDe(db, user.id, courseId);
    const [nota] = await many(
      db,
      `SELECT body, video_second, updated_at FROM aula_notes
        WHERE enrollment_id = $1 AND lesson_id = $2`,
      [enrollmentId, lessonId],
    );
    res.json({
      body: nota?.body || '',
      videoSecond: nota?.video_second ?? null,
      updatedAt: nota?.updated_at || null,
    });
  }));

  router.put('/courses/:courseId/lessons/:lessonId/note', route(async (req, res) => {
    const { db, user } = req.aula;
    const { courseId, lessonId } = ids(req);
    const enrollmentId = await matriculaDe(db, user.id, courseId);

    const cuerpo = typeof req.body?.body === 'string' ? req.body.body : '';
    if (cuerpo.length > 20000) {
      throw badRequest('El apunte es demasiado largo. Resume o divídelo en varias clases.');
    }
    const segundo = Number.isFinite(Number(req.body?.videoSecond))
      ? Math.max(0, Math.round(Number(req.body.videoSecond)))
      : null;

    // Vaciar el apunte lo borra: guardar una fila en blanco solo ensucia.
    if (!cuerpo.trim()) {
      await db.query(
        'DELETE FROM aula_notes WHERE enrollment_id = $1 AND lesson_id = $2',
        [enrollmentId, lessonId],
      );
      return res.json({ body: '', videoSecond: null, updatedAt: null });
    }

    const [nota] = await many(
      db,
      `INSERT INTO aula_notes (enrollment_id, lesson_id, body, video_second)
       VALUES ($1, $2, $3, $4)
       ON CONFLICT (enrollment_id, lesson_id) DO UPDATE
          SET body = EXCLUDED.body,
              video_second = EXCLUDED.video_second,
              updated_at = NOW()
       RETURNING body, video_second, updated_at`,
      [enrollmentId, lessonId, cuerpo, segundo],
    );
    return res.json({
      body: nota.body,
      videoSecond: nota.video_second,
      updatedAt: nota.updated_at,
    });
  }));

  // ── Catálogo abierto de Edvanta ───────────────────────────
  //
  // Hasta aquí un participante solo veía lo que le asignaran: el aula se
  // diseñó para formación de empresas. Los cursos propios de Edvanta son
  // otra cosa — están para que cualquiera los tome — así que se listan
  // aparte y la persona se matricula sola.
  //
  // El filtro kind = 'edvanta' es la frontera que importa: un curso de
  // empresa pertenece a su empresa y NO puede asomarse aquí.

  const CATALOGO = `
    FROM aula_courses c
   WHERE c.kind = 'edvanta'
     AND c.status = 'publicado'
     AND c.deleted_at IS NULL
     AND c.current_version_id IS NOT NULL
     AND (c.available_from IS NULL OR c.available_from <= $2)
     AND (c.available_until IS NULL OR c.available_until > $2)
     AND NOT EXISTS (
       SELECT 1 FROM aula_enrollments e
        WHERE e.course_id = c.id AND e.user_id = $1 AND e.withdrawn_at IS NULL
     )`;

  /**
   * Un curso de empresa no está en el catálogo. Si la persona es de esa
   * empresa y el curso le corresponde (una asignación vigente de su empresa
   * o de su grupo), se inscribe y sigue. Si no, recibe 403
   * «curso_institucional» con el nombre de la empresa y sus dominios, para
   * que el aula le explique que es de uso institucional y cómo pedirlo.
   * Devuelve null si el curso no es un curso de empresa publicado.
   */
  const cursoInstitucional = async (db, user, now, courseId) => {
    const [curso] = await many(
      db,
      `SELECT c.id, c.title, c.status, c.current_version_id, c.company_id, co.name AS empresa, co.email_domains,
              ${SLUG_DEL_CURSO} AS slug
         FROM aula_courses c
         JOIN aula_companies co ON co.id = c.company_id
        WHERE c.id = $1 AND c.kind = 'empresa' AND c.deleted_at IS NULL`,
      [courseId],
    );
    if (!curso) return null;
    if (curso.status !== 'publicado' || curso.current_version_id == null) {
      // A quien es de la empresa se le dice por qué no abre; a los demás,
      // lo mismo que si el curso no existiera.
      const [yo] = await many(db, 'SELECT company_id FROM aula_users WHERE id = $1', [user.id]);
      if (yo?.company_id == null || String(yo.company_id) !== String(curso.company_id)) return null;
      throw new AulaError(403, curso.status === 'archivado' ? 'curso_no_disponible' : 'curso_sin_publicar',
        curso.status === 'archivado'
          ? `Esta capacitación de ${curso.empresa} se archivó. Busca la vigente en Mi aula.`
          : `Esta capacitación de ${curso.empresa} todavía no está publicada. Cuando la publiquen, la verás en Mi aula.`);
    }
    const listo = { courseId: curso.id, slug: curso.slug || null };
    const inscrito = async () => (await many(
      db,
      'SELECT 1 FROM aula_enrollments WHERE course_id = $1 AND user_id = $2 AND withdrawn_at IS NULL',
      [curso.id, user.id],
    )).length > 0;
    const mismaEmpresa = (companyId) => companyId != null && String(companyId) === String(curso.company_id);

    // Una sesión abierta antes de que la empresa abriera su dominio: se
    // revisa aquí, con el correo verificado, sin pedirle que salga y entre.
    await asignarEmpresaPorDominio(db, user.id, { now });
    const [yo] = await many(
      db,
      `SELECT u.email, u.role, u.company_id, u.email_verified_at, co.name AS empresa
         FROM aula_users u LEFT JOIN aula_companies co ON co.id = u.company_id
        WHERE u.id = $1`,
      [user.id],
    );
    if (mismaEmpresa(yo?.company_id)) {
      if (yo.role === 'participant') {
        await applyStandingAssignments(db, { userId: user.id, now });
        if (await inscrito()) return listo;
      } else if (yo.role === 'empresa') {
        // Quien administra la capacitación de la empresa también puede
        // tomar sus cursos, para saber qué estudia su equipo.
        await enrollUsers(db, { course: curso, userIds: [user.id], now });
        return listo;
      }
    }

    // Por qué no entra, para que el aula se lo diga a la persona.
    const dominios = curso.email_domains || [];
    const deSuDominio = dominios.includes(dominioDe(yo?.email));
    let motivo = 'sin_asignacion';
    if (yo?.company_id != null && !mismaEmpresa(yo.company_id)) motivo = 'otra_empresa';
    else if (!deSuDominio && !mismaEmpresa(yo?.company_id)) motivo = 'otro_correo';
    else if (!['participant', 'empresa'].includes(yo?.role)) motivo = 'rol';
    else if (!yo?.email_verified_at && !mismaEmpresa(yo?.company_id)) motivo = 'sin_verificar';
    throw new AulaError(403, 'curso_institucional', 'Este curso es de uso institucional.', {
      empresa: curso.empresa,
      dominios,
      cuenta: yo?.email || user.email,
      motivo,
      ...(motivo === 'otra_empresa' ? { otraEmpresa: yo.empresa } : {}),
    });
  };

  /**
   * Inscribe a la persona en un curso del catálogo abierto, con la misma
   * condición que el listado. Se usa tanto por id como por la dirección
   * descriptiva del aula, para que abrir un enlace compartido no obligue
   * a pasar por una pantalla de inscripción.
   */
  const inscribirEnCatalogo = async (db, user, now, courseId, visitante = null) => {
    const [curso] = await many(
      db,
      `SELECT c.id, c.title, c.current_version_id, ${SLUG_DEL_CURSO} AS slug ${CATALOGO} AND c.id = $3`,
      [user.id, now, courseId],
    );
    if (!curso) {
      const institucional = await cursoInstitucional(db, user, now, courseId);
      if (institucional) return institucional;
      throw notFound('Este curso ya no está disponible para inscribirse.');
    }
    await enrollUsers(db, { course: curso, userIds: [user.id], now });
    // ¿Llegó por un enlace de afiliado? (lib/afiliados.js)
    if (visitante) await sinTumbar('No se anotó la inscripción', () => anotarInscripcion(db, { visitante, userId: user.id, courseId: curso.id }, now));
    // Correo de inscripción (una vez por curso). La bienvenida con las dos
    // opciones —WhatsApp o certificado— sale al día siguiente (embudo-programado).
    const siteUrl = String(process.env.SITE_URL || deps.siteUrl || 'https://edvanta.co').replace(/\/+$/, '');
    await enviarCorreoEmbudo(db, deps.mailer, {
      correo: user.email,
      plantilla: 'inscripcion-curso',
      clave: String(curso.id),
      datos: { nombre: user.firstName, curso: curso.title, cursoUrl: `${siteUrl}/aula/${curso.slug || `curso/${curso.id}`}`, siteUrl },
    });
    return { courseId: curso.id, slug: curso.slug || null };
  };

  router.get('/catalog', route(async (req, res) => {
    const { db, user, now } = req.aula;
    const rows = await many(
      db,
      `SELECT c.id, c.title, c.short_description, c.cover_file_id, c.cover_url,
              c.category, c.level, c.duration_minutes, c.author_name,
              (SELECT COUNT(*)::int FROM aula_lessons l
                WHERE l.course_id = c.id AND l.deleted_at IS NULL) AS lessons,
              ${SLUG_DEL_CURSO} AS slug
       ${CATALOGO}
       ORDER BY c.published_at DESC NULLS LAST, c.title ASC`,
      [user.id, now],
    );
    res.json(rows.map((r) => ({
      courseId: r.id,
      slug: r.slug || null,
      title: r.title,
      shortDescription: r.short_description || '',
      coverFileId: r.cover_file_id,
      coverUrl: r.cover_url,
      category: r.category,
      level: r.level,
      durationMinutes: r.duration_minutes,
      authorName: r.author_name,
      lessons: r.lessons,
    })));
  }));

  router.post('/catalog/:courseId/enroll', route(async (req, res) => {
    const { db, user, now } = req.aula;
    const { courseId } = ids(req);
    const inscripcion = await inscribirEnCatalogo(db, user, now, await reemplazoDe(db, courseId), req.body?.visitante);
    res.status(201).json({ ok: true, ...inscripcion });
  }));

  // Abrir un enlace /aula/curso-de-… no debe terminar en una pantalla de
  // inscripción: se inscribe y se continúa. La condición es la misma del
  // catálogo; un curso de empresa o retirado sigue dando 404.
  router.post('/catalog/slug/:slug/enroll', route(async (req, res) => {
    const { db, user, now } = req.aula;
    const slug = String(req.params.slug || '').toLowerCase();
    const resuelto = /^curso-[a-z0-9-]+$/.test(slug) ? await resolverSlug(db, slug) : null;
    if (resuelto?.entidad !== 'aula') {
      throw notFound('No encontramos este curso entre los disponibles.');
    }
    const inscripcion = await inscribirEnCatalogo(db, user, now, await reemplazoDe(db, resuelto.id), req.body?.visitante);
    res.status(201).json({ ok: true, ...inscripcion });
  }));

  return router;
}
