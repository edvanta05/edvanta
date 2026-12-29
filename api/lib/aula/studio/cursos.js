/** Escuela → curso → unidad → clase: el mapa que ve Studio y sus cambios. */
import { many, one, whereBuilder } from '../db.js';
import { badRequest, notFound, oneOf } from '../http.js';
import { audit } from '../audit.js';
import { createLesson, createModule, duplicateLesson, duplicateModule, moveLesson, readLesson, readModule, reorderLessons, reorderModules, updateModule } from '../structure.js';
import { exigir, exigirCurso } from './permisos.js';
import { abrirClase, guardar } from './contenidos.js';
import { rutaEnAula } from '../../slugs-publicos.js';

export async function listarCursos(db, query, studio) {
  const w = whereBuilder(['c.deleted_at IS NULL']);
  if (studio.cursos) w.and(`c.id = ANY(${w.param(studio.cursos)}::bigint[])`);
  if (query.tipo) w.and(`c.kind = ${w.param(String(query.tipo))}`);
  if (query.estado) w.and(`c.status = ${w.param(String(query.estado))}`);
  if (query.escuela) w.and(`c.category = ${w.param(String(query.escuela))}`);
  if (query.q) w.and(`c.title ILIKE ${w.param(`%${String(query.q).slice(0, 120).replace(/[\\%_]/g, '\\$&')}%`)}`);
  return many(db, `SELECT c.id, c.title AS titulo, c.category AS escuela, c.level AS nivel, c.status AS estado, c.kind AS tipo, c.duration_minutes AS minutos, c.author_name AS autor,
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
      c.current_version_id, v.version_number AS version, v.published_at AS "publicadoEn", v.snapshot
    FROM aula_courses c LEFT JOIN aula_course_versions v ON v.id = c.current_version_id WHERE c.id = $1 AND c.deleted_at IS NULL`, [courseId]);
  if (!c) throw notFound('No encontramos ese curso.');
  const unidades = await many(db, 'SELECT id, title AS titulo, description AS descripcion FROM aula_modules WHERE course_id = $1 AND deleted_at IS NULL ORDER BY sort_order, id', [courseId]);
  const clases = await many(db, `SELECT l.id, l.module_id, l.title AS titulo, l.duration_minutes AS minutos, l.is_required AS obligatoria, l.slug,
      (SELECT array_agg(b.type ORDER BY b.sort_order, b.id) FROM aula_lesson_blocks b WHERE b.lesson_id = l.id AND b.deleted_at IS NULL) AS bloques,
      s.id AS "contenidoId", s.estado, s.updated_at AS "editadoEn"
    FROM aula_lessons l LEFT JOIN aula_studio_contenidos s ON s.lesson_id = l.id
    WHERE l.course_id = $1 AND l.deleted_at IS NULL ORDER BY l.sort_order, l.id`, [courseId]);
  const enPublicada = new Set((c.snapshot?.modules || []).flatMap((m) => m.lessons.map((l) => l.id)));
  const evaluaciones = await many(db, 'SELECT id, title AS titulo, status AS estado, module_id FROM aula_assessments WHERE course_id = $1 AND deleted_at IS NULL ORDER BY id', [courseId]);
  const { snapshot, current_version_id: vigente, ...curso } = c;
  return {
    curso: { ...curso, publicado: Boolean(vigente), ruta: await rutaEnAula(db, courseId) },
    unidades: unidades.map((u) => ({ ...u, clases: clases.filter((l) => l.module_id === u.id).map((l) => ({ ...l, bloques: l.bloques || [], publicada: enPublicada.has(l.id) })) })),
    evaluaciones,
  };
}

/** Cambios de estructura sobre la copia de trabajo. Se ven al publicar el curso. */
export async function cambiarEstructura(db, courseId, body, { studio, actor, ip, now }) {
  exigir(studio, 'cursos.estructura');
  exigirCurso(studio, courseId);
  const accion = oneOf(body.accion, 'accion', 'La acción', ['crear_unidad', 'editar_unidad', 'duplicar_unidad', 'ordenar_unidades', 'crear_clase', 'duplicar_clase', 'mover_clase', 'ordenar_clases']);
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
