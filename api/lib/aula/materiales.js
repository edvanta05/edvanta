/**
 * Materiales de campo del aula empresarial.
 *
 * Lo que el visitador se lleva a la calle: láminas, fichas, trípticos y
 * formatos de su empresa, cada uno con la **clasificación de canal** que
 * dice qué puede hacer con la pieza.
 *
 * La clasificación no es una preferencia de diseño. En Colombia la
 * publicidad de un medicamento de venta con fórmula solo va en
 * publicaciones de distribución restringida a profesionales facultados
 * para prescribir, y está prohibida en medios masivos, plataformas
 * digitales, mensajería instantánea y redes sociales (Decreto 334 de 2022,
 * art. 11). Por eso mensajería y redes nacen apagadas y solo se encienden
 * con una nota que diga quién lo autorizó: el aula obliga a escribirla.
 */
import { many, one } from './db.js';
import {
  bool, calendarDate, conflict, id as idField, int, notFound, oneOf, str,
} from './http.js';

export const TIPOS = ['lamina', 'ficha', 'triptico', 'guia', 'video', 'formato', 'otro'];
export const PUBLICOS = ['medico', 'farmaceutico', 'paciente', 'interno'];
export const FORMATOS = ['impreso', 'digital', 'tableta', 'otro'];
export const ESTADOS_SOLICITUD = ['nueva', 'en_proceso', 'entregada', 'rechazada'];

/** Los cuatro canales, en el orden en que los lee un visitador. */
export const CANALES = [
  { campo: 'can_show', clave: 'mostrar', etiqueta: 'Mostrar en consulta' },
  { campo: 'can_print', clave: 'imprimir', etiqueta: 'Imprimir y dejar' },
  { campo: 'can_email', clave: 'correo', etiqueta: 'Enviar por correo' },
  { campo: 'can_message', clave: 'mensajeria', etiqueta: 'Enviar por WhatsApp' },
  { campo: 'can_social', clave: 'redes', etiqueta: 'Publicar en redes' },
];

const AVISO_CANAL = 'Para habilitar mensajería o redes hay que escribir en la nota de canal quién lo autorizó: la publicidad de un medicamento de venta con fórmula está prohibida en esos canales (Decreto 334 de 2022, art. 11).';

const AVISO_REGISTRO = 'Para publicar una pieza que sale del equipo, escribe su número de registro sanitario INVIMA, o por qué no aplica. Mientras tanto, déjala en borrador.';

export function publicMaterial(row, { admin = false } = {}) {
  return {
    id: row.id,
    companyId: row.company_id,
    courseId: row.course_id ?? null,
    courseTitle: row.course_title ?? null,
    title: row.title,
    summary: row.summary ?? null,
    product: row.product ?? null,
    kind: row.kind,
    audience: row.audience,
    fileId: row.file_id ?? null,
    fileName: row.file_name ?? null,
    fileSize: row.file_size ?? null,
    externalUrl: row.external_url ?? null,
    code: row.code ?? null,
    version: row.version ?? null,
    validUntil: row.valid_until ?? null,
    canales: Object.fromEntries(CANALES.map((c) => [c.clave, Boolean(row[c.campo])])),
    sanitaryRecord: row.sanitary_record ?? null,
    channelNote: row.channel_note ?? null,
    status: row.status,
    updatedAt: row.updated_at,
    ...(admin ? { createdAt: row.created_at } : {}),
  };
}

export function readMaterial(body = {}, { partial = false } = {}) {
  const opcional = (v) => partial && v === undefined;
  const out = {};
  if (!opcional(body.title)) out.title = str(body.title, 'title', 'El título', { max: 160 });
  if (!opcional(body.summary)) out.summary = str(body.summary, 'summary', 'La descripción', { max: 600, optional: true });
  if (!opcional(body.product)) out.product = str(body.product, 'product', 'El producto', { max: 120, optional: true });
  if (!opcional(body.kind)) out.kind = oneOf(body.kind ?? 'lamina', 'kind', 'El tipo de material', TIPOS);
  if (!opcional(body.audience)) out.audience = oneOf(body.audience ?? 'medico', 'audience', 'El público', PUBLICOS);
  if (!opcional(body.courseId)) out.courseId = body.courseId == null ? null : idField(body.courseId, 'courseId', 'El curso');
  if (!opcional(body.fileId)) out.fileId = body.fileId == null ? null : idField(body.fileId, 'fileId', 'El archivo');
  if (!opcional(body.externalUrl)) out.externalUrl = str(body.externalUrl, 'externalUrl', 'El enlace', { max: 500, optional: true });
  if (!opcional(body.code)) out.code = str(body.code, 'code', 'El código de la pieza', { max: 60, optional: true });
  if (!opcional(body.version)) out.version = str(body.version, 'version', 'La versión', { max: 40, optional: true });
  if (!opcional(body.validUntil)) out.validUntil = calendarDate(body.validUntil, 'validUntil', 'La fecha de vigencia', { optional: true });
  if (!opcional(body.sanitaryRecord)) out.sanitaryRecord = str(body.sanitaryRecord, 'sanitaryRecord', 'El registro sanitario', { max: 200, optional: true });
  if (!opcional(body.channelNote)) out.channelNote = str(body.channelNote, 'channelNote', 'La nota de canal', { max: 600, optional: true });
  if (!opcional(body.status)) out.status = oneOf(body.status ?? 'borrador', 'status', 'El estado', ['borrador', 'publicado', 'retirado']);
  for (const c of CANALES) {
    const clave = c.clave;
    if (opcional(body.canales?.[clave])) continue;
    out[c.campo] = bool(body.canales?.[clave] ?? (c.campo === 'can_show'), `canales.${clave}`, c.etiqueta, { optional: true, fallback: c.campo === 'can_show' });
  }
  return out;
}

/** Un registro por completar («[N.º]», «pendiente») no cuenta como registro. */
export const registroCompleto = (v) => Boolean(v && String(v).trim()) && !/\[.*\]|pendiente|en tr[aá]mite/i.test(v);

/** Un material tiene que tener de dónde salir y, si va a canales abiertos, por qué. */
function validar(datos) {
  if ('fileId' in datos || 'externalUrl' in datos) {
    if (!datos.fileId && !datos.externalUrl) throw conflict('Sube el archivo o escribe el enlace del material.');
  }
  if (datos.externalUrl && !/^https:\/\//i.test(datos.externalUrl)) throw conflict('El enlace del material debe empezar por https://');
  if (datos.status === 'publicado' && datos.audience !== 'interno' && !registroCompleto(datos.sanitaryRecord)) throw conflict(AVISO_REGISTRO);
  const abre = datos.can_message || datos.can_social;
  if (abre && !datos.channelNote) throw conflict(AVISO_CANAL);
}

const CAMPOS = {
  title: 'title', summary: 'summary', product: 'product', kind: 'kind', audience: 'audience',
  courseId: 'course_id', fileId: 'file_id', externalUrl: 'external_url', code: 'code',
  version: 'version', validUntil: 'valid_until', sanitaryRecord: 'sanitary_record', channelNote: 'channel_note', status: 'status',
  can_show: 'can_show', can_print: 'can_print', can_email: 'can_email', can_message: 'can_message', can_social: 'can_social',
};

const SELECT = `
  m.*, c.title AS course_title, f.original_name AS file_name, f.size_bytes AS file_size
    FROM aula_field_materials m
    LEFT JOIN aula_courses c ON c.id = m.course_id
    LEFT JOIN aula_files f ON f.id = m.file_id`;

export async function listMaterials(db, companyId, { status = null, soloPublicados = false } = {}) {
  const rows = await many(db, `
    SELECT ${SELECT}
     WHERE m.company_id = $1 AND m.deleted_at IS NULL
       ${soloPublicados ? `AND m.status = 'publicado'
       AND (m.valid_until IS NULL OR m.valid_until >= (now() AT TIME ZONE 'America/Bogota')::date)` : ''}
       ${status && !soloPublicados ? 'AND m.status = $2' : ''}
     ORDER BY lower(coalesce(m.product, '')), lower(m.title)`,
  status && !soloPublicados ? [companyId, status] : [companyId]);
  return rows;
}

export async function createMaterial(db, companyId, input, { actor }) {
  const datos = readMaterial(input);
  validar(datos);
  const campos = Object.entries(datos).filter(([k]) => CAMPOS[k]);
  const cols = campos.map(([k]) => CAMPOS[k]);
  const vals = campos.map(([, v]) => v);
  const row = await one(db, `
    INSERT INTO aula_field_materials (company_id, created_by, ${cols.join(', ')})
    VALUES ($1, $2, ${cols.map((_, i) => `$${i + 3}`).join(', ')})
    RETURNING *`, [companyId, actor?.id ?? null, ...vals]);
  return one(db, `SELECT ${SELECT} WHERE m.id = $1`, [row.id]);
}

export async function updateMaterial(db, materialId, input, { companyId = null } = {}) {
  const actual = await one(db, 'SELECT * FROM aula_field_materials WHERE id = $1 AND deleted_at IS NULL', [materialId]);
  if (!actual || (companyId && actual.company_id !== companyId)) throw notFound('No encontramos ese material.');
  const datos = readMaterial(input, { partial: true });
  validar({
    fileId: 'fileId' in datos ? datos.fileId : actual.file_id,
    externalUrl: 'externalUrl' in datos ? datos.externalUrl : actual.external_url,
    can_message: 'can_message' in datos ? datos.can_message : actual.can_message,
    can_social: 'can_social' in datos ? datos.can_social : actual.can_social,
    channelNote: 'channelNote' in datos ? datos.channelNote : actual.channel_note,
    status: 'status' in datos ? datos.status : actual.status,
    audience: 'audience' in datos ? datos.audience : actual.audience,
    sanitaryRecord: 'sanitaryRecord' in datos ? datos.sanitaryRecord : actual.sanitary_record,
  });
  const campos = Object.entries(datos).filter(([k]) => CAMPOS[k]);
  if (!campos.length) return one(db, `SELECT ${SELECT} WHERE m.id = $1`, [materialId]);
  const sets = campos.map(([k], i) => `${CAMPOS[k]} = $${i + 2}`);
  await db.query(
    `UPDATE aula_field_materials SET ${sets.join(', ')}, updated_at = NOW() WHERE id = $1`,
    [materialId, ...campos.map(([, v]) => v)],
  );
  return one(db, `SELECT ${SELECT} WHERE m.id = $1`, [materialId]);
}

export async function deleteMaterial(db, materialId) {
  const row = await one(db, 'UPDATE aula_field_materials SET deleted_at = NOW() WHERE id = $1 AND deleted_at IS NULL RETURNING id', [materialId]);
  if (!row) throw notFound('No encontramos ese material.');
}

/** Lo que ve el visitador: los materiales publicados de su empresa. */
export async function materialsForUser(db, user) {
  if (!user.company_id && !user.companyId) return [];
  const companyId = user.company_id ?? user.companyId;
  const rows = await listMaterials(db, companyId, { soloPublicados: true });
  return rows.map((r) => publicMaterial(r));
}

// ── Solicitudes de material ────────────────────────────────

export function publicRequest(row) {
  return {
    id: row.id,
    companyId: row.company_id,
    userId: row.user_id ?? null,
    userName: row.user_name ?? null,
    userEmail: row.user_email ?? null,
    product: row.product ?? null,
    audience: row.audience,
    format: row.format,
    quantity: row.quantity ?? null,
    neededBy: row.needed_by ?? null,
    details: row.details,
    status: row.status,
    response: row.response ?? null,
    createdAt: row.created_at,
    handledAt: row.handled_at ?? null,
  };
}

export function readRequest(body = {}) {
  return {
    product: str(body.product, 'product', 'El producto', { max: 120, optional: true }),
    audience: oneOf(body.audience ?? 'medico', 'audience', 'Para quién es', PUBLICOS),
    format: oneOf(body.format ?? 'impreso', 'format', 'El formato', FORMATOS),
    quantity: body.quantity == null || body.quantity === '' ? null : int(body.quantity, 'quantity', 'La cantidad', { min: 1, max: 100000 }),
    neededBy: calendarDate(body.neededBy, 'neededBy', 'La fecha en que lo necesitas', { optional: true }),
    details: str(body.details, 'details', 'Lo que necesitas', { min: 10, max: 1200 }),
  };
}

export async function createRequest(db, user, input) {
  const companyId = user.company_id ?? user.companyId;
  if (!companyId) throw conflict('Tu cuenta no está asociada a una empresa, así que no puedes pedir material de visita.');
  const d = readRequest(input);
  const row = await one(db, `
    INSERT INTO aula_material_requests (company_id, user_id, product, audience, format, quantity, needed_by, details)
    VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING *`,
  [companyId, user.id, d.product, d.audience, d.format, d.quantity, d.neededBy, d.details]);
  return publicRequest(row);
}

export async function listRequests(db, { companyId = null, status = null } = {}) {
  const where = ['1 = 1'];
  const params = [];
  if (companyId) { params.push(companyId); where.push(`r.company_id = $${params.length}`); }
  if (status) { params.push(status); where.push(`r.status = $${params.length}`); }
  return many(db, `
    SELECT r.*, (u.first_name || ' ' || u.last_name) AS user_name, u.email AS user_email
      FROM aula_material_requests r
      LEFT JOIN aula_users u ON u.id = r.user_id
     WHERE ${where.join(' AND ')}
     ORDER BY r.created_at DESC`, params);
}

export async function answerRequest(db, requestId, { status, response }, { actor, now = new Date() }) {
  const estado = oneOf(status, 'status', 'El estado', ESTADOS_SOLICITUD);
  const texto = str(response, 'response', 'La respuesta', { max: 1200, optional: true });
  const row = await one(db, `
    UPDATE aula_material_requests
       SET status = $2, response = COALESCE($3, response), handled_by = $4, handled_at = $5, updated_at = NOW()
     WHERE id = $1 RETURNING *`, [requestId, estado, texto, actor?.id ?? null, now]);
  if (!row) throw notFound('No encontramos esa solicitud.');
  return publicRequest(row);
}
