/**
 * Materiales de campo: lo que el equipo de una empresa puede llevar a la
 * visita, y los pedidos de material a la medida.
 *
 * Una pieza se ve solo si está publicada, vigente y es de la empresa activa
 * de la persona. La vigencia llega hasta el final de ese día en Colombia:
 * después no se lista ni se abre su archivo (access.js usa la misma regla).
 */
import { many, one } from './db.js';
import {
  badRequest, bogotaYmd, bool, calendarDate, conflict, id as idField, int, notFound, oneOf, str,
} from './http.js';
import { audit } from './audit.js';
import { empresaPorId } from './empresarial.js';
import { notify } from './notify.js';

export const CANALES = ['mostrar', 'imprimir', 'correo', 'mensajeria', 'redes'];
const TIPOS = ['lamina', 'ficha', 'triptico', 'guia', 'video', 'formato', 'otro'];
const PUBLICOS = ['medico', 'farmaceutico', 'paciente', 'interno'];
const FORMATOS = ['impreso', 'digital', 'tableta', 'otro'];
const ESTADOS_PIEZA = ['borrador', 'publicado', 'retirado'];
const ESTADOS_PEDIDO = ['nueva', 'en_proceso', 'entregada', 'rechazada'];
const MAX_PEDIDOS_ABIERTOS = 20;

/** Piezas `m` que puede usar la persona $user hoy ($hoy, AAAA-MM-DD). */
export const PIEZA_AL_ALCANCE = (user, hoy) => `
  m.deleted_at IS NULL AND m.status = 'publicado' AND (m.valid_until IS NULL OR m.valid_until >= ${hoy}::date)
  AND EXISTS (SELECT 1 FROM aula_users u JOIN aula_companies co ON co.id = u.company_id
               WHERE u.id = ${user} AND u.deleted_at IS NULL AND co.id = m.company_id
                 AND co.status = 'activa' AND co.deleted_at IS NULL)`;

const pieza = (r) => ({
  id: r.id,
  product: r.product,
  kind: r.kind,
  audience: r.audience,
  title: r.title,
  summary: r.summary,
  code: r.code,
  version: r.version,
  validUntil: r.valid_until,
  fileId: r.file_id,
  externalUrl: r.external_url,
  allowDownload: r.allow_download,
  canales: Object.fromEntries(CANALES.map((c) => [c, r[`can_${c}`]])),
  channelNote: r.channel_note,
});

const pedido = (r) => ({
  id: r.id,
  product: r.product,
  audience: r.audience,
  format: r.format,
  quantity: r.quantity,
  neededBy: r.needed_by,
  details: r.details,
  status: r.status,
  response: r.response,
  createdAt: r.created_at,
});

// ── Equipo de la empresa ────────────────────────────────────

const suEmpresa = (db, user) => one(
  db,
  `SELECT co.id, co.name FROM aula_users u
     JOIN aula_companies co ON co.id = u.company_id AND co.status = 'activa' AND co.deleted_at IS NULL
    WHERE u.id = $1 AND u.deleted_at IS NULL`,
  [user.id],
);

/** ¿Su empresa trabaja con materiales? Decide si aparece en el menú. */
export async function tieneMateriales(db, user) {
  return Boolean(await one(
    db,
    `SELECT 1 FROM aula_users u
       JOIN aula_companies co ON co.id = u.company_id AND co.status = 'activa' AND co.deleted_at IS NULL
       JOIN aula_field_materials m ON m.company_id = co.id AND m.status = 'publicado' AND m.deleted_at IS NULL
      WHERE u.id = $1 LIMIT 1`,
    [user.id],
  ));
}

export async function materialesPara(db, user, { now = new Date() } = {}) {
  const rows = await many(
    db,
    `SELECT m.*, f.extension
       FROM aula_field_materials m LEFT JOIN aula_files f ON f.id = m.file_id
      WHERE ${PIEZA_AL_ALCANCE('$1', '$2')}
      ORDER BY m.product NULLS LAST, m.title, m.id`,
    [user.id, bogotaYmd(now)],
  );
  return { empresa: (await suEmpresa(db, user))?.name ?? null, items: rows.map((r) => ({ ...pieza(r), extension: r.extension })) };
}

const PEDIDOS = 'SELECT s.* FROM aula_material_requests s';

export async function misPedidos(db, user) {
  const rows = await many(db, `${PEDIDOS} WHERE s.user_id = $1 ORDER BY s.created_at DESC, s.id DESC LIMIT 100`, [user.id]);
  return { items: rows.map(pedido) };
}

export async function pedirMaterial(db, user, body = {}, { now = new Date() } = {}) {
  const datos = {
    product: str(body.product, 'product', 'El producto', { max: 120, optional: true }),
    audience: oneOf(body.audience ?? 'medico', 'audience', 'El público', PUBLICOS),
    format: oneOf(body.format ?? 'impreso', 'format', 'El formato', FORMATOS),
    quantity: int(body.quantity, 'quantity', 'La cantidad', { min: 1, max: 100000, optional: true }),
    neededBy: calendarDate(body.neededBy, 'neededBy', 'La fecha', { optional: true }),
    details: str(body.details, 'details', 'Lo que necesitas', { min: 10, max: 2000 }),
  };
  if (datos.neededBy && datos.neededBy < bogotaYmd(now)) {
    throw badRequest('Esa fecha ya pasó. Elige desde hoy en adelante.', { field: 'neededBy' });
  }
  const co = await suEmpresa(db, user);
  if (!co) throw conflict('Los pedidos de material son para equipos de una empresa activa en el aula.');
  const { n } = await one(
    db,
    "SELECT count(*)::int AS n FROM aula_material_requests WHERE user_id = $1 AND status IN ('nueva', 'en_proceso')",
    [user.id],
  );
  if (n >= MAX_PEDIDOS_ABIERTOS) throw conflict(`Tienes ${n} pedidos sin cerrar. Espera la respuesta antes de enviar otro.`);
  const { id } = await one(
    db,
    `INSERT INTO aula_material_requests (company_id, user_id, product, audience, format, quantity, needed_by, details, created_at, updated_at)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $9) RETURNING id`,
    [co.id, user.id, datos.product, datos.audience, datos.format, datos.quantity, datos.neededBy, datos.details, now],
  );
  return pedido(await one(db, `${PEDIDOS} WHERE s.id = $1`, [id]));
}

// ── Administración ──────────────────────────────────────────

const enlace = (value) => {
  const texto = str(value, 'externalUrl', 'El enlace', { max: 1000, optional: true });
  if (!texto) return null;
  let u;
  try { u = new URL(texto); } catch { u = null; }
  if (u?.protocol !== 'https:') throw badRequest('El enlace debe ser una dirección segura (https://…).', { field: 'externalUrl' });
  return u.toString();
};

function leerPieza(body = {}) {
  const canales = body.canales && typeof body.canales === 'object' ? body.canales : {};
  return {
    product: str(body.product, 'product', 'El producto', { max: 120, optional: true }),
    kind: oneOf(body.kind ?? 'lamina', 'kind', 'El tipo de pieza', TIPOS),
    audience: oneOf(body.audience ?? 'medico', 'audience', 'El público', PUBLICOS),
    title: str(body.title, 'title', 'El título', { max: 160 }),
    summary: str(body.summary, 'summary', 'La descripción', { max: 600, optional: true }),
    code: str(body.code, 'code', 'El código', { max: 60, optional: true }),
    version: str(body.version, 'version', 'La versión', { max: 40, optional: true }),
    valid_until: calendarDate(body.validUntil, 'validUntil', 'La vigencia', { optional: true }),
    file_id: body.fileId ? idField(body.fileId, 'fileId', 'El archivo') : null,
    external_url: enlace(body.externalUrl),
    allow_download: bool(body.allowDownload ?? true, 'allowDownload', 'Permitir descarga'),
    ...Object.fromEntries(CANALES.map((c) => [`can_${c}`, bool(canales[c] ?? false, 'canales', 'Los canales')])),
    channel_note: str(body.channelNote, 'channelNote', 'La nota de uso', { max: 400, optional: true }),
    status: oneOf(body.status ?? 'borrador', 'status', 'El estado', ESTADOS_PIEZA),
  };
}

async function validar(tx, datos, now) {
  if (datos.file_id && !(await one(
    tx, "SELECT 1 FROM aula_files WHERE id = $1 AND purpose = 'material' AND status = 'listo' AND deleted_at IS NULL", [datos.file_id],
  ))) throw badRequest('El archivo no terminó de subir. Súbelo de nuevo.', { field: 'fileId' });
  if (!datos.file_id && !datos.external_url) throw conflict('Sube el archivo de la pieza o indica un enlace.', { field: 'fileId' });
  if ((datos.can_mensajeria || datos.can_redes) && !datos.channel_note) {
    throw conflict('Para permitir WhatsApp o redes, escribe en la nota quién lo autorizó y cuándo (Decreto 334 de 2022).', { field: 'channelNote' });
  }
  if (datos.status === 'publicado' && datos.valid_until && datos.valid_until < bogotaYmd(now)) {
    throw badRequest('Esa vigencia ya pasó. Cambia la fecha o deja la pieza sin publicar.', { field: 'validUntil' });
  }
}

const ADMIN = `SELECT m.*, co.name AS company_name, f.original_name, f.size_bytes
  FROM aula_field_materials m
  JOIN aula_companies co ON co.id = m.company_id
  LEFT JOIN aula_files f ON f.id = m.file_id`;

const piezaAdmin = (r, now) => ({
  ...pieza(r),
  companyId: r.company_id,
  companyName: r.company_name,
  status: r.status,
  expired: Boolean(r.valid_until && r.valid_until < bogotaYmd(now)),
  file: r.file_id ? { id: r.file_id, name: r.original_name, size: r.size_bytes } : null,
  updatedAt: r.updated_at,
});

export async function listarPiezas(db, companyId, { now = new Date() } = {}) {
  await empresaPorId(db, companyId);
  const rows = await many(
    db,
    `${ADMIN} WHERE m.deleted_at IS NULL AND m.company_id = $1
      ORDER BY m.product NULLS LAST, m.title, m.id LIMIT 1000`,
    [companyId],
  );
  return { items: rows.map((r) => piezaAdmin(r, now)) };
}

async function leerUna(db, companyId, id, now) {
  const r = await one(db, `${ADMIN} WHERE m.id = $1 AND m.company_id = $2 AND m.deleted_at IS NULL`, [id, companyId]);
  if (!r) throw notFound('No encontramos esa pieza.');
  return piezaAdmin(r, now);
}

export async function crearPieza(db, companyId, body, { actor, ip, now = new Date() }) {
  const datos = leerPieza(body);
  return db.tx(async (tx) => {
    const co = await empresaPorId(tx, companyId);
    if (co.status !== 'activa') throw conflict('Esa empresa está inactiva. Actívala para agregarle materiales.');
    await validar(tx, datos, now);
    const cols = Object.keys(datos);
    const { id } = await one(
      tx,
      `INSERT INTO aula_field_materials (company_id, created_by, created_at, updated_at, ${cols.join(', ')})
       VALUES ($1, $2, $3, $3, ${cols.map((_, i) => `$${i + 4}`).join(', ')}) RETURNING id`,
      [co.id, actor.id, now, ...Object.values(datos)],
    );
    const creada = await leerUna(tx, companyId, id, now);
    await audit(tx, {
      actor, ip, action: 'material.crear', entityType: 'material', entityId: id, companyId: co.id,
      summary: `Material «${creada.title}» creado para «${co.name}» (${creada.status}).`, after: creada,
    });
    return creada;
  });
}

export async function editarPieza(db, companyId, id, body, { actor, ip, now = new Date() }) {
  const datos = leerPieza(body);
  return db.tx(async (tx) => {
    const antes = await leerUna(tx, companyId, id, now);
    await validar(tx, datos, now);
    const cols = Object.keys(datos);
    await tx.query(
      `UPDATE aula_field_materials SET updated_at = $2, ${cols.map((c, i) => `${c} = $${i + 3}`).join(', ')} WHERE id = $1`,
      [id, now, ...Object.values(datos)],
    );
    const despues = await leerUna(tx, companyId, id, now);
    await audit(tx, {
      actor, ip, action: 'material.editar', entityType: 'material', entityId: id, companyId: antes.companyId,
      summary: `Material «${despues.title}» de «${antes.companyName}» editado (${despues.status}).`, before: antes, after: despues,
    });
    return despues;
  });
}

export async function eliminarPieza(db, companyId, id, { actor, ip, now = new Date() }) {
  return db.tx(async (tx) => {
    const antes = await leerUna(tx, companyId, id, now);
    await tx.query('UPDATE aula_field_materials SET deleted_at = $2, updated_at = $2 WHERE id = $1', [id, now]);
    await audit(tx, {
      actor, ip, action: 'material.eliminar', entityType: 'material', entityId: id, companyId: antes.companyId,
      summary: `Material «${antes.title}» de «${antes.companyName}» eliminado.`, before: antes,
    });
  });
}

const PEDIDOS_ADMIN = `SELECT s.*, co.name AS company_name,
    btrim(u.first_name || ' ' || u.last_name) AS person, u.email
  FROM aula_material_requests s
  JOIN aula_companies co ON co.id = s.company_id
  JOIN aula_users u ON u.id = s.user_id`;
const pedidoAdmin = (r) => ({
  ...pedido(r), companyId: r.company_id, companyName: r.company_name, userId: r.user_id, userName: r.person, userEmail: r.email,
});

export async function listarPedidos(db, { status, companyId } = {}) {
  const estado = oneOf(status, 'status', 'El estado', ESTADOS_PEDIDO, { optional: true });
  const co = companyId ? idField(companyId, 'companyId', 'La empresa') : null;
  const rows = await many(
    db,
    `${PEDIDOS_ADMIN} WHERE ($1::text IS NULL OR s.status = $1) AND ($2::bigint IS NULL OR s.company_id = $2)
      ORDER BY (s.status IN ('nueva', 'en_proceso')) DESC, s.needed_by NULLS LAST, s.created_at DESC, s.id DESC LIMIT 500`,
    [estado, co],
  );
  return { items: rows.map(pedidoAdmin) };
}

export async function responderPedido(db, id, body = {}, { actor, ip, now = new Date() }) {
  const status = oneOf(body.status, 'status', 'El estado', ESTADOS_PEDIDO);
  const response = str(body.response, 'response', 'La respuesta', { max: 1500, optional: true });
  if (status === 'rechazada' && !response) throw badRequest('Cuéntale a la persona por qué no se puede.', { field: 'response' });
  return db.tx(async (tx) => {
    const r = await one(tx, `${PEDIDOS_ADMIN} WHERE s.id = $1 FOR UPDATE OF s`, [id]);
    if (!r) throw notFound('No encontramos ese pedido.');
    const antes = pedidoAdmin(r);
    if (antes.status === status && antes.response === response) return antes;
    await tx.query(
      'UPDATE aula_material_requests SET status = $2, response = $3, answered_by = $4, updated_at = $5 WHERE id = $1',
      [id, status, response, actor.id, now],
    );
    const que = antes.product ? `Tu pedido de material de ${antes.product}` : 'Tu pedido de material';
    await notify(tx, {
      userId: antes.userId, type: 'material', link: '/aula/materiales#pedidos', now, body: response,
      title: {
        nueva: `${que} volvió a la lista`, en_proceso: `${que} está en proceso`,
        entregada: `${que} fue entregado`, rechazada: `${que} no se puede atender`,
      }[status],
    });
    const despues = { ...antes, status, response };
    await audit(tx, {
      actor, ip, action: 'material.pedido', entityType: 'pedido_material', entityId: id, companyId: antes.companyId,
      summary: `Pedido de material de ${antes.userEmail} («${antes.companyName}»): ${status.replace('_', ' ')}.`, before: antes, after: despues,
    });
    return despues;
  });
}
