/** El tablero editorial: cada número sale de una consulta; nada se estima. */
import { many, one } from '../db.js';
import { SIN_FUENTES } from './contenidos.js';

const ALCANCE_ITEMS = 'LEFT JOIN aula_studio_contenidos c ON c.id = i.contenido_id LEFT JOIN aula_lessons l ON l.id = i.lesson_id';

export async function tablero(db, studio) {
  const alcance = studio.cursos ? 'AND c.course_id = ANY($1::bigint[])' : 'AND $1::bigint[] IS NULL';
  const p = [studio.cursos];
  const aula = await one(db, `SELECT
      count(*) FILTER (WHERE c.kind = 'edvanta')::int AS cursos, count(*) FILTER (WHERE c.kind = 'edvanta' AND c.status = 'publicado')::int AS "cursosPublicados",
      (SELECT count(*)::int FROM aula_lessons l JOIN aula_courses k ON k.id = l.course_id AND k.deleted_at IS NULL JOIN aula_modules m ON m.id = l.module_id AND m.deleted_at IS NULL WHERE l.deleted_at IS NULL AND k.kind = 'edvanta') AS clases
    FROM aula_courses c WHERE c.deleted_at IS NULL`);
  const porEstado = await many(db, `SELECT c.estado, count(*)::int AS n FROM aula_studio_contenidos c WHERE TRUE ${alcance} GROUP BY 1`, p);
  const porTipo = await many(db, `SELECT c.tipo, c.origen, count(*)::int AS n, count(c.version_publicada_id)::int AS publicados FROM aula_studio_contenidos c WHERE c.estado <> 'archivado' ${alcance} GROUP BY 1, 2`, p);
  const avisos = await one(db, `SELECT
      count(*) FILTER (WHERE ${SIN_FUENTES})::int AS "sinFuentes",
      count(*) FILTER (WHERE c.proxima_revision < CURRENT_DATE)::int AS "revisionVencida",
      count(*) FILTER (WHERE c.error_publicacion IS NOT NULL)::int AS "erroresDePublicacion"
    FROM aula_studio_contenidos c WHERE c.estado <> 'archivado' ${alcance}`, p);
  const enlaces = await one(db, "SELECT count(*) FILTER (WHERE estado = 'roto')::int AS rotos, count(*) FILTER (WHERE estado = 'sin_revisar')::int AS \"sinRevisar\", count(*)::int AS total FROM aula_studio_enlaces");
  const referencias = await many(db, 'SELECT estado, count(*)::int AS n FROM aula_studio_referencias WHERE archivada_en IS NULL GROUP BY 1');
  // Con cursos asignados se cuentan solo las propuestas de esas clases, y no el gasto.
  const ia = await one(db, `SELECT
      (SELECT count(DISTINCT t.id)::int FROM aula_studio_trabajos t JOIN aula_studio_trabajo_items i ON i.trabajo_id = t.id ${ALCANCE_ITEMS} WHERE t.estado IN ('en_cola', 'en_proceso') AND ($1::bigint[] IS NULL OR COALESCE(c.course_id, l.course_id) = ANY($1::bigint[]))) AS "trabajosActivos",
      (SELECT count(*)::int FROM aula_studio_trabajo_items i ${ALCANCE_ITEMS} WHERE i.estado = 'propuesto' AND ($1::bigint[] IS NULL OR COALESCE(c.course_id, l.course_id) = ANY($1::bigint[]))) AS "propuestasPorRevisar",
      CASE WHEN $1::bigint[] IS NULL THEN COALESCE((SELECT sum(costo_usd) FROM aula_studio_ia_consumo WHERE created_at >= date_trunc('month', NOW())), 0) END AS "gastoDelMesUsd"`, p);
  const recientes = await many(db, `SELECT c.id, c.tipo, c.titulo, c.estado, c.updated_at AS "actualizadoEn", NULLIF(btrim(concat_ws(' ', u.first_name, u.last_name)), '') AS "editadoPor"
    FROM aula_studio_contenidos c LEFT JOIN aula_users u ON u.id = c.editado_por WHERE TRUE ${alcance} ORDER BY c.updated_at DESC LIMIT 8`, p);
  return { aula, porEstado: Object.fromEntries(porEstado.map((x) => [x.estado, x.n])), porTipo, avisos, enlaces, referencias: Object.fromEntries(referencias.map((x) => [x.estado, x.n])), ia, recientes };
}
