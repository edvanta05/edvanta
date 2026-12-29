/** Escuela → curso → unidad → clase: el mapa que ve Studio y sus cambios. */
import { many, one, whereBuilder } from '../db.js';
import { badRequest, forbidden, notFound, oneOf, pageResult, paging } from '../http.js';
import { audit } from '../audit.js';
import { createLesson, createModule, duplicateLesson, duplicateModule, moveLesson, readLesson, readModule, reorderLessons, reorderModules, updateModule } from '../structure.js';
import { publishCheck, publishCourse, readCourse, updateCourse } from '../courses.js';
import { horasDe } from '../certificados.js';
import { loadPolicy } from '../pedagogia-core.js';
import { exigir, exigirCurso, puede } from './permisos.js';
import { abrirClase, guardar } from './contenidos.js';
import { rutaEnAula } from '../../slugs-publicos.js';

const contiene = (q) => `%${String(q).slice(0, 120).replace(/[\\%_]/g, '\\$&')}%`;
export const SIN_ESCUELA = '(sin escuela)';

export async function listarCursos(db, query, studio) {
  const w = whereBuilder(['c.deleted_at IS NULL']);
  if (studio.cursos) w.and(`c.id = ANY(${w.param(studio.cursos)}::bigint[])`);
  if (query.tipo) w.and(`c.kind = ${w.param(String(query.tipo))}`);
  if (query.estado) w.and(`c.status = ${w.param(String(query.estado))}`);
  if (query.escuela === SIN_ESCUELA) w.and("COALESCE(btrim(c.category), '') = ''");
  else if (query.escuela) w.and(`c.category = ${w.param(String(query.escuela))}`);
  if (query.q) w.and(`c.title ILIKE ${w.param(contiene(query.q))}`);
  return many(db, `SELECT c.id, c.title AS titulo, c.category AS escuela, c.level AS nivel, c.status AS estado, c.kind AS tipo, c.duration_minutes AS minutos, c.author_name AS autor, c.certificate_price AS precio,
      co.name AS empresa, c.updated_at AS "actualizadoEn", v.version_number AS version, v.published_at AS "publicadoEn",
      (SELECT count(*)::int FROM aula_modules m WHERE m.course_id = c.id AND m.deleted_at IS NULL) AS unidades,
      (SELECT count(*)::int FROM aula_lessons l JOIN aula_modules m ON m.id = l.module_id AND m.deleted_at IS NULL WHERE l.course_id = c.id AND l.deleted_at IS NULL) AS clases,
      (SELECT count(*)::int FROM aula_studio_contenidos s WHERE s.course_id = c.id AND s.estado NOT IN ('publicado', 'archivado')) AS borradores
    FROM aula_courses c LEFT JOIN aula_companies co ON co.id = c.company_id LEFT JOIN aula_course_versions v ON v.id = c.current_version_id
    ${w.sql} ORDER BY c.category NULLS LAST, c.title LIMIT 1000`, w.params);
}

export async function arbolDeCurso(db, courseId, studio) {
  exigirCurso(studio, courseId);
  const c = await one(db, `SELECT c.id, c.title AS titulo, c.category AS escuela, c.level AS nivel, c.status AS estado, c.kind AS tipo, c.short_description AS resumen, c.objective AS objetivo,
      c.learning_outcomes AS resultados, c.prerequisites AS requisitos, c.audience AS audiencia, c.author_name AS autor, c.duration_minutes AS minutos, c.passing_score AS "notaMinima",
      c.description_html AS "descripcionHtml", c.available_from AS desde, c.available_until AS hasta, c.sequential AS "enOrden", c.max_attempts AS intentos, c.certificate_price AS precio, c.updated_at AS "actualizadoEn", co.name AS empresa,
      c.current_version_id, v.version_number AS version, v.published_at AS "publicadoEn", v.snapshot
    FROM aula_courses c LEFT JOIN aula_companies co ON co.id = c.company_id LEFT JOIN aula_course_versions v ON v.id = c.current_version_id WHERE c.id = $1 AND c.deleted_at IS NULL`, [courseId]);
  if (!c) throw notFound('No encontramos ese curso.');
  const unidades = await many(db, 'SELECT id, title AS titulo, description AS descripcion FROM aula_modules WHERE course_id = $1 AND deleted_at IS NULL ORDER BY sort_order, id', [courseId]);
  const clases = await many(db, `SELECT l.id, l.module_id, l.title AS titulo, l.duration_minutes AS minutos, l.is_required AS obligatoria, l.slug,
      (SELECT array_agg(b.type ORDER BY b.sort_order, b.id) FROM aula_lesson_blocks b WHERE b.lesson_id = l.id AND b.deleted_at IS NULL) AS bloques,
      s.id AS "contenidoId", s.estado, s.updated_at AS "editadoEn", NULLIF(s.titulo, l.title) AS "tituloBorrador"
    FROM aula_lessons l LEFT JOIN aula_studio_contenidos s ON s.lesson_id = l.id
    WHERE l.course_id = $1 AND l.deleted_at IS NULL ORDER BY l.sort_order, l.id`, [courseId]);
  const enPublicada = new Set((c.snapshot?.modules || []).flatMap((m) => m.lessons.map((l) => l.id)));
  const evaluaciones = await many(db, 'SELECT id, title AS titulo, status AS estado, module_id FROM aula_assessments WHERE course_id = $1 AND deleted_at IS NULL ORDER BY id', [courseId]);
  const docentes = await many(db, `SELECT btrim(concat_ws(' ', u.first_name, u.last_name)) AS nombre, t.role AS rol FROM aula_course_teachers t JOIN aula_users u ON u.id = t.user_id AND u.deleted_at IS NULL WHERE t.course_id = $1 ORDER BY nombre`, [courseId]);
  const { snapshot, current_version_id: vigente, ...curso } = c;
  return {
    curso: { ...curso, publicado: Boolean(vigente), ruta: await rutaEnAula(db, courseId) },
    unidades: unidades.map((u) => ({ ...u, clases: clases.filter((l) => l.module_id === u.id).map((l) => ({ ...l, bloques: l.bloques || [], publicada: enPublicada.has(l.id) })) })),
    evaluaciones, docentes,
  };
}

/** Las categorías de los cursos: cuántos hay y qué falta en cada una. */
export async function listarEscuelas(db, studio) {
  return many(db, `SELECT COALESCE(NULLIF(btrim(c.category), ''), $2) AS nombre, count(*)::int AS cursos, count(*) FILTER (WHERE c.status = 'publicado')::int AS publicados,
      count(*) FILTER (WHERE c.kind = 'empresa')::int AS "deEmpresa",
      COALESCE(sum((SELECT count(*) FROM aula_modules m WHERE m.course_id = c.id AND m.deleted_at IS NULL)), 0)::int AS unidades,
      COALESCE(sum((SELECT count(*) FROM aula_lessons l JOIN aula_modules m ON m.id = l.module_id AND m.deleted_at IS NULL WHERE l.course_id = c.id AND l.deleted_at IS NULL)), 0)::int AS clases,
      COALESCE(sum((SELECT count(*) FROM aula_studio_contenidos s WHERE s.course_id = c.id AND s.estado NOT IN ('publicado', 'archivado'))), 0)::int AS borradores
    FROM aula_courses c WHERE c.deleted_at IS NULL AND ($1::bigint[] IS NULL OR c.id = ANY($1::bigint[])) GROUP BY 1 ORDER BY (COALESCE(NULLIF(btrim(min(c.category)), ''), '') = ''), 1`, [studio.cursos, SIN_ESCUELA]);
}

function filtroDeCurso(w, query, studio) {
  if (studio.cursos) w.and(`c.id = ANY(${w.param(studio.cursos)}::bigint[])`);
  if (query.curso) w.and(`c.id = ${w.param(Number(query.curso) || 0)}`);
  if (query.escuela === SIN_ESCUELA) w.and("COALESCE(btrim(c.category), '') = ''");
  else if (query.escuela) w.and(`c.category = ${w.param(String(query.escuela))}`);
}

export async function listarUnidades(db, query, studio) {
  const p = paging(query, { defaultSize: 25, maxSize: 100 });
  const w = whereBuilder(['m.deleted_at IS NULL', 'c.deleted_at IS NULL']);
  filtroDeCurso(w, query, studio);
  if (query.q) w.and(`m.title ILIKE ${w.param(contiene(query.q))}`);
  const clases = 'SELECT 1 FROM aula_lessons l WHERE l.module_id = m.id AND l.deleted_at IS NULL';
  if (query.vacias === 'si') w.and(`NOT EXISTS (${clases})`);
  const desde = 'FROM aula_modules m JOIN aula_courses c ON c.id = m.course_id';
  const { n } = await one(db, `SELECT count(*)::int AS n ${desde} ${w.sql}`, w.params);
  const filas = await many(db, `SELECT m.id, m.title AS titulo, c.id AS "cursoId", c.title AS curso, c.category AS escuela, c.kind AS tipo, c.status AS estado,
      (SELECT count(*)::int FROM aula_modules x WHERE x.course_id = c.id AND x.deleted_at IS NULL AND (x.sort_order, x.id) <= (m.sort_order, m.id)) AS posicion,
      (SELECT count(*)::int FROM aula_lessons l WHERE l.module_id = m.id AND l.deleted_at IS NULL) AS clases,
      (SELECT COALESCE(sum(l.duration_minutes), 0)::int FROM aula_lessons l WHERE l.module_id = m.id AND l.deleted_at IS NULL) AS minutos,
      (SELECT count(*)::int FROM aula_assessments a WHERE a.module_id = m.id AND a.deleted_at IS NULL AND a.status <> 'archivado') AS evaluaciones
    ${desde} ${w.sql} ORDER BY c.title, c.id, m.sort_order, m.id LIMIT ${w.param(p.size)} OFFSET ${w.param(p.offset)}`, w.params);
  return pageResult(filas, n, p);
}

// Con borrador en Studio se mira el borrador; si no, lo que hay en el aula.
const CON_FUENTES = `(CASE WHEN s.id IS NOT NULL THEN jsonb_path_exists(s.datos, '$.bloques[*] ? (@.type == "experiencia").data.referencias[*]') OR s.datos::text ~ '\\[@[0-9]'
  ELSE EXISTS (SELECT 1 FROM aula_lesson_blocks b WHERE b.lesson_id = l.id AND b.deleted_at IS NULL AND ((b.type = 'experiencia' AND jsonb_path_exists(b.data, '$.referencias[*]')) OR (b.type = 'documento' AND b.data::text ~ '\\[@[0-9]'))) END)`;

export async function listarClases(db, query, studio) {
  const p = paging(query, { defaultSize: 25, maxSize: 100 });
  const w = whereBuilder(['l.deleted_at IS NULL', 'm.deleted_at IS NULL', 'c.deleted_at IS NULL']);
  filtroDeCurso(w, query, studio);
  if (query.q) w.and(`l.title ILIKE ${w.param(contiene(query.q))}`);
  if (query.fuentes === 'sin') w.and(`NOT ${CON_FUENTES}`);
  if (query.estado === 'sin_abrir') w.and('s.id IS NULL');
  else if (query.estado) w.and(`s.estado = ${w.param(String(query.estado))}`);
  const desde = `FROM aula_lessons l JOIN aula_modules m ON m.id = l.module_id JOIN aula_courses c ON c.id = l.course_id LEFT JOIN aula_studio_contenidos s ON s.lesson_id = l.id`;
  const { n } = await one(db, `SELECT count(*)::int AS n ${desde} ${w.sql}`, w.params);
  const filas = await many(db, `SELECT l.id, l.title AS titulo, l.duration_minutes AS minutos, m.title AS unidad, c.id AS "cursoId", c.title AS curso, c.category AS escuela,
      s.id AS "contenidoId", s.estado, COALESCE(s.updated_at, l.updated_at) AS "actualizadaEn", ${CON_FUENTES} AS "conFuentes"
    ${desde} ${w.sql} ORDER BY c.title, c.id, m.sort_order, m.id, l.sort_order, l.id LIMIT ${w.param(p.size)} OFFSET ${w.param(p.offset)}`, w.params);
  return pageResult(filas, n, p);
}

/** Qué exige hoy cada curso para dar el certificado. Sin datos de personas. */
export async function listarCertificaciones(db, query, studio) {
  const p = paging(query, { defaultSize: 25, maxSize: 100 });
  const w = whereBuilder(['c.deleted_at IS NULL', "c.status <> 'archivado'"]);
  filtroDeCurso(w, query, studio);
  if (query.tipo) w.and(`c.kind = ${w.param(String(query.tipo))}`);
  if (query.q) w.and(`c.title ILIKE ${w.param(contiene(query.q))}`);
  const { n } = await one(db, `SELECT count(*)::int AS n FROM aula_courses c ${w.sql}`, w.params);
  // La misma regla de progress.js: cuenta lo publicado que tiene peso.
  const obligatorias = (tabla) => `(SELECT count(*)::int FROM ${tabla} x WHERE x.course_id = c.id AND x.deleted_at IS NULL AND x.weight > 0 AND x.status = 'publicado')`;
  const filas = await many(db, `SELECT c.id, c.title AS titulo, c.category AS escuela, c.kind AS tipo, c.status AS estado, c.sequential AS "enOrden", c.duration_minutes AS minutos, c.certificate_price AS precio,
      (SELECT count(*)::int FROM aula_lessons l JOIN aula_modules m ON m.id = l.module_id AND m.deleted_at IS NULL WHERE l.course_id = c.id AND l.deleted_at IS NULL AND l.is_required) AS clases,
      ${obligatorias('aula_assessments')} AS evaluaciones, ${obligatorias('aula_activities')} AS actividades, ${obligatorias('aula_forums')} AS foros
    FROM aula_courses c ${w.sql} ORDER BY c.title, c.id LIMIT ${w.param(p.size)} OFFSET ${w.param(p.offset)}`, w.params);
  const items = await Promise.all(filas.map(async (f) => {
    const { policy } = await loadPolicy(db, f.id);
    // Sin política de nota, el curso se completa sin mirar cuánto se sacó.
    return { ...f, exigeNota: policy.configured, notaMinima: policy.configured ? Number(policy.passingScore) : null, horas: horasDe(f.minutos) };
  }));
  return pageResult(items, n, p);
}

const CAMPOS = {
  titulo: 'title', escuela: 'category', nivel: 'level', resumen: 'shortDescription', descripcionHtml: 'descriptionHtml', objetivo: 'objective', resultados: 'learningOutcomes',
  requisitos: 'prerequisites', audiencia: 'audience', minutos: 'durationMinutes', autor: 'authorName', desde: 'availableFrom', hasta: 'availableUntil', enOrden: 'sequential',
};
/**
 * La ficha del curso. En un curso publicado estos datos se ven al guardar
 * (así funciona el aula), por eso allí pide el permiso de publicar.
 */
export async function editarCurso(db, courseId, body, { studio, actor, ip }) {
  exigir(studio, 'cursos.estructura');
  exigirCurso(studio, courseId);
  const c = await one(db, 'SELECT status FROM aula_courses WHERE id = $1 AND deleted_at IS NULL', [courseId]);
  if (!c) throw notFound('No encontramos ese curso.');
  if (c.status === 'publicado' && !puede(studio, 'contenido.publicar')) throw forbidden('El curso está publicado: estos datos se ven en cuanto se guardan. Pídele el cambio a quien publica.');
  const entrada = Object.fromEntries(Object.entries(CAMPOS).filter(([k]) => body[k] !== undefined).map(([k, v]) => [v, body[k]]));
  try {
    await updateCourse(db, courseId, readCourse(entrada, { partial: true }), { actor, ip });
  } catch (e) {
    // El formulario de Studio nombra los campos en español.
    const campo = Object.keys(CAMPOS).find((k) => CAMPOS[k] === e.extra?.field);
    if (campo) e.extra = { ...e.extra, field: campo };
    throw e;
  }
  return arbolDeCurso(db, courseId, studio);
}

/** Qué cambiaría al publicar el curso, con sus problemas y a cuántas inscripciones llega. */
export async function revisarCurso(db, courseId, studio) {
  exigir(studio, 'contenido.publicar');
  exigirCurso(studio, courseId);
  const borradores = await many(db, `SELECT id, titulo, estado FROM aula_studio_contenidos WHERE course_id = $1 AND estado NOT IN ('publicado', 'archivado') ORDER BY titulo LIMIT 50`, [courseId]);
  return { ...(await publishCheck(db, courseId)), borradores };
}

export async function publicarCurso(db, courseId, body, { studio, actor, ip, now }) {
  exigir(studio, 'contenido.publicar');
  exigirCurso(studio, courseId);
  const motivo = String(body.motivo || '').trim().slice(0, 1000);
  if (motivo.length < 5) throw badRequest('Escribe qué cambia en esta versión (mínimo 5 caracteres).', { field: 'motivo' });
  // Pasar a la fuerza a quien ya empezó se decide en el aula, donde se ven los participantes.
  const r = await publishCourse(db, courseId, { changeSummary: motivo, mandatory: false, reopenCompleted: false }, { actor, ip, now });
  await audit(db, { actor, ip, action: 'studio.publicar_curso', entityType: 'curso', entityId: courseId, courseId, summary: 'Estructura del curso publicada desde Studio.', reason: motivo });
  return r;
}

/** Cambios de estructura sobre la copia de trabajo. Se ven al publicar el curso. */
export async function cambiarEstructura(db, courseId, body, { studio, actor, ip, now }) {
  exigir(studio, 'cursos.estructura');
  exigirCurso(studio, courseId);
  const accion = oneOf(body.accion, 'accion', 'La acción', ['crear_unidad', 'editar_unidad', 'duplicar_unidad', 'ordenar_unidades', 'crear_clase', 'renombrar_clase', 'duplicar_clase', 'mover_clase', 'ordenar_clases']);
  const delCurso = async (tabla, id) => {
    const r = await one(db, `SELECT id FROM ${tabla} WHERE id = $1 AND course_id = $2 AND deleted_at IS NULL`, [Number(id) || 0, courseId]);
    if (!r) throw notFound('Eso no pertenece a este curso.');
    return r.id;
  };
  const unidad = () => delCurso('aula_modules', body.unidadId);
  const clase = () => delCurso('aula_lessons', body.claseId);
  let r;
  if (accion === 'crear_unidad') r = await createModule(db, courseId, readModule({ title: body.titulo, description: body.descripcion }));
  if (accion === 'editar_unidad') r = await updateModule(db, await unidad(), readModule({ title: body.titulo, description: body.descripcion }));
  if (accion === 'duplicar_unidad') r = await duplicateModule(db, await unidad());
  if (accion === 'ordenar_unidades') r = await reorderModules(db, courseId, (body.ids || []).map(Number));
  if (accion === 'duplicar_clase') r = await duplicateLesson(db, await clase());
  if (accion === 'mover_clase') r = await moveLesson(db, await clase(), { moduleId: await unidad(), position: Number(body.posicion) || 0 });
  if (accion === 'renombrar_clase') {
    // El título es contenido: cambia en el borrador y sale con su publicación.
    const contenidoId = await abrirClase(db, await clase(), { studio, actor, ip, now });
    const c = await one(db, 'SELECT revision, datos FROM aula_studio_contenidos WHERE id = $1', [contenidoId]);
    const { title } = readLesson({ title: body.titulo });
    await guardar(db, contenidoId, { revision: c.revision, datos: { ...c.datos, title }, motivo: 'Cambio de título' }, { studio, actor, ip, now });
    r = { id: Number(body.claseId), title, contenidoId };
  }
  if (accion === 'ordenar_clases') r = await reorderLessons(db, await unidad(), (body.ids || []).map(Number));
  if (accion === 'crear_clase') {
    let datos = null;
    if (body.plantillaId) {
      const p = await one(db, "SELECT datos FROM aula_studio_plantillas WHERE id = $1 AND clase = 'plantilla' AND tipo = 'clase' AND archivada_en IS NULL", [Number(body.plantillaId) || 0]);
      if (!p) throw badRequest('Esa plantilla ya no existe.');
      datos = p.datos;
    }
    r = await createLesson(db, await unidad(), readLesson({ title: body.titulo }), {});
    if (datos) {
      // La plantilla llega al borrador, no al aula: se completa y se revisa antes.
      const contenidoId = await abrirClase(db, r.id, { studio, actor, ip, now });
      await guardar(db, contenidoId, { revision: 1, datos: { ...datos, title: r.title } }, { studio, actor, ip, now, motivo: 'Plantilla aplicada' });
      r = { ...r, contenidoId };
    }
  }
  await audit(db, { actor, ip, action: 'studio.estructura', entityType: 'curso', entityId: courseId, courseId, summary: `Estructura del curso: ${accion.replace('_', ' ')}${r?.title ? ` «${r.title}»` : ''}.` });
  return r;
}
