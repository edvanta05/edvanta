/**
 * Revisión de un paquete aplicada en el curso vigente, sin crear otro.
 *
 * Cada clase del paquete se busca por su título en el curso que el equipo
 * ya tiene asignado. Sus bloques se actualizan en el mismo lugar:
 *
 *   - la experiencia y el destacado reciben el contenido nuevo;
 *   - un PDF que ya está en la clase (mismo archivo) se deja, y uno que falta
 *     se agrega; el kit de descarga («archivos») se busca por su título;
 *   - lo que se agregó a mano en el panel se conserva, después.
 *
 * Luego se publica una versión nueva, como «Publicar» (queda anotada en
 * aula_republicaciones_aprobadas), y quien estaba inscrito pasa a esa versión. Las clases conservan su id, así
 * que nadie pierde su avance. Si una clase del paquete no existe en el curso
 * (cambió la estructura), la revisión no se aplica: no queda nada a medias.
 */
import { many } from './db.js';
import { datosConArchivo } from './importar-paquete.js';
import { createBlock, readBlockInput, reorderBlocks, updateBlock } from './structure.js';
import { publishCourse } from './courses.js';

/** Bloques que llevan archivo: los únicos que cambia la puesta al día de archivos. */
const CON_ARCHIVO = new Set(['pdf', 'archivos', 'presentacion', 'imagen', 'infografia', 'video', 'audio']);
const titulo = (t) => String(t || '').normalize('NFC').trim().toLowerCase();
// Igualdad sin importar el orden de las claves: jsonb las guarda en otro orden.
const canonico = (v) => (Array.isArray(v) ? v.map(canonico)
  : v && typeof v === 'object' ? Object.fromEntries(Object.keys(v).sort().map((k) => [k, canonico(v[k])])) : v);
const mismo = (a, b) => JSON.stringify(canonico(a)) === JSON.stringify(canonico(b));

/** El bloque del curso que corresponde a uno del paquete, si ya está. */
function correspondiente(bloques, usados, input) {
  const libres = bloques.filter((b) => b.type === input.type && !usados.has(b.id));
  if (input.type === 'pdf' || input.type === 'presentacion' || input.type === 'imagen' || input.type === 'infografia') {
    return libres.find((b) => Number(b.data?.fileId) === Number(input.data.fileId)) || null;
  }
  if (input.type === 'archivos') return libres.find((b) => titulo(b.data?.title) === titulo(input.data.title)) || null;
  if (input.type === 'enlace') {
    return libres.find((b) => b.data?.url === input.data.url)
      || libres.find((b) => titulo(b.data?.title) === titulo(input.data.title)) || null;
  }
  if (input.type === 'experiencia' || input.type === 'destacado') return libres[0] || null;
  return libres.find((b) => mismo(b.data, input.data)) || null;
}

/**
 * La pieza de Materiales de campo que es un enlace (sin archivo en el aula)
 * entra a la clase como bloque «enlace»: en el lugar de su PDF y, si la clase
 * no tiene ese PDF, después del kit que la nombra (el kit solo lleva archivos).
 */
function conEnlaces(bloques, ids, enlaces) {
  if (!enlaces.size) return bloques;
  const esEnlace = (k) => k !== undefined && !ids.has(k) && enlaces.has(k);
  const conPdf = new Set(bloques.filter((b) => b.type === 'pdf' && b.archivo).map((b) => b.archivo));
  const out = [];
  for (const b of bloques) {
    if (b.type === 'pdf' && esEnlace(b.archivo)) {
      out.push({ type: 'enlace', deMaterial: true, data: { url: enlaces.get(b.archivo), title: b.data?.title || 'Material de campo', description: b.data?.description || '' } });
      continue;
    }
    out.push(b);
    if (b.type === 'archivos') {
      for (const it of b.data?.items || []) {
        if (!esEnlace(it.archivo) || conPdf.has(it.archivo)) continue;
        out.push({
          type: 'enlace', deMaterial: true,
          data: { url: enlaces.get(it.archivo), title: `Material de campo · ${it.label || 'pieza'}`.slice(0, 200), description: it.description || '' },
        });
      }
    }
  }
  return out;
}

/**
 * Aplica el contenido del paquete al curso `cursoId`. Llamar dentro de una
 * transacción. `ids`: mapa clave de archivo → id; `sinDescarga`: claves
 * cuya pieza de Materiales de campo solo se muestra (no van en el kit ni se
 * descargan).
 */
export async function aplicarEnElLugar(tx, paquete, { cursoId, ids, sinDescarga = new Set(), enlaces = new Map(), revision, now = new Date(), soloArchivos = false }) {
  const lecciones = await many(
    tx,
    'SELECT id, title FROM aula_lessons WHERE course_id = $1 AND deleted_at IS NULL',
    [cursoId],
  );
  const porTitulo = new Map(lecciones.map((l) => [titulo(l.title), l]));
  const resumen = { clases: 0, actualizados: 0, agregados: 0, omitidos: 0 };

  for (const [ui, unidad] of paquete.unidades.entries()) {
    for (const [ci, clase] of unidad.clases.entries()) {
      const leccion = porTitulo.get(titulo(clase.title));
      if (!leccion && soloArchivos) continue;
      if (!leccion) {
        throw new Error(`Unidad ${ui + 1}, clase ${ci + 1}: «${clase.title}» no está en el curso vigente. La estructura cambió: esta revisión no se puede aplicar en el mismo curso.`);
      }
      resumen.clases += 1;
      const bloques = await many(
        tx,
        'SELECT id, type, data, allow_download FROM aula_lesson_blocks WHERE lesson_id = $1 AND deleted_at IS NULL ORDER BY sort_order, id',
        [leccion.id],
      );
      const usados = new Set();
      const orden = [];
      for (const bloque of conEnlaces(clase.bloques, ids, enlaces)) {
        // Archivo opcional que no se ha subido: el bloque se deja por fuera.
        if (bloque.archivo !== undefined && !ids.has(bloque.archivo)) { resumen.omitidos += 1; continue; }
        // Una pieza que solo se muestra no entra al kit de descarga.
        const conSello = bloque.type === 'archivos'
          ? { ...bloque, data: { ...bloque.data, items: (bloque.data?.items || []).filter((x) => !sinDescarga.has(x.archivo)) } }
          : bloque;
        const data = datosConArchivo(conSello, ids);
        if (bloque.type === 'archivos' && !data.items.length) { resumen.omitidos += 1; continue; }
        const allowDownload = sinDescarga.has(bloque.archivo) ? false : (bloque.allowDownload ?? false);
        const input = readBlockInput({ type: bloque.type, data, allowDownload });
        const actual = correspondiente(bloques, usados, input);
        // Al poner al día solo los archivos, el texto de la clase no se toca.
        if (soloArchivos && !CON_ARCHIVO.has(input.type) && !bloque.deMaterial) {
          if (actual) { usados.add(actual.id); orden.push(actual.id); }
          continue;
        }
        if (actual) {
          usados.add(actual.id);
          orden.push(actual.id);
          if (!mismo(actual.data, input.data) || Boolean(actual.allow_download) !== Boolean(input.allowDownload)) {
            await updateBlock(tx, actual.id, { data, allowDownload });
            resumen.actualizados += 1;
          }
          continue;
        }
        const { block } = await createBlock(tx, leccion.id, input);
        orden.push(block.id);
        resumen.agregados += 1;
      }
      if (orden.length) {
        const resto = bloques.filter((b) => !usados.has(b.id)).map((b) => b.id);
        await reorderBlocks(tx, leccion.id, [...orden, ...resto]);
      }
    }
  }

  // Sin nada nuevo, al poner al día los archivos no se publica otra versión.
  if (soloArchivos && !resumen.agregados && !resumen.actualizados) return resumen;
  // La versión nueva se publica ya; quien estaba inscrito pasa a ella.
  const nota = soloArchivos
    ? `Material de campo publicado: archivos nuevos en las clases del paquete «${paquete.clave}».`
    : `Revisión ${revision} del paquete «${paquete.clave}», aplicada en el mismo curso.`;
  let version = null;
  try {
    ({ version } = await publishCourse(tx, cursoId, { changeSummary: `Nueva versión aprobada por Dirección académica de Edvanta. ${nota}` }, {
      actor: { id: null, email: null }, ip: null, now,
    }));
  } catch (err) {
    // 409: la versión publicada ya tiene todo; no hay nada que publicar.
    if (err.status !== 409) throw err;
  }
  if (version) {
    await tx.query(
      `UPDATE aula_enrollments SET course_version_id = $2, updated_at = $3
        WHERE course_id = $1 AND withdrawn_at IS NULL AND course_version_id IS DISTINCT FROM $2`,
      [cursoId, version.id, now],
    );
  }
  await tx.query(
    `INSERT INTO aula_republicaciones_aprobadas (course_id, aprobado_por, nota, publicado_at, version_id)
     VALUES ($1, 'Dirección académica de Edvanta', $2, $3, $4)`,
    [cursoId, nota, now, version?.id ?? null],
  );
  resumen.version = version?.number ?? null;
  return resumen;
}
