/**
 * Lo común a muro, salas y proyectos: cómo se nombra a una persona,
 * qué no se puede publicar, cuánto se puede escribir y los reportes.
 */
import { many, one } from './db.js';
import { badRequest, bogotaDayStart, bogotaYmd, notFound, tooMany } from './http.js';

export const AREAS = {
  'farmacia-clinica': 'Farmacia clínica',
  calidad: 'Calidad',
  regulatorio: 'Regulatorio',
  empleabilidad: 'Empleabilidad',
  'habilidades-blandas': 'Habilidades blandas',
};

/**
 * Columnas para mostrar a quien escribe. Se muestra el nombre completo
 * solo si la persona activó su perfil; si no, nombre e inicial.
 */
export const AUTOR = (u = 'u', p = 'p') => `
  ${u}.id AS autor_id, ${u}.first_name AS autor_nombre, ${u}.last_name AS autor_apellido,
  ${u}.role AS autor_rol, ${u}.deleted_at AS autor_baja,
  COALESCE(${p}.visible, FALSE) AS autor_visible, ${p}.titular AS autor_titular, ${p}.foto_id AS autor_foto`;

/**
 * Quién sale en Colegas, en las sugerencias y en Mensajes: toda cuenta de
 * participante o docente. Las de administración y de empresa no son
 * colegas: salen solo si esa persona hizo visible su perfil.
 *   (alias de aula_users, alias de aula_perfiles)
 */
export const ROLES_DE_COLEGA = ['participant', 'docente'];
export const esColegaSql = (u = 'u', p = 'p') => `(${u}.role IN ('participant', 'docente') OR COALESCE(${p}.visible, FALSE))`;

export function nombrePublico({ nombre, apellido, visible }) {
  const n = String(nombre || '').trim();
  const a = String(apellido || '').trim();
  if (!a) return n || 'Colega';
  return visible ? `${n} ${a}` : `${n} ${a[0].toUpperCase()}.`;
}

export function autorDe(row, yoId) {
  if (row.autor_baja) return { id: null, nombre: 'Cuenta cerrada', iniciales: '·', detalle: '', yo: false };
  const datos = { nombre: row.autor_nombre, apellido: row.autor_apellido, visible: row.autor_visible };
  return {
    id: row.autor_id,
    nombre: nombrePublico(datos),
    iniciales: `${row.autor_nombre?.[0] || ''}${row.autor_apellido?.[0] || ''}`.toUpperCase() || 'E',
    detalle: row.autor_rol === 'admin' ? 'Equipo Edvanta'
      : row.autor_rol === 'docente' ? 'Docente de Edvanta'
        : (row.autor_visible && row.autor_titular) || '',
    // La foto, como el nombre completo, solo si la persona se deja ver (o si es la propia).
    foto: (row.autor_visible || row.autor_id === yoId) ? (row.autor_foto ?? null) : null,
    yo: row.autor_id === yoId,
  };
}

/**
 * Datos que identifican a alguien: documento con su sigla, correo,
 * celular o historia clínica. Es una red de seguridad, no un detector
 * perfecto: la regla la recuerda la pantalla y la cuida quien modera.
 */
const IDENTIFICA = [
  /\b(?:c\.?\s?c\.?|c[eé]dula|t\.?i\.?|documento|pasaporte|nuip)\s*(?:n[°ºo]\.?\s*|de\s+ciudadan[ií]a\s*|:|#|\s)*\d[\d.\s]{5,}\d/i,
  /\b(?:historia\s+cl[ií]nica|h\.?\s?c\.?)\s*(?:n[°ºo]\.?\s*|:|#)\s*\d{4,}/i,
  /[^\s@]+@[^\s@]+\.[a-z]{2,}/i,
  /(?:\+?57[\s-]?)?\b3\d{2}[\s-]?\d{3}[\s-]?\d{4}\b/,
];

export function sinDatosPersonales(texto, field = 'cuerpo') {
  if (texto && IDENTIFICA.some((re) => re.test(texto))) {
    throw badRequest(
      'Tu texto parece incluir un documento, un correo, un celular o una historia clínica. Quítalo antes de publicar: aquí no compartimos datos que identifiquen a nadie.',
      { field },
    );
  }
  return texto;
}

export function enlaceSeguro(valor, field = 'enlace') {
  const t = String(valor ?? '').trim();
  if (!t) return null;
  let url;
  try { url = new URL(t); } catch { url = null; }
  if (!url || url.protocol !== 'https:' || t.length > 500 || url.username) {
    throw badRequest('El enlace debe empezar por https:// y ser una dirección válida.', { field });
  }
  return url.href;
}

/** Tope de escritura por persona, contado en la base (vale con varios procesos). */
export async function limite(db, tabla, userId, { max, minutos, now }) {
  const row = await one(
    db,
    `SELECT count(*)::int AS n FROM ${tabla} WHERE user_id = $1 AND created_at > $2`,
    [userId, new Date(now.getTime() - minutos * 60_000)],
  );
  if (row.n >= max) throw tooMany('Has escrito mucho en poco tiempo. Espera unos minutos y vuelve a intentarlo.');
}

/** Lunes (AAAA-MM-DD, hora de Colombia) de la semana de un instante. */
export function lunesDe(now) {
  const d = new Date(`${bogotaYmd(now)}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() - ((d.getUTCDay() + 6) % 7));
  return d.toISOString().slice(0, 10);
}

export function sumarDias(ymd, dias) {
  const d = new Date(`${ymd}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + dias);
  return d.toISOString().slice(0, 10);
}

/** Inicio de la semana en curso, como instante. */
export const bogotaHace = (now) => bogotaDayStart(lunesDe(now));

// ─── Reportes ───────────────────────────────────────────────

const REPORTABLES = {
  muro: { tabla: 'aula_muro', retirado: 'retirada' },
  muro_respuesta: { tabla: 'aula_muro_respuestas', retirado: 'retirada' },
  sala_mensaje: { tabla: 'aula_sala_mensajes', retirado: 'retirado' },
  // Mensajes 1:1: moderación ve solo el mensaje reportado, nunca la conversación.
  mensaje: { tabla: 'aula_mensajes', retirado: 'retirado' },
};

export const tipoReportable = (tipo) => {
  const r = REPORTABLES[tipo];
  if (!r) throw notFound('No encontramos eso.');
  return r;
};

export async function reportar(db, userId, tipo, objetoId, motivo) {
  tipoReportable(tipo);
  await db.query(
    `INSERT INTO reportes_de_contenido (tipo, objeto_id, user_id, motivo) VALUES ($1, $2, $3, $4)
     ON CONFLICT (tipo, objeto_id, user_id) DO UPDATE SET motivo = EXCLUDED.motivo, resuelto_at = NULL`,
    [tipo, objetoId, userId, motivo],
  );
}

/** Quien escribió puede retirar lo suyo; quien modera, lo de cualquiera. */
export async function retirar(db, tipo, objetoId, user, now) {
  const { tabla, retirado } = tipoReportable(tipo);
  const row = await one(
    db,
    `UPDATE ${tabla} SET ${retirado}_at = $3, ${retirado}_por = $2
      WHERE id = $1 AND ${retirado}_at IS NULL AND (user_id = $2 OR $4)
      RETURNING id`,
    [objetoId, user.id, now, user.role === 'admin'],
  );
  if (!row) throw notFound('No encontramos esa publicación o ya fue retirada.');
}

export async function restaurar(db, tipo, objetoId) {
  const { tabla, retirado } = tipoReportable(tipo);
  await db.query(`UPDATE ${tabla} SET ${retirado}_at = NULL, ${retirado}_por = NULL WHERE id = $1`, [objetoId]);
}

export async function cerrarReportes(db, tipo, objetoId, now) {
  tipoReportable(tipo);
  await db.query(
    `UPDATE reportes_de_contenido SET resuelto_at = $3 WHERE tipo = $1 AND objeto_id = $2 AND resuelto_at IS NULL`,
    [tipo, objetoId, now],
  );
}

/** Cola de quien modera: lo reportado y sin mirar, con su texto y sus motivos. */
export async function colaDeReportes(db) {
  const filas = await many(
    db,
    `WITH r AS (
       SELECT tipo, objeto_id, count(*)::int AS veces, max(created_at) AS ultimo,
              array_remove(array_agg(DISTINCT motivo), NULL) AS motivos
         FROM reportes_de_contenido
        WHERE resuelto_at IS NULL AND tipo IN ('muro', 'muro_respuesta', 'sala_mensaje', 'mensaje')
        GROUP BY tipo, objeto_id
     ), t AS (
       SELECT 'muro' AS tipo, id, user_id, cuerpo, retirada_at AS retirado, 'Muro' AS lugar FROM aula_muro
       UNION ALL
       SELECT 'muro_respuesta', id, user_id, cuerpo, retirada_at, 'Respuesta en el muro' FROM aula_muro_respuestas
       UNION ALL
       SELECT 'sala_mensaje', m.id, m.user_id, m.cuerpo, m.retirado_at, 'Sala ' || s.nombre
         FROM aula_sala_mensajes m JOIN aula_salas s ON s.id = m.sala_id
       UNION ALL
       SELECT 'mensaje', id, user_id, cuerpo, retirado_at, 'Mensaje privado' FROM aula_mensajes
     )
     SELECT r.*, t.cuerpo, t.retirado, t.lugar, u.first_name, u.last_name, u.email
       FROM r JOIN t ON t.tipo = r.tipo AND t.id = r.objeto_id
       JOIN aula_users u ON u.id = t.user_id
      ORDER BY r.veces DESC, r.ultimo DESC LIMIT 100`,
  );
  return filas.map((f) => ({
    tipo: f.tipo,
    id: f.objeto_id,
    veces: f.veces,
    ultimo: f.ultimo,
    motivos: f.motivos || [],
    cuerpo: f.cuerpo,
    retirado: Boolean(f.retirado),
    lugar: f.lugar,
    autor: { nombre: `${f.first_name} ${f.last_name}`.trim(), email: f.email },
  }));
}
