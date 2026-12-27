/**
 * ============================================================
 *  afiliados.js — Programa de afiliados de Edvanta
 *
 *  Cómo se gana una comisión:
 *   1. La persona inscrita crea un enlace: edvanta.co/…?ref=<codigo>.
 *   2. Quien lo abre queda con un identificador al azar en su navegador y
 *      el servidor guarda el clic (registrarClic).
 *   3. Al iniciar un pago, el navegador manda ese identificador. El
 *      servidor busca su último clic de los últimos 30 días y deja la
 *      comisión «iniciada» con la referencia del pago (anotarIntento). El
 *      porcentaje, el valor y el dueño del enlace los pone el servidor.
 *   4. Cuando Mercado Pago o PayPal confirman el pago, la comisión queda
 *      «aprobada» sobre lo que de verdad se cobró (confirmarComision) y,
 *      15 días después, disponible para pagarla.
 *   5. Una devolución la baja o la anula (revertirComision).
 *
 *  Cuenta lo que se cobra en edvanta.co (cursos propios y ebooks) y las
 *  guías de Edvanta que se pagan en Hotmart, cuando su webhook avisa la
 *  compra (anotarVentaExterna). No cuenta lo de terceros ni los servicios.
 *
 *  Nada de esto puede tumbar un pago: quien llama desde el cobro usa
 *  `sinTumbar`.
 * ============================================================
 */
import { randomBytes } from 'node:crypto';
import { audit } from './aula/audit.js';
import { many, one } from './aula/db.js';
import {
  AulaError, badRequest, bogotaDayStart, bogotaYmd, normalizeEmail, notFound,
} from './aula/http.js';
import { notify } from './aula/notify.js';
import { registrarMovimiento } from './finanzas.js';

/** Decisión de Karla (26-dic-2026): 20 % de lo que paga el comprador. */
export const PORCENTAJE = 20;
/** Días que un clic sigue contando para el afiliado. */
export const DIAS_ATRIBUCION = 30;
/** Días entre el pago del comprador y la comisión disponible (devoluciones). */
export const DIAS_VALIDACION = 15;
/** Versión de las condiciones que acepta quien se inscribe (programaAfiliados.js). */
export const VERSION_CONDICIONES = '2026-12-27';
export const MAX_ENLACES = 500;

const DIA = 24 * 60 * 60 * 1000;
/** Volver a abrir el mismo enlace en este tiempo no es otro clic. */
const MISMO_CLIC_MS = 30 * 60 * 1000;

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const visitanteValido = (v) => (typeof v === 'string' && UUID.test(v) ? v.toLowerCase() : null);

/** Pesos sin centavos; las demás monedas, con dos decimales. */
export const redondear = (valor, moneda) => (moneda === 'COP' ? Math.round(valor) : Math.round(valor * 100) / 100);
const comisionDe = (base, porcentaje, moneda) => redondear((Number(base) * Number(porcentaje)) / 100, moneda);

/** Ejecuta algo del programa sin que su error llegue a quien está cobrando. */
export async function sinTumbar(que, fn) {
  try {
    return await fn();
  } catch (e) {
    console.error(JSON.stringify({ level: 'error', ns: 'afiliados', msg: que, error: e?.message }));
    return null;
  }
}

/* ── Inscripción al programa ─────────────────────────────────── */

const aAfiliado = (f) => (f ? {
  id: Number(f.id),
  estado: f.estado,
  motivoEstado: f.motivo_estado,
  desde: f.created_at,
  datosDePago: f.pago_medio ? {
    medio: f.pago_medio, titular: f.pago_titular, documento: f.pago_documento, banco: f.pago_banco, cuenta: f.pago_cuenta,
  } : null,
} : null);

export const afiliadoDe = async (db, userId) => aAfiliado(await one(db, 'SELECT * FROM afiliados WHERE user_id = $1', [userId]));

/** Inscribe a la persona. Volver a pedirlo devuelve la inscripción que ya tenía. */
export async function inscribirAfiliado(db, user, { acepta } = {}, now = new Date()) {
  if (acepta !== true) throw badRequest('Para inscribirte, acepta las condiciones del programa.', { field: 'acepta' });
  await db.query(
    `INSERT INTO afiliados (user_id, terminos_version, terminos_el, created_at) VALUES ($1, $2, $3, $3)
     ON CONFLICT (user_id) DO NOTHING`,
    [user.id, VERSION_CONDICIONES, now],
  );
  return afiliadoDe(db, user.id);
}

export async function guardarDatosDePago(db, afiliadoId, d) {
  return aAfiliado(await one(
    db,
    `UPDATE afiliados SET pago_medio = $2, pago_titular = $3, pago_documento = $4, pago_banco = $5, pago_cuenta = $6, updated_at = NOW()
      WHERE id = $1 RETURNING *`,
    [afiliadoId, d.medio, d.titular, d.documento, d.banco, d.cuenta],
  ));
}

/* ── Enlaces ─────────────────────────────────────────────────── */

const RESERVADAS = /^\/(api|admin|admin-[^/]*|aula\/admin|aula\/docente|carrito|cuenta)(\/|$)/i;

/**
 * La ruta de edvanta.co a la que lleva un enlace, desde una dirección
 * completa o una ruta. Solo páginas de Edvanta: un enlace del programa no
 * puede mandar a otro sitio.
 */
export function destinoValido(texto, siteUrl = 'https://edvanta.co') {
  const crudo = String(texto ?? '').trim();
  const error = (m) => badRequest(m, { field: 'destino' });
  if (!crudo) throw error('Pega la dirección de la página que quieres recomendar.');
  const conHost = /^(https?:)?\/\//i.test(crudo) || crudo.startsWith('/') ? crudo : `https://${crudo}`;
  const base = new URL(siteUrl);
  let url;
  try { url = new URL(conHost, base); } catch { throw error('Esa dirección no es válida. Copia la de una página de edvanta.co.'); }
  const sinWww = (h) => h.toLowerCase().replace(/^www\./, '');
  if (!/^https?:$/.test(url.protocol) || url.username || sinWww(url.hostname) !== sinWww(base.hostname)) {
    throw error('El enlace debe ser de una página de edvanta.co.');
  }
  if (RESERVADAS.test(url.pathname)) throw error('Esa página es privada. Elige una página pública: un curso, un ebook o un artículo.');
  url.searchParams.delete('ref');
  const ruta = `${url.pathname}${url.search}${url.hash}`;
  if (ruta.startsWith('//')) throw error('Esa dirección no es válida. Copia la de una página de edvanta.co.');
  if (ruta.length > 480) throw error('Esa dirección es demasiado larga.');
  return ruta;
}

/** La dirección completa que se comparte. */
export function urlDelEnlace({ codigo, destino }, siteUrl = 'https://edvanta.co') {
  const url = new URL(destino, siteUrl);
  url.searchParams.set('ref', codigo);
  return url.toString();
}

// Sin letras ni números que se confundan al leerlos (0/o, 1/l/i).
const ALFABETO = 'abcdefghjkmnpqrstuvwxyz23456789';
const nuevoCodigo = () => [...randomBytes(8)].map((b) => ALFABETO[b % ALFABETO.length]).join('');

export async function crearEnlace(db, afiliado, { destino, nombre, canal = null }, { siteUrl, now = new Date() } = {}) {
  if (afiliado.estado !== 'activo') throw new AulaError(403, 'afiliado_suspendido', 'Tu inscripción al programa está suspendida. Escríbenos para revisarla.');
  const ruta = destinoValido(destino, siteUrl);
  // El mismo enlace para la misma red no se repite: partiría sus resultados en dos.
  const igual = await one(
    db,
    'SELECT * FROM afiliados_enlaces WHERE afiliado_id = $1 AND destino = $2 AND canal IS NOT DISTINCT FROM $3 AND nombre = $4 AND archivado_el IS NULL ORDER BY id LIMIT 1',
    [afiliado.id, ruta, canal || null, nombre || ruta.slice(0, 160)],
  );
  if (igual) return { id: Number(igual.id), codigo: igual.codigo, nombre: igual.nombre, canal: igual.canal, destino: igual.destino, url: urlDelEnlace(igual, siteUrl), creadoEl: igual.created_at };
  const { total } = await one(db, 'SELECT count(*)::int AS total FROM afiliados_enlaces WHERE afiliado_id = $1', [afiliado.id]);
  if (total >= MAX_ENLACES) throw badRequest(`Llegaste al máximo de ${MAX_ENLACES} enlaces. Usa uno de los que ya tienes.`);
  const fila = await one(
    db,
    'INSERT INTO afiliados_enlaces (afiliado_id, codigo, nombre, canal, destino, created_at) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *',
    [afiliado.id, nuevoCodigo(), nombre || ruta.slice(0, 160), canal, ruta, now],
  );
  return { id: Number(fila.id), codigo: fila.codigo, nombre: fila.nombre, canal: fila.canal, destino: fila.destino, url: urlDelEnlace(fila, siteUrl), creadoEl: fila.created_at };
}

// Una venta cuenta cuando está aprobada o ya se le pagó al afiliado.
const VENTA = "x.tipo = 'venta' AND x.estado IN ('aprobada', 'pagada')";
const GANADO = "x.estado IN ('aprobada', 'pagada')";

/** Cambia el nombre o la red de un enlace, o lo archiva. El código no cambia: lo ya compartido sigue contando. */
export async function editarEnlace(db, afiliadoId, enlaceId, { nombre, canal = null, archivado = false }, now = new Date()) {
  const fila = await one(
    db,
    `UPDATE afiliados_enlaces SET nombre = $3, canal = $4, archivado_el = CASE WHEN $5 THEN COALESCE(archivado_el, $6) END
      WHERE id = $2 AND afiliado_id = $1 RETURNING id`,
    [afiliadoId, enlaceId, nombre, canal, archivado, now],
  );
  if (!fila) throw notFound('Ese enlace no existe.');
  return { ok: true };
}

/** Lo que más le rindió en los últimos 7 días, por página de destino. */
export async function campanasDeLaSemana(db, afiliadoId, now = new Date()) {
  const desde = new Date(now.getTime() - 7 * DIA);
  const filas = await many(
    db,
    `SELECT e.destino, min(e.nombre) AS nombre, sum(c.n)::int AS clics, sum(v.n)::int AS ventas, sum(v.cop)::float AS cop, sum(v.usd)::float AS usd
       FROM afiliados_enlaces e
       CROSS JOIN LATERAL (SELECT count(*) AS n FROM afiliados_clics WHERE enlace_id = e.id AND created_at >= $2) c
       CROSS JOIN LATERAL (
         SELECT count(*) FILTER (WHERE ${VENTA}) AS n,
                COALESCE(sum(x.comision) FILTER (WHERE ${GANADO} AND x.moneda = 'COP'), 0) AS cop,
                COALESCE(sum(x.comision) FILTER (WHERE ${GANADO} AND x.moneda = 'USD'), 0) AS usd
           FROM afiliados_comisiones x WHERE x.enlace_id = e.id AND x.aprobada_el >= $2) v
      WHERE e.afiliado_id = $1
      GROUP BY e.destino HAVING sum(c.n) + sum(v.n) > 0
      ORDER BY sum(v.n) DESC, sum(c.n) DESC, e.destino LIMIT 6`,
    [afiliadoId, desde],
  );
  return filas.map((f) => ({ destino: f.destino, nombre: f.nombre, clics: f.clics, ventas: f.ventas, ganado: { COP: f.cop, USD: f.usd } }));
}

/** Inscripciones a cursos que llegaron por sus enlaces. Nunca dice quién se inscribió. */
export async function referidosDe(db, afiliadoId, { limite = 500 } = {}) {
  const [filas, cursos] = await Promise.all([
    many(
      db,
      `SELECT i.created_at, c.title, e.nombre, e.canal
         FROM afiliados_inscripciones i JOIN afiliados_enlaces e ON e.id = i.enlace_id JOIN aula_courses c ON c.id = i.course_id
        WHERE e.afiliado_id = $1 ORDER BY i.created_at DESC, i.course_id LIMIT $2`,
      [afiliadoId, limite],
    ),
    many(
      db,
      `SELECT c.title, count(*)::int AS total FROM afiliados_inscripciones i JOIN afiliados_enlaces e ON e.id = i.enlace_id JOIN aula_courses c ON c.id = i.course_id
        WHERE e.afiliado_id = $1 GROUP BY c.id, c.title ORDER BY 2 DESC, 1 LIMIT 8`,
      [afiliadoId],
    ),
  ]);
  return {
    referidos: filas.map((f, n) => ({ id: n + 1, dia: bogotaYmd(f.created_at), curso: f.title, enlace: f.nombre, canal: f.canal })),
    cursos: cursos.map((c) => ({ nombre: c.title, total: c.total })),
  };
}

export async function enlacesDe(db, afiliadoId, { siteUrl } = {}) {
  const filas = await many(
    db,
    `SELECT e.*,
            c.clics, c.visitantes, c.ultimo,
            (SELECT count(*)::int FROM afiliados_inscripciones i WHERE i.enlace_id = e.id) AS inscripciones,
            v.ventas, v.cop, v.usd
       FROM afiliados_enlaces e
       LEFT JOIN LATERAL (
         SELECT count(*)::int AS clics, count(DISTINCT visitante)::int AS visitantes, max(visto_el) AS ultimo
           FROM afiliados_clics WHERE enlace_id = e.id) c ON TRUE
       LEFT JOIN LATERAL (
         SELECT count(*) FILTER (WHERE ${VENTA})::int AS ventas,
                COALESCE(sum(x.comision) FILTER (WHERE ${GANADO} AND x.moneda = 'COP'), 0)::float AS cop,
                COALESCE(sum(x.comision) FILTER (WHERE ${GANADO} AND x.moneda = 'USD'), 0)::float AS usd
           FROM afiliados_comisiones x WHERE x.enlace_id = e.id) v ON TRUE
      WHERE e.afiliado_id = $1
      ORDER BY e.created_at DESC, e.id DESC`,
    [afiliadoId],
  );
  return filas.map((e) => ({
    id: Number(e.id), codigo: e.codigo, nombre: e.nombre, canal: e.canal, destino: e.destino, url: urlDelEnlace(e, siteUrl), creadoEl: e.created_at, archivado: Boolean(e.archivado_el),
    clics: e.clics, visitantes: e.visitantes, ultimoClic: e.ultimo, inscripciones: e.inscripciones, ventas: e.ventas,
    ganado: { COP: e.cop, USD: e.usd },
  }));
}

/* ── Clics y atribución ──────────────────────────────────────── */

const ROBOT = /bot|crawl|spider|slurp|preview|headless|lighthouse|facebookexternalhit|whatsapp\/|curl|python|monitor/i;

/** De dónde vino la visita: solo el nombre del sitio, nunca la dirección completa. */
export function origenDe(referrer) {
  if (typeof referrer !== 'string' || !referrer) return null;
  try {
    const u = new URL(referrer);
    if (u.protocol === 'android-app:') return u.host.slice(0, 120) || null;
    const host = u.hostname.toLowerCase().replace(/^(www|m|l|lm|mobile)\./, '');
    return host && host !== 'edvanta.co' ? host.slice(0, 120) : null;
  } catch {
    return null;
  }
}

/**
 * Guarda un clic. Devuelve { ok, nuevo }: `ok` false si el enlace no existe
 * o el afiliado está suspendido, y entonces el navegador no guarda nada.
 */
export async function registrarClic(db, { codigo, visitante, referrer = null, agente = '', pais = null }, now = new Date()) {
  const v = visitanteValido(visitante);
  const cod = String(codigo ?? '').trim().toLowerCase();
  if (!v || !/^[a-z0-9]{6,16}$/.test(cod) || ROBOT.test(String(agente))) return { ok: false, nuevo: false };
  const enlace = await one(
    db,
    "SELECT e.id FROM afiliados_enlaces e JOIN afiliados a ON a.id = e.afiliado_id WHERE e.codigo = $1 AND a.estado = 'activo'",
    [cod],
  );
  if (!enlace) return { ok: false, nuevo: false };
  const repetido = await one(
    db,
    `UPDATE afiliados_clics SET visto_el = $3
      WHERE id = (SELECT id FROM afiliados_clics WHERE enlace_id = $1 AND visitante = $2 AND visto_el > $4 ORDER BY visto_el DESC LIMIT 1)
      RETURNING id`,
    [enlace.id, v, now, new Date(now.getTime() - MISMO_CLIC_MS)],
  );
  if (repetido) return { ok: true, nuevo: false };
  await db.query(
    `INSERT INTO afiliados_clics (enlace_id, visitante, origen, dispositivo, pais, created_at, visto_el) VALUES ($1, $2, $3, $4, $5, $6, $6)`,
    [enlace.id, v, origenDe(referrer), /mobi|android|iphone|ipad/i.test(String(agente)) ? 'celular' : 'computador', pais, now],
  );
  return { ok: true, nuevo: true };
}

/** El último enlace por el que llegó esta visita, si sigue vigente. */
async function atribucion(db, visitante, { userId = null, correo = null, now = new Date() } = {}) {
  const v = visitanteValido(visitante);
  if (!v) return null;
  const fila = await one(
    db,
    `SELECT e.id AS enlace_id, a.id AS afiliado_id, a.user_id, a.estado, u.email
       FROM afiliados_clics c
       JOIN afiliados_enlaces e ON e.id = c.enlace_id
       JOIN afiliados a ON a.id = e.afiliado_id
       JOIN aula_users u ON u.id = a.user_id
      WHERE c.visitante = $1 AND c.visto_el > $2
      ORDER BY c.visto_el DESC, c.id DESC LIMIT 1`,
    [v, new Date(now.getTime() - DIAS_ATRIBUCION * DIA)],
  );
  if (!fila || fila.estado !== 'activo') return null;
  // Comprar por el enlace propio no da comisión.
  const propio = (userId && Number(fila.user_id) === Number(userId)) || (correo && normalizeEmail(correo) === normalizeEmail(fila.email));
  return propio ? null : { enlaceId: Number(fila.enlace_id), afiliadoId: Number(fila.afiliado_id) };
}

/** Una inscripción a un curso que llegó por un enlace. */
export async function anotarInscripcion(db, { visitante, userId, courseId }, now = new Date()) {
  const a = await atribucion(db, visitante, { userId, now });
  if (!a) return false;
  await db.query(
    'INSERT INTO afiliados_inscripciones (user_id, course_id, enlace_id, created_at) VALUES ($1, $2, $3, $4) ON CONFLICT DO NOTHING',
    [userId, courseId, a.enlaceId, now],
  );
  return true;
}

/* ── Comisiones ──────────────────────────────────────────────── */

/** Al iniciar el pago: deja la comisión lista para cuando se confirme. */
export async function anotarIntento(db, { visitante, referencia, productos, total, moneda = 'COP', userId = null, correo = null }, now = new Date()) {
  if (!visitante || !referencia || !(Number(total) > 0)) return null;
  const a = await atribucion(db, visitante, { userId, correo, now });
  if (!a) return null;
  await db.query(
    `INSERT INTO afiliados_comisiones (afiliado_id, enlace_id, referencia, productos, cobrado, base, moneda, porcentaje, comision, created_at)
     VALUES ($1, $2, $3, $4::jsonb, $5, $5, $6, $7, $8, $9)
     ON CONFLICT (referencia, tipo) DO NOTHING`,
    [a.afiliadoId, a.enlaceId, referencia, JSON.stringify((productos || []).map((p) => ({ id: String(p.id), nombre: String(p.title || p.id).slice(0, 200) }))),
      total, moneda, PORCENTAJE, comisionDe(total, PORCENTAJE, moneda), now],
  );
  return a;
}

/**
 * La pasarela confirmó el pago. `cobrado` es lo que se cobró y `devuelto`
 * lo que ya se devolvió; sin `cobrado` vale lo anotado al iniciar.
 * Repetir el aviso no cambia nada.
 */
export async function confirmarComision(db, { referencia, pagoExterno = null, cobrado = null, devuelto = 0, moneda = null, correo = null }, now = new Date()) {
  if (!referencia) return null;
  return db.tx(async (tx) => {
    const c = await one(
      tx,
      `SELECT x.*, a.user_id, u.email FROM afiliados_comisiones x
         JOIN afiliados a ON a.id = x.afiliado_id JOIN aula_users u ON u.id = a.user_id
        WHERE x.referencia = $1 AND x.tipo = 'venta' FOR UPDATE OF x`,
      [referencia],
    );
    if (!c) return null;
    if (c.estado !== 'iniciada') {
      // El mismo pago con una devolución parcial; otro pago con la misma
      // referencia (cobro repetido) no da una segunda comisión.
      if (Number(devuelto) > 0) return aplicarDevolucion(tx, c, { pagoExterno, devuelto, now });
      return { id: Number(c.id), estado: c.estado, comision: Number(c.comision) };
    }
    if (correo && normalizeEmail(correo) === normalizeEmail(c.email)) {
      await tx.query("UPDATE afiliados_comisiones SET estado = 'anulada', anulada_el = $2, motivo = 'Compra propia' WHERE id = $1", [c.id, now]);
      return { id: Number(c.id), estado: 'anulada', comision: 0 };
    }
    const mon = moneda || c.moneda;
    const bruto = Number(cobrado) > 0 ? Number(cobrado) : Number(c.cobrado);
    const base = Math.max(0, bruto - Number(devuelto || 0));
    const comision = comisionDe(base, c.porcentaje, mon);
    await tx.query(
      `UPDATE afiliados_comisiones SET estado = 'aprobada', pago_externo = $2, cobrado = $3, base = $4, moneda = $5, comision = $6,
              aprobada_el = $7, disponible_el = $8 WHERE id = $1`,
      [c.id, pagoExterno == null ? null : String(pagoExterno), bruto, base, mon, comision, now, new Date(now.getTime() + DIAS_VALIDACION * DIA)],
    );
    await notify(tx, {
      userId: c.user_id, type: 'afiliado_venta', title: 'Tienes una venta por tu enlace',
      body: `Ganaste ${mon === 'COP' ? `$${comision.toLocaleString('es-CO')}` : `${mon} ${comision}`} de comisión. Queda disponible en ${DIAS_VALIDACION} días.`,
      link: '/aula/afiliados/ganancias', dedupeKey: `afiliado:venta:${c.id}`, now,
    });
    return { id: Number(c.id), estado: 'aprobada', comision };
  });
}

/**
 * Una guía vendida en Hotmart. No hay «intento» previo: el aviso de compra
 * trae el identificador de la visita. Las comisiones se llevan en pesos o en
 * dólares; si se pagó en otra moneda, vale el precio de la oferta.
 */
export async function anotarVentaExterna(db, e, estado) {
  const referencia = `hotmart:${e.transaccion}`;
  if (['reembolsada', 'contracargo', 'cancelada'].includes(estado)) return revertirComision(db, { referencia });
  if (estado !== 'aprobada' || !e.visitante) return null;
  const usable = (p) => Number(p.valor) > 0 && ['COP', 'USD'].includes(p.moneda);
  const precio = [{ valor: e.valor, moneda: e.moneda }, e.precioOferta || {}].find(usable);
  if (!precio) throw new Error(`Venta ${e.transaccion} por afiliado sin precio en COP ni USD (${e.moneda}): hay que calcularla a mano.`);
  const a = await anotarIntento(db, {
    visitante: e.visitante, referencia, productos: [{ id: `hotmart-${e.productoId}`, title: e.producto || 'Guía' }],
    total: precio.valor, moneda: precio.moneda, correo: e.correo,
  }, e.compradaEl || e.aprobadaEl || new Date());
  return a ? confirmarComision(db, { referencia, pagoExterno: e.transaccion, correo: e.correo }, e.aprobadaEl || new Date()) : null;
}

/** Devolución o contracargo. Sin `devuelto`, se devolvió todo. */
export async function revertirComision(db, { referencia, pagoExterno = null, devuelto = null }, now = new Date()) {
  if (!referencia) return null;
  return db.tx(async (tx) => {
    const c = await one(tx, "SELECT * FROM afiliados_comisiones WHERE referencia = $1 AND tipo = 'venta' FOR UPDATE", [referencia]);
    return c ? aplicarDevolucion(tx, c, { pagoExterno, devuelto, now }) : null;
  });
}

async function aplicarDevolucion(tx, c, { pagoExterno, devuelto, now }) {
  if (!['aprobada', 'pagada'].includes(c.estado)) return null;
  // Devolver un cobro repetido no toca la comisión del pago que sí quedó.
  if (pagoExterno != null && c.pago_externo && String(pagoExterno) !== c.pago_externo) return null;
  const base = devuelto == null ? 0 : Math.max(0, Number(c.cobrado) - Number(devuelto));
  const comision = comisionDe(base, c.porcentaje, c.moneda);
  if (c.estado === 'aprobada') {
    await tx.query(
      `UPDATE afiliados_comisiones SET base = $2, comision = $3, motivo = $4,
              estado = CASE WHEN $2::numeric = 0 THEN 'anulada' ELSE estado END,
              anulada_el = CASE WHEN $2::numeric = 0 THEN $5::timestamptz ELSE NULL END WHERE id = $1`,
      [c.id, base, comision, base === 0 ? 'Se devolvió el pago' : 'Se devolvió una parte del pago', now],
    );
    return { id: Number(c.id), estado: base === 0 ? 'anulada' : 'aprobada', comision };
  }
  // Ya se le pagó: la diferencia se descuenta del próximo pago.
  const diferencia = redondear(comision - Number(c.comision), c.moneda);
  if (diferencia >= 0) return { id: Number(c.id), estado: 'pagada', comision: Number(c.comision) };
  await tx.query(
    `INSERT INTO afiliados_comisiones (afiliado_id, enlace_id, tipo, referencia, pago_externo, estado, productos, cobrado, base, moneda, porcentaje, comision,
                                       created_at, aprobada_el, disponible_el, motivo)
     VALUES ($1, $2, 'ajuste', $3, $4, 'aprobada', $5::jsonb, $6, $7, $8, $9, $10, $11, $11, $11, 'Devolución de una venta ya pagada')
     ON CONFLICT (referencia, tipo) DO UPDATE SET comision = EXCLUDED.comision, base = EXCLUDED.base
       WHERE afiliados_comisiones.estado = 'aprobada'`,
    [c.afiliado_id, c.enlace_id, c.referencia, c.pago_externo, JSON.stringify(c.productos), c.cobrado, base, c.moneda, c.porcentaje, diferencia, now],
  );
  return { id: Number(c.id), estado: 'pagada', ajuste: diferencia };
}

/* ── El panel del afiliado ───────────────────────────────────── */

async function totales(db, afiliadoId, desde, hasta, enlaceId = null) {
  return one(
    db,
    `SELECT c.clics, c.visitantes, i.inscripciones, v.ventas, v.cop, v.usd
       FROM (SELECT count(*)::int AS clics, count(DISTINCT c.visitante)::int AS visitantes
               FROM afiliados_clics c JOIN afiliados_enlaces e ON e.id = c.enlace_id
              WHERE e.afiliado_id = $1 AND ($4::bigint IS NULL OR e.id = $4) AND c.created_at >= $2 AND c.created_at < $3) c,
            (SELECT count(*)::int AS inscripciones
               FROM afiliados_inscripciones i JOIN afiliados_enlaces e ON e.id = i.enlace_id
              WHERE e.afiliado_id = $1 AND ($4::bigint IS NULL OR e.id = $4) AND i.created_at >= $2 AND i.created_at < $3) i,
            (SELECT count(*) FILTER (WHERE ${VENTA})::int AS ventas,
                    COALESCE(sum(x.comision) FILTER (WHERE ${GANADO} AND x.moneda = 'COP'), 0)::float AS cop,
                    COALESCE(sum(x.comision) FILTER (WHERE ${GANADO} AND x.moneda = 'USD'), 0)::float AS usd
               FROM afiliados_comisiones x
              WHERE x.afiliado_id = $1 AND ($4::bigint IS NULL OR x.enlace_id = $4) AND x.aprobada_el >= $2 AND x.aprobada_el < $3) v`,
    [afiliadoId, desde, hasta, enlaceId],
  );
}
const aTotales = (t) => ({ clics: t.clics, visitantes: t.visitantes, inscripciones: t.inscripciones, ventas: t.ventas, ganado: { COP: t.cop, USD: t.usd } });

/** Lo que tiene por moneda: en validación, disponible y ya pagado. */
export async function saldosDe(db, afiliadoId, now = new Date()) {
  const filas = await many(
    db,
    `SELECT moneda,
            COALESCE(sum(comision) FILTER (WHERE estado = 'aprobada' AND disponible_el > $2), 0)::float AS en_validacion,
            COALESCE(sum(comision) FILTER (WHERE estado = 'aprobada' AND disponible_el <= $2), 0)::float AS disponible,
            COALESCE(sum(comision) FILTER (WHERE estado = 'pagada'), 0)::float AS pagado
       FROM afiliados_comisiones WHERE afiliado_id = $1 AND estado IN ('aprobada', 'pagada')
      GROUP BY moneda ORDER BY moneda`,
    [afiliadoId, now],
  );
  const lista = filas.map((f) => ({ moneda: f.moneda, enValidacion: f.en_validacion, disponible: f.disponible, pagado: f.pagado }));
  return lista.some((s) => s.moneda === 'COP') ? lista : [{ moneda: 'COP', enValidacion: 0, disponible: 0, pagado: 0 }, ...lista];
}

/** Los últimos `dias` días (hoy incluido) contra los mismos días anteriores. */
export async function panelDe(db, afiliadoId, { dias = 30, enlaceId = null, now = new Date() } = {}) {
  const hoy = bogotaDayStart(bogotaYmd(now));
  const desde = new Date(hoy.getTime() - (dias - 1) * DIA);
  const hasta = new Date(hoy.getTime() + DIA);
  const antes = new Date(desde.getTime() - dias * DIA);
  // El periodo anterior termina a esta misma hora: un día a medias no se
  // compara con uno completo.
  const finAntes = new Date(now.getTime() - dias * DIA);
  const porDia = (tabla, campo, cond) => `SELECT to_char(${campo} AT TIME ZONE 'America/Bogota', 'YYYY-MM-DD') AS dia, count(*)::int AS n FROM ${tabla} WHERE ${cond} AND ${campo} >= $2 AND ${campo} < $3 GROUP BY 1`;
  const delAfiliado = 'enlace_id IN (SELECT id FROM afiliados_enlaces WHERE afiliado_id = $1 AND ($4::bigint IS NULL OR id = $4))';
  const p = [afiliadoId, desde, hasta, enlaceId];
  const [actual, anterior, clics, inscripciones, ventas, origenes, saldos] = await Promise.all([
    totales(db, afiliadoId, desde, hasta, enlaceId),
    totales(db, afiliadoId, antes, finAntes, enlaceId),
    many(db, porDia('afiliados_clics', 'created_at', delAfiliado), p),
    many(db, porDia('afiliados_inscripciones', 'created_at', delAfiliado), p),
    many(db, porDia('afiliados_comisiones x', 'aprobada_el', `x.afiliado_id = $1 AND ($4::bigint IS NULL OR x.enlace_id = $4) AND ${VENTA}`), p),
    many(db, `SELECT origen, count(*)::int AS clics FROM afiliados_clics WHERE ${delAfiliado} AND created_at >= $2 AND created_at < $3 GROUP BY 1 ORDER BY 2 DESC, 1 LIMIT 8`, p),
    saldosDe(db, afiliadoId, now),
  ]);
  const mapa = (filas) => new Map(filas.map((f) => [f.dia, f.n]));
  const [mc, mi, mv] = [mapa(clics), mapa(inscripciones), mapa(ventas)];
  const serie = Array.from({ length: dias }, (_, i) => {
    const dia = bogotaYmd(new Date(desde.getTime() + i * DIA));
    return { dia, clics: mc.get(dia) || 0, inscripciones: mi.get(dia) || 0, ventas: mv.get(dia) || 0 };
  });
  return { dias, actual: aTotales(actual), anterior: aTotales(anterior), serie, origenes, saldos };
}

export async function comisionesDe(db, afiliadoId, { limite = 500, now = new Date() } = {}) {
  const filas = await many(
    db,
    `SELECT x.*, e.nombre AS enlace FROM afiliados_comisiones x JOIN afiliados_enlaces e ON e.id = x.enlace_id
      WHERE x.afiliado_id = $1 AND x.estado <> 'iniciada'
      ORDER BY COALESCE(x.aprobada_el, x.anulada_el) DESC, x.id DESC LIMIT $2`,
    [afiliadoId, limite],
  );
  return filas.map((x) => ({
    id: Number(x.id), tipo: x.tipo, fecha: x.aprobada_el || x.anulada_el, enlace: x.enlace,
    productos: (x.productos || []).map((p) => p.nombre),
    // «validacion» es una aprobada que todavía no cumple el plazo.
    estado: x.estado === 'aprobada' && new Date(x.disponible_el) > now ? 'validacion' : x.estado === 'aprobada' ? 'disponible' : x.estado,
    disponibleEl: x.disponible_el, base: Number(x.base), porcentaje: Number(x.porcentaje), comision: Number(x.comision), moneda: x.moneda, motivo: x.motivo,
  }));
}

export async function pagosDe(db, afiliadoId) {
  const filas = await many(db, 'SELECT * FROM afiliados_pagos WHERE afiliado_id = $1 ORDER BY pagado_el DESC, id DESC LIMIT 200', [afiliadoId]);
  return filas.map((f) => ({ id: Number(f.id), moneda: f.moneda, valor: Number(f.valor), medio: f.medio, comprobante: f.comprobante, pagadoEl: f.pagado_el }));
}

/* ── Administración ──────────────────────────────────────────── */

export async function listarAfiliados(db, now = new Date()) {
  const filas = await many(
    db,
    `SELECT a.id, a.estado, a.created_at, a.pago_medio, u.email, u.first_name, u.last_name,
            (SELECT count(*)::int FROM afiliados_enlaces e WHERE e.afiliado_id = a.id) AS enlaces,
            (SELECT count(*)::int FROM afiliados_clics c JOIN afiliados_enlaces e ON e.id = c.enlace_id WHERE e.afiliado_id = a.id) AS clics,
            v.ventas, v.vendido, v.cop, v.usd, v.disponible_cop, v.disponible_usd
       FROM afiliados a JOIN aula_users u ON u.id = a.user_id
       LEFT JOIN LATERAL (
         SELECT count(*) FILTER (WHERE ${VENTA})::int AS ventas,
                COALESCE(sum(x.base) FILTER (WHERE ${VENTA} AND x.moneda = 'COP'), 0)::float AS vendido,
                COALESCE(sum(x.comision) FILTER (WHERE ${GANADO} AND x.moneda = 'COP'), 0)::float AS cop,
                COALESCE(sum(x.comision) FILTER (WHERE ${GANADO} AND x.moneda = 'USD'), 0)::float AS usd,
                COALESCE(sum(x.comision) FILTER (WHERE x.estado = 'aprobada' AND x.disponible_el <= $1 AND x.moneda = 'COP'), 0)::float AS disponible_cop,
                COALESCE(sum(x.comision) FILTER (WHERE x.estado = 'aprobada' AND x.disponible_el <= $1 AND x.moneda = 'USD'), 0)::float AS disponible_usd
           FROM afiliados_comisiones x WHERE x.afiliado_id = a.id) v ON TRUE
      ORDER BY v.disponible_cop DESC, v.cop DESC, a.created_at DESC`,
    [now],
  );
  return filas.map((f) => ({
    id: Number(f.id), estado: f.estado, desde: f.created_at, correo: f.email, nombre: `${f.first_name || ''} ${f.last_name || ''}`.trim(),
    conDatosDePago: Boolean(f.pago_medio), enlaces: f.enlaces, clics: f.clics, ventas: f.ventas, vendido: f.vendido,
    ganado: { COP: f.cop, USD: f.usd }, disponible: { COP: f.disponible_cop, USD: f.disponible_usd },
  }));
}

export async function detalleDeAfiliado(db, id, { siteUrl, now = new Date() } = {}) {
  const fila = await one(db, 'SELECT a.*, u.email, u.first_name, u.last_name FROM afiliados a JOIN aula_users u ON u.id = a.user_id WHERE a.id = $1', [id]);
  if (!fila) throw notFound('No encontramos a esa persona en el programa.');
  const [saldos, enlaces, comisiones, pagos] = await Promise.all([
    saldosDe(db, id, now), enlacesDe(db, id, { siteUrl }), comisionesDe(db, id, { now }), pagosDe(db, id),
  ]);
  return { ...aAfiliado(fila), correo: fila.email, nombre: `${fila.first_name || ''} ${fila.last_name || ''}`.trim(), saldos, enlaces, comisiones, pagos };
}

export async function cambiarEstado(db, id, { estado, motivo = null, actor }) {
  const fila = await one(
    db,
    'UPDATE afiliados SET estado = $2, motivo_estado = $3, updated_at = NOW() WHERE id = $1 RETURNING *',
    [id, estado, estado === 'suspendido' ? motivo : null],
  );
  if (!fila) throw notFound('No encontramos a esa persona en el programa.');
  await audit(db, {
    actor, action: 'afiliados.estado', entityType: 'afiliado', entityId: Number(id), reason: motivo,
    summary: estado === 'suspendido' ? 'Afiliado suspendido' : 'Afiliado reactivado',
  });
  return aAfiliado(fila);
}

export async function anularComision(db, id, { motivo, actor, now = new Date() }) {
  const fila = await one(
    db,
    "UPDATE afiliados_comisiones SET estado = 'anulada', anulada_el = $2, motivo = $3 WHERE id = $1 AND estado = 'aprobada' RETURNING id, afiliado_id, comision, moneda",
    [id, now, motivo],
  );
  if (!fila) throw new AulaError(409, 'comision_no_anulable', 'Solo se anulan comisiones que todavía no se han pagado.');
  await audit(db, {
    actor, action: 'afiliados.comision_anular', entityType: 'afiliado', entityId: Number(fila.afiliado_id), reason: motivo,
    summary: `Comisión de ${fila.moneda} ${fila.comision} anulada`,
  });
  return { ok: true };
}

/**
 * Registra que se le pagó todo lo disponible en una moneda. `valor` es lo
 * que la administración vio y transfirió: si cambió mientras tanto (una
 * devolución, otra comisión que cumplió el plazo), no se registra.
 * El pago queda también como gasto en Finanzas.
 */
export async function registrarPagoAfiliado(db, id, { moneda, valor, comprobante, actor, now = new Date() }) {
  return db.tx(async (tx) => {
    const a = await one(tx, 'SELECT a.*, u.email, u.first_name, u.last_name FROM afiliados a JOIN aula_users u ON u.id = a.user_id WHERE a.id = $1 FOR UPDATE OF a', [id]);
    if (!a) throw notFound('No encontramos a esa persona en el programa.');
    if (!a.pago_medio) throw badRequest('Esta persona todavía no ha dicho a qué cuenta pagarle.');
    const filas = await many(
      tx,
      "SELECT id, comision FROM afiliados_comisiones WHERE afiliado_id = $1 AND moneda = $2 AND estado = 'aprobada' AND disponible_el <= $3 FOR UPDATE",
      [id, moneda, now],
    );
    const total = redondear(filas.reduce((s, f) => s + Number(f.comision), 0), moneda);
    if (!(total > 0)) throw new AulaError(409, 'sin_saldo', 'Esta persona no tiene comisiones disponibles para pagar en esa moneda.');
    if (redondear(Number(valor), moneda) !== total) {
      throw new AulaError(409, 'saldo_cambio', `El saldo disponible cambió: ahora es ${moneda} ${total.toLocaleString('es-CO')}. Revisa el valor antes de registrar el pago.`);
    }
    const nombre = `${a.first_name || ''} ${a.last_name || ''}`.trim() || a.email;
    const mov = await registrarMovimiento(tx, {
      tipo: 'gasto', fecha: bogotaYmd(now), categoria: 'afiliados', concepto: `Comisiones de afiliado (${filas.length})`, tercero: nombre.slice(0, 160),
      valor: total, moneda, medioPago: a.pago_medio, comprobante, nota: null,
    }, actor);
    const pago = await one(
      tx,
      `INSERT INTO afiliados_pagos (afiliado_id, moneda, valor, medio, comprobante, registrado_por, movimiento_id, pagado_el)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING id`,
      [id, moneda, total, a.pago_medio, comprobante, actor?.id ?? null, mov.id, now],
    );
    await tx.query("UPDATE afiliados_comisiones SET estado = 'pagada', pago_id = $2 WHERE id = ANY($1::bigint[])", [filas.map((f) => f.id), pago.id]);
    await audit(tx, {
      actor, action: 'afiliados.pago', entityType: 'afiliado', entityId: Number(id),
      summary: `Pago de ${moneda} ${total.toLocaleString('es-CO')} a ${nombre} por ${filas.length} comisión(es)`, after: { comprobante, comisiones: filas.length },
    });
    await notify(tx, {
      userId: a.user_id, type: 'afiliado_pago', title: 'Te pagamos tus comisiones',
      body: `${moneda === 'COP' ? `$${total.toLocaleString('es-CO')}` : `${moneda} ${total}`} · comprobante ${comprobante}.`,
      link: '/aula/afiliados/ganancias', dedupeKey: `afiliado:pago:${pago.id}`, now,
    });
    return { id: Number(pago.id), moneda, valor: total, comisiones: filas.length };
  });
}
