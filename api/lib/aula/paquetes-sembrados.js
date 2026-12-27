/**
 * Cursos de empresa sembrados desde el repositorio.
 *
 * Cada paquete de api/data/cursos-empresa/*.json (el mismo formato de
 * «Importar paquete», docs/aula/IMPORTAR-PAQUETE.md) se crea una sola vez
 * al arrancar la API, en una transacción:
 *
 *   1. importarPaquete: la empresa (por nombre), el curso, sus unidades,
 *      clases, quizzes, foros, actividades y calificación;
 *   2. los dominios de correo de la empresa (empresa.dominios), para que
 *      su equipo entre solo (lib/aula/dominios-empresa.js);
 *   3. publishCourse, el mismo camino del botón «Publicar»;
 *   4. la asignación a la empresa: quien es o llegue a ser de la empresa
 *      queda inscrito.
 *
 * Queda una fila en aula_paquetes_sembrados. Después el curso se administra
 * en el panel como cualquier otro: editar el JSON no lo cambia y borrarlo
 * en el panel no lo vuelve a crear. Si algo falla, no queda nada a medias:
 * el error se guarda en la fila y se reintenta en el siguiente arranque.
 *
 * Los paquetes del repositorio son públicos: aquí no van archivos, y un
 * curso de marca solo entra si la empresa lo autoriza.
 */
import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { one } from './db.js';
import { importarPaquete } from './importar-paquete.js';
import { publishCourse } from './courses.js';
import { createAssignment } from './enrollments.js';
import { leerDominios } from './dominios-empresa.js';

export const DIR_PAQUETES = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '..', 'data', 'cursos-empresa');
// El arranque actúa como administración del aula, sin persona detrás (bitácora sin autor).
const SISTEMA = { id: null, email: null, role: 'admin' };
const CLAVE = /^[a-z0-9][a-z0-9-]{0,79}$/;

/** Crea, publica y asigna el curso de un paquete. Llamar dentro de una transacción. */
export async function sembrarPaquete(tx, paquete, { now = new Date() } = {}) {
  if (paquete?.curso?.kind !== 'empresa') {
    throw new Error('Solo se siembran cursos de empresa (curso.kind = "empresa").');
  }
  const dominios = leerDominios(paquete.empresa?.dominios, 'empresa.dominios');
  const ctx = { actor: SISTEMA, ip: null, now };
  const { course, resumen } = await importarPaquete(tx, paquete, { archivos: {} }, ctx);

  if (dominios.length) {
    await tx.query(
      `UPDATE aula_companies
          SET email_domains = ARRAY(SELECT DISTINCT d FROM unnest(email_domains || $2::text[]) AS d ORDER BY d),
              updated_at = $3
        WHERE id = $1`,
      [course.companyId, dominios, now],
    );
  }
  const { version } = await publishCourse(tx, course.id, {
    changeSummary: 'Primera publicación: curso de empresa sembrado desde el repositorio.',
  }, ctx);
  const asignacion = await createAssignment(tx, {
    courseId: course.id, targetType: 'empresa', targetId: course.companyId, ...ctx,
  });
  return {
    courseId: course.id,
    companyId: course.companyId,
    version: version.number,
    dominios,
    inscritos: asignacion.created + asignacion.reactivated,
    ...resumen,
  };
}

/**
 * Siembra los paquetes pendientes de `dir`. Devuelve los sembrados en
 * este arranque. Nunca lanza: cada error queda en su fila y en el log.
 */
export async function sembrarPaquetes(db, { dir = DIR_PAQUETES, now = new Date(), log = () => {} } = {}) {
  let archivos;
  try {
    archivos = readdirSync(dir).filter((f) => f.endsWith('.json')).sort();
  } catch {
    return [];
  }
  const hechos = [];
  for (const archivo of archivos) {
    let paquete;
    let clave;
    try {
      paquete = JSON.parse(readFileSync(path.join(dir, archivo), 'utf8'));
      clave = String(paquete.clave || archivo.replace(/\.json$/, ''));
      if (!CLAVE.test(clave)) throw new Error(`La clave «${clave}» debe ir en minúsculas, números y guiones.`);
    } catch (err) {
      log({ level: 'error', msg: 'Paquete de curso ilegible', archivo, error: err.message });
      continue;
    }
    const previo = await one(db, 'SELECT sembrado_at FROM aula_paquetes_sembrados WHERE clave = $1', [clave]);
    if (previo?.sembrado_at) continue;
    try {
      const r = await db.tx(async (tx) => {
        const hecho = await sembrarPaquete(tx, paquete, { now });
        await tx.query(
          `INSERT INTO aula_paquetes_sembrados (clave, course_id, sembrado_at, error, updated_at)
           VALUES ($1, $2, $3, NULL, $3)
           ON CONFLICT (clave) DO UPDATE
             SET course_id = EXCLUDED.course_id, sembrado_at = EXCLUDED.sembrado_at, error = NULL, updated_at = EXCLUDED.updated_at`,
          [clave, hecho.courseId, now],
        );
        return hecho;
      });
      hechos.push({ clave, ...r });
      log({ msg: 'Curso de empresa sembrado', clave, ...r });
    } catch (err) {
      const problemas = (err.extra?.problems || []).slice(0, 3).map((x) => x.message).join(' | ');
      const error = [err.message, problemas].filter(Boolean).join(' — ').slice(0, 1000);
      await db.query(
        `INSERT INTO aula_paquetes_sembrados (clave, error, updated_at) VALUES ($1, $2, $3)
         ON CONFLICT (clave) DO UPDATE SET error = EXCLUDED.error, updated_at = EXCLUDED.updated_at`,
        [clave, error, now],
      ).catch(() => {});
      log({ level: 'error', msg: 'No se pudo sembrar un curso de empresa', clave, error });
    }
  }
  return hechos;
}
