/**
 * Qué contenidos entran en un trabajo. Las clases que nadie ha abierto en
 * Studio también: se abren cuando les llega el turno. Con cursos asignados
 * solo entran las clases de esos cursos.
 */
import { many } from '../../db.js';
import { badRequest, notFound, oneOf, str } from '../../http.js';
import { exigirCurso } from '../permisos.js';
import { SIN_FUENTES } from '../contenidos.js';
import { AGENTES } from './agentes.js';

export const ALCANCES = {
  contenido: 'Un contenido', unidad: 'Una unidad', cursos: 'Uno o varios cursos', escuela: 'Una escuela', monografias: 'Todas las monografías abiertas en Studio', articulos: 'Artículos por categoría',
  sin_fuentes: 'Con referencias incompletas', pendientes: 'Pendientes de revisión', enlaces_rotos: 'Con enlaces rotos', desactualizados: 'Posiblemente desactualizados',
};
export const MAX_ITEMS = 3000;

const ids = (v, campo) => {
  const l = [...new Set((Array.isArray(v) ? v : [v]).map(Number))];
  if (!l.length || l.length > 200 || l.some((n) => !Number.isSafeInteger(n) || n < 1)) throw badRequest('Elige al menos un elemento del alcance.', { field: campo });
  return l;
};
/** Deja el alcance en su forma mínima: es lo que se guarda con el trabajo. */
export function leerAlcance(a, studio) {
  const clase = oneOf(a?.clase, 'alcance', 'El alcance', Object.keys(ALCANCES));
  const r = { clase };
  if (clase === 'contenido') { if (a.lessonId) r.lessonId = ids(a.lessonId, 'alcance')[0]; else r.contenidoId = ids(a.contenidoId, 'alcance')[0]; }
  if (clase === 'unidad') r.moduleId = ids(a.moduleId, 'alcance')[0];
  if (clase === 'cursos') { r.courseIds = ids(a.courseIds, 'alcance'); r.courseIds.forEach((c) => exigirCurso(studio, c)); }
  if (clase === 'escuela') r.escuela = str(a.escuela, 'alcance', 'La escuela', { max: 200 });
  if (clase === 'articulos' && a.categoria) r.categoria = str(a.categoria, 'alcance', 'La categoría', { max: 120 });
  return r;
}

// Caracteres de lectura: el texto es cerca del 80 % de los datos de una clase.
const FUENTE = `
  SELECT c.id AS contenido_id, c.lesson_id, c.titulo, c.tipo, c.formato, c.audiencia, c.estado, c.course_id, l.module_id, k.category AS escuela, k.title AS curso,
         COALESCE(m.sort_order, 0) AS om, COALESCE(l.sort_order, 0) AS ol, (length(c.datos::text) * 0.8)::int AS caracteres
    FROM aula_studio_contenidos c LEFT JOIN aula_lessons l ON l.id = c.lesson_id LEFT JOIN aula_modules m ON m.id = l.module_id LEFT JOIN aula_courses k ON k.id = c.course_id
   WHERE c.estado <> 'archivado' AND (c.lesson_id IS NULL OR (l.deleted_at IS NULL AND m.deleted_at IS NULL AND k.deleted_at IS NULL))`;
const SIN_ABRIR = `
  SELECT NULL::bigint, l.id, l.title, 'clase', 'clase', 'profesional', 'sin_abrir', l.course_id, l.module_id, k.category, k.title, m.sort_order, l.sort_order,
         COALESCE((SELECT (sum(length(b.data::text)) * 0.8)::int FROM aula_lesson_blocks b WHERE b.lesson_id = l.id AND b.deleted_at IS NULL), 0)
    FROM aula_lessons l JOIN aula_modules m ON m.id = l.module_id AND m.deleted_at IS NULL JOIN aula_courses k ON k.id = l.course_id AND k.deleted_at IS NULL
   WHERE l.deleted_at IS NULL AND NOT EXISTS (SELECT 1 FROM aula_studio_contenidos c WHERE c.lesson_id = l.id)`;

const CONDICION = {
  contenido: (a, p) => (a.lessonId ? `x.lesson_id = ${p(a.lessonId)}` : `x.contenido_id = ${p(a.contenidoId)}`),
  unidad: (a, p) => `x.module_id = ${p(a.moduleId)}`,
  cursos: (a, p) => `x.course_id = ANY(${p(a.courseIds)}::bigint[])`,
  escuela: (a, p) => `x.tipo = 'clase' AND x.escuela = ${p(a.escuela)}`,
  monografias: () => "x.tipo = 'monografia'",
  articulos: (a, p) => `x.tipo = 'articulo'${a.categoria ? ` AND x.contenido_id IN (SELECT id FROM aula_studio_contenidos WHERE categoria = ${p(a.categoria)})` : ''}`,
  sin_fuentes: () => `x.contenido_id IN (SELECT c.id FROM aula_studio_contenidos c WHERE (${SIN_FUENTES}) OR EXISTS (SELECT 1 FROM aula_studio_contenido_referencias cr JOIN aula_studio_referencias r ON r.id = cr.referencia_id WHERE cr.contenido_id = c.id AND r.estado <> 'verificada'))`,
  pendientes: () => "x.estado IN ('pendiente_revision', 'en_revision_cientifica', 'en_revision_regulatoria')",
  enlaces_rotos: () => "x.contenido_id IN (SELECT contenido_id FROM aula_studio_enlaces WHERE estado = 'roto')",
  desactualizados: () => "x.contenido_id IN (SELECT id FROM aula_studio_contenidos WHERE proxima_revision < CURRENT_DATE OR estado = 'requiere_actualizacion' OR updated_at < NOW() - INTERVAL '12 months')",
};

/** { items, omitidos: [{ motivo, n }] } — solo lo que el agente puede trabajar y nadie tiene ya en cola con él. */
export async function resolverAlcance(db, alcance, agente, studio) {
  const params = [];
  const p = (v) => { params.push(v); return `$${params.length}`; };
  const cond = [CONDICION[alcance.clase](alcance, p)];
  if (studio.cursos) cond.push(`x.course_id = ANY(${p(studio.cursos)}::bigint[])`);
  const ag = p(agente);
  const filas = await many(db, `SELECT x.*, EXISTS (SELECT 1 FROM aula_studio_trabajo_items i JOIN aula_studio_trabajos t ON t.id = i.trabajo_id
        WHERE t.agente = ${ag} AND t.estado IN ('en_cola', 'en_proceso') AND i.estado IN ('pendiente', 'en_proceso') AND (i.contenido_id = x.contenido_id OR i.lesson_id = x.lesson_id)) AS en_cola
    FROM (${FUENTE} UNION ALL ${SIN_ABRIR}) x WHERE ${cond.join(' AND ')}
    ORDER BY x.tipo, x.escuela NULLS LAST, x.curso, x.om, x.ol, x.titulo LIMIT ${MAX_ITEMS + 1}`, params);
  if (alcance.clase === 'contenido' && !filas.length) throw notFound('No encontramos ese contenido, está archivado o no está en tus cursos.');
  if (filas.length > MAX_ITEMS) throw badRequest(`Ese alcance pasa de ${MAX_ITEMS} contenidos. Divídelo por escuela o por curso.`, { field: 'alcance' });
  const a = AGENTES[agente];
  const fuera = new Map();
  const items = filas.filter((x) => {
    const motivo = !a.formatos.includes(x.formato) ? `«${a.nombre}» no trabaja con ese tipo de página` : a.audiencias && !a.audiencias.includes(x.audiencia) ? 'Son contenidos para profesionales' : x.en_cola ? 'Ya están en cola con este agente' : null;
    if (motivo) fuera.set(motivo, (fuera.get(motivo) || 0) + 1);
    return !motivo;
  });
  return { items, omitidos: [...fuera].map(([motivo, n]) => ({ motivo, n })) };
}
