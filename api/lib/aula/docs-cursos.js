/**
 * Edvanta Docs · cursos, estructura, producción, tablero, revisión y
 * búsqueda (CONTRATO.md, puntos 4.1 a 4.5 y 4.9).
 *
 * Reutiliza lo del Aula (courses.js y structure.js): Docs no tiene su
 * propia forma de crear, editar ni publicar cursos. Lo que agrega vive en
 * las tablas aula_docs_* (producción, asignaciones, fichas, actividad).
 *
 * Para miles de cursos: las listas se calculan en una sola consulta por
 * página (sin N+1) con los índices de la migración 315.
 */
import { many, one } from './db.js';
import {
  badRequest, bogotaYmd, bool, calendarDate, conflict, forbidden, idList, int, oneOf, paging, pageResult, str,
} from './http.js';
import { audit } from './audit.js';
import {
  createCourse, getCourse, publishCheck, publishCourse, readCourse, updateCourse,
} from './courses.js';
import {
  createLesson, createModule, deleteLesson, deleteModule, duplicateLesson, moveLesson,
  readLesson, readModule, reorderLessons, reorderModules, updateLesson, updateModule,
} from './structure.js';
import { rutaEnAula } from '../slugs-publicos.js';
import { reemplazarAnterioresAlPublicar } from './capacitaciones-reimportadas.js';
import {
  claseConAcceso, cursoConAcceso, esAdmin, exigir, exigirBorrable, nombreDe, personaDe, soloAdmin, unidadConAcceso,
} from './docs-acceso.js';
import {
  avanceDeCurso, conteoVacio, ESTADOS_CURSO, estadoDeClase, estadoDeCurso, fragmento, normalizarBusqueda,
  PRIORIDADES, SQL_ESTADO_CLASE, textoDeBloques,
} from './docs-contenido.js';
import { actualizarFichas, fichasDeClasesNuevas } from './docs-fichas.js';
import { bloquesParaClase, plantillaParaUsar } from './docs-plantillas.js';
import { cambiarEstadoEn, registrarEvento } from './docs-clases.js';

const has = (o, k) => Object.prototype.hasOwnProperty.call(o || {}, k);
const actorDe = (user) => ({ id: user.id, email: user.email });
const PRESENCIA_MS = 60 * 1000;

// Los campos que describen el curso: los edita quien lo redacta. El resto
// de readCourse (tipo, empresa, reglas, fechas) solo la administración.
const CAMPOS_DESCRIPTIVOS = [
  'title', 'shortDescription', 'descriptionHtml', 'category', 'level', 'tags', 'objective',
  'learningOutcomes', 'audience', 'prerequisites', 'durationMinutes', 'authorName', 'coverFileId',
];
const CAMPOS_DEL_CURSO = [
  ...CAMPOS_DESCRIPTIVOS, 'kind', 'companyId', 'modality', 'passingScore', 'maxAttempts', 'availableFrom',
  'availableUntil', 'sequential', 'videoCompletionPct', 'resourcesEnabled',
];
const CAMPOS_DE_PRODUCCION = ['prioridad', 'fechaLimite', 'notas', 'loteId'];

/** «a%b_c» → «a\%b\_c» para LIKE. */
const sinComodines = (s) => String(s).replace(/[\\%_]/g, (c) => `\\${c}`);
/** Minúsculas y sin tildes en SQL (sin depender de la extensión unaccent). */
const SIN_TILDES = (expr) => `translate(lower(${expr}), 'áéíóúüñàèìòùâêîôûäëïö', 'aeiouunaeiouaeiouaeio')`;

export function leerPrioridad(value, field = 'prioridad') {
  if (value === undefined || value === null || value === '') return null;
  if (typeof value === 'number' || /^\d$/.test(String(value))) {
    return int(value, field, 'La prioridad', { min: 1, max: 3 });
  }
  const p = PRIORIDADES[String(value).trim().toLowerCase()];
  if (!p) throw badRequest('La prioridad es alta, media o baja.', { field });
  return p;
}

// ── Consulta base de cursos ─────────────────────────────────

/**
 * WITH … fin: un curso por fila con su estado de producción calculado.
 * `params` es el arreglo de parámetros que se va llenando.
 */
function sqlCursos(user, filtros, params) {
  const p = (v) => {
    params.push(v);
    return `$${params.length}`;
  };
  const where = ['c.deleted_at IS NULL'];
  if (!filtros.archivados) where.push("c.status <> 'archivado'");
  if (!esAdmin(user)) {
    where.push(`EXISTS (SELECT 1 FROM aula_docs_asignaciones a WHERE a.course_id = c.id AND a.user_id = ${p(user.id)})`);
  }
  if (filtros.q) where.push(`${SIN_TILDES('c.title')} LIKE ${SIN_TILDES(p(`%${sinComodines(filtros.q)}%`))}`);
  if (filtros.redactor) {
    where.push(`EXISTS (SELECT 1 FROM aula_docs_asignaciones a WHERE a.course_id = c.id AND a.rol = 'redactor' AND a.user_id = ${p(filtros.redactor)})`);
  }
  if (filtros.lote) where.push(`dcur.lote_id = ${p(filtros.lote)}`);
  if (filtros.categoria) where.push(`lower(c.category) = lower(${p(filtros.categoria)})`);
  if (filtros.nivel) where.push(`c.level = ${p(filtros.nivel)}`);
  if (filtros.ids) where.push(`c.id = ANY(${p(filtros.ids)}::bigint[])`);
  return `
    WITH base AS (
      SELECT c.id, c.title, c.category, c.level, c.status, c.kind, c.updated_at, c.current_version_id,
             COALESCE(dcur.prioridad, 2) AS prioridad, dcur.fecha_limite, dcur.lote_id, dcur.estructura_en,
             lo.nombre AS lote_nombre, v.published_at AS version_en
        FROM aula_courses c
        LEFT JOIN aula_docs_cursos dcur ON dcur.course_id = c.id
        LEFT JOIN aula_docs_lotes lo ON lo.id = dcur.lote_id
        LEFT JOIN aula_course_versions v ON v.id = c.current_version_id
       WHERE ${where.join(' AND ')}
    ),
    cl AS (
      SELECT l.course_id,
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
       WHERE l.deleted_at IS NULL AND l.course_id IN (SELECT id FROM base)
       GROUP BY l.course_id
    ),
    asg AS (
      SELECT course_id, count(*) FILTER (WHERE rol = 'redactor')::int AS redactores
        FROM aula_docs_asignaciones WHERE course_id IN (SELECT id FROM base) GROUP BY course_id
    ),
    calc AS (
      SELECT b.*,
             COALESCE(cl.total, 0) AS total, COALESCE(cl.pendiente, 0) AS pendiente, COALESCE(cl.borrador, 0) AS borrador,
             COALESCE(cl.en_revision, 0) AS en_revision, COALESCE(cl.cambios, 0) AS cambios, COALESCE(cl.aprobada, 0) AS aprobada,
             COALESCE(cl.palabras, 0) AS palabras,
             GREATEST(b.updated_at, cl.docs_en, b.estructura_en) AS actualizado_en,
             COALESCE(b.status = 'publicado' AND (cl.docs_en > b.version_en OR b.estructura_en > b.version_en), FALSE) AS cambios_sin_publicar,
             CASE
               WHEN b.status = 'publicado' THEN 'publicado'
               WHEN COALESCE(cl.cambios, 0) > 0 THEN 'cambios'
               WHEN COALESCE(cl.total, 0) > 0 AND cl.aprobada = cl.total THEN 'aprobado'
               WHEN COALESCE(cl.total, 0) > 0 AND cl.en_revision > 0 AND cl.en_revision + cl.aprobada = cl.total THEN 'en_revision'
               WHEN COALESCE(asg.redactores, 0) > 0 THEN 'en_redaccion'
               ELSE 'por_asignar'
             END AS estado
        FROM base b
        LEFT JOIN cl ON cl.course_id = b.id
        LEFT JOIN asg ON asg.course_id = b.id
    ),
    fin AS (
      SELECT calc.*,
             CASE WHEN estado = 'publicado' THEN 100
                  WHEN total = 0 THEN 0
                  ELSE round((borrador * 50 + cambios * 50 + en_revision * 75 + aprobada * 100)::numeric / total)::int
             END AS avance
        FROM calc
    )`;
}

const ORDENES = {
  actualizado: { col: 'fin.actualizado_en', dir: 'DESC' },
  titulo: { col: 'lower(fin.title)', dir: 'ASC' },
  fecha_limite: { col: 'fin.fecha_limite', dir: 'ASC' },
  prioridad: { col: 'fin.prioridad', dir: 'ASC', luego: 'fin.fecha_limite ASC NULLS LAST' },
  avance: { col: 'fin.avance', dir: 'DESC' },
};

function leerFiltros(query = {}) {
  const q = typeof query.q === 'string' ? query.q.trim().slice(0, 160) : '';
  const num = (v) => (Number.isInteger(Number(v)) && Number(v) > 0 ? Number(v) : null);
  return {
    q,
    estado: ESTADOS_CURSO.includes(query.estado) ? query.estado : null,
    redactor: num(query.redactor),
    lote: num(query.lote),
    categoria: typeof query.categoria === 'string' && query.categoria.trim() ? query.categoria.trim().slice(0, 80) : null,
    nivel: ['basico', 'intermedio', 'avanzado'].includes(query.nivel) ? query.nivel : null,
    vencidos: query.vencidos === '1' || query.vencidos === 'true',
    archivados: query.archivados === '1' || query.archivados === 'true',
  };
}

async function personasDeCursos(db, courseIds) {
  const out = new Map(courseIds.map((id) => [id, { redactores: [], revisores: [] }]));
  if (!courseIds.length) return out;
  const rows = await many(
    db,
    `SELECT a.course_id, a.rol, u.id, u.first_name, u.last_name, u.email
       FROM aula_docs_asignaciones a JOIN aula_users u ON u.id = a.user_id AND u.deleted_at IS NULL
      WHERE a.course_id = ANY($1::bigint[])
      ORDER BY a.asignado_en, u.id`,
    [courseIds],
  );
  for (const r of rows) {
    out.get(r.course_id)?.[r.rol === 'revisor' ? 'revisores' : 'redactores'].push({ id: r.id, nombre: nombreDe(r), email: r.email });
  }
  return out;
}

/** GET /cursos */
export async function listarCursos(db, user, query = {}, { now = new Date() } = {}) {
  const pg = paging(query, { defaultSize: 25, maxSize: 100 });
  const filtros = leerFiltros(query);
  const params = [];
  const base = sqlCursos(user, filtros, params);
  const extra = [];
  if (filtros.estado) {
    params.push(filtros.estado);
    extra.push(`fin.estado = $${params.length}`);
  }
  if (filtros.vencidos) {
    params.push(bogotaYmd(now));
    extra.push(`fin.fecha_limite < $${params.length}::date AND fin.estado NOT IN ('aprobado', 'publicado')`);
  }
  const orden = ORDENES[query.orden] || ORDENES.actualizado;
  const dir = query.dir === 'asc' ? 'ASC' : query.dir === 'desc' ? 'DESC' : orden.dir;
  params.push(pg.size, pg.offset);
  const rows = await many(
    db,
    `${base}
     SELECT fin.*, count(*) OVER()::int AS total_filas
       FROM fin
      ${extra.length ? `WHERE ${extra.join(' AND ')}` : ''}
      ORDER BY ${orden.col} ${dir} NULLS LAST${orden.luego ? `, ${orden.luego}` : ''}, fin.id DESC
      LIMIT $${params.length - 1} OFFSET $${params.length}`,
    params,
  );
  const personas = await personasDeCursos(db, rows.map((r) => r.id));
  const items = rows.map((r) => {
    const gente = personas.get(r.id);
    return {
      id: r.id,
      title: r.title,
      category: r.category || '',
      level: r.level,
      kind: r.kind,
      status: r.status,
      estado: r.estado,
      prioridad: r.prioridad,
      fechaLimite: r.fecha_limite,
      lote: r.lote_id ? { id: r.lote_id, nombre: r.lote_nombre } : null,
      redactores: gente.redactores.map(({ id, nombre }) => ({ id, nombre })),
      revisores: gente.revisores.map(({ id, nombre }) => ({ id, nombre })),
      clases: {
        total: r.total, pendiente: r.pendiente, borrador: r.borrador, en_revision: r.en_revision, cambios: r.cambios, aprobada: r.aprobada,
      },
      avance: r.avance,
      palabras: r.palabras,
      actualizadoEn: r.actualizado_en,
      publicado: r.status === 'publicado',
      cambiosSinPublicar: r.cambios_sin_publicar,
    };
  });
  return pageResult(items, rows[0]?.total_filas ?? 0, pg);
}

// ── Un curso ────────────────────────────────────────────────

/** Filas de clases para el curso (estado, palabras, quién y quién la tiene abierta). */
async function filasDeClases(db, lessonIds, { now = new Date() } = {}) {
  const out = new Map();
  if (!lessonIds.length) return out;
  const [fichas, abiertas] = await Promise.all([
    many(
      db,
      `SELECT l.id, l.title, l.subtitle, l.duration_minutes, l.module_id,
              dc.estado, dc.con_contenido, dc.palabras, dc.revision, dc.actualizado_en,
              (SELECT count(*)::int FROM aula_lesson_blocks b WHERE b.lesson_id = l.id AND b.deleted_at IS NULL) AS bloques,
              u.id AS act_id, u.first_name AS act_first_name, u.last_name AS act_last_name, u.email AS act_email
         FROM aula_lessons l
         LEFT JOIN aula_docs_clases dc ON dc.lesson_id = l.id
         LEFT JOIN aula_users u ON u.id = dc.actualizado_por
        WHERE l.id = ANY($1::bigint[])`,
      [lessonIds],
    ),
    many(
      db,
      `SELECT p.lesson_id, u.id, u.first_name, u.last_name, u.email
         FROM aula_docs_presencia p JOIN aula_users u ON u.id = p.user_id
        WHERE p.lesson_id = ANY($1::bigint[]) AND p.editando AND p.visto_en >= $2
        ORDER BY p.desde`,
      [lessonIds, new Date(now.getTime() - PRESENCIA_MS)],
    ),
  ]);
  const editando = new Map();
  for (const a of abiertas) {
    if (!editando.has(a.lesson_id)) editando.set(a.lesson_id, []);
    editando.get(a.lesson_id).push({ id: a.id, nombre: nombreDe(a) });
  }
  for (const f of fichas) {
    out.set(f.id, {
      id: f.id,
      moduleId: f.module_id,
      title: f.title,
      subtitle: f.subtitle || '',
      durationMinutes: f.duration_minutes,
      estado: estadoDeClase({ estado: f.estado, conContenido: f.con_contenido, palabras: f.palabras }),
      palabras: f.palabras ?? 0,
      revision: f.revision ?? 0,
      bloques: f.bloques,
      actualizadoEn: f.actualizado_en ?? null,
      actualizadoPor: personaDe(f, 'act_'),
      editando: editando.get(f.id) || [],
    });
  }
  return out;
}

export async function filaDeClase(db, lessonId, opts) {
  return (await filasDeClases(db, [lessonId], opts)).get(lessonId);
}

/** GET /cursos/:id */
export async function leerCurso(db, user, courseId, { now = new Date(), siteUrl = '' } = {}) {
  const acceso = await cursoConAcceso(db, user, courseId);
  await actualizarFichas(db, { courseId });
  const c = await getCourse(db, courseId);
  const lessonIds = c.outline.flatMap((m) => m.lessons.map((l) => l.id));
  const [clases, produccion, personas] = await Promise.all([
    filasDeClases(db, lessonIds, { now }),
    one(
      db,
      `SELECT dcur.*, lo.nombre AS lote_nombre FROM aula_docs_cursos dcur
         LEFT JOIN aula_docs_lotes lo ON lo.id = dcur.lote_id WHERE dcur.course_id = $1`,
      [courseId],
    ),
    personasDeCursos(db, [courseId]),
  ]);
  const conteo = conteoVacio();
  for (const l of clases.values()) {
    conteo.total += 1;
    conteo[l.estado] += 1;
  }
  const gente = personas.get(courseId);
  const publicado = c.status === 'publicado';
  return {
    curso: {
      id: c.id,
      title: c.title,
      kind: c.kind,
      companyName: c.companyName || null,
      shortDescription: c.shortDescription,
      descriptionHtml: c.descriptionHtml,
      category: c.category,
      level: c.level,
      tags: c.tags,
      objective: c.objective,
      learningOutcomes: c.learningOutcomes,
      audience: c.audience,
      prerequisites: c.prerequisites,
      durationMinutes: c.durationMinutes,
      authorName: c.authorName,
      coverFileId: c.coverFileId,
      status: c.status,
      publicado,
      cambiosSinPublicar: publicado && c.hasUnpublishedChanges,
      versionPublicada: c.version,
      urlAula: publicado ? `${String(siteUrl || '').replace(/\/+$/, '')}${await rutaEnAula(db, courseId)}` : null,
    },
    produccion: {
      estado: estadoDeCurso({ publicado, clases: conteo, redactores: gente.redactores.length }),
      avance: avanceDeCurso({ publicado, clases: conteo }),
      clases: conteo,
      prioridad: produccion?.prioridad ?? 2,
      fechaLimite: produccion?.fecha_limite ?? null,
      notas: produccion?.notas || '',
      lote: produccion?.lote_id ? { id: produccion.lote_id, nombre: produccion.lote_nombre } : null,
    },
    asignaciones: gente,
    unidades: c.outline.map((m) => ({
      id: m.id,
      title: m.title,
      description: m.description || '',
      clases: m.lessons.map((l) => ({ ...clases.get(l.id), publicada: l.published })),
    })),
    permisos: {
      editar: acceso.permisos.editar,
      estructura: acceso.permisos.estructura,
      asignar: acceso.permisos.asignar,
      aprobar: acceso.permisos.aprobar,
      publicar: acceso.permisos.publicar,
      enviar: acceso.permisos.enviar,
    },
  };
}

// ── Crear la estructura de un curso de una vez ──────────────

/**
 * Crea unidades y clases (con los bloques de la plantilla, si hay) en tres
 * inserciones. `unidades`: [{ title, description?, clases: [{ title, subtitle?, durationMinutes? }] }].
 */
export async function crearEstructura(tx, { courseId, courseTitle, unidades, plantilla = null }) {
  if (!unidades.length) return { unidades: 0, clases: 0 };
  const { n: desde } = await one(tx, 'SELECT COALESCE(max(sort_order), -1) + 1 AS n FROM aula_modules WHERE course_id = $1 AND deleted_at IS NULL', [courseId]);
  const modulos = await many(
    tx,
    `INSERT INTO aula_modules (course_id, title, description, sort_order)
     SELECT $1, x.title, x.description, x.so FROM jsonb_to_recordset($2::jsonb) AS x(title text, description text, so int)
      ORDER BY x.so
     RETURNING id, sort_order`,
    [courseId, JSON.stringify(unidades.map((u, i) => ({ title: u.title, description: u.description || null, so: desde + i })))],
  );
  const moduloPorOrden = new Map(modulos.map((m) => [m.sort_order, m.id]));
  const clases = unidades.flatMap((u, i) => u.clases.map((c, j) => ({
    module_id: moduloPorOrden.get(desde + i), title: c.title, subtitle: c.subtitle || null, minutos: c.durationMinutes ?? null, so: j,
  })));
  if (!clases.length) return { unidades: modulos.length, clases: 0 };
  const creadas = await many(
    tx,
    `INSERT INTO aula_lessons (course_id, module_id, title, subtitle, duration_minutes, sort_order)
     SELECT $1, x.module_id, x.title, x.subtitle, x.minutos, x.so
       FROM jsonb_to_recordset($2::jsonb) AS x(module_id bigint, title text, subtitle text, minutos int, so int)
      ORDER BY x.module_id, x.so
     RETURNING id, module_id, sort_order, title`,
    [courseId, JSON.stringify(clases)],
  );
  const bloquesPorClase = creadas.map((l) => ({
    id: l.id, title: l.title, bloques: bloquesParaClase(plantilla, { clase: l.title, curso: courseTitle }),
  }));
  const filas = bloquesPorClase.flatMap((l) => l.bloques.map((b, so) => ({ lesson_id: l.id, type: b.type, so, data: b.data })));
  if (filas.length) {
    await tx.query(
      `INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data, allow_download)
       SELECT x.lesson_id, x.type, x.so, x.data, FALSE
         FROM jsonb_to_recordset($1::jsonb) AS x(lesson_id bigint, type text, so int, data jsonb)`,
      [JSON.stringify(filas)],
    );
  }
  await fichasDeClasesNuevas(tx, bloquesPorClase, { plantilla: Boolean(plantilla) });
  return { unidades: modulos.length, clases: creadas.length };
}

function leerUnidades(value) {
  if (value === undefined || value === null) return [];
  if (!Array.isArray(value)) throw badRequest('Las unidades no tienen un formato válido.', { field: 'unidades' });
  if (value.length > 100) throw badRequest('Un curso admite como máximo 100 unidades al crearlo.', { field: 'unidades' });
  return value.map((u, i) => {
    const unidad = readModule({ title: u?.title, description: u?.description ?? null });
    const clases = Array.isArray(u?.clases) ? u.clases : [];
    if (clases.length > 200) throw badRequest(`Unidad ${i + 1}: máximo 200 clases.`, { field: 'unidades' });
    return {
      ...unidad,
      clases: clases.map((c) => {
        const l = readLesson({ title: c?.title, subtitle: c?.subtitle ?? null, durationMinutes: c?.durationMinutes ?? null });
        return { title: l.title, subtitle: l.subtitle, durationMinutes: l.durationMinutes };
      }),
    };
  });
}

/** Producción (prioridad, fecha límite, notas, lote): solo administración. */
function leerProduccion(body) {
  const out = {};
  if (has(body, 'prioridad')) out.prioridad = leerPrioridad(body.prioridad) ?? 2;
  if (has(body, 'fechaLimite')) out.fechaLimite = calendarDate(body.fechaLimite, 'fechaLimite', 'La fecha límite', { optional: true });
  if (has(body, 'notas')) out.notas = str(body.notas, 'notas', 'Las notas', { max: 4000, optional: true });
  if (has(body, 'loteId')) {
    out.loteId = body.loteId === null || body.loteId === '' ? null : int(body.loteId, 'loteId', 'El lote', { min: 1 });
  }
  return out;
}

async function guardarProduccion(tx, courseId, prod) {
  if (!Object.keys(prod).length) return;
  if (prod.loteId) {
    const lote = await one(tx, 'SELECT id FROM aula_docs_lotes WHERE id = $1', [prod.loteId]);
    if (!lote) throw badRequest('Ese lote no existe.', { field: 'loteId' });
  }
  await tx.query(
    `INSERT INTO aula_docs_cursos (course_id, prioridad, fecha_limite, notas, lote_id)
     VALUES ($1, COALESCE($2, 2), $3, $4, $5)
     ON CONFLICT (course_id) DO UPDATE SET
       prioridad = CASE WHEN $6 THEN COALESCE($2, 2) ELSE aula_docs_cursos.prioridad END,
       fecha_limite = CASE WHEN $7 THEN $3 ELSE aula_docs_cursos.fecha_limite END,
       notas = CASE WHEN $8 THEN $4 ELSE aula_docs_cursos.notas END,
       lote_id = CASE WHEN $9 THEN $5 ELSE aula_docs_cursos.lote_id END,
       actualizado_en = now()`,
    [courseId, prod.prioridad ?? null, prod.fechaLimite ?? null, prod.notas ?? null, prod.loteId ?? null,
      has(prod, 'prioridad'), has(prod, 'fechaLimite'), has(prod, 'notas'), has(prod, 'loteId')],
  );
}

/** Anota que la estructura cambió desde Docs (cambios sin publicar en la lista). */
async function marcarEstructura(db, courseId, now) {
  await db.query(
    `INSERT INTO aula_docs_cursos (course_id, estructura_en) VALUES ($1, $2)
     ON CONFLICT (course_id) DO UPDATE SET estructura_en = EXCLUDED.estructura_en`,
    [courseId, now],
  );
}

/** POST /cursos (administración) */
export async function crearCurso(db, user, body = {}, { now = new Date(), ip = null, siteUrl = '' } = {}) {
  soloAdmin(user, 'Los cursos nuevos los crea la administración. Pídele que te asigne uno.');
  const b = body || {};
  const input = readCourse({
    title: b.title, category: b.category ?? null, level: b.level ?? null, shortDescription: b.shortDescription ?? null,
  });
  const unidades = leerUnidades(b.unidades);
  const prod = leerProduccion(b);
  const plantilla = await plantillaParaUsar(db, b.plantillaId);
  const id = await db.tx(async (tx) => {
    const curso = await createCourse(tx, input, { actor: actorDe(user), ip, now });
    await crearEstructura(tx, { courseId: curso.id, courseTitle: curso.title, unidades, plantilla });
    await guardarProduccion(tx, curso.id, { prioridad: 2, ...prod });
    await registrarEvento(tx, { tipo: 'curso_creado', userId: user.id, courseId: curso.id, now });
    return curso.id;
  });
  return leerCurso(db, user, id, { now, siteUrl });
}

/** PATCH /cursos/:id */
export async function actualizarCurso(db, user, courseId, body = {}, { now = new Date(), ip = null, siteUrl = '' } = {}) {
  const b = body || {};
  const admin = esAdmin(user);
  const acceso = await cursoConAcceso(db, user, courseId);
  const pedidos = Object.keys(b).filter((k) => CAMPOS_DEL_CURSO.includes(k));
  const prodPedida = Object.keys(b).filter((k) => CAMPOS_DE_PRODUCCION.includes(k));
  if (!admin) {
    const reglas = pedidos.filter((k) => !CAMPOS_DESCRIPTIVOS.includes(k));
    if (reglas.length || prodPedida.length) {
      throw forbidden('Las reglas del curso, la prioridad, la fecha límite y el lote los cambia la administración.');
    }
  }
  if (pedidos.length) exigir(acceso, 'editar', 'No puedes editar este curso.');
  const input = readCourse(Object.fromEntries(pedidos.map((k) => [k, b[k]])), { partial: true });
  const prod = admin ? leerProduccion(b) : {};
  if (!admin && input.coverFileId) {
    const propia = await one(
      db,
      `SELECT 1 FROM aula_files f WHERE f.id = $1 AND (f.uploaded_by = $2
         OR f.id = (SELECT cover_file_id FROM aula_courses WHERE id = $3))`,
      [input.coverFileId, user.id, courseId],
    );
    if (!propia) throw badRequest('La portada no terminó de subirse o no es una imagen válida.', { field: 'coverFileId' });
  }
  await db.tx(async (tx) => {
    if (Object.keys(input).length) await updateCourse(tx, courseId, input, { actor: actorDe(user), ip });
    if (Object.keys(prod).length) {
      await guardarProduccion(tx, courseId, prod);
      await audit(tx, {
        actor: actorDe(user), ip, action: 'docs.produccion', entityType: 'curso', entityId: courseId, courseId,
        summary: `Producción de «${acceso.course.title}» actualizada.`, after: prod,
      });
    }
  });
  return leerCurso(db, user, courseId, { now, siteUrl });
}

// ── Asignaciones ────────────────────────────────────────────

async function personasValidas(db, ids, campo) {
  if (!ids.length) return [];
  const rows = await many(
    db,
    `SELECT id, first_name, last_name, email, role, status FROM aula_users
      WHERE id = ANY($1::bigint[]) AND deleted_at IS NULL AND role IN ('redactor', 'admin')`,
    [ids],
  );
  if (rows.length !== ids.length) {
    throw badRequest('Alguna de las personas elegidas no es del equipo de redacción o ya no existe.', { field: campo });
  }
  const suspendida = rows.find((r) => r.status === 'suspended');
  if (suspendida) throw badRequest(`${nombreDe(suspendida)} tiene la cuenta suspendida. Reactívala antes de asignarle cursos.`, { field: campo });
  return rows;
}

const listaDeIds = (value, campo, label) => (value === undefined || value === null || (Array.isArray(value) && !value.length)
  ? [] : idList(value, campo, label, { max: 50 }));

/** PUT /cursos/:id/asignaciones (administración) */
export async function asignarCurso(db, user, courseId, body = {}, { now = new Date(), ip = null } = {}) {
  soloAdmin(user, 'Las asignaciones las hace la administración.');
  const redactores = listaDeIds(body?.redactores, 'redactores', 'Quienes redactan');
  const revisores = listaDeIds(body?.revisores, 'revisores', 'Quienes revisan');
  await db.tx(async (tx) => {
    const acceso = await cursoConAcceso(tx, user, courseId);
    if (acceso.course.status === 'archivado') throw conflict('El curso está archivado. Restáuralo antes de asignarlo.');
    await personasValidas(tx, redactores, 'redactores');
    await personasValidas(tx, revisores, 'revisores');
    const antes = await personasDeCursos(tx, [courseId]);
    await tx.query(
      `DELETE FROM aula_docs_asignaciones
        WHERE course_id = $1 AND ((rol = 'redactor' AND NOT (user_id = ANY($2::bigint[])))
                               OR (rol = 'revisor' AND NOT (user_id = ANY($3::bigint[]))))`,
      [courseId, redactores, revisores],
    );
    await tx.query(
      `INSERT INTO aula_docs_asignaciones (course_id, user_id, rol, asignado_por, asignado_en)
       SELECT $1, x.user_id, x.rol, $2, $3 FROM jsonb_to_recordset($4::jsonb) AS x(user_id bigint, rol text)
       ON CONFLICT DO NOTHING`,
      [courseId, user.id, now, JSON.stringify([
        ...redactores.map((id) => ({ user_id: id, rol: 'redactor' })),
        ...revisores.map((id) => ({ user_id: id, rol: 'revisor' })),
      ])],
    );
    const a = antes.get(courseId);
    await audit(tx, {
      actor: actorDe(user), ip, action: 'docs.asignar', entityType: 'curso', entityId: courseId, courseId,
      summary: `Asignaciones de «${acceso.course.title}»: ${redactores.length} redacta${redactores.length === 1 ? '' : 'n'}, ${revisores.length} revisa${revisores.length === 1 ? '' : 'n'}.`,
      before: { redactores: a.redactores.map((p) => p.id), revisores: a.revisores.map((p) => p.id) },
      after: { redactores, revisores },
    });
    await registrarEvento(tx, { tipo: 'curso_asignado', userId: user.id, courseId, datos: { redactores, revisores }, now });
  });
  return { asignaciones: (await personasDeCursos(db, [courseId])).get(courseId) };
}

/** POST /asignaciones/lote (administración) */
export async function asignarEnLote(db, user, body = {}, { now = new Date(), ip = null } = {}) {
  soloAdmin(user, 'Las asignaciones las hace la administración.');
  const b = body || {};
  const cursoIds = idList(b.cursoIds, 'cursoIds', 'Los cursos', { max: 2000 });
  const redactorIds = idList(b.redactorIds, 'redactorIds', 'Quienes redactan', { max: 200 });
  const revisorIds = b.revisorIds === undefined || b.revisorIds === null ? null : listaDeIds(b.revisorIds, 'revisorIds', 'Quienes revisan');
  const reparto = oneOf(b.reparto ?? 'equitativo', 'reparto', 'El reparto', ['todos', 'equitativo']);
  const prod = {};
  if (has(b, 'fechaLimite') && b.fechaLimite !== null && b.fechaLimite !== '') prod.fechaLimite = calendarDate(b.fechaLimite, 'fechaLimite', 'La fecha límite');
  if (has(b, 'prioridad') && b.prioridad !== null && b.prioridad !== '') prod.prioridad = leerPrioridad(b.prioridad);

  return db.tx(async (tx) => {
    const personas = await personasValidas(tx, redactorIds, 'redactorIds');
    if (revisorIds) await personasValidas(tx, revisorIds, 'revisorIds');
    const cursos = await many(
      tx,
      "SELECT id, title FROM aula_courses WHERE id = ANY($1::bigint[]) AND deleted_at IS NULL AND status <> 'archivado' ORDER BY id",
      [cursoIds],
    );
    if (cursos.length !== cursoIds.length) throw badRequest('Alguno de los cursos ya no existe o está archivado.', { field: 'cursoIds' });

    // Quién recibe cada curso.
    const pares = [];
    const porRedactor = new Map(redactorIds.map((id) => [id, 0]));
    if (reparto === 'todos') {
      for (const c of cursos) for (const id of redactorIds) pares.push({ course_id: c.id, user_id: id });
      for (const id of redactorIds) porRedactor.set(id, cursos.length);
    } else {
      // Equitativo: cada curso a quien tenga menos cursos sin publicar (contando los de este lote).
      const cargas = await many(
        tx,
        `SELECT a.user_id, count(*)::int AS n
           FROM aula_docs_asignaciones a JOIN aula_courses c ON c.id = a.course_id AND c.deleted_at IS NULL
          WHERE a.rol = 'redactor' AND a.user_id = ANY($1::bigint[]) AND c.status <> 'publicado'
            AND NOT (a.course_id = ANY($2::bigint[]))
          GROUP BY a.user_id`,
        [redactorIds, cursoIds],
      );
      const carga = new Map(redactorIds.map((id) => [id, 0]));
      for (const r of cargas) carga.set(r.user_id, r.n);
      for (const c of cursos) {
        let elegido = redactorIds[0];
        for (const id of redactorIds) if (carga.get(id) < carga.get(elegido)) elegido = id;
        carga.set(elegido, carga.get(elegido) + 1);
        porRedactor.set(elegido, porRedactor.get(elegido) + 1);
        pares.push({ course_id: c.id, user_id: elegido });
      }
    }
    await tx.query("DELETE FROM aula_docs_asignaciones WHERE course_id = ANY($1::bigint[]) AND rol = 'redactor'", [cursoIds]);
    if (revisorIds) {
      await tx.query("DELETE FROM aula_docs_asignaciones WHERE course_id = ANY($1::bigint[]) AND rol = 'revisor'", [cursoIds]);
      for (const c of cursos) for (const id of revisorIds) pares.push({ course_id: c.id, user_id: id, rol: 'revisor' });
    }
    await tx.query(
      `INSERT INTO aula_docs_asignaciones (course_id, user_id, rol, asignado_por, asignado_en)
       SELECT x.course_id, x.user_id, COALESCE(x.rol, 'redactor'), $1, $2
         FROM jsonb_to_recordset($3::jsonb) AS x(course_id bigint, user_id bigint, rol text)
       ON CONFLICT DO NOTHING`,
      [user.id, now, JSON.stringify(pares)],
    );
    if (Object.keys(prod).length) {
      for (const c of cursos) await guardarProduccion(tx, c.id, prod);
    }
    const resumen = personas.map((p) => ({ id: p.id, nombre: nombreDe(p), cursos: porRedactor.get(p.id) || 0 }));
    await audit(tx, {
      actor: actorDe(user), ip, action: 'docs.asignar', entityType: 'curso',
      summary: `Asignación en lote de ${cursos.length} curso${cursos.length === 1 ? '' : 's'} (${reparto === 'todos' ? 'a todo el equipo elegido' : 'reparto equitativo'}).`,
      after: { cursoIds, porRedactor: resumen, revisorIds, ...prod },
    });
    await registrarEvento(tx, { tipo: 'asignacion_lote', userId: user.id, courseId: null, datos: { cursos: cursos.length, reparto }, now });
    return { asignados: cursos.length, porRedactor: resumen };
  });
}

// ── Enviar un curso a revisión ──────────────────────────────

export async function enviarCurso(db, user, courseId, body = {}, { now = new Date(), ip = null } = {}) {
  const nota = str(body?.nota, 'nota', 'La nota', { max: 4000, optional: true });
  return db.tx(async (tx) => {
    const acceso = await cursoConAcceso(tx, user, courseId);
    exigir(acceso, 'enviar', 'No puedes enviar este curso a revisión.');
    await actualizarFichas(tx, { courseId });
    const clases = await many(
      tx,
      `SELECT l.id, l.title, dc.sincronizado, ${SQL_ESTADO_CLASE('dc')} AS estado,
              (SELECT count(*)::int FROM aula_lesson_blocks b WHERE b.lesson_id = l.id AND b.deleted_at IS NULL) AS bloques
         FROM aula_lessons l
         JOIN aula_modules m ON m.id = l.module_id AND m.deleted_at IS NULL
         LEFT JOIN aula_docs_clases dc ON dc.lesson_id = l.id
        WHERE l.course_id = $1 AND l.deleted_at IS NULL
        ORDER BY m.sort_order, m.id, l.sort_order, l.id`,
      [courseId],
    );
    let enviadas = 0;
    const omitidas = [];
    for (const c of clases) {
      if (!['borrador', 'cambios', 'pendiente'].includes(c.estado)) continue;
      if (c.estado === 'pendiente' || !c.bloques) {
        omitidas.push({ lessonId: c.id, title: c.title, motivo: 'Todavía no tiene contenido propio.' });
      } else if (c.sincronizado === false) {
        omitidas.push({ lessonId: c.id, title: c.title, motivo: 'Tiene bloques con problemas sin resolver.' });
      } else {
        await cambiarEstadoEn(tx, user, { ...acceso, row: { ...acceso.row, id: c.id, title: c.title } }, c.id, { estado: 'en_revision', nota }, { now, ip });
        enviadas += 1;
      }
    }
    if (enviadas) {
      await registrarEvento(tx, { tipo: 'curso_enviado', userId: user.id, courseId, datos: { enviadas, nota }, now });
    }
    return { enviadas, omitidas };
  });
}

// ── Publicar en vivo ────────────────────────────────────────

export async function revisarPublicacion(db, user, courseId) {
  soloAdmin(user, 'Publicar en el Aula lo hace la administración.');
  await cursoConAcceso(db, user, courseId);
  return publishCheck(db, courseId);
}

export async function publicarCurso(db, user, courseId, body = {}, { now = new Date(), ip = null, siteUrl = '' } = {}) {
  soloAdmin(user, 'Publicar en el Aula lo hace la administración.');
  const acceso = await cursoConAcceso(db, user, courseId);
  exigir(acceso, 'publicar');
  const resumen = str(body?.resumen, 'resumen', 'El resumen de cambios', { max: 1000, optional: true }) || '';
  const obligatoria = bool(body?.obligatoria, 'obligatoria', 'Actualización obligatoria', { optional: true });
  let publicado;
  try {
    publicado = await publishCourse(db, courseId, { changeSummary: resumen, mandatory: obligatoria }, { actor: actorDe(user), ip, now });
  } catch (err) {
    // El Aula llama changeSummary a lo que Docs llama resumen.
    if (err?.extra?.field === 'changeSummary') err.extra.field = 'resumen';
    throw err;
  }
  try {
    await reemplazarAnterioresAlPublicar(db, courseId);
  } catch (e) {
    console.error(JSON.stringify({ level: 'error', ns: 'aula', msg: 'No se archivó la versión anterior del curso reimportado', courseId, error: e.message }));
  }
  await registrarEvento(db, { tipo: 'curso_publicado', userId: user.id, courseId, datos: { version: publicado.version.number }, now });
  return {
    version: publicado.version,
    inscripciones: publicado.moved,
    urlAula: `${String(siteUrl || '').replace(/\/+$/, '')}${await rutaEnAula(db, courseId)}`,
  };
}

// ── Estructura ──────────────────────────────────────────────

const unidadRow = (m) => ({ id: m.id, courseId: m.courseId, title: m.title, description: m.description || '', sortOrder: m.sortOrder, clases: [] });

export async function crearUnidad(db, user, courseId, body = {}, { now = new Date() } = {}) {
  const acceso = await cursoConAcceso(db, user, courseId);
  exigir(acceso, 'estructura', 'No puedes cambiar la estructura de este curso.');
  const despuesDe = body?.despuesDe ? int(body.despuesDe, 'despuesDe', 'La unidad anterior', { min: 1 }) : null;
  const m = await createModule(db, courseId, readModule(body), { afterModuleId: despuesDe });
  await marcarEstructura(db, courseId, now);
  return unidadRow(m);
}

export async function actualizarUnidad(db, user, moduleId, body = {}, { now = new Date() } = {}) {
  const acceso = await unidadConAcceso(db, user, moduleId);
  exigir(acceso, 'estructura', 'No puedes cambiar la estructura de este curso.');
  const m = await updateModule(db, moduleId, readModule(body, { partial: true }));
  await marcarEstructura(db, acceso.course.id, now);
  return unidadRow(m);
}

export async function borrarUnidad(db, user, moduleId, { now = new Date(), ip = null } = {}) {
  const acceso = await unidadConAcceso(db, user, moduleId);
  exigir(acceso, 'estructura', 'No puedes cambiar la estructura de este curso.');
  await exigirBorrable(db, user, acceso, { moduleId });
  await deleteModule(db, moduleId, { actor: actorDe(user), ip, now });
  await marcarEstructura(db, acceso.course.id, now);
  return { ok: true };
}

export async function ordenarUnidades(db, user, courseId, body = {}, { now = new Date() } = {}) {
  const acceso = await cursoConAcceso(db, user, courseId);
  exigir(acceso, 'estructura', 'No puedes cambiar la estructura de este curso.');
  await reorderModules(db, courseId, idList(body?.ids, 'ids', 'El orden de las unidades', { max: 500 }));
  await marcarEstructura(db, courseId, now);
  return { ok: true };
}

export async function crearClase(db, user, moduleId, body = {}, { now = new Date() } = {}) {
  const acceso = await unidadConAcceso(db, user, moduleId);
  exigir(acceso, 'estructura', 'No puedes cambiar la estructura de este curso.');
  const b = body || {};
  const input = readLesson({ title: b.title, subtitle: b.subtitle ?? null, durationMinutes: b.durationMinutes ?? null });
  const despuesDe = b.despuesDe ? int(b.despuesDe, 'despuesDe', 'La clase anterior', { min: 1 }) : null;
  const plantilla = await plantillaParaUsar(db, b.plantillaId);
  const id = await db.tx(async (tx) => {
    const l = await createLesson(tx, moduleId, input, { afterLessonId: despuesDe });
    const bloques = bloquesParaClase(plantilla, { clase: l.title, curso: acceso.course.title });
    if (bloques.length) {
      await tx.query(
        `INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data, allow_download)
         SELECT $1, x.type, x.so, x.data, FALSE FROM jsonb_to_recordset($2::jsonb) AS x(type text, so int, data jsonb)`,
        [l.id, JSON.stringify(bloques.map((bl, so) => ({ type: bl.type, so, data: bl.data })))],
      );
    }
    await fichasDeClasesNuevas(tx, [{ id: l.id, title: l.title, bloques }], { plantilla: Boolean(plantilla) });
    await marcarEstructura(tx, acceso.course.id, now);
    return l.id;
  });
  return filaDeClase(db, id, { now });
}

export async function actualizarClase(db, user, lessonId, body = {}, { now = new Date() } = {}) {
  const acceso = await claseConAcceso(db, user, lessonId);
  exigir(acceso, 'estructura', 'No puedes cambiar la estructura de este curso.');
  const b = body || {};
  const pedido = Object.fromEntries(['title', 'subtitle', 'durationMinutes'].filter((k) => has(b, k)).map((k) => [k, b[k]]));
  await updateLesson(db, lessonId, readLesson(pedido, { partial: true }));
  await marcarEstructura(db, acceso.course.id, now);
  return filaDeClase(db, lessonId, { now });
}

export async function borrarClase(db, user, lessonId, { now = new Date(), ip = null } = {}) {
  const acceso = await claseConAcceso(db, user, lessonId);
  exigir(acceso, 'estructura', 'No puedes cambiar la estructura de este curso.');
  await exigirBorrable(db, user, acceso, { lessonIds: [lessonId] });
  await deleteLesson(db, lessonId, { actor: actorDe(user), ip, now });
  await marcarEstructura(db, acceso.course.id, now);
  return { ok: true };
}

export async function ordenarClases(db, user, moduleId, body = {}, { now = new Date() } = {}) {
  const acceso = await unidadConAcceso(db, user, moduleId);
  exigir(acceso, 'estructura', 'No puedes cambiar la estructura de este curso.');
  await reorderLessons(db, moduleId, idList(body?.ids, 'ids', 'El orden de las clases', { max: 1000 }));
  await marcarEstructura(db, acceso.course.id, now);
  return { ok: true };
}

export async function moverClase(db, user, lessonId, body = {}, { now = new Date() } = {}) {
  const acceso = await claseConAcceso(db, user, lessonId);
  exigir(acceso, 'estructura', 'No puedes cambiar la estructura de este curso.');
  const moduleId = int(body?.moduleId, 'moduleId', 'La unidad de destino', { min: 1 });
  const position = body?.position === undefined || body?.position === null
    ? null : int(body.position, 'position', 'La posición', { min: 0 });
  const destino = await unidadConAcceso(db, user, moduleId);
  if (destino.course.id !== acceso.course.id) throw badRequest('Solo puedes mover clases dentro del mismo curso.', { field: 'moduleId' });
  await moveLesson(db, lessonId, { moduleId, position });
  await marcarEstructura(db, acceso.course.id, now);
  return { ok: true };
}

export async function duplicarClase(db, user, lessonId, { now = new Date() } = {}) {
  const acceso = await claseConAcceso(db, user, lessonId);
  exigir(acceso, 'estructura', 'No puedes cambiar la estructura de este curso.');
  const copia = await duplicateLesson(db, lessonId);
  await actualizarFichas(db, { lessonIds: [copia.id] });
  await marcarEstructura(db, acceso.course.id, now);
  return filaDeClase(db, copia.id, { now });
}

// ── Tablero ─────────────────────────────────────────────────

const restarDias = (ymd, n) => new Date(Date.parse(`${ymd}T12:00:00Z`) - n * 86400000).toISOString().slice(0, 10);

export async function tablero(db, user, { now = new Date() } = {}) {
  await actualizarFichas(db, { maxTandas: 1 });
  const admin = esAdmin(user);
  const hoy = bogotaYmd(now);
  const semana = restarDias(hoy, 6);
  const params = [];
  const base = sqlCursos(user, {}, params);
  const n = params.length;
  const [porEstado, proximos, palabras, actividad, continuar] = await Promise.all([
    one(
      db,
      `${base}
       SELECT count(*)::int AS total,
              count(*) FILTER (WHERE estado = 'por_asignar')::int AS por_asignar,
              count(*) FILTER (WHERE estado = 'en_redaccion')::int AS en_redaccion,
              count(*) FILTER (WHERE estado = 'en_revision')::int AS en_revision,
              count(*) FILTER (WHERE estado = 'cambios')::int AS cambios,
              count(*) FILTER (WHERE estado = 'aprobado')::int AS aprobado,
              count(*) FILTER (WHERE estado = 'publicado')::int AS publicado,
              COALESCE(sum(total), 0)::int AS clases_total,
              COALESCE(sum(pendiente), 0)::int AS clases_pendiente,
              COALESCE(sum(borrador), 0)::int AS clases_borrador,
              COALESCE(sum(en_revision), 0)::int AS clases_en_revision,
              COALESCE(sum(cambios), 0)::int AS clases_cambios,
              COALESCE(sum(aprobada), 0)::int AS clases_aprobada,
              count(*) FILTER (WHERE fecha_limite < $${n + 1}::date AND estado NOT IN ('aprobado', 'publicado'))::int AS vencidos
         FROM fin`,
      [...params, hoy],
    ),
    many(
      db,
      `${base}
       SELECT id, title, fecha_limite FROM fin
        WHERE fecha_limite >= $${n + 1}::date AND estado NOT IN ('aprobado', 'publicado')
        ORDER BY fecha_limite, prioridad, id LIMIT 8`,
      [...params, hoy],
    ),
    one(
      db,
      `SELECT COALESCE(sum(palabras) FILTER (WHERE dia = $1::date), 0)::int AS hoy,
              COALESCE(sum(palabras) FILTER (WHERE dia >= $2::date), 0)::int AS semana,
              COALESCE(sum(palabras), 0)::int AS total
         FROM aula_docs_trabajo ${admin ? '' : 'WHERE user_id = $3'}`,
      admin ? [hoy, semana] : [hoy, semana, user.id],
    ),
    many(
      db,
      `SELECT e.tipo, e.creado_en, e.course_id, e.lesson_id, c.title AS course_title, l.title AS lesson_title,
              u.id AS quien_id, u.first_name AS quien_first_name, u.last_name AS quien_last_name, u.email AS quien_email
         FROM aula_docs_eventos e
         LEFT JOIN aula_courses c ON c.id = e.course_id
         LEFT JOIN aula_lessons l ON l.id = e.lesson_id
         LEFT JOIN aula_users u ON u.id = e.user_id
        ${admin ? '' : `WHERE e.course_id IN (SELECT course_id FROM aula_docs_asignaciones WHERE user_id = $1)`}
        ORDER BY e.creado_en DESC, e.id DESC LIMIT 20`,
      admin ? [] : [user.id],
    ),
    many(
      db,
      `SELECT t.lesson_id, max(t.ultimo_en) AS en, l.title AS lesson_title, l.course_id, c.title AS course_title,
              dc.estado, dc.con_contenido, dc.palabras, dc.actualizado_en
         FROM aula_docs_trabajo t
         JOIN aula_lessons l ON l.id = t.lesson_id AND l.deleted_at IS NULL
         JOIN aula_courses c ON c.id = l.course_id AND c.deleted_at IS NULL
         LEFT JOIN aula_docs_clases dc ON dc.lesson_id = l.id
        WHERE t.user_id = $1
        GROUP BY t.lesson_id, l.title, l.course_id, c.title, dc.estado, dc.con_contenido, dc.palabras, dc.actualizado_en
        ORDER BY en DESC LIMIT 6`,
      [user.id],
    ),
  ]);
  const out = {
    cursos: {
      total: porEstado.total,
      por_asignar: porEstado.por_asignar,
      en_redaccion: porEstado.en_redaccion,
      en_revision: porEstado.en_revision,
      cambios: porEstado.cambios,
      aprobado: porEstado.aprobado,
      publicado: porEstado.publicado,
    },
    clases: {
      total: porEstado.clases_total,
      pendiente: porEstado.clases_pendiente,
      borrador: porEstado.clases_borrador,
      en_revision: porEstado.clases_en_revision,
      cambios: porEstado.clases_cambios,
      aprobada: porEstado.clases_aprobada,
    },
    palabras,
    vencidos: porEstado.vencidos,
    proximos: proximos.map((p) => ({ courseId: p.id, title: p.title, fechaLimite: p.fecha_limite })),
    actividad: actividad.map((a) => ({
      tipo: a.tipo,
      quien: personaDe(a, 'quien_'),
      courseId: a.course_id,
      courseTitle: a.course_title,
      lessonId: a.lesson_id,
      lessonTitle: a.lesson_title,
      en: a.creado_en,
    })),
    continuar: continuar.map((c) => ({
      courseId: c.course_id,
      courseTitle: c.course_title,
      lessonId: c.lesson_id,
      lessonTitle: c.lesson_title,
      estado: estadoDeClase({ estado: c.estado, conContenido: c.con_contenido, palabras: c.palabras }),
      actualizadoEn: c.actualizado_en || c.en,
    })),
  };
  if (admin) {
    const equipo = await many(
      db,
      `SELECT u.id, u.first_name, u.last_name, u.email, u.last_login_at,
              (SELECT count(*)::int FROM aula_docs_asignaciones a JOIN aula_courses c ON c.id = a.course_id AND c.deleted_at IS NULL
                WHERE a.user_id = u.id AND a.rol = 'redactor') AS cursos,
              (SELECT count(DISTINCT t.lesson_id)::int FROM aula_docs_trabajo t WHERE t.user_id = u.id AND t.dia >= $1::date) AS clases_semana,
              (SELECT COALESCE(sum(t.palabras), 0)::int FROM aula_docs_trabajo t WHERE t.user_id = u.id AND t.dia >= $1::date) AS palabras_semana,
              (SELECT max(t.ultimo_en) FROM aula_docs_trabajo t WHERE t.user_id = u.id) AS ultimo_trabajo
         FROM aula_users u
        WHERE u.role = 'redactor' AND u.deleted_at IS NULL AND u.status <> 'suspended'
        ORDER BY palabras_semana DESC, lower(u.first_name), u.id
        LIMIT 200`,
      [semana],
    );
    out.equipo = equipo.map((p) => ({
      id: p.id,
      nombre: nombreDe(p),
      cursos: p.cursos,
      clasesSemana: p.clases_semana,
      palabrasSemana: p.palabras_semana,
      ultimoAcceso: [p.last_login_at, p.ultimo_trabajo].filter(Boolean).sort((a, b) => new Date(b) - new Date(a))[0] || null,
    }));
  }
  return out;
}

// ── Revisión ────────────────────────────────────────────────

export async function colaDeRevision(db, user, query = {}) {
  const pg = paging(query, { defaultSize: 25, maxSize: 100 });
  const params = [];
  const where = ["dc.estado = 'en_revision'", 'l.deleted_at IS NULL', 'c.deleted_at IS NULL'];
  if (!esAdmin(user)) {
    params.push(user.id);
    where.push(`EXISTS (SELECT 1 FROM aula_docs_asignaciones a WHERE a.course_id = c.id AND a.user_id = $${params.length} AND a.rol = 'revisor')`);
  }
  if (query.courseId && Number(query.courseId) > 0) {
    params.push(Number(query.courseId));
    where.push(`c.id = $${params.length}`);
  }
  params.push(pg.size, pg.offset);
  const rows = await many(
    db,
    `SELECT l.id AS lesson_id, l.title AS lesson_title, c.id AS course_id, c.title AS course_title, m.title AS module_title,
            dc.enviada_en, dc.palabras,
            u.id AS autor_id, u.first_name AS autor_first_name, u.last_name AS autor_last_name, u.email AS autor_email,
            count(*) OVER()::int AS total_filas
       FROM aula_docs_clases dc
       JOIN aula_lessons l ON l.id = dc.lesson_id
       JOIN aula_modules m ON m.id = l.module_id AND m.deleted_at IS NULL
       JOIN aula_courses c ON c.id = l.course_id
       LEFT JOIN aula_users u ON u.id = dc.enviada_por
      WHERE ${where.join(' AND ')}
      ORDER BY dc.enviada_en ASC NULLS LAST, l.id
      LIMIT $${params.length - 1} OFFSET $${params.length}`,
    params,
  );
  return pageResult(rows.map((r) => ({
    lessonId: r.lesson_id,
    lessonTitle: r.lesson_title,
    courseId: r.course_id,
    courseTitle: r.course_title,
    moduleTitle: r.module_title,
    autor: personaDe(r, 'autor_'),
    enviadaEn: r.enviada_en,
    palabras: r.palabras,
  })), rows[0]?.total_filas ?? 0, pg);
}

// ── Búsqueda ────────────────────────────────────────────────

export async function buscar(db, user, query = {}) {
  const q = typeof query.q === 'string' ? query.q.trim().slice(0, 120) : '';
  const termino = normalizarBusqueda(q);
  if (termino.length < 2) return [];
  const params = [`%${sinComodines(termino)}%`];
  let alcance = '';
  if (!esAdmin(user)) {
    params.push(user.id);
    alcance = 'AND EXISTS (SELECT 1 FROM aula_docs_asignaciones a WHERE a.course_id = c.id AND a.user_id = $2)';
  }
  const rows = await many(
    db,
    `SELECT l.id AS lesson_id, l.title AS lesson_title, c.id AS course_id, c.title AS course_title
       FROM aula_docs_clases dc
       JOIN aula_lessons l ON l.id = dc.lesson_id AND l.deleted_at IS NULL
       JOIN aula_modules m ON m.id = l.module_id AND m.deleted_at IS NULL
       JOIN aula_courses c ON c.id = l.course_id AND c.deleted_at IS NULL AND c.status <> 'archivado'
      WHERE dc.busqueda LIKE $1 ${alcance}
      ORDER BY (${SIN_TILDES('l.title')} LIKE $1) DESC, lower(c.title), m.sort_order, l.sort_order, l.id
      LIMIT 30`,
    params,
  );
  if (!rows.length) return [];
  const bloques = await many(
    db,
    `SELECT lesson_id, type, data FROM aula_lesson_blocks
      WHERE lesson_id = ANY($1::bigint[]) AND deleted_at IS NULL ORDER BY lesson_id, sort_order, id`,
    [rows.map((r) => r.lesson_id)],
  );
  const porClase = new Map();
  for (const b of bloques) {
    if (!porClase.has(b.lesson_id)) porClase.set(b.lesson_id, []);
    porClase.get(b.lesson_id).push(b);
  }
  return rows.map((r) => ({
    lessonId: r.lesson_id,
    lessonTitle: r.lesson_title,
    courseId: r.course_id,
    courseTitle: r.course_title,
    fragmento: fragmento(textoDeBloques(porClase.get(r.lesson_id) || []), q),
  }));
}

// ── Lotes ───────────────────────────────────────────────────

export async function listarLotes(db, user) {
  soloAdmin(user);
  const rows = await many(
    db,
    `SELECT lo.id, lo.nombre, lo.creado_en, u.id AS por_id, u.first_name AS por_first_name, u.last_name AS por_last_name, u.email AS por_email,
            (SELECT count(*)::int FROM aula_docs_cursos d JOIN aula_courses c ON c.id = d.course_id AND c.deleted_at IS NULL
              WHERE d.lote_id = lo.id) AS cursos,
            (SELECT count(*)::int FROM aula_docs_cursos d
               JOIN aula_lessons l ON l.course_id = d.course_id AND l.deleted_at IS NULL
               JOIN aula_courses c ON c.id = d.course_id AND c.deleted_at IS NULL
              WHERE d.lote_id = lo.id) AS clases
       FROM aula_docs_lotes lo LEFT JOIN aula_users u ON u.id = lo.creado_por
      ORDER BY lo.creado_en DESC, lo.id DESC LIMIT 500`,
  );
  return rows.map((r) => ({
    id: r.id, nombre: r.nombre, cursos: r.cursos, clases: r.clases, creadoEn: r.creado_en, creadoPor: personaDe(r, 'por_'),
  }));
}

