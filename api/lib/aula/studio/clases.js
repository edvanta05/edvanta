/**
 * Clases: el borrador de Studio y la clase del aula.
 *
 * Publicar una clase desde Studio cambia SOLO esa clase:
 *   1. escribe el borrador en la copia de trabajo, conservando el id de la
 *      clase y de cada bloque (el avance de las personas apunta a ellos);
 *   2. parte de la versión publicada del curso y reemplaza esa clase, de
 *      modo que otros cambios a medio hacer en el curso no salen;
 *   3. guarda una versión nueva del curso y pasa a ella a quienes estaban
 *      en la anterior. Nada del avance, las notas ni los certificados se
 *      borra ni se recalcula en su contra.
 */
import { createHash } from 'node:crypto';
import { audit } from '../audit.js';
import { blockDownloadable, blockFileIds } from '../blocks.js';
import { many, one } from '../db.js';
import { badRequest, conflict } from '../http.js';
import { recomputeEnrollment } from '../progress.js';
import { asegurarSlugsDeClases } from '../../slugs-publicos.js';
import { buildSnapshot, fingerprint, stableStringify, validateSnapshot } from '../snapshot.js';
import { createBlock, deleteBlock, getLesson, readBlockInput, reorderBlocks, updateBlock, updateLesson } from '../structure.js';
import { FORMATOS } from './formatos.js';
import { referenciasPublicas } from './citar.js';

export const huellaDe = (v) => createHash('sha256').update(stableStringify(v)).digest('hex');

/** La copia de trabajo del aula en la forma que edita Studio. */
export async function datosDeClase(db, lessonId) {
  const l = await getLesson(db, lessonId);
  return {
    leccion: l,
    datos: {
      title: l.title, subtitle: l.subtitle || '', isRequired: l.isRequired, completionRule: l.completionRule,
      minSeconds: l.minSeconds, durationMinutes: l.durationMinutes ?? null,
      bloques: l.blocks.map((b) => ({ id: b.id, type: b.type, allowDownload: Boolean(b.allowDownload), data: b.data })),
    },
  };
}
/** Las claves del borrador no cuentan: comparan contenido, no edición. */
export const huellaDeClase = (d) => huellaDe({ ...d, bloques: d.bloques.map(({ clave, ...b }) => b) });

async function conReferencias(db, bloque) {
  if (bloque.type !== 'documento') return bloque;
  const ids = FORMATOS.clase.referenciasCitadas({ bloques: [bloque] });
  return { ...bloque, data: { ...bloque.data, referencias: await referenciasPublicas(db, ids) } };
}

/** Escribe el borrador en la copia de trabajo. Devuelve los datos con los ids nuevos. */
async function aplicar(tx, lessonId, datos, now) {
  const { datos: actual } = await datosDeClase(tx, lessonId);
  const { bloques, ...cabecera } = datos;
  await updateLesson(tx, lessonId, cabecera);
  const antes = new Map(actual.bloques.map((b) => [b.id, b]));
  const orden = [];
  const escritos = [];
  for (const crudo of bloques) {
    const b = await conReferencias(tx, crudo);
    const previo = b.id ? antes.get(b.id) : null;
    if (previo && previo.type === b.type) {
      const mismo = stableStringify(previo.data) === stableStringify(b.data) && previo.allowDownload === blockDownloadable(b.type, b.allowDownload);
      if (!mismo) await updateBlock(tx, b.id, { data: b.data, allowDownload: b.allowDownload });
      antes.delete(b.id);
      orden.push(b.id);
      escritos.push({ ...crudo, id: b.id });
    } else {
      const { block } = await createBlock(tx, lessonId, readBlockInput({ type: b.type, data: b.data, allowDownload: b.allowDownload }));
      orden.push(block.id);
      escritos.push({ ...crudo, id: block.id });
    }
  }
  // Se marcan como retirados; no se borran (deleted_at).
  for (const id of antes.keys()) await deleteBlock(tx, id, { now });
  await reorderBlocks(tx, lessonId, orden);
  return { ...datos, bloques: escritos };
}

/** El snapshot publicado con una sola clase cambiada (o agregada). */
export function conClase(publicado, trabajo, lessonId) {
  const mod = trabajo.modules.find((m) => m.lessons.some((l) => l.id === lessonId));
  const nueva = mod?.lessons.find((l) => l.id === lessonId);
  if (!nueva) throw conflict('La clase ya no está en el curso.');
  const modules = structuredClone(publicado.modules);
  let agregada = true;
  for (const m of modules) {
    const i = m.lessons.findIndex((l) => l.id === lessonId);
    if (i >= 0) { m.lessons[i] = nueva; agregada = false; }
  }
  if (agregada) {
    // Queda después de la clase publicada que la precede en su módulo.
    const colocar = (lista, orden, id, item) => {
      const previas = orden.slice(0, orden.indexOf(id)).reverse();
      const ancla = previas.map((p) => lista.findIndex((x) => x.id === p)).find((i) => i >= 0);
      lista.splice(ancla === undefined ? 0 : ancla + 1, 0, item);
    };
    let destino = modules.find((m) => m.id === mod.id);
    if (!destino) {
      destino = { ...mod, lessons: [] };
      colocar(modules, trabajo.modules.map((m) => m.id), mod.id, destino);
    }
    colocar(destino.lessons, mod.lessons.map((l) => l.id), lessonId, nueva);
  }
  const files = {};
  for (const b of modules.flatMap((m) => m.lessons).flatMap((l) => l.blocks)) {
    for (const id of blockFileIds(b.type, b.data)) {
      const meta = trabajo.files[id] || publicado.files?.[id];
      if (!meta) continue;
      files[id] = { ...meta, downloadable: Boolean(files[id]?.downloadable) || blockDownloadable(b.type, b.allowDownload) };
    }
  }
  const lecciones = modules.flatMap((m) => m.lessons);
  return {
    agregada,
    snapshot: {
      ...publicado, modules, files,
      fingerprint: fingerprint({ rules: publicado.rules, modules }),
      totals: { modules: modules.length, lessons: lecciones.length, requiredLessons: lecciones.filter((l) => l.isRequired).length, blocks: lecciones.reduce((n, l) => n + l.blocks.length, 0) },
    },
  };
}

export async function publicarClase(tx, c, { motivo, actor, ip, now, forzar = false }) {
  const curso = await one(tx, 'SELECT * FROM aula_courses WHERE id = $1 AND deleted_at IS NULL FOR UPDATE', [c.course_id]);
  if (!curso) throw conflict('El curso de esta clase ya no existe.');
  const { datos: enAula } = await datosDeClase(tx, c.lesson_id);
  if (!forzar && c.huella_base && huellaDeClase(enAula) !== c.huella_base) {
    throw conflict('Esta clase cambió en el aula después de que empezaste el borrador. Compara antes de reemplazarla.', { code: 'aula_cambio' });
  }
  const datos = await aplicar(tx, c.lesson_id, c.datos, now);
  await asegurarSlugsDeClases(tx, curso.id);
  const huellaBase = huellaDeClase((await datosDeClase(tx, c.lesson_id)).datos);

  if (!curso.current_version_id) return { datos, huellaBase, publicada: false, versionId: null, movidas: 0 };

  const vigente = await one(tx, 'SELECT snapshot FROM aula_course_versions WHERE id = $1', [curso.current_version_id]);
  const trabajo = await buildSnapshot(tx, curso.id);
  const { snapshot, agregada } = conClase(vigente.snapshot, trabajo, c.lesson_id);
  if (snapshot.fingerprint === vigente.snapshot.fingerprint) {
    return { datos, huellaBase, publicada: true, sinCambios: true, versionId: curso.current_version_id, movidas: 0 };
  }
  const { errors } = validateSnapshot(snapshot, curso);
  const propios = errors.filter((e) => !e.lessonId || e.lessonId === c.lesson_id);
  if (propios.length) throw badRequest(propios[0].message, { code: 'clase_incompleta', problemas: propios.map((e) => ({ ruta: '', mensaje: e.message })) });

  const { n } = await one(tx, 'SELECT COALESCE(max(version_number), 0)::int AS n FROM aula_course_versions WHERE course_id = $1', [curso.id]);
  const version = await one(
    tx,
    `INSERT INTO aula_course_versions (course_id, version_number, change_summary, snapshot, is_mandatory_update, published_by, published_by_email, published_at)
     VALUES ($1, $2, $3, $4, FALSE, $5, $6, $7) RETURNING id, version_number`,
    [curso.id, n + 1, `Studio · «${datos.title}»: ${motivo}`.slice(0, 1000), JSON.stringify(snapshot), actor.id, actor.email, now],
  );
  for (const [fileId, meta] of Object.entries(snapshot.files)) {
    await tx.query('INSERT INTO aula_version_files (course_version_id, file_id, downloadable) VALUES ($1, $2, $3)', [version.id, Number(fileId), meta.downloadable]);
  }
  await tx.query('UPDATE aula_courses SET current_version_id = $2, updated_by = $3 WHERE id = $1', [curso.id, version.id, actor.id]);

  // Quien ya terminó no se mueve si la clase es nueva: no se le reabre el curso.
  const movidas = await many(
    tx,
    `UPDATE aula_enrollments SET course_version_id = $3
      WHERE course_id = $1 AND course_version_id = $2 AND withdrawn_at IS NULL
        AND NOT ($4 AND progress_status IN ('completado', 'no_aprobado', 'pendiente_revision'))
      RETURNING id`,
    [curso.id, curso.current_version_id, version.id, agregada],
  );
  const antes = (vigente.snapshot.modules || []).flatMap((m) => m.lessons).find((l) => l.id === c.lesson_id);
  // Solo cambia la cuenta si cambió qué es obligatorio.
  if (agregada || antes?.isRequired !== datos.isRequired) for (const m of movidas) await recomputeEnrollment(tx, m.id, { now });

  const { total } = await one(tx, 'SELECT count(*)::int AS total FROM aula_enrollments WHERE course_id = $1 AND withdrawn_at IS NULL AND course_version_id IS DISTINCT FROM $2', [curso.id, version.id]);
  await audit(tx, {
    actor, ip, action: 'studio.publicar_clase', entityType: 'clase', entityId: c.lesson_id, courseId: curso.id, companyId: curso.company_id,
    summary: `Clase «${datos.title}» publicada desde Studio: versión ${version.version_number} de «${curso.title}». ${movidas.length} inscripciones siguen con su avance.`,
    after: { versionId: version.id, versionNumber: version.version_number, movidas: movidas.length, enVersionesAnteriores: total }, reason: motivo,
  });
  return { datos, huellaBase, publicada: true, versionId: version.id, numero: version.version_number, movidas: movidas.length, enVersionesAnteriores: total };
}
