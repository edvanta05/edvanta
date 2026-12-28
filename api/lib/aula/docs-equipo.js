/**
 * Edvanta Docs · equipo de redacción (CONTRATO.md, punto 4.6).
 *
 * Las cuentas `redactor` se crean con las funciones de siempre del Aula
 * (users.js): mismo correo único, misma bitácora, mismas sesiones. La
 * invitación lleva el enlace de Edvanta Docs (DOCS_URL/acceso#token=…).
 */
import { many, one } from './db.js';
import {
  badRequest, bogotaYmd, email as emailField, normalizeEmail, notFound, oneOf, str,
} from './http.js';
import { audit } from './audit.js';
import {
  createUser, deliver, inviteUser, roleName, sendInvite, setUserStatus, updateUser,
} from './users.js';
import { nombreDe, soloAdmin } from './docs-acceso.js';

const MAX_FILAS = 500;
const has = (o, k) => Object.prototype.hasOwnProperty.call(o || {}, k);
const actorDe = (user) => ({ id: user.id, email: user.email });
const restarDias = (ymd, n) => new Date(Date.parse(`${ymd}T12:00:00Z`) - n * 86400000).toISOString().slice(0, 10);

function personaRow(r) {
  return {
    id: r.id,
    firstName: r.first_name,
    lastName: r.last_name,
    nombre: nombreDe(r),
    email: r.email,
    status: r.status,
    cursos: r.cursos,
    revisa: r.revisa,
    clasesSemana: r.clases_semana,
    palabrasSemana: r.palabras_semana,
    ultimoAcceso: [r.last_login_at, r.ultimo_trabajo].filter(Boolean).sort((a, b) => new Date(b) - new Date(a))[0] || null,
    creadoEn: r.created_at,
  };
}

async function consultarEquipo(db, { q = '', estado = null, id = null, now = new Date() } = {}) {
  const params = [restarDias(bogotaYmd(now), 6)];
  const where = ["u.role = 'redactor'", 'u.deleted_at IS NULL'];
  if (id) {
    params.push(id);
    where.push(`u.id = $${params.length}`);
  }
  if (q) {
    params.push(`%${q.replace(/[\\%_]/g, (c) => `\\${c}`)}%`);
    where.push(`(u.email ILIKE $${params.length} OR (u.first_name || ' ' || u.last_name) ILIKE $${params.length})`);
  }
  if (estado) {
    params.push(estado);
    where.push(`u.status = $${params.length}`);
  }
  return many(
    db,
    `SELECT u.id, u.first_name, u.last_name, u.email, u.status, u.created_at, u.last_login_at,
            (SELECT count(*)::int FROM aula_docs_asignaciones a JOIN aula_courses c ON c.id = a.course_id AND c.deleted_at IS NULL
              WHERE a.user_id = u.id AND a.rol = 'redactor') AS cursos,
            (SELECT count(*)::int FROM aula_docs_asignaciones a JOIN aula_courses c ON c.id = a.course_id AND c.deleted_at IS NULL
              WHERE a.user_id = u.id AND a.rol = 'revisor') AS revisa,
            (SELECT count(DISTINCT t.lesson_id)::int FROM aula_docs_trabajo t WHERE t.user_id = u.id AND t.dia >= $1::date) AS clases_semana,
            (SELECT COALESCE(sum(t.palabras), 0)::int FROM aula_docs_trabajo t WHERE t.user_id = u.id AND t.dia >= $1::date) AS palabras_semana,
            (SELECT max(t.ultimo_en) FROM aula_docs_trabajo t WHERE t.user_id = u.id) AS ultimo_trabajo
       FROM aula_users u
      WHERE ${where.join(' AND ')}
      ORDER BY lower(u.first_name), lower(u.last_name), u.id
      LIMIT 2000`,
    params,
  );
}

/** GET /equipo */
export async function listarEquipo(db, user, query = {}, { now = new Date() } = {}) {
  soloAdmin(user, 'El equipo lo administra la administración de Edvanta.');
  const q = typeof query.q === 'string' ? query.q.trim().slice(0, 120) : '';
  const estado = ['invited', 'active', 'suspended'].includes(query.estado) ? query.estado : null;
  return (await consultarEquipo(db, { q, estado, now })).map(personaRow);
}

async function persona(db, id, now) {
  const r = (await consultarEquipo(db, { id, now }))[0];
  if (!r) throw notFound('No encontramos a esa persona en el equipo de redacción.');
  return personaRow(r);
}

/** POST /equipo: crea la cuenta `redactor` y envía la invitación a Edvanta Docs. */
export async function crearPersona(db, user, body = {}, ctx) {
  soloAdmin(user, 'El equipo lo administra la administración de Edvanta.');
  const b = body || {};
  const input = {
    firstName: str(b.firstName, 'firstName', 'El nombre', { max: 80 }),
    lastName: str(b.lastName, 'lastName', 'El apellido', { max: 80, optional: true }) || '',
    email: emailField(b.email),
    role: 'redactor',
    companyId: null,
    jobTitle: null,
  };
  const existente = await one(db, 'SELECT id, role, deleted_at FROM aula_users WHERE lower(email) = lower($1)', [input.email]);
  if (existente && !existente.deleted_at) {
    throw badRequest(existente.role === 'redactor'
      ? 'Esa persona ya está en el equipo de redacción.'
      : `Ese correo ya tiene una cuenta de ${roleName(existente.role)} en el Aula. Usa otro correo o cámbiale el rol desde la administración del Aula.`,
    { field: 'email', code: 'correo_existente' });
  }
  const { user: creado, invitationSent } = await createUser(db, input, {
    invite: true, actor: actorDe(user), ip: ctx.ip, mailer: ctx.mailer, siteUrl: ctx.siteUrl, docsUrl: ctx.docsUrl, now: ctx.now,
  });
  return { ...(await persona(db, creado.id, ctx.now)), invitacionEnviada: invitationSent };
}

/** POST /equipo/importar: varias cuentas a la vez (máx. 500 filas). */
export async function importarEquipo(db, user, body = {}, ctx) {
  soloAdmin(user, 'El equipo lo administra la administración de Edvanta.');
  const b = body || {};
  if (!Array.isArray(b.filas) || !b.filas.length) throw badRequest('El archivo no trae personas.', { field: 'filas' });
  if (b.filas.length > MAX_FILAS) throw badRequest(`Importa como máximo ${MAX_FILAS} personas a la vez.`, { field: 'filas' });
  const simular = Boolean(b.simular);
  const correos = b.filas.map((f) => normalizeEmail(typeof f?.email === 'string' ? f.email : ''));
  const existentes = new Map((await many(
    db,
    'SELECT id, lower(email) AS email, role FROM aula_users WHERE lower(email) = ANY($1::text[]) AND deleted_at IS NULL',
    [correos.filter(Boolean)],
  )).map((r) => [r.email, r]));
  const vistos = new Set();
  const filas = b.filas.map((f, i) => {
    const errores = [];
    let firstName = '';
    let lastName = '';
    let email = '';
    try {
      firstName = str(f?.firstName, 'firstName', 'El nombre', { max: 80 });
    } catch (e) { errores.push(e.message); }
    try {
      lastName = str(f?.lastName, 'lastName', 'El apellido', { max: 80, optional: true }) || '';
    } catch (e) { errores.push(e.message); }
    try {
      email = emailField(f?.email);
    } catch (e) { errores.push(e.message); }
    let estado = 'nuevo';
    if (email) {
      if (vistos.has(email)) errores.push('Este correo ya aparece en otra fila del archivo.');
      vistos.add(email);
      const e = existentes.get(email);
      if (e) {
        if (e.role === 'redactor') estado = 'existente';
        else errores.push(`Ese correo ya tiene una cuenta de ${roleName(e.role)} en el Aula.`);
      }
    }
    return {
      fila: Number.isInteger(f?.fila) ? f.fila : i + 2, email: email || String(f?.email || ''), firstName, lastName,
      estado: errores.length ? 'omitida' : estado, errores,
    };
  });
  const nuevas = filas.filter((f) => f.estado === 'nuevo');
  if (simular || !nuevas.length) {
    return { filas: filas.map(({ firstName, lastName, ...f }) => f), creadas: 0, invitaciones: 0, simulado: simular };
  }
  const preparadas = await db.tx(async (tx) => {
    const creadas = await many(
      tx,
      `INSERT INTO aula_users (email, first_name, last_name, role, status, created_at, updated_at)
       SELECT x.email, x.first_name, x.last_name, 'redactor', 'invited', $2, $2
         FROM jsonb_to_recordset($1::jsonb) AS x(email text, first_name text, last_name text)
       RETURNING *`,
      [JSON.stringify(nuevas.map((f) => ({ email: f.email, first_name: f.firstName, last_name: f.lastName }))), ctx.now],
    );
    const out = [];
    for (const u of creadas) out.push(await sendInvite(tx, u, { actor: actorDe(user), siteUrl: ctx.siteUrl, docsUrl: ctx.docsUrl, now: ctx.now }));
    await audit(tx, {
      actor: actorDe(user), ip: ctx.ip, action: 'docs.equipo', entityType: 'usuario',
      summary: `${creadas.length} cuenta${creadas.length === 1 ? '' : 's'} de redacción creada${creadas.length === 1 ? '' : 's'} por importación.`,
      after: { emails: creadas.map((u) => u.email) },
    });
    return out;
  });
  const invitaciones = await deliver(ctx.mailer, preparadas);
  return { filas: filas.map(({ firstName, lastName, ...f }) => f), creadas: preparadas.length, invitaciones, simulado: false };
}

async function redactor(db, id) {
  const u = await one(db, "SELECT id, role, status FROM aula_users WHERE id = $1 AND deleted_at IS NULL AND role = 'redactor'", [id]);
  if (!u) throw notFound('No encontramos a esa persona en el equipo de redacción.');
  return u;
}

/** POST /equipo/:id/invitar */
export async function invitarPersona(db, user, id, ctx) {
  soloAdmin(user, 'El equipo lo administra la administración de Edvanta.');
  await redactor(db, id);
  return inviteUser(db, id, {
    actor: actorDe(user), ip: ctx.ip, mailer: ctx.mailer, siteUrl: ctx.siteUrl, docsUrl: ctx.docsUrl, now: ctx.now,
  });
}

/** PATCH /equipo/:id: suspender, reactivar o corregir el nombre. */
export async function actualizarPersona(db, user, id, body = {}, ctx) {
  soloAdmin(user, 'El equipo lo administra la administración de Edvanta.');
  const actual = await redactor(db, id);
  const b = body || {};
  const nombres = {};
  if (has(b, 'firstName')) nombres.firstName = str(b.firstName, 'firstName', 'El nombre', { max: 80 });
  if (has(b, 'lastName')) nombres.lastName = str(b.lastName, 'lastName', 'El apellido', { max: 80, optional: true }) || '';
  const status = has(b, 'status') ? oneOf(b.status, 'status', 'El estado de la cuenta', ['active', 'suspended']) : null;
  const opts = { actor: actorDe(user), ip: ctx.ip, now: ctx.now };
  if (Object.keys(nombres).length) await updateUser(db, id, nombres, opts);
  const quiereSuspender = status === 'suspended' && actual.status !== 'suspended';
  const quiereReactivar = status === 'active' && actual.status === 'suspended';
  if (quiereSuspender || quiereReactivar) await setUserStatus(db, id, status, opts);
  return persona(db, id, ctx.now);
}
