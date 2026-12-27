/**
 * ============================================================
 *  ebooks.js — Venta y entrega de los ebooks de la Biblioteca Edvanta
 *
 *  - Qué se vende y a qué precio: ebooks-a-la-venta.js (lo genera la
 *    fábrica de ebooks desde contenido/ebooks/plan.mjs).
 *  - Dónde está cada PDF: en el almacenamiento privado de la API (el
 *    mismo del aula: volumen del contenedor o S3), con la clave
 *    ebooks/<id>.pdf. El repositorio es público: los PDF nunca van ahí.
 *    Se suben con scripts/ebooks/subir-ebooks.mjs (PUT /api/admin/ebooks/:id).
 *  - Sin PDF subido, el ebook no se cobra (create-preference responde 409).
 *  - Al aprobarse el pago, el correo lleva un enlace firmado por ebook:
 *    /api/ebooks/descargar?t=<pago.ebook.firma>. La descarga vuelve a
 *    mirar en la base que ese pago esté aprobado y lo incluya, así que un
 *    enlace inventado o de otro pago no abre nada.
 * ============================================================
 */
import crypto from 'node:crypto';
import { EBOOKS_A_LA_VENTA } from './ebooks-a-la-venta.js';

export const esEbook = (id) => Object.hasOwn(EBOOKS_A_LA_VENTA, String(id || ''));
export const ebookALaVenta = (id) => (esEbook(id) ? EBOOKS_A_LA_VENTA[String(id)] : null);
export const idsDeEbooks = () => Object.keys(EBOOKS_A_LA_VENTA);

export const claveDelPdf = (id) => `ebooks/${id}.pdf`;
export const claveDelRegistro = (id) => `ebooks/${id}.json`;

/* ── Almacenamiento ─────────────────────────────────────────── */

let almacen = null;
/** server.js lo llama con el almacenamiento del aula al arrancar. */
export function usarAlmacenDeEbooks(storage) {
  almacen = storage;
  listos = null;
}

// Qué PDF ya están subidos: se recuerda unos minutos para no preguntar al
// almacenamiento (S3) en cada visita o cada intento de pago.
let listos = null;
let listosEn = 0;
const VIGENCIA_MS = 5 * 60 * 1000;

/** Ids de los ebooks con PDF subido. */
export async function ebooksConPdf({ fresco = false } = {}) {
  if (!almacen) return new Set();
  if (!fresco && listos && Date.now() - listosEn < VIGENCIA_MS) return listos;
  const ids = idsDeEbooks();
  const hay = new Set();
  // De a 16 a la vez: S3 responde rápido y el disco aún más.
  for (let i = 0; i < ids.length; i += 16) {
    const lote = ids.slice(i, i + 16);
    const r = await Promise.all(lote.map((id) => almacen.exists(claveDelPdf(id)).catch(() => false)));
    lote.forEach((id, j) => { if (r[j]) hay.add(id); });
  }
  listos = hay;
  listosEn = Date.now();
  return hay;
}

/** ¿El PDF de este ebook está listo para entregarse? */
export async function pdfListo(id) {
  if (!esEbook(id) || !almacen) return false;
  if (listos && Date.now() - listosEn < VIGENCIA_MS && listos.has(String(id))) return true;
  try {
    return await almacen.exists(claveDelPdf(id));
  } catch {
    return false;
  }
}

/** Guarda un PDF subido por la administración y su registro (huella, tamaño, fecha). */
export async function guardarPdf(id, buffer, ahora = new Date()) {
  if (!almacen) throw new Error('Sin almacenamiento para los ebooks');
  const { sha256, size } = await almacen.writeFile(claveDelPdf(id), buffer);
  const registro = { id, sha256, size, subidoEl: ahora.toISOString() };
  await almacen.writeFile(claveDelRegistro(id), Buffer.from(JSON.stringify(registro)));
  if (listos) listos.add(String(id));
  return registro;
}

const leerTodo = (stream) => new Promise((resolve, reject) => {
  const partes = [];
  stream.on('data', (c) => partes.push(c));
  stream.on('end', () => resolve(Buffer.concat(partes)));
  stream.on('error', reject);
});

/** El registro de un PDF subido, o null. */
export async function registroDelPdf(id) {
  if (!almacen) return null;
  try {
    if (!(await almacen.exists(claveDelRegistro(id)))) return null;
    return JSON.parse((await leerTodo(almacen.readStream(claveDelRegistro(id)))).toString('utf8'));
  } catch {
    return null;
  }
}

export const leerPdf = (id) => almacen.readStream(claveDelPdf(id));

/* ── Enlaces de descarga firmados ───────────────────────────── */

/** Clave para firmar los enlaces. Sin ella no se entregan ebooks. */
export function secretoDeDescargas(env = process.env) {
  const base = String(env.EBOOKS_SECRET || env.JWT_SECRET || '').trim();
  return base ? crypto.createHash('sha256').update(`edvanta-ebooks:${base}`).digest() : null;
}

const firma = (texto, secreto) => crypto.createHmac('sha256', secreto).update(texto).digest('base64url');

/**
 * Token de descarga: pago y ebook, firmados. `pago` es el número del pago
 * de Mercado Pago, o «p<id>» para una orden de PayPal (paypal_ordenes.id).
 */
export function firmarDescarga({ pago, id }, secreto = secretoDeDescargas()) {
  if (!secreto) return null;
  const p = /^p\d{1,20}$/.test(String(pago)) ? String(pago) : String(Number(pago));
  const cuerpo = `${p}.${String(id)}`;
  return `${cuerpo}.${firma(cuerpo, secreto)}`;
}

/** { pago, id, proveedor } si el token es válido; null si no. */
export function leerDescarga(token, secreto = secretoDeDescargas()) {
  if (!secreto) return null;
  const m = /^(p?\d{1,20})\.([a-z0-9-]{1,160})\.([A-Za-z0-9_-]{43})$/.exec(String(token || ''));
  if (!m) return null;
  const [, pago, id, dada] = m;
  const esperada = firma(`${pago}.${id}`, secreto);
  const a = Buffer.from(dada);
  const b = Buffer.from(esperada);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;
  return pago.startsWith('p')
    ? { pago: Number(pago.slice(1)), id, proveedor: 'paypal' }
    : { pago: Number(pago), id };
}

/* ── Código de subida desde el panel del Aula ───────────────── */

/**
 * Un administrador del Aula pide en su panel un código para subir los PDF
 * de ebooks. Es una firma con su propia clave (otra etiqueta, no sirve como
 * enlace de descarga), dura 6 horas y solo lo aceptan las rutas de subida
 * de ebooks (routes/ebooks.js). No se guarda en ningún lado: vence solo.
 */
export const HORAS_DEL_CODIGO_DE_SUBIDA = 6;

export function secretoDeSubida(env = process.env) {
  const base = String(env.EBOOKS_SECRET || env.JWT_SECRET || '').trim();
  return base ? crypto.createHash('sha256').update(`edvanta-ebooks-subida:${base}`).digest() : null;
}

/** { codigo, vence } o null si el servidor no tiene clave. */
export function crearCodigoDeSubida(ahora = Date.now(), secreto = secretoDeSubida()) {
  if (!secreto) return null;
  const hasta = Math.floor(ahora / 1000) + HORAS_DEL_CODIGO_DE_SUBIDA * 3600;
  const cuerpo = `eus.${hasta}`;
  return { codigo: `${cuerpo}.${firma(cuerpo, secreto)}`, vence: new Date(hasta * 1000).toISOString() };
}

/** true si el código es auténtico y no ha vencido. */
export function codigoDeSubidaValido(codigo, ahora = Date.now(), secreto = secretoDeSubida()) {
  if (!secreto) return false;
  const m = /^eus\.(\d{10})\.([A-Za-z0-9_-]{43})$/.exec(String(codigo || ''));
  if (!m) return false;
  const hasta = Number(m[1]) * 1000;
  // Vencido, o más largo de lo que el servidor firma: no sirve.
  if (hasta <= ahora || hasta - ahora > (HORAS_DEL_CODIGO_DE_SUBIDA * 3600 + 60) * 1000) return false;
  const a = Buffer.from(m[2]);
  const b = Buffer.from(firma(`eus.${m[1]}`, secreto));
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

/** Dirección que va en el correo de la compra. */
export function enlaceDeDescarga({ sitio, pago, id }, secreto = secretoDeDescargas()) {
  const t = firmarDescarga({ pago, id }, secreto);
  return t ? `${String(sitio).replace(/\/+$/, '')}/api/ebooks/descargar?t=${encodeURIComponent(t)}` : null;
}

/** ¿Esta orden de PayPal (fila de paypal_ordenes) pagó este ebook y sigue vigente? */
export function ordenPayPalIncluye(orden, id) {
  if (!orden || !['completada', 'reembolso_parcial'].includes(orden.estado)) return false;
  let items = orden.items;
  if (typeof items === 'string') {
    try { items = JSON.parse(items); } catch { items = []; }
  }
  return Array.isArray(items) && items.some((i) => String(i?.id) === String(id));
}

/** ¿Este pedido (fila de orders) pagó este ebook? */
export function pedidoIncluye(orden, id) {
  if (!orden || orden.status !== 'approved') return false;
  let items = orden.items;
  if (typeof items === 'string') {
    try { items = JSON.parse(items); } catch { items = []; }
  }
  return Array.isArray(items) && items.some((i) => String(i?.id) === String(id));
}
