/**
 * ============================================================
 *  lib/correo.js — Envío de correos (Brevo; Resend de respaldo)
 *
 *  Con BREVO_API_KEY sale por Brevo (POST /v3/smtp/email). Sin ella y con
 *  RESEND_API_KEY, por Resend. fetch directo, sin dependencias extra.
 *
 *  Variables esperadas:
 *    BREVO_API_KEY   — clave de la API de Brevo (xkeysib-…)
 *    RESEND_API_KEY  — solo si no hay Brevo
 *    FROM_EMAIL      — ej. "Edvanta <contacto@edvanta.co>": la dirección
 *                      tiene que ser un remitente del dominio autenticado
 *    NOTIFY_EMAIL    — correo donde Karla recibe los leads
 *
 *  Brevo pide la IP de quien llama si la cuenta tiene «IP autorizadas»:
 *  la de la API (54.167.145.64) tiene que estar en esa lista.
 * ============================================================
 */

const BREVO_URL = 'https://api.brevo.com/v3/smtp/email';
const RESEND_URL = 'https://api.resend.com/emails';

/** Qué servicio envía: 'brevo', 'resend' o null si no hay ninguno. */
export function proveedorDeCorreo(env = process.env) {
  if (env.BREVO_API_KEY) return 'brevo';
  if (env.RESEND_API_KEY) return 'resend';
  return null;
}

/**
 * El id de un correo, igual al enviarlo y en sus avisos: Brevo lo devuelve
 * «<…@smtp-relay…>» al enviar y sin los < > en el webhook. Sin esto el CRM
 * no une cada envío con lo que pasó después.
 */
export function idDeMensaje(id) {
  const s = String(id ?? '').trim().replace(/^<+/, '').replace(/>+$/, '').trim();
  return s ? s.slice(0, 200) : null;
}

/**
 * Devuelve un remitente con el mismo correo verificado de FROM_EMAIL pero con
 * otro nombre visible. Ej: FROM_EMAIL="Biblioteca KH <contacto@edvanta.co>" →
 * fromWithName('Feliz Sin Tiroides') = "Feliz Sin Tiroides <contacto@edvanta.co>".
 */
export function fromWithName(displayName) {
  const raw = (process.env.FROM_EMAIL || '').trim();
  if (!raw) return '';
  const match = raw.match(/<([^>]+)>/);
  const address = match ? match[1].trim() : raw;
  return `${displayName} <${address}>`;
}

/** "Nombre <correo>" → { name, email }; un correo solo → { email }. */
export function separarRemitente(from) {
  const raw = String(from || '').trim();
  const match = raw.match(/^(.*)<([^>]+)>\s*$/);
  if (!match) return { email: raw };
  const name = match[1].trim().replace(/^"(.*)"$/, '$1').trim();
  return name ? { name: name.slice(0, 70), email: match[2].trim() } : { email: match[2].trim() };
}

const limpiaEtiqueta = (v) => String(v ?? '').replace(/[^A-Za-z0-9_-]/g, '_').slice(0, 256);
const etiquetasValidas = (tags) => (Array.isArray(tags) ? tags : [])
  .filter((t) => t && t.name && t.value !== undefined && t.value !== null);

/** Etiquetas de Resend: nombre y valor solo con letras, números, _ y -. */
function etiquetasDeResend(tags) {
  return etiquetasValidas(tags).map((t) => ({ name: limpiaEtiqueta(t.name), value: limpiaEtiqueta(t.value) })).slice(0, 10);
}

/** Etiquetas de Brevo: texto; { name, value } va como «name:value». */
function etiquetasDeBrevo(tags) {
  return etiquetasValidas(tags).map((t) => `${limpiaEtiqueta(t.name)}:${limpiaEtiqueta(t.value)}`).slice(0, 10);
}

const conEncabezados = (headers) => (headers && Object.keys(headers).length ? { headers } : {});

async function porBrevo({ apiKey, from, to, subject, html, headers, tags }) {
  const etiquetas = etiquetasDeBrevo(tags);
  const res = await fetch(BREVO_URL, {
    method: 'POST',
    headers: { 'api-key': apiKey, 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      sender: separarRemitente(from),
      to: to.map((email) => ({ email })),
      subject,
      htmlContent: html,
      // Encabezados opcionales, p. ej. List-Unsubscribe en los correos comerciales.
      ...conEncabezados(headers),
      ...(etiquetas.length ? { tags: etiquetas } : {}),
    }),
  });
  if (!res.ok) return { ok: false, error: `${res.status} ${await res.text()}` };
  let data = null;
  try { data = await res.json(); } catch { /* sin cuerpo: el correo salió igual */ }
  return { ok: true, id: idDeMensaje(data?.messageId ?? data?.messageIds?.[0]) };
}

async function porResend({ apiKey, from, to, subject, html, headers, tags }) {
  const etiquetas = etiquetasDeResend(tags);
  const res = await fetch(RESEND_URL, {
    method: 'POST',
    headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from,
      to,
      subject,
      html,
      ...conEncabezados(headers),
      ...(etiquetas.length ? { tags: etiquetas } : {}),
    }),
  });
  if (!res.ok) return { ok: false, error: `${res.status} ${await res.text()}` };
  let data = null;
  try { data = await res.json(); } catch { /* sin cuerpo: el correo salió igual */ }
  return { ok: true, id: idDeMensaje(data?.id) };
}

/**
 * Envía un email y devuelve { ok, id }: el id es el que el servicio asigna
 * al correo y el que traen sus avisos; con él el CRM une cada envío con lo
 * que pasó después (entregado, abierto, rebote…). Nunca lanza.
 */
export async function enviarCorreo({ to, subject, html, from, headers, tags }) {
  const proveedor = proveedorDeCorreo();
  const finalFrom = from || process.env.FROM_EMAIL;

  if (!proveedor || !finalFrom) {
    console.warn('[correo] Falta BREVO_API_KEY (o RESEND_API_KEY) o FROM_EMAIL, no se envió:', subject);
    return { ok: false, id: null };
  }

  const mensaje = { from: finalFrom, to: Array.isArray(to) ? to : [to], subject, html, headers, tags };
  try {
    const r = proveedor === 'brevo'
      ? await porBrevo({ apiKey: process.env.BREVO_API_KEY, ...mensaje })
      : await porResend({ apiKey: process.env.RESEND_API_KEY, ...mensaje });
    if (!r.ok) {
      console.error(`[correo] ${proveedor} no aceptó el correo:`, r.error);
      return { ok: false, id: null };
    }
    return { ok: true, id: r.id };
  } catch (e) {
    console.error(`[correo] Excepción con ${proveedor}:`, e.message);
    return { ok: false, id: null };
  }
}

/**
 * Envía un email. Devuelve true si OK, false si falló.
 * Nunca lanza: las funciones de routes deben poder continuar
 * aunque el correo no se envíe.
 */
export async function sendEmail(mensaje) {
  return (await enviarCorreo(mensaje)).ok;
}
