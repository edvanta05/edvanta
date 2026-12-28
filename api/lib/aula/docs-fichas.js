/**
 * Edvanta Docs · fichas de las clases (aula_docs_clases).
 *
 * La ficha guarda, por clase, cuántos bloques tiene, si ya tiene contenido
 * propio, sus palabras y el texto para buscar. Docs la actualiza en cada
 * guardado; si los bloques cambian por otro lado (el editor clásico de
 * /aula/admin, una migración, la importación de paquetes), esta tarea la
 * pone al día: al arrancar, cada hora y al abrir un curso o una clase.
 *
 * Se trabaja por tandas (sin N+1): una consulta encuentra las clases
 * desactualizadas, otra trae sus bloques y una sola inserción las guarda.
 */
import { many, one } from './db.js';
import {
  conteoVacio, estadoDeCurso, fichaDeBloques, huellaDeContenido, SQL_ESTADO_CLASE,
} from './docs-contenido.js';

const TANDA = 400;
// Margen para transacciones que empezaron antes de leer y terminaron después.
const MARGEN = "interval '2 minutes'";

/**
 * Pone al día las fichas desactualizadas (o que no existen). Con
 * `courseId` o `lessonIds` se limita a esas clases. Devuelve cuántas
 * fichas recalculó.
 */
export async function actualizarFichas(db, { courseId = null, lessonIds = null, maxTandas = 1000 } = {}) {
  let total = 0;
  for (let tanda = 0; tanda < maxTandas; tanda += 1) {
    const params = [TANDA];
    const filtros = [];
    if (courseId) {
      params.push(courseId);
      filtros.push(`l.course_id = $${params.length}`);
    }
    if (lessonIds) {
      if (!lessonIds.length) return total;
      params.push(lessonIds);
      filtros.push(`l.id = ANY($${params.length}::bigint[])`);
    }
    const { t } = await one(db, `SELECT clock_timestamp() - ${MARGEN} AS t`);
    const clases = await many(
      db,
      `SELECT l.id, l.title, dc.huella_plantilla
         FROM aula_lessons l
         LEFT JOIN aula_docs_clases dc ON dc.lesson_id = l.id
        WHERE l.deleted_at IS NULL ${filtros.map((f) => `AND ${f}`).join(' ')}
          AND (dc.lesson_id IS NULL OR dc.calculado_en IS NULL OR l.updated_at > dc.calculado_en
               OR EXISTS (SELECT 1 FROM aula_lesson_blocks b WHERE b.lesson_id = l.id AND b.updated_at > dc.calculado_en))
        ORDER BY l.id
        LIMIT $1`,
      params,
    );
    if (!clases.length) return total;
    await guardarFichas(db, clases, t);
    total += clases.length;
    if (clases.length < TANDA) return total;
  }
  return total;
}

/** Calcula y guarda las fichas de estas clases ({ id, title, huella_plantilla }). */
async function guardarFichas(db, clases, calculadoEn) {
  const ids = clases.map((c) => c.id);
  const bloques = await many(
    db,
    `SELECT lesson_id, type, data FROM aula_lesson_blocks
      WHERE lesson_id = ANY($1::bigint[]) AND deleted_at IS NULL
      ORDER BY lesson_id, sort_order, id`,
    [ids],
  );
  const porClase = new Map(ids.map((id) => [id, []]));
  for (const b of bloques) porClase.get(b.lesson_id)?.push(b);
  const filas = clases.map((c) => ({ lesson_id: c.id, ...ficha(c.title, porClase.get(c.id), c.huella_plantilla) }));
  await db.query(
    `INSERT INTO aula_docs_clases (lesson_id, bloques, con_contenido, palabras, busqueda, calculado_en)
     SELECT x.lesson_id, x.bloques, x.con_contenido, x.palabras, x.busqueda, $2::timestamptz
       FROM jsonb_to_recordset($1::jsonb) AS x(lesson_id bigint, bloques int, con_contenido boolean, palabras int, busqueda text)
       JOIN aula_lessons l ON l.id = x.lesson_id
     ON CONFLICT (lesson_id) DO UPDATE
        SET bloques = EXCLUDED.bloques, con_contenido = EXCLUDED.con_contenido, palabras = EXCLUDED.palabras,
            busqueda = EXCLUDED.busqueda, calculado_en = EXCLUDED.calculado_en`,
    [JSON.stringify(filas), calculadoEn],
  );
}

function ficha(titulo, bloques, huellaPlantilla) {
  const f = fichaDeBloques(titulo, bloques, huellaPlantilla);
  return { bloques: f.bloques, con_contenido: f.conContenido, palabras: f.palabras, busqueda: f.busqueda };
}

/**
 * Fichas de clases recién creadas (estructura o importación). Si vienen
 * de una plantilla, se anota su huella: mientras nadie la cambie, la clase
 * sigue «pendiente» y sus palabras no cuentan.
 * `clases`: [{ id, title, bloques: [{ type, data }] }].
 */
export async function fichasDeClasesNuevas(db, clases, { plantilla = false } = {}) {
  if (!clases.length) return;
  const filas = clases.map((c) => {
    const huella = plantilla && c.bloques.length ? huellaDeContenido(c.bloques) : null;
    return { lesson_id: c.id, huella_plantilla: huella, ...ficha(c.title, c.bloques, huella) };
  });
  await db.query(
    `INSERT INTO aula_docs_clases (lesson_id, huella_plantilla, bloques, con_contenido, palabras, busqueda, calculado_en)
     SELECT x.lesson_id, x.huella_plantilla, x.bloques, x.con_contenido, x.palabras, x.busqueda, now()
       FROM jsonb_to_recordset($1::jsonb)
            AS x(lesson_id bigint, huella_plantilla text, bloques int, con_contenido boolean, palabras int, busqueda text)
     ON CONFLICT (lesson_id) DO UPDATE
        SET huella_plantilla = EXCLUDED.huella_plantilla, bloques = EXCLUDED.bloques, con_contenido = EXCLUDED.con_contenido,
            palabras = EXCLUDED.palabras, busqueda = EXCLUDED.busqueda, calculado_en = EXCLUDED.calculado_en`,
    [JSON.stringify(filas)],
  );
}

/** Quien ya no tiene la clase abierta (sin latido en 10 minutos) deja de figurar. */
export async function limpiarPresencia(db, { now = new Date() } = {}) {
  const { rowCount } = await db.query('DELETE FROM aula_docs_presencia WHERE visto_en < $1', [new Date(now.getTime() - 10 * 60 * 1000)]);
  return rowCount || 0;
}

/** Conteo de clases por estado, palabras y último guardado de Docs, por curso. */
export async function resumenDeCursos(db, courseIds) {
  const out = new Map();
  if (!courseIds.length) return out;
  const rows = await many(
    db,
    `SELECT l.course_id,
            count(*)::int AS total,
            count(*) FILTER (WHERE e.estado = 'pendiente')::int AS pendiente,
            count(*) FILTER (WHERE e.estado = 'borrador')::int AS borrador,
            count(*) FILTER (WHERE e.estado = 'en_revision')::int AS en_revision,
            count(*) FILTER (WHERE e.estado = 'cambios')::int AS cambios,
            count(*) FILTER (WHERE e.estado = 'aprobada')::int AS aprobada,
            COALESCE(sum(dc.palabras), 0)::int AS palabras,
            max(dc.actualizado_en) AS docs_en
       FROM aula_lessons l
       JOIN aula_modules m ON m.id = l.module_id AND m.deleted_at IS NULL
       LEFT JOIN aula_docs_clases dc ON dc.lesson_id = l.id
       CROSS JOIN LATERAL (SELECT ${SQL_ESTADO_CLASE('dc')} AS estado) e
      WHERE l.deleted_at IS NULL AND l.course_id = ANY($1::bigint[])
      GROUP BY l.course_id`,
    [courseIds],
  );
  for (const r of rows) {
    out.set(r.course_id, {
      clases: {
        total: r.total, pendiente: r.pendiente, borrador: r.borrador, en_revision: r.en_revision, cambios: r.cambios, aprobada: r.aprobada,
      },
      palabras: r.palabras,
      docsEn: r.docs_en,
    });
  }
  return out;
}

/** Estado de producción de un curso ahora (contrato 4.2). */
export async function estadoDeCursoAhora(db, courseId) {
  const c = await one(
    db,
    `SELECT c.status,
            (SELECT count(*)::int FROM aula_docs_asignaciones a WHERE a.course_id = c.id AND a.rol = 'redactor') AS redactores
       FROM aula_courses c WHERE c.id = $1`,
    [courseId],
  );
  const resumen = (await resumenDeCursos(db, [courseId])).get(courseId);
  return estadoDeCurso({ publicado: c?.status === 'publicado', clases: resumen?.clases || conteoVacio(), redactores: c?.redactores || 0 });
}
