/**
 * ============================================================
 *  paypal-tienda.js — Comprar en Edvanta con PayPal (USD)
 *
 *  Cursos con certificado, ebooks y guías con archivo. Reglas:
 *
 *   · El navegador manda ids; el precio en COP y en USD lo pone el
 *     servidor (paypal-precios.js). Lo que mande el navegador como precio
 *     se ignora.
 *   · Cada intento de pago (el mismo `intento` o, sin él, la misma compra
 *     en 10 minutos) es UNA orden: el doble clic y los reintentos no
 *     crean otra. A PayPal va con PayPal-Request-Id.
 *   · Solo quien creó la orden la captura o la consulta: su cuenta del
 *     aula o la clave que recibió ese navegador (compras sin cuenta).
 *   · La entrega ocurre cuando PayPal dice COMPLETED y el servidor
 *     comprobó monto, moneda, referencia y comercio. Una sola vez
 *     (entregada_el), aunque lleguen la captura y diez avisos a la vez.
 *     Volver a /carrito/resultado no entrega nada: solo consulta.
 *   · El estado se toma de PayPal (GET de la orden), no del aviso: así
 *     los avisos repetidos o desordenados dan el mismo resultado. Un
 *     reembolso o contracargo nunca vuelve a «completada».
 *   · Reembolso total o contracargo: se cierra el acceso del curso y los
 *     enlaces de descarga dejan de abrir. El certificado ya emitido no se
 *     anula solo: queda anotado para revisión académica.
 * ============================================================
 */
import crypto, { randomUUID } from 'node:crypto';
import { anotarIntento, confirmarComision, revertirComision, sinTumbar } from './afiliados.js';
import { audit } from './aula/audit.js';
import { many, one } from './aula/db.js';
import { AulaError, badRequest, notFound, normalizeEmail } from './aula/http.js';
import {
  aprobarPagosDeCertificados, PREFIJO_CERTIFICADO, resolverCarrito, TEXTO_ACEPTACION, VERSION_TERMINOS,
} from './aula/checkout.js';
import { avisarCertificadosPagados } from './aula/aviso-pago.js';
import { cartaCorreo, esc, filas, nota, titular } from './aula/correo-diseno.js';
import { getServerProduct } from './catalog.js';
import { fromWithName, sendEmail } from './correo.js';
import { getDownload, SIN_ENTREGA, tieneEntrega } from './descargas.js';
import { ebookALaVenta, enlaceDeDescarga, esEbook, pdfListo, secretoDeDescargas } from './ebooks.js';
import { cuerpoDeOrden, esProblema, PayPalError, redondearUsd, resumenDeOrden } from './paypal.js';
import { obtenerTrm, precioEnDolares } from './paypal-precios.js';
import { precioDelCertificado } from './precio-certificado.js';

const ID_CURSO = /^certificado-(\d{1,12})$/;
const ID_ORDEN = /^[A-Z0-9]{8,40}$/i;
const INTENTO = /^[A-Za-z0-9-]{8,64}$/;
const DIEZ_MIN = 10 * 60 * 1000;

/** Estados en los que ya hubo cobro: de aquí no se vuelve atrás. */
const RANGO_COBRADO = { completada: 3, reembolso_parcial: 4, reembolsada: 5, revertida: 5 };
export const ESTADOS_COBRADOS = Object.keys(RANGO_COBRADO);
/** Estados en que los enlaces de descarga siguen abriendo. */
export const ESTADOS_CON_ACCESO = ['completada', 'reembolso_parcial'];

const sha256 = (t) => crypto.createHash('sha256').update(String(t)).digest('hex');
const iguales = (a, b) => {
  const x = Buffer.from(String(a));
  const y = Buffer.from(String(b));
  return x.length === y.length && crypto.timingSafeEqual(x, y);
};
const log0 = { log() {}, error() {}, warn() {} };
const jsonLog = (log, level, msg, extra = {}) => (log[level] || log.log).call(log, JSON.stringify({ level, msg, ns: 'paypal', ...extra }));

/** Correo por defecto (Brevo; Resend de respaldo), como el resto del sitio. */
export const correoPorDefecto = {
  send: ({ to, subject, html }) => sendEmail({ to, subject, html, from: fromWithName('Edvanta') || undefined }),
};

/* ── Qué se compra ─────────────────────────────────────────── */

const tipoDe = (id) => (ID_CURSO.test(id) ? 'curso' : (esEbook(id) ? 'ebook' : 'guia'));

async function productoSinCuenta(id, vistos) {
  const producto = getServerProduct(id);
  if (!producto) throw badRequest(`Producto no disponible: ${id || '(sin id)'}`, { field: 'items' });
  // Sin archivo que entregar no se cobra.
  const listo = esEbook(producto.id) ? await pdfListo(producto.id) : tieneEntrega(producto.id);
  if (!listo) throw new AulaError(409, 'sin_entrega', SIN_ENTREGA(producto.name));
  if (vistos.has(producto.id)) return null;
  vistos.add(producto.id);
  return { id: producto.id, tipo: tipoDe(producto.id), nombre: producto.name, cop: producto.price, courseId: null };
}

/**
 * Ids del carrito → productos con precio del servidor en COP. Con cuenta,
 * las mismas reglas que Mercado Pago (checkout.js); sin cuenta, solo
 * ebooks y guías. `paraCotizar` deja ver el precio de un curso sin cuenta.
 */
export async function resolverProductos(db, user, rawItems, { pais = null, paraCotizar = false, ahora = new Date() } = {}) {
  const lista = Array.isArray(rawItems) ? rawItems : [];
  if (!lista.length) throw badRequest('El carrito está vacío.', { field: 'items' });
  if (lista.length > 30) throw badRequest('El carrito admite como máximo 30 productos.', { field: 'items' });
  if (user) {
    const { items } = await resolverCarrito(db, user, lista, { pais });
    return items.map((i) => {
      const m = ID_CURSO.exec(i.id);
      return { id: i.id, tipo: tipoDe(i.id), nombre: i.title, cop: Number(i.unit_price), courseId: m ? Number(m[1]) : null };
    });
  }
  const vistos = new Set();
  const salida = [];
  for (const raw of lista) {
    const id = String(raw?.id ?? '').trim();
    const m = ID_CURSO.exec(id);
    if (m) {
      if (!paraCotizar) throw new AulaError(401, 'sin_sesion', 'Entra con tu cuenta para pagar el curso: queda a tu nombre en el aula.');
      if (vistos.has(id)) continue;
      vistos.add(id);
      const curso = await one(
        db,
        `SELECT id, title, certificate_price FROM aula_courses
          WHERE id = $1 AND kind = 'edvanta' AND status = 'publicado' AND deleted_at IS NULL`,
        [Number(m[1])],
      );
      if (!curso || !(Number(curso.certificate_price) > 0)) throw badRequest('Uno de los cursos del carrito ya no está disponible.', { field: 'items' });
      const oferta = precioDelCertificado(curso, { pais, ahora });
      salida.push({ id, tipo: 'curso', nombre: `Curso completo con certificado · ${curso.title}`, cop: oferta.precio, courseId: Number(curso.id) });
      continue;
    }
    const p = await productoSinCuenta(id, vistos);
    if (p) salida.push(p);
  }
  return salida;
}

/** Pone el precio en USD a cada producto. La TRM se pide solo si hace falta. */
export async function ponerDolares(db, items, { env = process.env, trmFn = obtenerTrm } = {}) {
  let trm = null;
  let pedida = false;
  const salida = [];
  for (const item of items) {
    let p = await precioEnDolares(db, { id: item.id, cop: item.cop, curso: item.tipo === 'curso' }, { env });
    if (!p && item.tipo !== 'curso') {
      if (!pedida) {
        trm = await trmFn().catch(() => null);
        pedida = true;
      }
      p = await precioEnDolares(db, { id: item.id, cop: item.cop, curso: false }, { env, trm });
    }
    salida.push({ ...item, usd: p?.usd ?? null, origen: p?.origen ?? null });
  }
  const usaTrm = salida.some((i) => i.origen === 'trm');
  return { items: salida, trm: usaTrm ? trm : null };
}

const sumar = (items, campo) => items.reduce((s, i) => s + Number(i[campo] || 0), 0);
const tasaPublica = (trm) => (trm ? { valor: trm.valor, fecha: trm.desde, fuente: trm.fuente } : null);

/** Lo que se cobraría, antes de abrir PayPal. */
export async function cotizarPayPal(db, { user = null, items: rawItems, pais = null, env = process.env, trmFn = obtenerTrm, ahora = new Date() } = {}) {
  const productos = await resolverProductos(db, user, rawItems, { pais, paraCotizar: true, ahora });
  const { items, trm } = await ponerDolares(db, productos, { env, trmFn });
  const disponible = items.every((i) => i.usd > 0);
  return {
    moneda: 'USD',
    disponible,
    items: items.map(({ id, tipo, nombre, cop, usd, origen }) => ({ id, tipo, nombre, cop, usd, origen, disponible: usd > 0 })),
    totalCop: sumar(items, 'cop'),
    totalUsd: disponible ? redondearUsd(sumar(items, 'usd')) : null,
    tasa: tasaPublica(trm),
    ...(disponible ? {} : { motivo: 'Uno de los productos aún no tiene precio en dólares. Paga con Mercado Pago o escríbenos por WhatsApp.' }),
  };
}

/* ── Crear la orden ────────────────────────────────────────── */

/** Clave del navegador: la misma para el mismo intento (doble clic), imposible de adivinar. */
function secretoDeClaves(env = process.env) {
  const base = String(env.PAYPAL_CLAVES_SECRET || env.JWT_SECRET || '').trim();
  return base ? crypto.createHash('sha256').update(`edvanta-paypal-claves:${base}`).digest() : null;
}
const claveDelIntento = (idem, secreto) => (secreto
  ? crypto.createHmac('sha256', secreto).update(`clave:${idem}`).digest('base64url')
  : crypto.randomBytes(32).toString('base64url'));

const aprobarUrlDe = (ambiente, id) => `https://www.${ambiente === 'live' ? '' : 'sandbox.'}paypal.com/checkoutnow?token=${encodeURIComponent(id)}`;

// Solo rutas internas del sitio: «/carrito/resultado», nunca «//otro.com».
const rutaSegura = (r, porDefecto) => (typeof r === 'string' && /^\/(?![/\\])[\w\-/.%~]*$/.test(r) ? r : porDefecto);

const espera = (ms) => new Promise((r) => setTimeout(r, ms));

/**
 * Crea (o devuelve, si es el mismo intento) la orden de PayPal.
 * Devuelve { id, ordenId, aprobarUrl, clave, totalUsd, totalCop, moneda, tasa, items, reutilizada }.
 */
export async function crearOrdenPayPal(db, {
  paypal, user = null, items: rawItems, correo = null, intento = null, aceptaTerminos = false,
  volverA = null, pais = null, ip = null, siteUrl = 'https://edvanta.co', env = process.env,
  trmFn = obtenerTrm, ahora = new Date(), log = log0, visitante = null,
} = {}) {
  if (!paypal) throw new AulaError(503, 'paypal_inactivo', 'El pago con PayPal aún no está activo. Usa Mercado Pago o escríbenos por WhatsApp.');
  const productos = await resolverProductos(db, user, rawItems, { pais, ahora });
  const conCursos = productos.some((p) => p.tipo === 'curso');
  if (conCursos && aceptaTerminos !== true) {
    throw badRequest('Para comprar el curso, acepta los términos y que el acceso empiece de inmediato.', { field: 'aceptaTerminos' });
  }
  const destino = user ? normalizeEmail(user.email) : normalizeEmail(correo);
  if (!destino || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(destino)) {
    throw badRequest('Escribe un correo válido: ahí llega tu compra.', { field: 'correo' });
  }
  const { items, trm } = await ponerDolares(db, productos, { env, trmFn });
  const faltan = items.filter((i) => !(i.usd > 0));
  if (faltan.length) {
    throw new AulaError(409, 'sin_precio_usd', `«${faltan[0].nombre}» todavía no se puede pagar en dólares. Paga con Mercado Pago o escríbenos por WhatsApp.`);
  }
  const totalUsd = redondearUsd(sumar(items, 'usd'));
  const totalCop = sumar(items, 'cop');
  // La TRM oficial del día queda en cada orden, también con precio fijo en
  // USD: es la que usa la contabilidad. Si no se puede leer, la orden sigue.
  const tasaDelDia = trm || (String(env.PAYPAL_CONVERSION || '').toLowerCase() === 'apagada' ? null : await trmFn().catch(() => null));

  const duenio = user ? `u${user.id}` : `c${destino}`;
  const llaveItems = items.map((i) => i.id).sort().join(',');
  const tanda = INTENTO.test(String(intento || '')) ? `i${intento}` : `t${Math.floor(ahora.getTime() / DIEZ_MIN)}`;
  let idem = sha256(`${paypal.ambiente}|${duenio}|${llaveItems}|${totalUsd.toFixed(2)}|${tanda}`);
  const secreto = secretoDeClaves(env);

  // ¿El mismo intento ya tiene orden? (doble clic, otra pestaña, reintento)
  for (let vuelta = 0; vuelta < 2; vuelta += 1) {
    const previa = await one(db, 'SELECT * FROM paypal_ordenes WHERE idempotencia = $1', [idem]);
    if (!previa) break;
    if (['creada', 'aprobada', 'rechazada'].includes(previa.estado) && previa.paypal_order_id) {
      return respuestaDeOrden(previa, { clave: claveDelIntento(idem, secreto), reutilizada: true, trm });
    }
    if (['pendiente', ...ESTADOS_COBRADOS].includes(previa.estado)) {
      throw new AulaError(409, previa.estado === 'pendiente' ? 'pago_pendiente' : 'ya_pagada',
        previa.estado === 'pendiente'
          ? 'PayPal está revisando tu pago anterior. Te avisamos por correo apenas se confirme.'
          : 'Ya pagaste esta compra. Revisa tu correo o tu aula.', { ordenId: previa.paypal_order_id });
    }
    if (previa.estado === 'creada' && !previa.paypal_order_id) {
      // Otra solicitud la está creando ahora mismo: se espera un momento.
      await espera(400);
      continue;
    }
    // Cancelada o con error: se abre una nueva.
    idem = sha256(`${idem}|${randomUUID()}`);
    break;
  }

  const referencia = randomUUID();
  const clave = claveDelIntento(idem, secreto);
  const aceptaEl = conCursos ? new Date().toISOString() : null;
  const fila = await one(
    db,
    `INSERT INTO paypal_ordenes (referencia, ambiente, user_id, correo, clave_cliente_hash, idempotencia, items,
                                 total_cop, total_usd, tasa_cop_usd, tasa_fecha, fuente_tasa, pais,
                                 terminos_version, acepta_terminos_el)
     VALUES ($1, $2, $3, $4, $5, $6, $7::jsonb, $8, $9, $10, $11, $12, $13, $14, $15)
     ON CONFLICT (idempotencia) DO NOTHING
     RETURNING *`,
    [referencia, paypal.ambiente, user?.id ?? null, destino, sha256(clave), idem, JSON.stringify(items),
      totalCop, totalUsd, tasaDelDia?.valor ?? null, tasaDelDia?.desde ?? null, [...new Set(items.map((i) => i.origen))].join('+'),
      pais, conCursos ? VERSION_TERMINOS : null, aceptaEl],
  );
  if (!fila) {
    // La otra solicitud ganó la carrera: se devuelve la suya.
    for (let i = 0; i < 10; i += 1) {
      const otra = await one(db, 'SELECT * FROM paypal_ordenes WHERE idempotencia = $1', [idem]);
      if (otra?.paypal_order_id) return respuestaDeOrden(otra, { clave, reutilizada: true, trm });
      await espera(300);
    }
    throw new AulaError(409, 'orden_en_curso', 'Estamos abriendo tu pago. Espera un momento e intenta de nuevo.');
  }

  const sitio = String(siteUrl).replace(/\/+$/, '');
  const volver = rutaSegura(volverA, '/carrito/resultado');
  const url = (estado) => `${sitio}${volver}${volver.includes('?') ? '&' : '?'}paypal=${estado}`;
  let creada;
  try {
    creada = await paypal.crearOrden(
      cuerpoDeOrden({
        referencia,
        items: items.map((i) => ({ id: i.id, title: i.nombre, quantity: 1, usd: i.usd })),
        returnUrl: url('retorno'),
        cancelUrl: url('cancelado'),
      }),
      { idempotencia: `edv-orden-${idem.slice(0, 48)}` },
    );
    if (!creada?.id) throw new Error('PayPal no devolvió el id de la orden');
  } catch (e) {
    await db.query("UPDATE paypal_ordenes SET estado = 'error', estado_detalle = $2, actualizada_el = NOW() WHERE id = $1",
      [fila.id, `crear: ${e instanceof PayPalError ? (e.issue || e.nombre || e.status) : 'sin_respuesta'}`.slice(0, 200)]);
    jsonLog(log, 'error', 'No se pudo crear la orden de PayPal', { orden: Number(fila.id), error: e.message, debugId: e.debugId || null });
    throw new AulaError(502, 'paypal_error', 'PayPal no respondió. Intenta de nuevo en unos minutos o paga con Mercado Pago.');
  }

  const comercio = creada.orden?.purchase_units?.[0]?.payee?.merchant_id || null;
  const lista = await db.tx(async (tx) => {
    const f = await one(tx,
      `UPDATE paypal_ordenes SET paypal_order_id = $2, comercio_id = $3, actualizada_el = NOW()
        WHERE id = $1 RETURNING *`, [fila.id, creada.id, comercio]);
    // Los cursos quedan como pago pendiente de la persona (lo mismo que con
    // Mercado Pago): la página del curso lo muestra y la entrega lo aprueba.
    const aceptacion = `Términos ${VERSION_TERMINOS} aceptados el ${aceptaEl}: ${TEXTO_ACEPTACION}`;
    for (const c of items.filter((i) => i.tipo === 'curso')) {
      const pago = await one(
        tx,
        `INSERT INTO aula_certificate_payments (user_id, course_id, status, source, amount, currency_id, external_reference, provider_payment_id, note)
         VALUES ($1, $2, 'pendiente', 'paypal', $3, 'USD', $4, $5, $6)
         RETURNING id`,
        [user.id, c.courseId, c.usd, referencia, `orden:${creada.id}`, aceptacion.slice(0, 500)],
      );
      await audit(tx, {
        actor: user, action: 'pago.aceptacion', entityType: 'certificado', entityId: pago?.id ?? null, courseId: c.courseId,
        summary: `Compra del curso con PayPal (USD ${c.usd.toFixed(2)}): ${TEXTO_ACEPTACION}`.slice(0, 500),
        after: { version: VERSION_TERMINOS, referencia, proveedor: 'paypal' }, ip,
      });
    }
    return f;
  });
  jsonLog(log, 'info', 'Orden de PayPal creada', { orden: Number(lista.id), ambiente: paypal.ambiente, totalUsd, productos: items.length });
  // ¿Llegó por un enlace de afiliado? La comisión espera el cobro (lib/afiliados.js).
  await sinTumbar('No se anotó la comisión (PayPal)', () => anotarIntento(db, {
    visitante, referencia, productos: items.map((i) => ({ id: i.id, title: i.nombre })), total: totalUsd, moneda: 'USD',
    userId: user?.id ?? null, correo: destino,
  }, ahora));
  return respuestaDeOrden(lista, { clave, reutilizada: false, trm, aprobarUrl: creada.aprobarUrl });
}

function respuestaDeOrden(o, { clave, reutilizada, trm = null, aprobarUrl = null }) {
  return {
    id: Number(o.id),
    ordenId: o.paypal_order_id,
    aprobarUrl: aprobarUrl || aprobarUrlDe(o.ambiente, o.paypal_order_id),
    clave,
    totalUsd: Number(o.total_usd),
    totalCop: Number(o.total_cop),
    moneda: 'USD',
    tasa: o.tasa_cop_usd ? { valor: Number(o.tasa_cop_usd), fecha: o.tasa_fecha, fuente: 'trm-superfinanciera' } : tasaPublica(trm),
    items: (o.items || []).map(({ id, tipo, nombre, cop, usd, origen }) => ({ id, tipo, nombre, cop, usd, origen })),
    reutilizada,
  };
}

/* ── Dueño de la orden ─────────────────────────────────────── */

/** La orden si es de quien pregunta (su cuenta o la clave de ese navegador); si no, 404. */
export async function ordenPropia(db, ordenId, { user = null, clave = null } = {}) {
  const id = String(ordenId || '').trim();
  if (!ID_ORDEN.test(id)) throw badRequest('Orden de PayPal no válida.', { field: 'ordenId' });
  const o = await one(db, 'SELECT * FROM paypal_ordenes WHERE paypal_order_id = $1', [id]);
  const porCuenta = Boolean(o && user && o.user_id != null && Number(o.user_id) === Number(user.id));
  const porClave = Boolean(o && clave && o.clave_cliente_hash && iguales(sha256(clave), o.clave_cliente_hash));
  if (!porCuenta && !porClave) throw notFound('No encontramos ese pago de PayPal.');
  return o;
}

const MENSAJES = {
  creada: 'Aún no apruebas el pago en PayPal.',
  aprobada: 'Aprobaste el pago. Estamos confirmándolo con PayPal.',
  pendiente: 'PayPal está revisando el pago. Te avisamos por correo apenas se confirme.',
  completada: 'Pago aprobado.',
  rechazada: 'PayPal no aprobó ese medio de pago. No se hizo ningún cobro: elige otra tarjeta o tu saldo de PayPal.',
  cancelada: 'El pago no se completó y no se hizo ningún cobro.',
  reembolso_parcial: 'Pago aprobado, con un reembolso parcial.',
  reembolsada: 'Este pago fue reembolsado.',
  revertida: 'Este pago fue revertido por PayPal.',
  error: 'No pudimos confirmar el pago. Escríbenos por WhatsApp y lo revisamos.',
  verificando: 'Estamos confirmando tu pago con PayPal. No pagues otra vez.',
};

/** Lo que ve el comprador de su orden (sin datos de PayPal ni de pago). */
export function estadoPublico(o, extra = {}) {
  return {
    id: Number(o.id),
    ordenId: o.paypal_order_id,
    estado: o.estado,
    entregada: Boolean(o.entregada_el),
    totalUsd: Number(o.total_usd),
    totalCop: Number(o.total_cop),
    moneda: 'USD',
    correo: o.correo ? o.correo.replace(/^(.).*?(@.*)$/, '$1•••$2') : null,
    items: (o.items || []).map(({ id, tipo, nombre, usd }) => ({ id, tipo, nombre, usd })),
    mensaje: MENSAJES[extra.estado || o.estado] || null,
    ...extra,
  };
}

/* ── Estado según PayPal ───────────────────────────────────── */

/** Estado interno a partir de la orden de PayPal. */
export function estadoDesdePayPal(pp) {
  const r = resumenDeOrden(pp);
  if (r.capturaId) {
    return {
      COMPLETED: 'completada', PENDING: 'pendiente', DECLINED: 'rechazada', FAILED: 'rechazada',
      PARTIALLY_REFUNDED: 'reembolso_parcial', REFUNDED: 'reembolsada',
    }[r.estado] || null;
  }
  return { APPROVED: 'aprobada', CREATED: 'creada', SAVED: 'creada', PAYER_ACTION_REQUIRED: 'creada', VOIDED: 'cancelada' }[r.ordenEstado] || null;
}

/** Después de un cobro, el estado solo avanza (reembolso, contracargo). */
export function puedePasar(de, a) {
  if (!a || de === a) return false;
  // Un cobro que no cuadró no se entrega; si luego se devuelve, se registra.
  if (de === 'error') return ['reembolso_parcial', 'reembolsada', 'revertida'].includes(a);
  const antes = RANGO_COBRADO[de];
  if (antes == null) return true;
  return (RANGO_COBRADO[a] ?? -1) >= antes;
}

/** ¿La captura es la que esperábamos? null si sí; si no, qué no cuadra. */
export function verificarCaptura(o, pp, env = process.env) {
  const r = resumenDeOrden(pp);
  if (pp?.id && o.paypal_order_id && pp.id !== o.paypal_order_id) return 'orden';
  if (r.moneda !== 'USD') return 'moneda';
  if (!(r.monto > 0) || redondearUsd(r.monto) !== redondearUsd(o.total_usd)) return 'monto';
  if (!r.referencia || r.referencia !== o.referencia) return 'referencia';
  const esperado = String(env.PAYPAL_MERCHANT_ID || '').trim();
  if (esperado && r.comercio !== esperado) return 'comercio';
  if (!esperado && o.comercio_id && r.comercio && r.comercio !== o.comercio_id) return 'comercio';
  return null;
}

const reembolsadoEn = (pp) => (pp?.purchase_units?.[0]?.payments?.refunds || [])
  .filter((x) => x.status === 'COMPLETED')
  .reduce((s, x) => s + Number(x.amount?.value || 0), 0);

/**
 * Lleva la orden al estado que dice PayPal. Bloquea la fila: dos avisos a
 * la vez no se pisan. `forzar` = 'revertida' para el contracargo.
 */
export async function aplicarOrdenDePayPal(db, ordenInterna, pp, opciones = {}) {
  const r = await aplicarEnLaBase(db, ordenInterna, pp, opciones);
  const f = r.orden;
  if (r.cambio && f && ['reembolso_parcial', 'reembolsada', 'revertida'].includes(f.estado)) {
    // La comisión del afiliado baja con lo devuelto o se anula (lib/afiliados.js).
    await sinTumbar('No se revirtió la comisión (PayPal)', () => revertirComision(db, {
      referencia: f.referencia, pagoExterno: f.captura_id,
      devuelto: f.estado === 'reembolso_parcial' ? Number(f.monto_reembolsado) : null,
    }, opciones.ahora || new Date()));
  }
  return r;
}

async function aplicarEnLaBase(db, ordenInterna, pp, { forzar = null, env = process.env, log = log0, ahora = new Date() } = {}) {
  return db.tx(async (tx) => {
    const o = await one(tx, 'SELECT * FROM paypal_ordenes WHERE id = $1 FOR UPDATE', [ordenInterna]);
    if (!o) return { orden: null, cambio: false };
    const r = resumenDeOrden(pp);
    let nuevo = forzar || estadoDesdePayPal(pp);
    let detalle = r.motivo || null;
    if (r.capturaId && ['completada', 'reembolso_parcial', 'reembolsada', 'revertida'].includes(nuevo)) {
      const fallo = verificarCaptura(o, pp, env);
      if (fallo) {
        jsonLog(log, 'error', 'La captura de PayPal no cuadra con la orden', { orden: Number(o.id), fallo });
        // Un reembolso de algo que no cuadraba se registra igual; un cobro que no cuadra no se entrega.
        if (nuevo === 'completada') { nuevo = 'error'; detalle = `verificacion: ${fallo}`; }
      }
    }
    if (!puedePasar(o.estado, nuevo)) {
      // Mismo estado: solo se completan datos que falten (p. ej. el id de la captura).
      if (o.estado === nuevo && r.capturaId && !o.captura_id) {
        await tx.query('UPDATE paypal_ordenes SET captura_id = $2, actualizada_el = NOW() WHERE id = $1', [o.id, r.capturaId]);
      }
      // Otro reembolso parcial de la misma orden: sube lo devuelto.
      const devuelto = redondearUsd(reembolsadoEn(pp));
      if (o.estado === 'reembolso_parcial' && nuevo === 'reembolso_parcial' && devuelto > Number(o.monto_reembolsado || 0)) {
        const f = await one(tx,
          `UPDATE paypal_ordenes SET monto_reembolsado = $2, reembolsada_el = $3, actualizada_el = NOW()
            WHERE id = $1 RETURNING *`, [o.id, devuelto, ahora]);
        jsonLog(log, 'info', 'Otro reembolso parcial de PayPal', { orden: Number(o.id) });
        return { orden: f, cambio: true, antes: o.estado };
      }
      return { orden: o, cambio: false };
    }
    const reembolsado = ['reembolso_parcial', 'reembolsada', 'revertida'].includes(nuevo) ? redondearUsd(reembolsadoEn(pp)) : Number(o.monto_reembolsado || 0);
    const f = await one(
      tx,
      `UPDATE paypal_ordenes SET
          estado = $2, estado_detalle = $3,
          captura_id = COALESCE(captura_id, $4),
          monto_capturado = COALESCE($5, monto_capturado), moneda_capturada = COALESCE($6, moneda_capturada),
          comision_paypal = COALESCE($10, comision_paypal), neto_recibido = COALESCE($11, neto_recibido),
          comercio_id = COALESCE(comercio_id, $7),
          aprobada_el = CASE WHEN aprobada_el IS NULL AND $2 IN ('aprobada', 'pendiente', 'completada') THEN $8::timestamptz ELSE aprobada_el END,
          completada_el = CASE WHEN completada_el IS NULL AND $2 = 'completada' THEN $8::timestamptz ELSE completada_el END,
          reembolsada_el = CASE WHEN $2 IN ('reembolsada', 'revertida', 'reembolso_parcial') THEN $8::timestamptz ELSE reembolsada_el END,
          monto_reembolsado = $9,
          actualizada_el = NOW()
        WHERE id = $1 RETURNING *`,
      [o.id, nuevo, detalle ? String(detalle).slice(0, 200) : null, r.capturaId, r.monto, r.moneda, r.comercio, ahora, reembolsado,
        r.comisionPayPal, r.neto],
    );
    if (['reembolsada', 'revertida'].includes(nuevo)) await revocarAcceso(tx, f, nuevo === 'revertida' ? 'Contracargo de PayPal' : 'Reembolso de PayPal');
    if (nuevo === 'cancelada') {
      await tx.query(
        "UPDATE aula_certificate_payments SET status = 'rechazado', updated_at = NOW() WHERE external_reference = $1 AND source = 'paypal' AND status = 'pendiente'",
        [f.referencia],
      );
    }
    jsonLog(log, 'info', 'Orden de PayPal cambió de estado', { orden: Number(o.id), de: o.estado, a: nuevo });
    return { orden: f, cambio: true, antes: o.estado };
  });
}

/** Reembolso total o contracargo: se cierra lo que esa orden abrió. */
async function revocarAcceso(tx, o, motivo) {
  const cerrados = await many(
    tx,
    `UPDATE aula_certificate_payments
        SET status = 'reembolsado', updated_at = NOW(), note = LEFT(COALESCE(note, '') || $2, 500)
      WHERE external_reference = $1 AND source = 'paypal' AND status IN ('aprobado', 'pendiente')
      RETURNING user_id, course_id`,
    [o.referencia, ` · ${motivo} (${new Date().toISOString().slice(0, 10)})`],
  );
  let emitidos = 0;
  if (cerrados.length) {
    const fila = await one(
      tx,
      `SELECT count(*)::int AS n FROM aula_certificates c JOIN aula_enrollments e ON e.id = c.enrollment_id
        WHERE e.user_id = $1 AND e.course_id = ANY($2::bigint[]) AND c.status = 'emitido'`,
      [cerrados[0].user_id, cerrados.map((c) => c.course_id)],
    );
    emitidos = fila?.n || 0;
  }
  if (emitidos) {
    await tx.query("UPDATE paypal_ordenes SET estado_detalle = LEFT(COALESCE(estado_detalle || ' · ', '') || $2, 200) WHERE id = $1",
      [o.id, `${emitidos} certificado(s) ya emitido(s): revisar`]);
  }
  await audit(tx, {
    actor: null, action: 'pago.paypal_reembolso', entityType: 'paypal_orden', entityId: Number(o.id), courseId: cerrados[0]?.course_id ?? null,
    summary: `${motivo}: orden ${o.paypal_order_id}, USD ${Number(o.monto_reembolsado || o.total_usd).toFixed(2)}. Cursos cerrados: ${cerrados.length}; certificados emitidos para revisar: ${emitidos}.`,
  });
}

/* ── Entrega ───────────────────────────────────────────────── */

/**
 * Entrega lo pagado UNA vez: abre los cursos y manda las descargas. La
 * reclamación (entregada_el) y la aprobación de los cursos van en la
 * misma transacción; los correos salen después.
 */
export async function entregarSiCorresponde(db, orden, { mailer = correoPorDefecto, siteUrl = process.env.SITE_URL || 'https://edvanta.co', apiUrl = process.env.API_URL || null, log = log0, env = process.env } = {}) {
  if (!orden || !ESTADOS_CON_ACCESO.includes(orden.estado)) return { entregada: false };
  const r = await db.tx(async (tx) => {
    const fila = await one(tx,
      `UPDATE paypal_ordenes SET entregada_el = NOW(), actualizada_el = NOW()
        WHERE id = $1 AND estado = ANY($2::text[]) AND entregada_el IS NULL RETURNING *`, [orden.id, ESTADOS_CON_ACCESO]);
    if (!fila) return null;
    const cursos = (fila.items || []).filter((i) => i.tipo === 'curso');
    const aprobados = cursos.length
      ? await aprobarPagosDeCertificados(tx, {
        externalReference: fila.referencia, fuente: 'paypal', proveedorPagoId: fila.captura_id,
        metadata: fila.user_id ? { aula_user_id: Number(fila.user_id), certificados: cursos.map((c) => c.courseId) } : null,
      })
      : [];
    return { fila, aprobados };
  });
  if (!r) return { entregada: false, yaEntregada: true, aprobados: [] };
  jsonLog(log, 'info', 'Compra con PayPal entregada', { orden: Number(r.fila.id), cursos: r.aprobados.length });
  // Comisión del afiliado sobre lo cobrado (y lo ya devuelto). Comprar por el
  // propio enlace la anula; repetir no cambia nada.
  await sinTumbar('No se confirmó la comisión (PayPal)', () => confirmarComision(db, {
    referencia: r.fila.referencia, pagoExterno: r.fila.captura_id, cobrado: Number(r.fila.monto_capturado) || null,
    devuelto: Number(r.fila.monto_reembolsado) || 0, moneda: 'USD', correo: r.fila.correo,
  }));
  if (r.aprobados.length) {
    try {
      await avisarCertificadosPagados(db, r.aprobados, { mailer, siteUrl });
    } catch (e) {
      jsonLog(log, 'error', 'No salió el aviso del curso pagado con PayPal', { orden: Number(r.fila.id), error: e.message });
    }
  }
  await enviarDescargas(db, r.fila, { mailer, siteUrl, apiUrl, log, env });
  return { entregada: true, aprobados: r.aprobados };
}

/** El correo con las descargas, una vez (correo_enviado_el). Si falla, se reintenta al conciliar. */
export async function enviarDescargas(db, orden, { mailer = correoPorDefecto, siteUrl = 'https://edvanta.co', apiUrl = null, log = log0, env = process.env } = {}) {
  const productos = (orden.items || []).filter((i) => i.tipo !== 'curso');
  if (!productos.length || !orden.correo || orden.correo_enviado_el) return false;
  const sitio = String(siteUrl).replace(/\/+$/, '');
  // El PDF lo entrega la API (en producción el sitio es estático): API_URL.
  const api = String(apiUrl || sitio).replace(/\/+$/, '');
  const secreto = secretoDeDescargas(env);
  const descargas = productos.map((p) => {
    if (esEbook(p.id)) {
      const u = secreto ? enlaceDeDescarga({ sitio: api, pago: `p${orden.id}`, id: p.id }, secreto) : null;
      return u ? { name: (ebookALaVenta(p.id)?.name || p.nombre).replace(/^Ebook: /, ''), url: u } : null;
    }
    const d = getDownload(p.id);
    return d?.url && /^https:\/\//.test(d.url) ? { name: d.name, url: d.url } : null;
  }).filter(Boolean);
  if (descargas.length < productos.length) {
    jsonLog(log, 'error', 'Faltan enlaces de descarga para una compra con PayPal', { orden: Number(orden.id), faltan: productos.length - descargas.length });
    if (!descargas.length) return false;
  }
  const reclamada = await one(db,
    'UPDATE paypal_ordenes SET correo_enviado_el = NOW() WHERE id = $1 AND correo_enviado_el IS NULL RETURNING id', [orden.id]);
  if (!reclamada) return false;
  const numero = `PayPal ${orden.paypal_order_id}`;
  const html = cartaCorreo({
    siteUrl: sitio,
    asunto: 'Tus descargas están listas',
    pre: 'Tu pago con PayPal fue confirmado. Aquí tienes el acceso a tus recursos.',
    hero: { tono: 'menta', antes: 'Pago confirmado', titulo: 'Gracias por tu compra', texto: 'Aquí tienes el acceso a tus recursos. Guarda este correo para volver a ellos.' },
    cuerpo: [
      titular('Tus descargas'),
      filas(descargas.map((d) => ({ titulo: esc(d.name), enlace: { texto: 'Descargar', para: `Descargar ${d.name}`, url: d.url } }))),
      nota(`Pago ${esc(numero)} · USD ${Number(orden.total_usd).toFixed(2)}. Si algún enlace no abre, responde este correo o escríbenos por WhatsApp.`),
    ].join(''),
    campana: 'compra',
    contenido: 'descargas',
    firmado: false,
    motivo: 'Recibes este correo porque compraste en edvanta.co.',
    opciones: {
      whatsapp: { titulo: '¿Algún enlace no abre?', texto: 'Escríbenos por WhatsApp con tu número de pago y te ayudamos.', url: `https://wa.me/573006332244?text=${encodeURIComponent(`Hola, pagué con ${numero} y necesito ayuda con mis descargas.`)}` },
    },
  });
  let enviado = false;
  try {
    enviado = Boolean(await mailer.send({ to: orden.correo, subject: 'Tus descargas están listas', html }));
  } catch (e) {
    jsonLog(log, 'error', 'No salió el correo de descargas de PayPal', { orden: Number(orden.id), error: e.message });
  }
  if (!enviado) await db.query('UPDATE paypal_ordenes SET correo_enviado_el = NULL WHERE id = $1', [orden.id]);
  return enviado;
}

/* ── Capturar ──────────────────────────────────────────────── */

/**
 * Captura la orden aprobada por el comprador (botón de PayPal o vuelta a
 * return_url). Si la conexión con PayPal se corta, consulta la orden; si
 * tampoco se puede, responde «verificando» y la conciliación termina.
 */
export async function capturarOrdenPayPal(db, { paypal, ordenId, user = null, clave = null, entrega = {}, log = log0, env = process.env } = {}) {
  const o = await ordenPropia(db, ordenId, { user, clave });
  if ([...ESTADOS_COBRADOS, 'error', 'cancelada'].includes(o.estado) && o.estado !== 'completada') return estadoPublico(o);
  if (o.estado === 'completada') {
    const e = await entregarSiCorresponde(db, o, { ...entrega, log, env });
    return estadoPublico(e.entregada ? { ...o, entregada_el: new Date() } : o, { aprobados: e.aprobados?.length || 0 });
  }
  if (!paypal) throw new AulaError(503, 'paypal_inactivo', 'El pago con PayPal aún no está activo.');
  if (o.ambiente !== paypal.ambiente) throw new AulaError(409, 'otro_ambiente', 'Este pago se hizo en el ambiente de pruebas de PayPal.');
  let pp = null;
  try {
    pp = await paypal.capturarOrden(o.paypal_order_id);
  } catch (e) {
    if (esProblema(e, 'INSTRUMENT_DECLINED')) {
      await db.query("UPDATE paypal_ordenes SET estado = 'rechazada', estado_detalle = 'INSTRUMENT_DECLINED', actualizada_el = NOW() WHERE id = $1 AND estado IN ('creada', 'aprobada', 'rechazada')", [o.id]);
      return estadoPublico({ ...o, estado: 'rechazada' }, { reintentar: true });
    }
    if (esProblema(e, 'ORDER_NOT_APPROVED') || esProblema(e, 'PAYER_ACTION_REQUIRED')) return estadoPublico(o);
    jsonLog(log, 'warn', 'La captura de PayPal no respondió; se consulta la orden', { orden: Number(o.id), error: e.message, debugId: e.debugId || null });
    try {
      pp = await paypal.verOrden(o.paypal_order_id);
    } catch (e2) {
      // PayPal ya no tiene la orden: venció sin aprobarse (nunca hubo cobro).
      if (e2 instanceof PayPalError && e2.status === 404) pp = { id: o.paypal_order_id, status: 'VOIDED' };
      else return estadoPublico(o, { estado: 'verificando', mensaje: MENSAJES.verificando });
    }
  }
  const r = await aplicarOrdenDePayPal(db, o.id, pp, { env, log });
  const e = await entregarSiCorresponde(db, r.orden, { ...entrega, log, env });
  const final = e.entregada ? { ...r.orden, entregada_el: new Date() } : r.orden;
  return estadoPublico(final, { aprobados: e.aprobados?.length || 0, ...(final.estado === 'rechazada' ? { reintentar: true } : {}) });
}

/** Para la página de resultado: lo que hay, sin cobrar ni entregar nada nuevo. */
export async function consultarOrdenPayPal(db, { ordenId, user = null, clave = null } = {}) {
  return estadoPublico(await ordenPropia(db, ordenId, { user, clave }));
}

/* ── Webhook ───────────────────────────────────────────────── */

export const EVENTOS_ATENDIDOS = new Set([
  'CHECKOUT.ORDER.APPROVED',
  'PAYMENT.CAPTURE.COMPLETED',
  'PAYMENT.CAPTURE.PENDING',
  'PAYMENT.CAPTURE.DENIED',
  'PAYMENT.CAPTURE.REFUNDED',
  'PAYMENT.CAPTURE.REVERSED',
]);

const capturaDeEnlaces = (recurso) => {
  const up = (recurso?.links || []).find((l) => l.rel === 'up' && /\/captures\//.test(l.href || ''));
  return up ? decodeURIComponent(up.href.split('/captures/')[1].split(/[/?#]/)[0]) : null;
};

/** Ids que trae el aviso: orden de PayPal y captura. */
export function idsDelEvento(evento) {
  const tipo = String(evento?.event_type || '');
  const recurso = evento?.resource || {};
  if (tipo.startsWith('CHECKOUT.ORDER.')) return { ordenPP: recurso.id || null, captura: null };
  const ordenPP = recurso?.supplementary_data?.related_ids?.order_id || null;
  if (tipo === 'PAYMENT.CAPTURE.REFUNDED' || tipo === 'PAYMENT.CAPTURE.REVERSED') {
    // El recurso es el reembolso: la captura está en su enlace «up».
    return { ordenPP, captura: capturaDeEnlaces(recurso) || (recurso.final_capture !== undefined ? recurso.id : null) };
  }
  return { ordenPP, captura: recurso.id || null };
}

/**
 * Procesa un aviso YA VERIFICADO. Se registra por su id: el mismo evento
 * no se procesa dos veces. Devuelve { codigo, resultado }; con un error
 * pasajero, codigo 500 para que PayPal lo reintente.
 */
export async function procesarEventoPayPal(db, { paypal, evento, entrega = {}, log = log0, env = process.env, legado = null } = {}) {
  const eventoId = String(evento?.id || '').slice(0, 120);
  const tipo = String(evento?.event_type || '').slice(0, 80);
  if (!eventoId || !tipo) return { codigo: 400, resultado: 'evento_invalido' };
  const { ordenPP, captura } = idsDelEvento(evento);
  const creado = Date.parse(evento.create_time || '') ? new Date(evento.create_time) : null;
  const reg = await one(
    db,
    `INSERT INTO paypal_eventos (evento_id, tipo, recurso_id, paypal_order_id, evento_creado_el)
     VALUES ($1, $2, $3, $4, $5)
     ON CONFLICT (evento_id) DO UPDATE SET intentos = paypal_eventos.intentos + 1,
       paypal_order_id = COALESCE(paypal_eventos.paypal_order_id, EXCLUDED.paypal_order_id)
     RETURNING procesado_el, resultado`,
    [eventoId, tipo, String(evento?.resource?.id || '').slice(0, 120) || null, ordenPP, creado],
  );
  if (reg?.procesado_el) return { codigo: 200, resultado: 'duplicado' };
  try {
    const resultado = await manejarEvento(db, { paypal, tipo, evento, ordenPP, captura, entrega, log, env, legado });
    await db.query("UPDATE paypal_eventos SET procesado_el = NOW(), resultado = $2, error = NULL, paypal_order_id = COALESCE(paypal_order_id, $3) WHERE evento_id = $1",
      [eventoId, resultado.resultado, resultado.ordenPP || ordenPP]);
    return { codigo: 200, resultado: resultado.resultado };
  } catch (e) {
    await db.query('UPDATE paypal_eventos SET error = $2 WHERE evento_id = $1', [eventoId, String(e instanceof PayPalError ? `${e.status} ${e.issue || e.nombre || ''}` : e.message).slice(0, 200)]);
    jsonLog(log, 'error', 'No se pudo procesar el aviso de PayPal', { tipo, error: e.message, debugId: e.debugId || null });
    return { codigo: 500, resultado: 'error' };
  }
}

async function manejarEvento(db, { paypal, tipo, evento, ordenPP, captura, entrega, log, env, legado }) {
  if (!EVENTOS_ATENDIDOS.has(tipo)) return { resultado: 'ignorado' };
  let o = ordenPP ? await one(db, 'SELECT * FROM paypal_ordenes WHERE paypal_order_id = $1', [ordenPP]) : null;
  if (!o && captura) o = await one(db, 'SELECT * FROM paypal_ordenes WHERE captura_id = $1', [captura]);
  let idOrden = ordenPP;
  if (!o && captura && !ordenPP && paypal) {
    // Un reembolso trae la captura, no la orden: PayPal dice de qué orden es.
    const cap = await paypal.verCaptura(captura).catch(() => null);
    idOrden = cap?.supplementary_data?.related_ids?.order_id || null;
    if (idOrden) o = await one(db, 'SELECT * FROM paypal_ordenes WHERE paypal_order_id = $1', [idOrden]);
  }
  if (!o) {
    // Pagos de cursos creados antes de la migración 292 (lib/aula/checkout.js).
    if (legado && ['PAYMENT.CAPTURE.COMPLETED', 'PAYMENT.CAPTURE.REFUNDED', 'PAYMENT.CAPTURE.REVERSED'].includes(tipo)) {
      return { resultado: await legado(evento, tipo), ordenPP: idOrden };
    }
    return { resultado: 'orden_desconocida', ordenPP: idOrden };
  }
  if (o.ambiente !== paypal.ambiente) return { resultado: 'otro_ambiente', ordenPP: o.paypal_order_id };
  // La verdad la tiene PayPal: se consulta la orden (sirve igual si el aviso llegó tarde o repetido).
  let pp = await paypal.verOrden(o.paypal_order_id);
  if (pp?.status === 'APPROVED' && !resumenDeOrden(pp).capturaId) {
    // Aprobó y no volvió a la página: se captura aquí (PayPal-Request-Id: sin doble cobro).
    try {
      pp = await paypal.capturarOrden(o.paypal_order_id);
    } catch (e) {
      if (esProblema(e, 'INSTRUMENT_DECLINED')) {
        await db.query("UPDATE paypal_ordenes SET estado = 'rechazada', estado_detalle = 'INSTRUMENT_DECLINED', actualizada_el = NOW() WHERE id = $1 AND estado IN ('creada', 'aprobada')", [o.id]);
        return { resultado: 'rechazada', ordenPP: o.paypal_order_id };
      }
      throw e;
    }
  }
  const r = await aplicarOrdenDePayPal(db, o.id, pp, { forzar: tipo === 'PAYMENT.CAPTURE.REVERSED' ? 'revertida' : null, env, log });
  await entregarSiCorresponde(db, r.orden, { ...entrega, log, env });
  return { resultado: r.orden?.estado || 'sin_cambio', ordenPP: o.paypal_order_id };
}

/* ── Conciliación ──────────────────────────────────────────── */

/**
 * Cada 15 minutos (server.js) y a pedido desde el panel: pone al día las
 * órdenes que quedaron a medias (conexión cortada, aviso perdido, correo
 * que no salió) y cierra las vencidas. Nunca cobra lo que el comprador no
 * aprobó: solo captura órdenes en estado APPROVED.
 */
export async function conciliarPayPal(db, { paypal, entrega = {}, ahora = new Date(), log = log0, env = process.env, limite = 50 } = {}) {
  const cuenta = { revisadas: 0, entregadas: 0, correos: 0, vencidas: 0, cambios: 0, errores: 0 };
  if (!paypal) return cuenta;
  const filas = await many(
    db,
    `SELECT * FROM paypal_ordenes
      WHERE ambiente = $1 AND paypal_order_id IS NOT NULL AND (
            (estado IN ('creada', 'aprobada', 'pendiente', 'rechazada')
              AND creada_el < $2::timestamptz - interval '10 minutes' AND creada_el > $2::timestamptz - interval '30 days')
         OR (estado = 'completada' AND entregada_el IS NULL)
         OR (estado IN ('completada', 'reembolso_parcial') AND entregada_el IS NOT NULL AND correo_enviado_el IS NULL
              AND completada_el > $2::timestamptz - interval '7 days'
              AND EXISTS (SELECT 1 FROM jsonb_array_elements(items) i WHERE i->>'tipo' <> 'curso'))
         OR paypal_order_id IN (SELECT e.paypal_order_id FROM paypal_eventos e
                                 WHERE e.procesado_el IS NULL AND e.intentos < 20 AND e.paypal_order_id IS NOT NULL))
      ORDER BY creada_el
      LIMIT $3`,
    [paypal.ambiente, ahora, limite],
  );
  for (const o of filas) {
    cuenta.revisadas += 1;
    try {
      if (o.estado === 'completada' && !o.entregada_el) {
        if ((await entregarSiCorresponde(db, o, { ...entrega, log, env })).entregada) cuenta.entregadas += 1;
        continue;
      }
      if (ESTADOS_CON_ACCESO.includes(o.estado) && o.entregada_el && !o.correo_enviado_el) {
        if (await enviarDescargas(db, o, { ...entrega, log, env })) cuenta.correos += 1;
        continue;
      }
      let pp;
      try {
        pp = await paypal.verOrden(o.paypal_order_id);
      } catch (e) {
        if (e instanceof PayPalError && e.status === 404 && ahora - new Date(o.creada_el) > 3 * 60 * 60 * 1000) {
          await aplicarOrdenDePayPal(db, o.id, { id: o.paypal_order_id, status: 'VOIDED' }, { env, log, ahora });
          cuenta.vencidas += 1;
          continue;
        }
        throw e;
      }
      if (pp?.status === 'APPROVED' && !resumenDeOrden(pp).capturaId) {
        try {
          pp = await paypal.capturarOrden(o.paypal_order_id);
        } catch (e) {
          if (!esProblema(e, 'INSTRUMENT_DECLINED')) throw e;
          pp = { ...pp, status: 'APPROVED' };
        }
      }
      let r = await aplicarOrdenDePayPal(db, o.id, pp, { env, log, ahora });
      const estado = r.orden?.estado;
      if (['creada', 'rechazada'].includes(estado) && ahora - new Date(o.creada_el) > 72 * 60 * 60 * 1000) {
        r = await aplicarOrdenDePayPal(db, o.id, { id: o.paypal_order_id, status: 'VOIDED' }, { env, log, ahora });
        cuenta.vencidas += 1;
      }
      if (r.cambio) cuenta.cambios += 1;
      if ((await entregarSiCorresponde(db, r.orden, { ...entrega, log, env })).entregada) cuenta.entregadas += 1;
      await db.query('UPDATE paypal_eventos SET procesado_el = NOW(), resultado = $2 WHERE paypal_order_id = $1 AND procesado_el IS NULL', [o.paypal_order_id, `conciliado: ${r.orden?.estado}`]);
    } catch (e) {
      cuenta.errores += 1;
      jsonLog(log, 'error', 'Conciliación de PayPal: una orden falló', { orden: Number(o.id), error: e.message, debugId: e.debugId || null });
    }
  }
  return cuenta;
}

/* ── Reembolso ─────────────────────────────────────────────── */

/**
 * Reembolso pedido por la administración (política de reembolso de
 * Edvanta: cobro repetido, acceso que no se habilitó, archivo dañado).
 * Total sin `usd`; parcial con `usd`. Queda en la bitácora.
 */
export async function reembolsarOrdenPayPal(db, { paypal, actor, id, usd = null, motivo, ip = null, env = process.env, log = log0 } = {}) {
  if (!paypal) throw new AulaError(503, 'paypal_inactivo', 'PayPal no está configurado.');
  const texto = String(motivo || '').trim();
  if (texto.length < 5) throw badRequest('Escribe el motivo del reembolso (por ejemplo, «cobro repetido del curso»).', { field: 'motivo' });
  const o = await one(db, 'SELECT * FROM paypal_ordenes WHERE id = $1', [Number(id)]);
  if (!o) throw notFound('No encontramos esa orden de PayPal.');
  if (!ESTADOS_CON_ACCESO.includes(o.estado) || !o.captura_id) throw new AulaError(409, 'sin_cobro', 'Esta orden no tiene un cobro que se pueda reembolsar.');
  if (o.ambiente !== paypal.ambiente) throw new AulaError(409, 'otro_ambiente', 'La orden es de otro ambiente de PayPal.');
  const disponible = redondearUsd(Number(o.total_usd) - Number(o.monto_reembolsado || 0));
  const monto = usd == null || usd === '' ? null : redondearUsd(Number(usd));
  if (monto != null && !(monto > 0 && monto <= disponible)) throw badRequest(`El valor debe estar entre USD 0,01 y USD ${disponible.toFixed(2)}.`, { field: 'usd' });
  const idem = `edv-reembolso-${o.id}-${Math.round(Number(o.monto_reembolsado || 0) * 100)}-${monto == null ? 'total' : monto.toFixed(2)}`;
  const reembolso = await paypal.reembolsar(o.captura_id, { usd: monto, nota: 'Reembolso de tu compra en Edvanta.', idempotencia: idem });
  await audit(db, {
    actor, action: 'pago.paypal_reembolso_pedido', entityType: 'paypal_orden', entityId: Number(o.id),
    summary: `Reembolso ${monto == null ? 'total' : `parcial de USD ${monto.toFixed(2)}`} de la orden ${o.paypal_order_id}: ${texto}`.slice(0, 500),
    after: { reembolso: reembolso?.id || null, estado: reembolso?.status || null }, ip,
  });
  const pp = await paypal.verOrden(o.paypal_order_id);
  const r = await aplicarOrdenDePayPal(db, o.id, pp, { env, log });
  return { ...estadoPublico(r.orden || o), reembolso: { id: reembolso?.id || null, estado: reembolso?.status || null } };
}

/* ── Panel ─────────────────────────────────────────────────── */

export async function listarOrdenesPayPal(db, { estado = null, q = null, limite = 100 } = {}) {
  // La comisión del afiliado va con la misma referencia que la orden
  // (lib/afiliados.js): así cada venta se sigue de punta a punta.
  const filas = await many(
    db,
    `SELECT o.id, o.referencia, o.paypal_order_id, o.captura_id, o.ambiente, o.user_id, o.correo, o.items, o.total_cop, o.total_usd,
            o.tasa_cop_usd, o.tasa_fecha, o.fuente_tasa, o.estado, o.estado_detalle, o.monto_capturado, o.monto_reembolsado,
            o.comision_paypal, o.neto_recibido,
            o.creada_el, o.aprobada_el, o.completada_el, o.entregada_el, o.correo_enviado_el, o.reembolsada_el,
            x.id AS comision_id, x.estado AS comision_estado, x.comision, x.moneda AS comision_moneda, e.codigo AS enlace
       FROM paypal_ordenes o
       LEFT JOIN afiliados_comisiones x ON x.referencia = o.referencia AND x.tipo = 'venta'
       LEFT JOIN afiliados_enlaces e ON e.id = x.enlace_id
      WHERE ($1::text IS NULL OR o.estado = $1)
        AND ($2::text IS NULL OR lower(o.correo) LIKE '%' || lower($2) || '%' OR o.paypal_order_id = $2 OR o.referencia = $2 OR o.captura_id = $2)
      ORDER BY o.creada_el DESC
      LIMIT $3`,
    [estado || null, q ? String(q).trim().slice(0, 120) : null, Math.min(500, Math.max(1, Number(limite) || 100))],
  );
  return filas.map((f) => ({
    id: Number(f.id), referencia: f.referencia, ordenId: f.paypal_order_id, capturaId: f.captura_id, ambiente: f.ambiente,
    usuarioId: f.user_id == null ? null : Number(f.user_id),
    correo: f.correo, items: f.items, totalCop: Number(f.total_cop), totalUsd: Number(f.total_usd),
    tasa: f.tasa_cop_usd ? Number(f.tasa_cop_usd) : null, tasaFecha: f.tasa_fecha, fuente: f.fuente_tasa,
    estado: f.estado, detalle: f.estado_detalle,
    cobrado: f.monto_capturado == null ? null : Number(f.monto_capturado), reembolsado: Number(f.monto_reembolsado || 0),
    comisionPayPal: f.comision_paypal == null ? null : Number(f.comision_paypal), neto: f.neto_recibido == null ? null : Number(f.neto_recibido),
    creada: f.creada_el, aprobada: f.aprobada_el, completada: f.completada_el, entregada: f.entregada_el,
    correoEnviado: f.correo_enviado_el, reembolsada: f.reembolsada_el,
    afiliado: f.comision_id == null ? null : {
      enlace: f.enlace, estado: f.comision_estado, comision: Number(f.comision), moneda: f.comision_moneda,
    },
  }));
}

/** Precio internacional fijado por la dueña (o desactivarlo). */
export async function guardarPrecioUsd(db, actor, productoId, { usd, activo = true, nota: texto = null } = {}) {
  const id = String(productoId || '').trim();
  const esCurso = ID_CURSO.test(id);
  if (!esCurso && !getServerProduct(id)) throw notFound(`«${id}» no es un producto de la tienda.`);
  const valor = redondearUsd(Number(usd));
  if (!(valor >= 1 && valor <= 5000)) throw badRequest('El precio en dólares debe estar entre 1 y 5.000.', { field: 'usd' });
  const fila = await one(
    db,
    `INSERT INTO paypal_precios_usd (producto_id, usd, activo, nota, actualizado_por, actualizado_el)
     VALUES ($1, $2, $3, $4, $5, NOW())
     ON CONFLICT (producto_id) DO UPDATE SET usd = EXCLUDED.usd, activo = EXCLUDED.activo, nota = EXCLUDED.nota,
       actualizado_por = EXCLUDED.actualizado_por, actualizado_el = NOW()
     RETURNING producto_id, usd, activo, nota, actualizado_el`,
    [id, valor, activo !== false, texto ? String(texto).slice(0, 500) : null, actor?.id ?? null],
  );
  await audit(db, {
    actor, action: 'pago.paypal_precio', entityType: 'producto', entityId: null,
    summary: `Precio PayPal de ${id}: USD ${valor.toFixed(2)}${activo === false ? ' (desactivado)' : ''}`,
  });
  return { productoId: fila.producto_id, usd: Number(fila.usd), activo: fila.activo, nota: fila.nota, actualizado: fila.actualizado_el };
}

export async function listarPreciosUsd(db) {
  const filas = await many(db, 'SELECT producto_id, usd, activo, nota, actualizado_el FROM paypal_precios_usd ORDER BY producto_id');
  return filas.map((f) => ({ productoId: f.producto_id, usd: Number(f.usd), activo: f.activo, nota: f.nota, actualizado: f.actualizado_el }));
}

export { PREFIJO_CERTIFICADO };
