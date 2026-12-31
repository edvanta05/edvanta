/**
 * Cursos del catálogo que una institución tiene incluidos.
 *
 * El equipo de Pharmarket presenta estos productos, así que sus nueve cursos
 * para visitadores entran a su campus completos y con certificado, sin pago
 * (docs/aula/PROFESIONALES-E-INSTITUCIONES.md).
 *
 * Corre en cada arranque de la API. Solo asigna cursos ya publicados: uno en
 * borrador espera al arranque siguiente a su publicación. Cada curso se
 * asigna una sola vez: si administración revoca la asignación en el panel,
 * no vuelve. Entra sin correos (aula_assignments.sin_correos): el equipo lo
 * ve en el aula y nadie recibe un mensaje.
 */
import { many, one } from './db.js';
import { createAssignment } from './enrollments.js';

const SISTEMA = { id: null, email: null, role: 'admin' };

export const INCLUIDOS = Object.freeze([
  {
    // La empresa dueña de este paquete sembrado (paquetes-sembrados.js).
    paquete: 'liratida-pharmarket',
    cursos: [
      'Curso de liraglutida para visitadores médicos',
      'Curso de lidocaína en parche para visitadores médicos',
      'Curso de metoprolol para visitadores médicos',
      'Curso de vitamina D para visitadores médicos',
      'Curso de dapoxetina para visitadores médicos',
      'Curso de bexaroteno para visitadores médicos',
      'Curso de pidotimod para visitadores médicos',
      'Curso de interferón alfa-2b en colirio para visitadores médicos',
      'Curso de cosméticos para visitadores médicos',
    ],
  },
]);

export async function asignarCursosIncluidos(db, { incluidos = INCLUIDOS, now = new Date(), log = () => {} } = {}) {
  const hechos = [];
  for (const { paquete, cursos } of incluidos) {
    const empresa = await one(
      db,
      `SELECT co.id FROM aula_paquetes_sembrados s
         JOIN aula_courses c ON c.id = s.course_id
         JOIN aula_companies co ON co.id = c.company_id AND co.deleted_at IS NULL
        WHERE s.clave = $1`,
      [paquete],
    );
    if (!empresa) continue;
    const faltan = await many(
      db,
      `SELECT c.id, c.title FROM aula_courses c
        WHERE c.kind = 'edvanta' AND c.title = ANY($1::text[]) AND c.status = 'publicado'
          AND c.current_version_id IS NOT NULL AND c.deleted_at IS NULL
          AND NOT EXISTS (SELECT 1 FROM aula_assignments a
                           WHERE a.course_id = c.id AND a.target_type = 'empresa' AND a.company_id = $2)
        ORDER BY c.id`,
      [cursos, empresa.id],
    );
    for (const curso of faltan) {
      try {
        const r = await createAssignment(db, {
          courseId: curso.id, targetType: 'empresa', targetId: empresa.id, sinCorreos: true, actor: SISTEMA, ip: null, now,
        });
        hechos.push({ courseId: curso.id, title: curso.title, inscritos: r.created + r.reactivated });
      } catch (e) {
        log({ level: 'error', msg: 'No se asignó un curso incluido', courseId: curso.id, error: e.message });
      }
    }
  }
  if (hechos.length) log({ msg: 'Cursos incluidos asignados a su institución', cursos: hechos });
  return hechos;
}
