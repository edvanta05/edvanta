/**
 * Edvanta Docs · una clase en el editor (CONTRATO.md, punto 4.4).
 *
 * Los bloques (aula_lesson_blocks) siguen siendo la fuente de verdad. El
 * documento de TipTap se guarda siempre como borrador del editor; los
 * bloques solo se reemplazan si todos son válidos (en una transacción).
 * Así nunca se pierde lo escrito y lo publicado nunca queda a medias.
 */
import { many, one } from './db.js';
import {
  AulaError, badRequest, bogotaYmd, bool, conflict, forbidden, int, notFound, oneOf, str,
} from './http.js';
import { audit } from './audit.js';
import { stableStringify } from './snapshot.js';
import { assertBlockFiles, blockDownloadable, blockFileIds } from './blocks.js';
import { filesMeta, readBlockInput, readLesson } from './structure.js';
import {
  claseConAcceso, esAdmin, exigir, nombreDe, personaDe,
} from './docs-acceso.js';
import {
  estadoDeClase, huellaDeBloques, huellaDeContenido, palabrasDeBloques, textoDeBusqueda,
} from './docs-contenido.js';
import { actualizarFichas, estadoDeCursoAhora } from './docs-fichas.js';

const MAX_DOCUMENTO = 2 * 1024 * 1024;
const MAX_BLOQUES = 1000;
const VERSION_CADA_MS = 10 * 60 * 1000;
const VERSIONES_GUARDADAS = 60;
const PRESENCIA_MS = 60 * 1000;
const has = (o, k) => Object.prototype.hasOwnProperty.call(o || {}, k);
const same = (a, b) => stableStringify(a ?? null) === stableStringify(b ?? null);

const bloqueRow = (b) => ({
  id: b.id, type: b.type, data: b.data, allowDownload: blockDownloadable(b.type, b.allow_download),
});

async function bloquesVivos(db, lessonId) {
  return many(
    db,
    `SELECT id, type, data, allow_download, sort_order FROM aula_lesson_blocks
      WHERE lesson_id = $1 AND deleted_at IS NULL ORDER BY sort_order, id`,
    [lessonId],
  );
}

const FICHA = `
  dc.*, ua.first_name AS act_first_name, ua.last_name AS act_last_name, ua.email AS act_email, ua.id AS act_id`;

async function leerFicha(db, lessonId) {
  return one(
    db,
    `SELECT ${FICHA} FROM aula_docs_clases dc LEFT JOIN aula_users ua ON ua.id = dc.actualizado_por WHERE dc.lesson_id = $1`,
    [lessonId],
  );
}

/** Quién más tiene abierta la clase (visto en los últimos 60 s). */
async function presentes(db, lessonId, userId, now) {
  const rows = await many(
    db,
    `SELECT p.user_id, p.editando, p.desde, u.first_name, u.last_name, u.email
       FROM aula_docs_presencia p JOIN aula_users u ON u.id = p.user_id
      WHERE p.lesson_id = $1 AND p.user_id <> $2 AND p.visto_en >= $3
      ORDER BY p.desde`,
    [lessonId, userId, new Date(now.getTime() - PRESENCIA_MS)],
  );
  return rows.map((r) => ({ id: r.user_id, nombre: nombreDe(r), editando: r.editando, desde: r.desde }));
}

async function evento(db, { tipo, userId, courseId, lessonId = null, datos = null, now }) {
  await db.query(
    'INSERT INTO aula_docs_eventos (tipo, user_id, course_id, lesson_id, datos, creado_en) VALUES ($1, $2, $3, $4, $5, $6)',
    [tipo, userId, courseId, lessonId, datos === null ? null : JSON.stringify(datos), now],
  );
}
export { evento as registrarEvento };

const estadoDeFicha = (f) => estadoDeClase({ estado: f?.estado, conContenido: f?.con_contenido, palabras: f?.palabras });

// ── Leer ────────────────────────────────────────────────────

export async function leerClase(db, user, lessonId, { now = new Date() } = {}) {
  const acceso = await claseConAcceso(db, user, lessonId);
  const l = acceso.row;
  await actualizarFichas(db, { lessonIds: [lessonId] });
  const [ficha, bloques, hermanas] = await Promise.all([
    leerFicha(db, lessonId),
    bloquesVivos(db, lessonId),
    many(
      db,
      `SELECT l.id, l.title FROM aula_lessons l
         JOIN aula_modules m ON m.id = l.module_id AND m.deleted_at IS NULL
        WHERE l.course_id = $1 AND l.deleted_at IS NULL
        ORDER BY m.sort_order, m.id, l.sort_order, l.id`,
      [l.course_id],
    ),
  ]);
  const i = hermanas.findIndex((h) => h.id === l.id);
  const fileIds = bloques.flatMap((b) => blockFileIds(b.type, b.data));
  const huella = huellaDeBloques(bloques);
  return {
    clase: {
      id: l.id,
      title: l.title,
      subtitle: l.subtitle || '',
      durationMinutes: l.duration_minutes,
      courseId: l.course_id,
      courseTitle: l.course_title,
      courseStatus: l.course_status,
      moduleId: l.module_id,
      moduleTitle: l.module_title,
      estado: estadoDeFicha(ficha),
      revision: ficha?.revision ?? 0,
      palabras: ficha?.palabras ?? 0,
      actualizadoEn: ficha?.actualizado_en ?? null,
      actualizadoPor: personaDe(ficha, 'act_'),
      notaEstado: ficha?.nota_estado || null,
    },
    bloques: bloques.map(bloqueRow),
    archivos: await filesMeta(db, fileIds),
    documento: ficha?.documento ?? null,
    documentoSincronizado: ficha ? ficha.sincronizado : true,
    bloquesCambiaronFuera: Boolean(ficha?.huella_bloques) && ficha.huella_bloques !== huella,
    navegacion: {
      anterior: i > 0 ? hermanas[i - 1] : null,
      siguiente: i >= 0 && i < hermanas.length - 1 ? hermanas[i + 1] : null,
    },
    permisos: {
      editar: acceso.permisos.editar,
      enviar: acceso.permisos.enviar,
      aprobar: acceso.permisos.aprobar,
      publicar: acceso.permisos.publicar,
      html: acceso.permisos.editar,
    },
    presentes: await presentes(db, lessonId, user.id, now),
  };
}

// ── Guardar ─────────────────────────────────────────────────

function leerCuerpoDeGuardado(body = {}) {
  const b = body || {};
  const forzar = bool(b.forzar, 'forzar', 'Forzar', { optional: true });
  const revision = forzar && (b.revision === undefined || b.revision === null)
    ? null
    : int(b.revision ?? 0, 'revision', 'La revisión', { min: 0 });
  const documento = b.documento ?? null;
  if (documento !== null && (typeof documento !== 'object' || Array.isArray(documento))) {
    throw badRequest('El documento del editor no tiene un formato válido.', { field: 'documento' });
  }
  if (documento !== null && JSON.stringify(documento).length > MAX_DOCUMENTO) {
    throw new AulaError(413, 'documento_muy_grande',
      'La clase es demasiado grande para guardarla de una vez (máximo 2 MB). Divídela en dos clases o pasa parte del contenido a archivos.');
  }
  if (!Array.isArray(b.bloques)) throw badRequest('Faltan los bloques de la clase.', { field: 'bloques' });
  if (b.bloques.length > MAX_BLOQUES) {
    throw badRequest(`Una clase admite como máximo ${MAX_BLOQUES} bloques. Divídela en dos clases.`, { field: 'bloques' });
  }
  const etiqueta = str(b.etiqueta, 'etiqueta', 'El nombre de la versión', { max: 80, optional: true });
  return {
    revision,
    forzar,
    documento,
    bloques: b.bloques,
    guardarVersion: bool(b.guardarVersion, 'guardarVersion', 'Guardar versión', { optional: true }) || Boolean(etiqueta),
    etiqueta,
    restaurado: b.restaurado === undefined || b.restaurado === null ? null : int(b.restaurado, 'restaurado', 'La versión restaurada', { min: 1 }),
    title: has(b, 'title') ? b.title : undefined,
    subtitle: has(b, 'subtitle') ? b.subtitle : undefined,
  };
}

const problema = (indice, err) => ({ indice, field: err?.extra?.field ?? null, message: err?.message || 'Este bloque no es válido.' });

/**
 * Valida los bloques enviados. Un bloque que ya existe en la clase y llega
 * sin cambios en sus datos se conserva tal cual (así los tipos que Docs no
 * edita, como `experiencia`, nunca se tocan).
 */
function validarBloques(enviados, actuales) {
  const porId = new Map(actuales.map((b) => [b.id, b]));
  const usados = new Set();
  const problemas = [];
  const lista = enviados.map((raw, indice) => {
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
      problemas.push({ indice, field: 'type', message: 'Este bloque no tiene un formato válido.' });
      return null;
    }
    const id = Number(raw.id);
    const actual = Number.isInteger(id) && porId.has(id) && !usados.has(id) ? porId.get(id) : null;
    if (actual && actual.type === raw.type && same(raw.data ?? {}, actual.data)) {
      usados.add(actual.id);
      let allowDownload;
      try {
        allowDownload = bool(raw.allowDownload, 'allowDownload', 'Permitir descarga', { optional: true });
      } catch (err) {
        problemas.push(problema(indice, err));
        return null;
      }
      return { indice, id: actual.id, type: actual.type, data: actual.data, allowDownload: Boolean(allowDownload), files: [], igual: true };
    }
    try {
      const input = readBlockInput(raw);
      const mismo = actual && actual.type === input.type ? actual.id : null;
      if (mismo) usados.add(mismo);
      return {
        indice, id: mismo, type: input.type, data: input.data, allowDownload: Boolean(input.allowDownload), files: input.files, igual: false,
      };
    } catch (err) {
      if (err?.status !== 400) throw err;
      problemas.push(problema(indice, err));
      return null;
    }
  });
  return { lista, problemas };
}

/** Archivos: que existan y estén listos, y (si no es admin) que la persona pueda usarlos. */
async function revisarArchivos(db, user, lista, problemas) {
  const conArchivos = lista.filter((b) => b && b.files.length);
  if (!conArchivos.length) return;
  try {
    await assertBlockFiles(db, conArchivos.flatMap((b) => b.files));
  } catch (err) {
    if (err?.status !== 400) throw err;
    for (const b of conArchivos) {
      try {
        await assertBlockFiles(db, b.files);
      } catch (e) {
        if (e?.status !== 400) throw e;
        problemas.push(problema(b.indice, e));
        b.malo = true;
      }
    }
  }
  if (esAdmin(user)) return;
  const ids = [...new Set(conArchivos.filter((b) => !b.malo).flatMap((b) => b.files.map((f) => f.fileId)))];
  if (!ids.length) return;
  const permitidos = new Set((await many(
    db,
    `SELECT f.id FROM aula_files f
      WHERE f.id = ANY($1::bigint[])
        AND (f.uploaded_by = $2 OR EXISTS (
              SELECT 1 FROM aula_block_files bf
                JOIN aula_lesson_blocks b ON b.id = bf.block_id
                JOIN aula_lessons l ON l.id = b.lesson_id
                JOIN aula_docs_asignaciones a ON a.course_id = l.course_id AND a.user_id = $2
               WHERE bf.file_id = f.id))`,
    [ids, user.id],
  )).map((r) => r.id));
  for (const b of conArchivos) {
    if (b.malo) continue;
    const ajeno = b.files.find((f) => !permitidos.has(f.fileId));
    if (ajeno) problemas.push({ indice: b.indice, field: ajeno.field, message: `${ajeno.label}: no encontramos el archivo. Vuelve a subirlo.` });
  }
}

/** Reemplaza los bloques de la clase por `lista` (ya validada). Devuelve si algo cambió. */
async function sincronizar(db, lessonId, lista, actuales, now) {
  const porId = new Map(actuales.map((b) => [b.id, b]));
  const conservados = new Set(lista.filter((b) => b.id).map((b) => b.id));
  const borrar = actuales.filter((b) => !conservados.has(b.id)).map((b) => b.id);
  const cambiar = [];
  const crear = [];
  lista.forEach((b, orden) => {
    if (b.id) {
      const a = porId.get(b.id);
      if (a.sort_order !== orden || !same(a.data, b.data) || Boolean(a.allow_download) !== b.allowDownload) {
        cambiar.push({ id: b.id, data: b.data, ad: b.allowDownload, so: orden, archivos: !b.igual });
      }
    } else {
      crear.push({ type: b.type, data: b.data, ad: b.allowDownload, so: orden, b });
    }
  });
  if (!borrar.length && !cambiar.length && !crear.length) return false;

  if (borrar.length) {
    await db.query('UPDATE aula_lesson_blocks SET deleted_at = $2 WHERE id = ANY($1::bigint[])', [borrar, now]);
  }
  if (cambiar.length) {
    await db.query(
      `UPDATE aula_lesson_blocks b
          SET data = x.data, allow_download = x.ad, sort_order = x.so
         FROM jsonb_to_recordset($1::jsonb) AS x(id bigint, data jsonb, ad boolean, so int)
        WHERE b.id = x.id`,
      [JSON.stringify(cambiar.map(({ archivos, ...c }) => c))],
    );
  }
  if (crear.length) {
    const nuevos = await many(
      db,
      `INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data, allow_download)
       SELECT $1, x.type, x.so, x.data, x.ad
         FROM jsonb_to_recordset($2::jsonb) AS x(type text, so int, data jsonb, ad boolean)
        ORDER BY x.so
       RETURNING id, sort_order`,
      [lessonId, JSON.stringify(crear.map(({ b, ...c }) => c))],
    );
    const porOrden = new Map(nuevos.map((n) => [n.sort_order, n.id]));
    for (const c of crear) c.b.id = porOrden.get(c.so);
  }
  // Archivos de los bloques nuevos o cambiados.
  const tocados = [...cambiar.filter((c) => c.archivos).map((c) => c.id), ...crear.map((c) => c.b.id)];
  if (tocados.length) {
    await db.query('DELETE FROM aula_block_files WHERE block_id = ANY($1::bigint[])', [tocados]);
    const filas = lista
      .filter((b) => tocados.includes(b.id))
      .flatMap((b) => [...new Set(b.files.map((f) => f.fileId))].map((fileId, i) => ({ block_id: b.id, file_id: fileId, sort_order: i })));
    if (filas.length) {
      await db.query(
        `INSERT INTO aula_block_files (block_id, file_id, sort_order)
         SELECT x.block_id, x.file_id, x.sort_order FROM jsonb_to_recordset($1::jsonb) AS x(block_id bigint, file_id bigint, sort_order int)`,
        [JSON.stringify(filas)],
      );
    }
  }
  return true;
}

async function anotarVersion(db, {
  lessonId, revision, autorId, documento, bloques, palabras, etiqueta = null, motivo, now,
}) {
  await db.query(
    `INSERT INTO aula_docs_historial (lesson_id, revision, autor_id, documento, bloques, palabras, etiqueta, motivo, creado_en)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)`,
    [lessonId, revision, autorId, documento === null ? null : JSON.stringify(documento), JSON.stringify(bloques), palabras, etiqueta, motivo, now],
  );
  // Las 60 más recientes por clase, más todas las que tienen nombre.
  await db.query(
    `DELETE FROM aula_docs_historial
      WHERE lesson_id = $1 AND etiqueta IS NULL
        AND id NOT IN (SELECT id FROM aula_docs_historial WHERE lesson_id = $1 ORDER BY creado_en DESC, id DESC LIMIT ${VERSIONES_GUARDADAS})`,
    [lessonId],
  );
}

/**
 * PUT /clases/:id/contenido. Siempre guarda el documento; reemplaza los
 * bloques solo si todos son válidos.
 */
export async function guardarContenido(db, user, lessonId, body, { now = new Date(), ip = null } = {}) {
  const input = leerCuerpoDeGuardado(body);
  return db.tx(async (tx) => {
    const acceso = await claseConAcceso(tx, user, lessonId);
    exigir(acceso, 'editar', 'No puedes editar las clases de este curso.');
    const l = acceso.row;
    await tx.query('INSERT INTO aula_docs_clases (lesson_id) VALUES ($1) ON CONFLICT (lesson_id) DO NOTHING', [lessonId]);
    const ficha = await one(tx, `SELECT ${FICHA} FROM aula_docs_clases dc LEFT JOIN aula_users ua ON ua.id = dc.actualizado_por WHERE dc.lesson_id = $1 FOR UPDATE OF dc`, [lessonId]);
    if (!input.forzar && input.revision !== ficha.revision) {
      throw new AulaError(409, 'revision_desactualizada',
        `${personaDe(ficha, 'act_')?.nombre || 'Otra persona'} guardó otra versión de esta clase mientras escribías. Elige qué versión conservar.`,
        { revision: ficha.revision, actualizadoPor: personaDe(ficha, 'act_'), actualizadoEn: ficha.actualizado_en });
    }
    const actuales = await bloquesVivos(tx, lessonId);
    const antes = {
      palabras: ficha.calculado_en ? ficha.palabras : palabrasDeBloques(actuales),
      documento: ficha.documento,
      bloques: actuales.map(bloqueRow),
    };

    // Título y subtítulo (no dependen de los bloques).
    const problemas = [];
    let datosClase = {};
    if (input.title !== undefined || input.subtitle !== undefined) {
      const pedido = {};
      if (input.title !== undefined) pedido.title = input.title;
      if (input.subtitle !== undefined) pedido.subtitle = input.subtitle;
      try {
        datosClase = readLesson(pedido, { partial: true });
      } catch (err) {
        if (err?.status !== 400) throw err;
        problemas.push(problema(null, err));
      }
    }
    const tituloCambia = (has(datosClase, 'title') && datosClase.title !== l.title)
      || (has(datosClase, 'subtitle') && (datosClase.subtitle || null) !== (l.subtitle || null));

    const { lista, problemas: deBloques } = validarBloques(input.bloques, actuales);
    problemas.push(...deBloques);
    if (!deBloques.length) await revisarArchivos(tx, user, lista, problemas);
    const bloquesValidos = !problemas.some((p) => p.indice !== null);

    // Guardar otra versión encima de la de otra persona: la suya queda en el historial.
    if (input.forzar && input.revision !== ficha.revision && ficha.actualizado_por && ficha.actualizado_por !== user.id) {
      await anotarVersion(tx, {
        lessonId, revision: ficha.revision, autorId: ficha.actualizado_por, documento: ficha.sincronizado ? null : ficha.documento,
        bloques: antes.bloques, palabras: antes.palabras, motivo: 'automatico', now,
      });
    }
    let restaurada = null;
    if (input.restaurado) {
      restaurada = await one(tx, 'SELECT id, revision, creado_en FROM aula_docs_historial WHERE id = $1 AND lesson_id = $2', [input.restaurado, lessonId]);
      if (!restaurada) throw badRequest('Esa versión no es de esta clase.', { field: 'restaurado' });
      await anotarVersion(tx, {
        lessonId, revision: ficha.revision, autorId: user.id, documento: ficha.sincronizado ? null : ficha.documento,
        bloques: antes.bloques, palabras: antes.palabras, motivo: 'antes_de_restaurar', now,
      });
    }

    if (tituloCambia) {
      const sets = [];
      const params = [lessonId];
      for (const [k, col] of [['title', 'title'], ['subtitle', 'subtitle']]) {
        if (!has(datosClase, k)) continue;
        params.push(datosClase[k]);
        sets.push(`${col} = $${params.length}`);
      }
      await tx.query(`UPDATE aula_lessons SET ${sets.join(', ')} WHERE id = $1`, params);
    }
    const titulo = datosClase.title ?? l.title;

    let bloquesCambiaron = false;
    let finales = actuales;
    if (bloquesValidos) {
      bloquesCambiaron = await sincronizar(tx, lessonId, lista, actuales, now);
      if (bloquesCambiaron) finales = await bloquesVivos(tx, lessonId);
    }
    const sincronizado = bloquesValidos;
    const documentoCambia = !same(input.documento, ficha.documento);
    const algoCambia = bloquesCambiaron || tituloCambia || documentoCambia || sincronizado !== ficha.sincronizado
      || !ficha.actualizado_en || Boolean(restaurada) || input.guardarVersion;

    // Palabras y búsqueda: lo que la persona ve en el editor.
    const paraContar = sincronizado ? finales : input.bloques;
    const palabras = palabrasDeBloques(paraContar);
    const conContenido = sincronizado
      ? finales.length > 0 && (!ficha.huella_plantilla || huellaDeContenido(finales) !== ficha.huella_plantilla)
      : palabras > 0 || input.bloques.length > 0;

    if (!algoCambia) {
      return respuesta(tx, { ficha, finales, sincronizado, problemas, estado: estadoDeFicha(ficha), courseId: l.course_id });
    }

    // Quien redacta y guarda una clase enviada o aprobada la vuelve a borrador.
    let estado = ficha.estado;
    const reabre = (bloquesCambiaron || documentoCambia || tituloCambia)
      && ['en_revision', 'aprobada'].includes(ficha.estado) && !esAdmin(user) && !acceso.roles.revisor;
    if (reabre) estado = 'borrador';

    const revision = ficha.revision + 1;
    const actualizado = await one(
      tx,
      `UPDATE aula_docs_clases
          SET revision = $2, documento = $3, sincronizado = $4,
              huella_bloques = CASE WHEN $4 THEN $5 ELSE huella_bloques END,
              bloques = $6, con_contenido = $7, palabras = $8, busqueda = $9, calculado_en = now(),
              actualizado_por = $10, actualizado_en = $11,
              estado = $12,
              estado_por = CASE WHEN $13 THEN $10 ELSE estado_por END,
              estado_en = CASE WHEN $13 THEN $11 ELSE estado_en END,
              nota_estado = CASE WHEN $13 THEN NULL ELSE nota_estado END
        WHERE lesson_id = $1
        RETURNING *`,
      [lessonId, revision, input.documento === null ? null : JSON.stringify(input.documento), sincronizado,
        huellaDeBloques(finales), sincronizado ? finales.length : ficha.bloques, conContenido, palabras,
        textoDeBusqueda(titulo, paraContar), user.id, now, estado, reabre],
    );

    // Trabajo del día (palabras nuevas) y presencia.
    const dia = bogotaYmd(now);
    await tx.query(
      `INSERT INTO aula_docs_trabajo (user_id, lesson_id, dia, palabras, guardados, ultimo_en)
       VALUES ($1, $2, $3, $4, 1, $5)
       ON CONFLICT (user_id, lesson_id, dia) DO UPDATE
          SET palabras = aula_docs_trabajo.palabras + EXCLUDED.palabras,
              guardados = aula_docs_trabajo.guardados + 1, ultimo_en = EXCLUDED.ultimo_en`,
      [user.id, lessonId, dia, Math.max(0, palabras - antes.palabras), now],
    );
    await tx.query(
      `INSERT INTO aula_docs_presencia (lesson_id, user_id, editando, desde, visto_en) VALUES ($1, $2, TRUE, $3, $3)
       ON CONFLICT (lesson_id, user_id) DO UPDATE SET editando = TRUE, visto_en = EXCLUDED.visto_en`,
      [lessonId, user.id, now],
    );

    // Historial.
    let motivo = null;
    if (restaurada) motivo = 'restauracion';
    else if (input.guardarVersion) motivo = 'manual';
    else if (reabre) motivo = 'estado';
    else {
      const reciente = await one(
        tx,
        'SELECT 1 FROM aula_docs_historial WHERE lesson_id = $1 AND autor_id = $2 AND creado_en > $3 LIMIT 1',
        [lessonId, user.id, new Date(now.getTime() - VERSION_CADA_MS)],
      );
      if (!reciente) motivo = 'automatico';
    }
    if (motivo) {
      await anotarVersion(tx, {
        lessonId, revision, autorId: user.id, documento: sincronizado ? null : input.documento,
        bloques: sincronizado ? finales.map(bloqueRow) : input.bloques, palabras, etiqueta: input.etiqueta, motivo, now,
      });
    }
    if (reabre) {
      await evento(tx, { tipo: 'clase_reabierta', userId: user.id, courseId: l.course_id, lessonId, now });
    }
    if (restaurada) {
      await evento(tx, { tipo: 'clase_restaurada', userId: user.id, courseId: l.course_id, lessonId, datos: { historialId: restaurada.id }, now });
      await audit(tx, {
        actor: { id: user.id, email: user.email }, ip, action: 'docs.restaurar', entityType: 'clase', entityId: lessonId, courseId: l.course_id,
        summary: `Clase «${titulo}» restaurada a una versión del ${bogotaYmd(restaurada.creado_en)}.`,
      });
    }
    return respuesta(tx, {
      ficha: { ...actualizado, act_id: user.id }, finales, sincronizado, problemas, estado: estadoDeFicha(actualizado), courseId: l.course_id,
    });
  });
}

async function respuesta(db, {
  ficha, finales, sincronizado, problemas, estado,
}) {
  return {
    revision: ficha.revision,
    actualizadoEn: ficha.actualizado_en,
    palabras: ficha.palabras,
    sincronizado,
    problemas,
    // Con sincronizado: false son los bloques vigentes, sin cambios (no los del borrador).
    bloques: finales.map(bloqueRow),
    estado,
  };
}

// ── Estado ──────────────────────────────────────────────────

const ESTADOS_DESTINO = ['en_revision', 'aprobada', 'cambios', 'borrador'];
const TIPO_DE_EVENTO = {
  en_revision: 'clase_enviada', aprobada: 'clase_aprobada', cambios: 'clase_devuelta', borrador: 'clase_borrador',
};
const NOMBRE_ESTADO = {
  pendiente: 'pendiente', borrador: 'borrador', en_revision: 'en revisión', cambios: 'con cambios pedidos', aprobada: 'aprobada',
};

/**
 * Cambia el estado de una clase dentro de una transacción ya abierta.
 * Lo usan POST /clases/:id/estado y POST /cursos/:id/enviar.
 */
export async function cambiarEstadoEn(tx, user, acceso, lessonId, { estado, nota = null }, { now, ip }) {
  const l = acceso.row;
  await tx.query('INSERT INTO aula_docs_clases (lesson_id) VALUES ($1) ON CONFLICT (lesson_id) DO NOTHING', [lessonId]);
  const ficha = await one(tx, 'SELECT * FROM aula_docs_clases WHERE lesson_id = $1 FOR UPDATE', [lessonId]);
  const actual = estadoDeFicha(ficha);
  const bloques = await bloquesVivos(tx, lessonId);
  const admin = esAdmin(user);

  if (estado === actual) throw conflict(`La clase ya está ${NOMBRE_ESTADO[actual]}.`);
  if (estado === 'en_revision') {
    exigir(acceso, 'enviar', 'No puedes enviar a revisión las clases de este curso.');
    if (actual === 'pendiente') {
      throw conflict('La clase todavía no tiene contenido propio. Escríbela antes de enviarla a revisión.', { code: 'clase_vacia' });
    }
    if (!['borrador', 'cambios'].includes(actual) && !(admin && actual === 'aprobada')) {
      throw conflict(`Una clase ${NOMBRE_ESTADO[actual]} no se puede enviar a revisión.`);
    }
    if (!bloques.length) throw conflict('La clase está vacía. Escríbela antes de enviarla a revisión.', { code: 'clase_vacia' });
    if (!ficha.sincronizado) {
      throw conflict('Hay bloques con problemas sin resolver. Corrígelos y guarda antes de enviar la clase a revisión.', { code: 'clase_con_problemas' });
    }
  } else if (estado === 'aprobada' || estado === 'cambios') {
    exigir(acceso, 'aprobar', 'Solo quien revisa este curso o la administración aprueba o devuelve clases.');
    const desde = estado === 'aprobada' ? ['en_revision'] : ['en_revision', 'aprobada'];
    if (admin && estado === 'aprobada') desde.push('borrador', 'cambios');
    if (!desde.includes(actual)) throw conflict(`Una clase ${NOMBRE_ESTADO[actual]} no se puede marcar como ${NOMBRE_ESTADO[estado]}.`);
    if (estado === 'aprobada' && !bloques.length) throw conflict('La clase está vacía: no se puede aprobar.', { code: 'clase_vacia' });
    if (estado === 'aprobada' && !ficha.sincronizado) {
      throw conflict('La clase tiene bloques con problemas sin resolver. Pide que los corrijan antes de aprobarla.', { code: 'clase_con_problemas' });
    }
    if (estado === 'cambios' && !(nota && nota.length >= 3)) {
      throw badRequest('Cuéntale a quien redacta qué debe cambiar (mínimo 3 caracteres).', { field: 'nota' });
    }
  } else {
    exigir(acceso, 'editar');
    if (!admin) throw forbidden('Solo la administración puede volver una clase a borrador.');
  }

  const sets = ['estado = $2', 'estado_por = $3', 'estado_en = $4', 'nota_estado = $5'];
  if (estado === 'en_revision') sets.push('enviada_por = $3', 'enviada_en = $4');
  if (estado === 'aprobada') sets.push('aprobada_por = $3', 'aprobada_en = $4');
  await tx.query(`UPDATE aula_docs_clases SET ${sets.join(', ')} WHERE lesson_id = $1`, [lessonId, estado, user.id, now, nota]);
  if (estado === 'cambios') {
    await tx.query(
      `INSERT INTO aula_docs_comentarios (lesson_id, autor_id, tipo, texto, creado_en) VALUES ($1, $2, 'revision', $3, $4)`,
      [lessonId, user.id, nota, now],
    );
  }
  await anotarVersion(tx, {
    lessonId, revision: ficha.revision, autorId: user.id, documento: ficha.sincronizado ? null : ficha.documento,
    bloques: bloques.map(bloqueRow), palabras: ficha.palabras, etiqueta: null, motivo: 'estado', now,
  });
  await evento(tx, { tipo: TIPO_DE_EVENTO[estado], userId: user.id, courseId: l.course_id, lessonId, datos: nota ? { nota } : null, now });
  await audit(tx, {
    actor: { id: user.id, email: user.email }, ip, action: 'docs.estado', entityType: 'clase', entityId: lessonId, courseId: l.course_id,
    summary: `Clase «${l.title}» de «${l.course_title}»: ${NOMBRE_ESTADO[actual]} → ${NOMBRE_ESTADO[estado]}.`,
    before: { estado: actual }, after: { estado, nota },
  });
  return estado;
}

export async function cambiarEstado(db, user, lessonId, body = {}, { now = new Date(), ip = null } = {}) {
  const estado = oneOf(body?.estado, 'estado', 'El estado', ESTADOS_DESTINO);
  const nota = str(body?.nota, 'nota', 'La nota', { max: 4000, optional: true });
  return db.tx(async (tx) => {
    const acceso = await claseConAcceso(tx, user, lessonId);
    const nuevo = await cambiarEstadoEn(tx, user, acceso, lessonId, { estado, nota }, { now, ip });
    return { estado: nuevo, curso: { estado: await estadoDeCursoAhora(tx, acceso.course.id) } };
  });
}

// ── Historial ───────────────────────────────────────────────

export async function historialDeClase(db, user, lessonId) {
  await claseConAcceso(db, user, lessonId);
  const rows = await many(
    db,
    `SELECT h.id, h.revision, h.creado_en, h.palabras, h.etiqueta, h.motivo,
            u.id AS autor_id, u.first_name AS autor_first_name, u.last_name AS autor_last_name, u.email AS autor_email
       FROM aula_docs_historial h LEFT JOIN aula_users u ON u.id = h.autor_id
      WHERE h.lesson_id = $1
      ORDER BY h.creado_en DESC, h.id DESC`,
    [lessonId],
  );
  return rows.map((r) => ({
    id: r.id, revision: r.revision, autor: personaDe(r, 'autor_'), creadoEn: r.creado_en, palabras: r.palabras, etiqueta: r.etiqueta, motivo: r.motivo,
  }));
}

export async function versionDeHistorial(db, user, historialId) {
  const h = await one(
    db,
    `SELECT h.*, u.id AS autor_id, u.first_name AS autor_first_name, u.last_name AS autor_last_name, u.email AS autor_email
       FROM aula_docs_historial h LEFT JOIN aula_users u ON u.id = h.autor_id WHERE h.id = $1`,
    [historialId],
  );
  if (!h) throw notFound('No encontramos esa versión.');
  try {
    await claseConAcceso(db, user, h.lesson_id);
  } catch (err) {
    if (err?.status === 404) throw notFound('No encontramos esa versión.');
    throw err;
  }
  return {
    id: h.id,
    lessonId: h.lesson_id,
    revision: h.revision,
    // null cuando la versión estaba sincronizada: el editor la arma desde `bloques`.
    documento: h.documento,
    bloques: h.bloques || [],
    palabras: h.palabras,
    creadoEn: h.creado_en,
    autor: personaDe(h, 'autor_'),
    etiqueta: h.etiqueta,
    motivo: h.motivo,
  };
}

// ── Presencia ───────────────────────────────────────────────

export async function latido(db, user, lessonId, body = {}, { now = new Date() } = {}) {
  await claseConAcceso(db, user, lessonId);
  const editando = bool(body?.editando, 'editando', 'Editando', { optional: true });
  await db.query(
    `INSERT INTO aula_docs_presencia (lesson_id, user_id, editando, desde, visto_en) VALUES ($1, $2, $3, $4, $4)
     ON CONFLICT (lesson_id, user_id) DO UPDATE
        SET editando = EXCLUDED.editando,
            desde = CASE WHEN aula_docs_presencia.visto_en < $5 THEN EXCLUDED.desde ELSE aula_docs_presencia.desde END,
            visto_en = EXCLUDED.visto_en`,
    [lessonId, user.id, Boolean(editando), now, new Date(now.getTime() - PRESENCIA_MS)],
  );
  return { presentes: await presentes(db, lessonId, user.id, now) };
}

export async function dejarClase(db, user, lessonId) {
  await db.query('DELETE FROM aula_docs_presencia WHERE lesson_id = $1 AND user_id = $2', [lessonId, user.id]);
  return { ok: true };
}

// ── Comentarios ─────────────────────────────────────────────

const comentarioRow = (r) => ({
  id: r.id,
  lessonId: r.lesson_id,
  autor: personaDe(r, 'autor_'),
  texto: r.texto,
  cita: r.cita,
  ancla: r.ancla,
  tipo: r.tipo,
  resuelto: r.resuelto,
  resueltoPor: personaDe(r, 'res_'),
  resueltoEn: r.resuelto_en,
  padreId: r.padre_id,
  creadoEn: r.creado_en,
  editadoEn: r.editado_en,
});

const COMENTARIO_SQL = `
  SELECT k.*, u.id AS autor_id, u.first_name AS autor_first_name, u.last_name AS autor_last_name, u.email AS autor_email,
         r.id AS res_id, r.first_name AS res_first_name, r.last_name AS res_last_name, r.email AS res_email
    FROM aula_docs_comentarios k
    LEFT JOIN aula_users u ON u.id = k.autor_id
    LEFT JOIN aula_users r ON r.id = k.resuelto_por`;

export async function comentariosDeClase(db, user, lessonId) {
  await claseConAcceso(db, user, lessonId);
  const rows = await many(db, `${COMENTARIO_SQL} WHERE k.lesson_id = $1 AND k.borrado_en IS NULL ORDER BY k.creado_en, k.id`, [lessonId]);
  return rows.map(comentarioRow);
}

function leerAncla(value) {
  if (value === undefined || value === null) return null;
  if (typeof value !== 'object' || Array.isArray(value) || JSON.stringify(value).length > 2000) {
    throw badRequest('La ubicación del comentario no tiene un formato válido.', { field: 'ancla' });
  }
  return value;
}

export async function comentar(db, user, lessonId, body = {}, { now = new Date() } = {}) {
  const b = body || {};
  const texto = str(b.texto, 'texto', 'El comentario', { max: 5000 });
  const cita = str(b.cita, 'cita', 'El texto citado', { max: 1000, optional: true });
  const ancla = leerAncla(b.ancla);
  const padreId = b.padreId === undefined || b.padreId === null ? null : int(b.padreId, 'padreId', 'El comentario original', { min: 1 });
  return db.tx(async (tx) => {
    const acceso = await claseConAcceso(tx, user, lessonId);
    if (acceso.course.status === 'archivado') throw conflict('El curso está archivado: no admite comentarios nuevos.');
    if (padreId) {
      const padre = await one(tx, 'SELECT id FROM aula_docs_comentarios WHERE id = $1 AND lesson_id = $2 AND borrado_en IS NULL', [padreId, lessonId]);
      if (!padre) throw badRequest('El comentario al que respondes ya no existe.', { field: 'padreId' });
    }
    const r = await one(
      tx,
      `INSERT INTO aula_docs_comentarios (lesson_id, autor_id, padre_id, tipo, texto, cita, ancla, creado_en)
       VALUES ($1, $2, $3, 'comentario', $4, $5, $6, $7) RETURNING id`,
      [lessonId, user.id, padreId, texto, cita, ancla === null ? null : JSON.stringify(ancla), now],
    );
    await evento(tx, { tipo: 'comentario', userId: user.id, courseId: acceso.course.id, lessonId, now });
    return comentarioRow(await one(tx, `${COMENTARIO_SQL} WHERE k.id = $1`, [r.id]));
  });
}

async function comentarioConAcceso(db, user, id) {
  const k = await one(db, 'SELECT * FROM aula_docs_comentarios WHERE id = $1 AND borrado_en IS NULL', [id]);
  if (!k) throw notFound('No encontramos ese comentario.');
  try {
    await claseConAcceso(db, user, k.lesson_id);
  } catch (err) {
    if (err?.status === 404) throw notFound('No encontramos ese comentario.');
    throw err;
  }
  return k;
}

export async function actualizarComentario(db, user, id, body = {}, { now = new Date() } = {}) {
  const k = await comentarioConAcceso(db, user, id);
  const b = body || {};
  const sets = [];
  const params = [id];
  if (has(b, 'texto')) {
    if (k.autor_id !== user.id) throw forbidden('Solo quien escribió el comentario puede cambiar su texto.');
    params.push(str(b.texto, 'texto', 'El comentario', { max: 5000 }));
    sets.push(`texto = $${params.length}`);
    params.push(now);
    sets.push(`editado_en = $${params.length}`);
  }
  if (has(b, 'resuelto')) {
    const resuelto = bool(b.resuelto, 'resuelto', 'Resuelto');
    params.push(resuelto);
    sets.push(`resuelto = $${params.length}`);
    params.push(resuelto ? user.id : null);
    sets.push(`resuelto_por = $${params.length}`);
    params.push(resuelto ? now : null);
    sets.push(`resuelto_en = $${params.length}`);
  }
  if (sets.length) await db.query(`UPDATE aula_docs_comentarios SET ${sets.join(', ')} WHERE id = $1`, params);
  return comentarioRow(await one(db, `${COMENTARIO_SQL} WHERE k.id = $1`, [id]));
}

export async function borrarComentario(db, user, id, { now = new Date() } = {}) {
  const k = await comentarioConAcceso(db, user, id);
  if (k.autor_id !== user.id && !esAdmin(user)) throw forbidden('Solo quien escribió el comentario o la administración puede borrarlo.');
  // Con sus respuestas.
  await db.query(
    'UPDATE aula_docs_comentarios SET borrado_en = $2 WHERE (id = $1 OR padre_id = $1) AND borrado_en IS NULL',
    [id, now],
  );
  return { ok: true };
}
