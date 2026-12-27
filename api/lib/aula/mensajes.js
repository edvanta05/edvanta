/**
 * ============================================================
 *  Mensajes 1:1 entre colegas (/aula/mensajes)
 *
 *  Diseño «Red de Químicos Farmacéuticos», página 11. Reglas:
 *
 *  - Una conversación por pareja, solo texto (hasta 2000 caracteres).
 *  - Se le escribe a cualquier participante o docente con cuenta activa
 *    (las cuentas de administración y de empresa, si se dejan ver o te
 *    siguen). La foto solo se muestra si esa persona hizo visible su perfil.
 *  - Mientras la otra persona no responda, quien empezó la conversación
 *    puede dejar hasta tres mensajes. Así nadie llena una bandeja ajena.
 *  - Quien bloquea deja de recibir mensajes de esa persona y tampoco le
 *    escribe. Se puede desbloquear desde la misma conversación.
 *  - Límites contra el spam: conversaciones nuevas por día y mensajes
 *    por hora.
 *  - Los mensajes son privados entre los dos. Quien modera ve solo el
 *    mensaje que alguien reporta (reportes_de_contenido, tipo 'mensaje').
 * ============================================================
 */
import { nombrePublico, reportar, retirar, ROLES_DE_COLEGA } from './comunidad.js';
import { many, one } from './db.js';
import { badRequest, bogotaDayStart, bogotaYmd, notFound, str, tooMany } from './http.js';
import { notify } from './notify.js';

export const LARGO_MAXIMO = 2000;
export const SIN_RESPUESTA = 3;
export const CONVERSACIONES_NUEVAS_POR_DIA = 20;
export const MENSAJES_POR_HORA = 120;
const POR_PAGINA = 50;

const iniciales = (n, a) => `${n?.[0] || ''}${a?.[0] || ''}`.toUpperCase() || 'E';
const par = (x, y) => (x < y ? [x, y] : [y, x]);
const lado = (conv, yoId) => (Number(conv.user_a) === Number(yoId) ? 'a' : 'b');

function persona(f) {
  if (!f || f.deleted_at || f.status !== 'active') {
    return { id: f ? Number(f.id) : null, nombre: 'Cuenta cerrada', iniciales: '·', foto: null, titular: '', cerrada: true };
  }
  return {
    id: Number(f.id),
    nombre: nombrePublico({ nombre: f.first_name, apellido: f.last_name, visible: true }),
    iniciales: iniciales(f.first_name, f.last_name),
    foto: f.visible ? (f.foto_id ?? null) : null,
    titular: f.role === 'docente' ? (f.titular || 'Docente de Edvanta') : (f.titular || ''),
    cerrada: false,
  };
}

const mensaje = (m, yoId) => ({
  id: Number(m.id),
  mio: Number(m.user_id) === Number(yoId),
  texto: m.retirado_at ? null : m.cuerpo,
  retirado: Boolean(m.retirado_at),
  at: m.created_at,
});

/**
 * Todo lo que decide si se puede escribir: la otra persona, la
 * conversación (si ya existe), los bloqueos y la regla de los tres
 * mensajes sin respuesta.
 */
async function estado(db, user, otroId) {
  if (Number(otroId) === Number(user.id)) throw badRequest('No puedes escribirte a ti misma o a ti mismo.');
  const [a, b] = par(Number(user.id), Number(otroId));
  const f = await one(
    db,
    `SELECT u.id, u.first_name, u.last_name, u.role, u.status, u.deleted_at, p.foto_id, p.titular, COALESCE(p.visible, false) AS visible,
            EXISTS (SELECT 1 FROM aula_seguimientos s WHERE s.seguidor_id = u.id AND s.seguido_id = $1) AS me_sigue,
            EXISTS (SELECT 1 FROM aula_bloqueos k WHERE k.user_id = $1 AND k.bloqueado_id = u.id) AS lo_bloquee,
            EXISTS (SELECT 1 FROM aula_bloqueos k WHERE k.user_id = u.id AND k.bloqueado_id = $1) AS me_bloqueo
       FROM aula_users u LEFT JOIN aula_perfiles p ON p.user_id = u.id
      WHERE u.id = $2`,
    [user.id, otroId],
  );
  const conv = f && await one(db, 'SELECT * FROM aula_conversaciones WHERE user_a = $1 AND user_b = $2', [a, b]);
  // Sin conversación, a una cuenta cerrada no se le encuentra; a una de
  // administración o de empresa, solo si se deja ver o te sigue.
  if (!f || (!conv && (f.deleted_at || f.status !== 'active' || !(ROLES_DE_COLEGA.includes(f.role) || f.visible || f.me_sigue)))) {
    throw notFound('No encontramos a esa persona.');
  }

  let motivo = null;
  if (f.deleted_at || f.status !== 'active') motivo = 'Esta cuenta se cerró. Ya no recibe mensajes.';
  else if (f.lo_bloquee) motivo = 'Bloqueaste a esta persona. Desbloquéala para escribirle.';
  else if (f.me_bloqueo) motivo = 'No puedes escribirle a esta persona.';
  else if (conv && Number(conv.iniciada_por) === Number(user.id)) {
    const r = await one(
      db,
      `SELECT count(*) FILTER (WHERE user_id = $2)::int AS mios, count(*) FILTER (WHERE user_id <> $2)::int AS suyos
         FROM aula_mensajes WHERE conversacion_id = $1`,
      [conv.id, user.id],
    );
    if (r.suyos === 0 && r.mios >= SIN_RESPUESTA) motivo = 'Espera su respuesta para seguir escribiendo.';
  }
  return { fila: f, conv, persona: persona(f), puedeEscribir: !motivo, motivo, bloqueada: Boolean(f.lo_bloquee) };
}

/** Las conversaciones de la persona, la más reciente primero, y a quién más escribirle. */
export async function bandeja(db, user) {
  const filas = await many(
    db,
    `WITH mias AS (
       SELECT c.id, c.ultimo_at,
              CASE WHEN c.user_a = $1 THEN c.user_b ELSE c.user_a END AS otro_id,
              CASE WHEN c.user_a = $1 THEN c.leido_a_id ELSE c.leido_b_id END AS mi_leido
         FROM aula_conversaciones c
        WHERE c.user_a = $1 OR c.user_b = $1
     )
     SELECT mias.id, mias.ultimo_at, mias.otro_id,
            u.id AS uid, u.first_name, u.last_name, u.role, u.status, u.deleted_at, p.foto_id, p.titular, COALESCE(p.visible, FALSE) AS visible,
            ult.cuerpo, ult.user_id AS ultimo_autor, ult.retirado_at, ult.created_at AS ultimo_creado,
            (SELECT count(*)::int FROM aula_mensajes x
              WHERE x.conversacion_id = mias.id AND x.user_id <> $1 AND x.id > mias.mi_leido AND x.retirado_at IS NULL) AS sin_leer,
            EXISTS (SELECT 1 FROM aula_bloqueos k WHERE k.user_id = $1 AND k.bloqueado_id = mias.otro_id) AS bloqueada
       FROM mias
       JOIN LATERAL (SELECT cuerpo, user_id, retirado_at, created_at FROM aula_mensajes
                      WHERE conversacion_id = mias.id ORDER BY id DESC LIMIT 1) ult ON true
       JOIN aula_users u ON u.id = mias.otro_id
       LEFT JOIN aula_perfiles p ON p.user_id = u.id
      ORDER BY mias.ultimo_at DESC, mias.id DESC
      LIMIT 200`,
    [user.id],
  );

  // «Escríbele a alguien más»: a quienes sigues o te siguen y todavía no les escribes.
  const sugeridos = await many(
    db,
    `SELECT u.id, u.first_name, u.last_name, u.role, u.status, u.deleted_at, p.foto_id, p.titular,
            COALESCE(p.visible, FALSE) AS visible, max(s.created_at) AS desde
       FROM aula_seguimientos s
       JOIN aula_users u ON u.id = CASE WHEN s.seguidor_id = $1 THEN s.seguido_id ELSE s.seguidor_id END
       LEFT JOIN aula_perfiles p ON p.user_id = u.id
      WHERE (s.seguidor_id = $1 OR s.seguido_id = $1)
        AND u.deleted_at IS NULL AND u.status = 'active'
        AND NOT EXISTS (SELECT 1 FROM aula_conversaciones c
                         WHERE (c.user_a = $1 AND c.user_b = u.id) OR (c.user_b = $1 AND c.user_a = u.id))
        AND NOT EXISTS (SELECT 1 FROM aula_bloqueos k
                         WHERE (k.user_id = $1 AND k.bloqueado_id = u.id) OR (k.user_id = u.id AND k.bloqueado_id = $1))
      GROUP BY u.id, p.foto_id, p.titular, p.visible
      ORDER BY desde DESC
      LIMIT 8`,
    [user.id],
  );

  const items = filas.map((f) => ({
    id: Number(f.id),
    persona: persona({ ...f, id: f.uid }),
    ultimo: {
      texto: f.retirado_at ? null : f.cuerpo,
      retirado: Boolean(f.retirado_at),
      mio: Number(f.ultimo_autor) === Number(user.id),
      at: f.ultimo_creado,
    },
    sinLeer: f.bloqueada ? 0 : f.sin_leer,
    bloqueada: f.bloqueada,
  }));
  return { items, sinLeer: items.filter((c) => c.sinLeer > 0).length, sugeridos: sugeridos.map(persona) };
}

/** Cuántas conversaciones tienen algo sin leer (el número junto a «Mensajes»). */
export async function sinLeer(db, user) {
  const r = await one(
    db,
    `SELECT count(*)::int AS n
       FROM aula_conversaciones c
      WHERE (c.user_a = $1 OR c.user_b = $1)
        AND NOT EXISTS (SELECT 1 FROM aula_bloqueos k
                         WHERE k.user_id = $1 AND k.bloqueado_id = CASE WHEN c.user_a = $1 THEN c.user_b ELSE c.user_a END)
        AND EXISTS (SELECT 1 FROM aula_mensajes x
                     WHERE x.conversacion_id = c.id AND x.user_id <> $1 AND x.retirado_at IS NULL
                       AND x.id > CASE WHEN c.user_a = $1 THEN c.leido_a_id ELSE c.leido_b_id END)`,
    [user.id],
  );
  return { sinLeer: r.n };
}

/**
 * La conversación con una persona. Sin `antes`, trae los últimos
 * mensajes y la marca como leída; con `antes`, la página anterior; con
 * `despues`, solo lo nuevo (lo que la pantalla pregunta cada pocos segundos).
 */
export async function hilo(db, user, otroId, consulta = {}) {
  const e = await estado(db, user, otroId);
  const base = {
    persona: e.persona, puedeEscribir: e.puedeEscribir, motivo: e.motivo, bloqueada: e.bloqueada,
    conversacion: e.conv ? Number(e.conv.id) : null,
  };
  if (!e.conv) return { ...base, items: [], hayMas: false };

  const antes = /^\d{1,15}$/.test(String(consulta.antes || '')) ? Number(consulta.antes) : null;
  const despues = /^\d{1,15}$/.test(String(consulta.despues || '')) ? Number(consulta.despues) : null;
  let filas;
  if (despues !== null) {
    filas = await many(db, 'SELECT * FROM aula_mensajes WHERE conversacion_id = $1 AND id > $2 ORDER BY id LIMIT 200', [e.conv.id, despues]);
  } else {
    filas = (await many(
      db,
      `SELECT * FROM aula_mensajes WHERE conversacion_id = $1 AND ($2::bigint IS NULL OR id < $2) ORDER BY id DESC LIMIT ${POR_PAGINA + 1}`,
      [e.conv.id, antes],
    )).reverse();
  }
  const hayMas = despues === null && filas.length > POR_PAGINA;
  if (hayMas) filas = filas.slice(1);

  if (antes === null) {
    const ultimo = await one(db, 'SELECT max(id) AS id FROM aula_mensajes WHERE conversacion_id = $1', [e.conv.id]);
    const col = lado(e.conv, user.id) === 'a' ? 'leido_a_id' : 'leido_b_id';
    if (ultimo?.id) await db.query(`UPDATE aula_conversaciones SET ${col} = GREATEST(${col}, $2) WHERE id = $1`, [e.conv.id, ultimo.id]);
  }
  return { ...base, items: filas.map((m) => mensaje(m, user.id)), hayMas };
}

/** Escribe a una persona: abre la conversación si hace falta. */
export async function enviar(db, user, otroId, body, now = new Date()) {
  const texto = str(body?.texto, 'texto', 'El mensaje', { max: LARGO_MAXIMO });
  const e = await estado(db, user, otroId);
  if (!e.puedeEscribir) throw badRequest(e.motivo, { field: 'texto' });

  const hora = await one(
    db,
    'SELECT count(*)::int AS n FROM aula_mensajes WHERE user_id = $1 AND created_at > $2',
    [user.id, new Date(now.getTime() - 3_600_000)],
  );
  if (hora.n >= MENSAJES_POR_HORA) throw tooMany('Escribiste muchos mensajes en la última hora. Espera un poco para seguir.');

  let conv = e.conv;
  if (!conv) {
    const hoy = await one(
      db,
      'SELECT count(*)::int AS n FROM aula_conversaciones WHERE iniciada_por = $1 AND created_at >= $2',
      [user.id, bogotaDayStart(bogotaYmd(now))],
    );
    if (hoy.n >= CONVERSACIONES_NUEVAS_POR_DIA) {
      throw tooMany('Hoy ya abriste muchas conversaciones nuevas. Mañana puedes escribirle a más colegas.');
    }
    const [a, b] = par(Number(user.id), Number(otroId));
    conv = await one(
      db,
      `INSERT INTO aula_conversaciones (user_a, user_b, iniciada_por, created_at, ultimo_at) VALUES ($1, $2, $3, $4, $4)
       ON CONFLICT (user_a, user_b) DO NOTHING RETURNING *`,
      [a, b, user.id, now],
    ) || await one(db, 'SELECT * FROM aula_conversaciones WHERE user_a = $1 AND user_b = $2', [a, b]);
  }

  const m = await one(
    db,
    'INSERT INTO aula_mensajes (conversacion_id, user_id, cuerpo, created_at) VALUES ($1, $2, $3, $4) RETURNING *',
    [conv.id, user.id, texto, now],
  );
  const col = lado(conv, user.id) === 'a' ? 'leido_a_id' : 'leido_b_id';
  await db.query(`UPDATE aula_conversaciones SET ultimo_at = $2, ${col} = GREATEST(${col}, $3) WHERE id = $1`, [conv.id, now, m.id]);

  // Solo el primer mensaje de una conversación llega también a la campana;
  // lo demás se ve en el número junto a «Mensajes».
  if (!e.conv) {
    const yo = await one(db, 'SELECT first_name, last_name FROM aula_users WHERE id = $1', [user.id]);
    await notify(db, {
      userId: Number(otroId),
      type: 'mensaje',
      title: `${nombrePublico({ nombre: yo?.first_name, apellido: yo?.last_name, visible: true })} te escribió`,
      body: texto.length > 120 ? `${texto.slice(0, 117)}…` : texto,
      link: `/aula/mensajes/${user.id}`,
      dedupeKey: `mensaje-nuevo:${conv.id}`,
      now,
    });
  }
  return { conversacion: Number(conv.id), mensaje: mensaje(m, user.id) };
}

/** Un mensaje de una conversación en la que participa la persona. */
async function mensajeDe(db, user, mensajeId) {
  const m = await one(
    db,
    `SELECT m.*, c.user_a, c.user_b FROM aula_mensajes m JOIN aula_conversaciones c ON c.id = m.conversacion_id
      WHERE m.id = $1 AND (c.user_a = $2 OR c.user_b = $2)`,
    [mensajeId, user.id],
  );
  if (!m) throw notFound('No encontramos ese mensaje.');
  return m;
}

/** Quien escribió un mensaje lo puede borrar: queda «Mensaje eliminado». */
export async function borrar(db, user, mensajeId, now = new Date()) {
  const m = await mensajeDe(db, user, mensajeId);
  if (Number(m.user_id) !== Number(user.id)) throw notFound('No encontramos ese mensaje.');
  await retirar(db, 'mensaje', m.id, user, now);
}

/** Reportar un mensaje recibido: moderación ve ese mensaje, no la conversación. */
export async function reportarMensaje(db, user, mensajeId, motivo) {
  const m = await mensajeDe(db, user, mensajeId);
  if (Number(m.user_id) === Number(user.id)) throw badRequest('No puedes reportar tus propios mensajes.');
  await reportar(db, user.id, 'mensaje', m.id, motivo);
}

/** Bloquear o desbloquear a una persona. */
export async function bloquear(db, user, otroId, activo, now = new Date()) {
  if (Number(otroId) === Number(user.id)) throw badRequest('No puedes bloquearte.');
  const existe = await one(db, 'SELECT id FROM aula_users WHERE id = $1', [otroId]);
  if (!existe) throw notFound('No encontramos a esa persona.');
  if (activo) {
    await db.query(
      'INSERT INTO aula_bloqueos (user_id, bloqueado_id, created_at) VALUES ($1, $2, $3) ON CONFLICT DO NOTHING',
      [user.id, otroId, now],
    );
  } else {
    await db.query('DELETE FROM aula_bloqueos WHERE user_id = $1 AND bloqueado_id = $2', [user.id, otroId]);
  }
  return { bloqueada: Boolean(activo) };
}
