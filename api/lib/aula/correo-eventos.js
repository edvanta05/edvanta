/**
 * ============================================================
 *  correo-eventos.js — Lo que pasa con cada correo después de salir
 *  (EDV-CRM-001, docs/crm/CRM-CONTACTOS-Y-CORREOS.md)
 *
 *  Brevo (y antes Resend) avisa por webhook cada vez que un correo se
 *  envía, se entrega, se demora, se abre, recibe un clic, rebota, recibe
 *  una queja (spam), falla o se bloquea. Cada aviso queda en
 *  crm_correo_eventos, una tabla que solo admite inserciones, con la
 *  huella SHA-256 del cuerpo recibido. La columna resend_id guarda el id
 *  del correo de cualquiera de los dos (lib/correo.js, idDeMensaje).
 *
 *  BREVO. No firma: el webhook se crea con un token (BREVO_WEBHOOK_TOKEN)
 *  que llega como «Authorization: Bearer …» o en X-Webhook-Token. Un aviso
 *  no trae id propio: se arma con evento, id del correo y momento, y uno
 *  repetido se ignora igual.
 *
 *  FIRMA. Resend firma con Svix: encabezados svix-id, svix-timestamp y
 *  svix-signature («v1,<base64>», puede traer varias separadas por
 *  espacios). Se firma «id.timestamp.cuerpo» con HMAC-SHA256 y la clave
 *  whsec_… (RESEND_WEBHOOK_SECRET). Se rechaza un aviso de más de 5
 *  minutos (evita repeticiones) y uno repetido (mismo svix-id) se ignora.
 *
 *  EFECTOS. Un rebote permanente, un correo suprimido por Resend o una
 *  queja dejan el correo en correos_bajas (ninguna campaña vuelve a
 *  escribirle), apagan su casilla de novedades como la baja de un clic y
 *  marcan la ficha del CRM como suprimida al instante.
 *
 *  MÍNIMO NECESARIO. Del clic se guarda la página sin la consulta (?…):
 *  un enlace de acceso puede llevar un token. Del rebote, su tipo y un
 *  mensaje corto. No se guarda el cuerpo del correo.
 * ============================================================
 */
import { createHash, createHmac, timingSafeEqual } from 'node:crypto';
import { normalizarCorreo } from './crm-contactos.js';
import { idDeMensaje } from '../correo.js';

export const TIPOS_DE_EVENTO = Object.freeze({
  'email.sent': 'enviado',
  'email.delivered': 'entregado',
  'email.delivery_delayed': 'demorado',
  'email.opened': 'abierto',
  'email.clicked': 'clic',
  'email.bounced': 'rebote',
  'email.complained': 'queja',
  'email.failed': 'fallido',
  'email.suppressed': 'suprimido',
});

export const TOLERANCIA_SEGUNDOS = 5 * 60;

/**
 * Verifica la firma Svix de un aviso de Resend.
 * @param cuerpo Buffer o texto EXACTO recibido (sin volver a serializar)
 * @returns {{ ok: boolean, motivo?: string }}
 */
export function verificarFirmaSvix({ secreto, id, timestamp, firma, cuerpo, ahora = Date.now() }) {
  if (!secreto) return { ok: false, motivo: 'sin-secreto' };
  if (!id || !timestamp || !firma || cuerpo === undefined || cuerpo === null) return { ok: false, motivo: 'faltan-encabezados' };
  if (!/^\d{1,12}$/.test(String(timestamp))) return { ok: false, motivo: 'fecha-invalida' };
  if (Math.abs(ahora / 1000 - Number(timestamp)) > TOLERANCIA_SEGUNDOS) return { ok: false, motivo: 'fuera-de-tiempo' };
  let clave;
  try {
    clave = Buffer.from(String(secreto).replace(/^whsec_/, ''), 'base64');
  } catch {
    return { ok: false, motivo: 'secreto-invalido' };
  }
  if (!clave.length) return { ok: false, motivo: 'secreto-invalido' };
  const hmac = createHmac('sha256', clave);
  hmac.update(`${id}.${timestamp}.`);
  hmac.update(Buffer.isBuffer(cuerpo) ? cuerpo : Buffer.from(String(cuerpo), 'utf8'));
  const esperada = hmac.digest();
  const coincide = String(firma).split(' ').some((parte) => {
    const [version, valor] = parte.split(',');
    if (version !== 'v1' || !valor) return false;
    const dada = Buffer.from(valor, 'base64');
    return dada.length === esperada.length && timingSafeEqual(dada, esperada);
  });
  return coincide ? { ok: true } : { ok: false, motivo: 'firma-no-coincide' };
}

/** Firma un cuerpo como lo hace Svix (para pruebas y diagnóstico). */
export function firmarSvix({ secreto, id, timestamp, cuerpo }) {
  const clave = Buffer.from(String(secreto).replace(/^whsec_/, ''), 'base64');
  const hmac = createHmac('sha256', clave);
  hmac.update(`${id}.${timestamp}.`);
  hmac.update(Buffer.isBuffer(cuerpo) ? cuerpo : Buffer.from(String(cuerpo), 'utf8'));
  return `v1,${hmac.digest('base64')}`;
}

export const huellaDe = (cuerpo) => createHash('sha256').update(cuerpo).digest('hex');

const corto = (t, max) => {
  const s = String(t ?? '').replace(/\s+/g, ' ').trim();
  return s ? s.slice(0, max) : null;
};

/** La página del enlace, sin consulta ni fragmento (pueden llevar tokens). */
export function enlaceSeguro(link) {
  if (!link) return null;
  try {
    const u = new URL(String(link));
    if (!['http:', 'https:'].includes(u.protocol)) return null;
    return `${u.origin}${u.pathname}`.slice(0, 500);
  } catch {
    return null;
  }
}

function campanaDe(tags) {
  if (!tags) return null;
  if (Array.isArray(tags)) {
    const t = tags.find((x) => ['campana', 'campaign'].includes(x?.name));
    return corto(t?.value, 120);
  }
  return corto(tags.campana ?? tags.campaign, 120);
}

function detalleDe(tipo, data) {
  if (tipo === 'rebote') {
    return { tipo: corto(data.bounce?.type, 40), subtipo: corto(data.bounce?.subType, 60), mensaje: corto(data.bounce?.message, 300) };
  }
  if (tipo === 'fallido') return { motivo: corto(data.failed?.reason ?? data.failed?.message, 300) };
  if (tipo === 'suprimido') return { tipo: corto(data.suppressed?.type, 40), mensaje: corto(data.suppressed?.message, 300) };
  return {};
}

/** Qué supresión produce un evento, si alguna. */
export function supresionDeEvento(tipo, data = {}) {
  if (tipo === 'queja') return 'queja';
  if (tipo === 'rebote') return String(data.bounce?.type || '').toLowerCase() === 'permanent' ? 'rebote' : null;
  if (tipo === 'suprimido') return /complain/i.test(String(data.suppressed?.type || '')) ? 'queja' : 'rebote';
  return null;
}

/**
 * Registra un aviso de Resend ya verificado.
 * @returns {{ ignorado?: boolean, repetido?: boolean, registrados?: number, suprimidos?: number }}
 */
export async function registrarEvento(db, aviso, { eventoId, huella }) {
  const tipo = TIPOS_DE_EVENTO[aviso?.type];
  if (!tipo) return { ignorado: true };
  const data = aviso.data || {};
  const fecha = new Date(aviso.created_at || data.created_at || Date.now());
  return registrarNormalizado(db, {
    tipo,
    destinatarios: Array.isArray(data.to) ? data.to : [data.to],
    mensajeId: data.email_id,
    asunto: data.subject,
    enlace: tipo === 'clic' ? data.click?.link : null,
    campana: campanaDe(data.tags),
    detalle: detalleDe(tipo, data),
    supresion: supresionDeEvento(tipo, data),
    ocurrido: fecha,
  }, { eventoId, huella });
}

// ── Brevo ────────────────────────────────────────────────────

/** Evento de Brevo («event» del aviso) → tipo del CRM. Los demás se ignoran. */
export const TIPOS_DE_BREVO = Object.freeze({
  request: 'enviado',
  delivered: 'entregado',
  deferred: 'demorado',
  opened: 'abierto',
  unique_opened: 'abierto',
  click: 'clic',
  soft_bounce: 'rebote',
  hard_bounce: 'rebote',
  invalid_email: 'rebote',
  spam: 'queja',
  blocked: 'suprimido',
  error: 'fallido',
});

/** El token del webhook de Brevo, comparado en tiempo constante. */
export function verificarTokenBrevo({ token, autorizacion, encabezado }) {
  if (!token) return { ok: false, motivo: 'sin-token' };
  const bearer = /^Bearer\s+(.+)$/i.exec(String(autorizacion || '').trim())?.[1];
  const dado = String(bearer || encabezado || '').trim();
  if (!dado) return { ok: false, motivo: 'sin-token-recibido' };
  const a = createHash('sha256').update(dado).digest();
  const b = createHash('sha256').update(String(token)).digest();
  return timingSafeEqual(a, b) ? { ok: true } : { ok: false, motivo: 'token-no-coincide' };
}

/** Qué supresión produce un aviso de Brevo, si alguna. */
export function supresionDeBrevo(evento, motivo = '') {
  if (evento === 'spam') return 'queja';
  if (evento === 'hard_bounce' || evento === 'invalid_email') return 'rebote';
  // Bloqueado: Brevo no lo envió porque el correo ya rebotó o se quejó antes.
  if (evento === 'blocked') return /spam|complain|queja/i.test(String(motivo)) ? 'queja' : 'rebote';
  return null;
}

/** El momento del aviso: ts_event en segundos; ts_epoch puede venir en ms. */
function momentoDeBrevo(a) {
  const n = (v) => (Number.isFinite(Number(v)) && Number(v) > 0 ? Number(v) : null);
  const s = n(a.ts_event) ?? n(a.ts);
  if (s) return new Date(s * 1000);
  const e = n(a.ts_epoch);
  if (e) return new Date(e > 1e12 ? e : e * 1000);
  const f = new Date(a.date || Date.now());
  return Number.isNaN(f.getTime()) ? new Date() : f;
}

function campanaDeBrevo(tags) {
  const t = (Array.isArray(tags) ? tags : []).find((x) => /^(campana|campaign):/.test(String(x)));
  return t ? corto(String(t).replace(/^[^:]+:/, ''), 120) : null;
}

function detalleDeBrevo(tipo, evento, a) {
  const mensaje = corto(a.reason, 300);
  if (tipo === 'rebote') return { tipo: evento === 'soft_bounce' ? 'Temporary' : 'Permanent', subtipo: evento, mensaje };
  if (tipo === 'fallido') return { motivo: mensaje };
  if (tipo === 'suprimido' || tipo === 'demorado') return { mensaje };
  return {};
}

/**
 * Registra un aviso de Brevo ya autenticado (o varios, si llegan en lote).
 * @returns {{ ignorado?: boolean, repetido?: boolean, registrados?: number, suprimidos?: number }}
 */
export async function registrarEventoBrevo(db, aviso, { huella }) {
  if (Array.isArray(aviso)) {
    let registrados = 0;
    let suprimidos = 0;
    for (const uno of aviso) {
      const r = await registrarEventoBrevo(db, uno, { huella });
      registrados += r.registrados || 0;
      suprimidos += r.suprimidos || 0;
    }
    return registrados ? { registrados, suprimidos } : { ignorado: true };
  }
  const evento = String(aviso?.event || '');
  const tipo = TIPOS_DE_BREVO[evento];
  if (!tipo) return { ignorado: true };
  const mensajeId = idDeMensaje(aviso['message-id']);
  const momento = aviso.ts_epoch ?? aviso.ts_event ?? aviso.ts ?? '';
  const eventoId = mensajeId ? `brevo:${evento}:${mensajeId}:${momento}` : `brevo:${evento}:${huella}`;
  return registrarNormalizado(db, {
    tipo,
    destinatarios: [aviso.email],
    mensajeId,
    asunto: aviso.subject,
    enlace: tipo === 'clic' ? aviso.link : null,
    campana: campanaDeBrevo(aviso.tags),
    detalle: detalleDeBrevo(tipo, evento, aviso),
    supresion: supresionDeBrevo(evento, aviso.reason),
    ocurrido: momentoDeBrevo(aviso),
  }, { eventoId, huella });
}

// ── Común ────────────────────────────────────────────────────

/** Guarda un aviso ya traducido y aplica sus efectos (rebote, queja). */
async function registrarNormalizado(db, ev, { eventoId, huella }) {
  const destinatarios = [...new Set(ev.destinatarios.map(normalizarCorreo).filter(Boolean))];
  if (!destinatarios.length) return { ignorado: true };
  const ocurrido = Number.isNaN(ev.ocurrido.getTime()) ? new Date() : ev.ocurrido;
  const { tipo, supresion } = ev;

  return db.tx(async (t) => {
    let registrados = 0;
    let suprimidos = 0;
    for (const correo of destinatarios) {
      const { rows } = await t.query(
        `INSERT INTO crm_correo_eventos (evento_id, tipo, resend_id, correo, asunto, enlace, campana, detalle, huella, ocurrido_el)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
         ON CONFLICT (evento_id, correo) DO NOTHING
         RETURNING id`,
        [
          String(eventoId).slice(0, 200), tipo, idDeMensaje(ev.mensajeId), correo, corto(ev.asunto, 300),
          tipo === 'clic' ? enlaceSeguro(ev.enlace) : null, ev.campana,
          JSON.stringify(ev.detalle), huella, ocurrido,
        ],
      );
      if (!rows.length) continue; // aviso repetido: sus efectos ya se aplicaron
      registrados += 1;
      if (!supresion) continue;
      // Un rebote o una queja pesan más que una baja: la reemplazan.
      await t.query(
        `INSERT INTO correos_bajas (correo, origen) VALUES ($1, $2)
         ON CONFLICT (correo) DO UPDATE SET origen = EXCLUDED.origen, created_at = NOW()
          WHERE correos_bajas.origen NOT IN ('rebote', 'queja')`,
        [correo, supresion],
      );
      await t.query(
        'UPDATE solicitudes SET acepta_novedades = FALSE, updated_at = NOW() WHERE lower(correo) = $1 AND acepta_novedades',
        [correo],
      );
      await t.query(
        'UPDATE comunidad_inscripciones SET acepta_novedades = FALSE, updated_at = NOW() WHERE correo = $1 AND acepta_novedades',
        [correo],
      );
      const { rows: [baja] } = await t.query('SELECT origen, created_at FROM correos_bajas WHERE correo = $1', [correo]);
      const motivo = ['rebote', 'queja'].includes(baja.origen) ? baja.origen : supresion;
      await t.query(
        `UPDATE crm_contactos SET suprimido = $2::text, suprimido_el = $3, updated_at = NOW()
          WHERE correo = $1 AND suprimido IS DISTINCT FROM $2::text`,
        [correo, motivo, baja.created_at],
      );
      suprimidos += 1;
    }
    return registrados ? { registrados, suprimidos } : { repetido: true };
  });
}
