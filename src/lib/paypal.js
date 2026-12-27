/**
 * ============================================================
 *  paypal.js — Pagar con PayPal (USD) desde el carrito
 *
 *  El servidor (api/routes/aula/paypal.js) decide todo lo que importa:
 *  el precio en dólares, la orden y si el pago quedó completo. Aquí solo:
 *
 *   · se pregunta si PayPal está activo y con qué client id (público);
 *   · se carga el SDK oficial de PayPal SOLO cuando la persona elige
 *     PayPal (nunca al abrir el sitio);
 *   · se crea la orden, se captura y se consulta su estado.
 *
 *  Las compras sin cuenta prueban que la orden es suya con una clave que
 *  el servidor entrega al crearla. Vive solo en esta pestaña
 *  (sessionStorage) y viaja en la cabecera X-Paypal-Clave: nunca en la
 *  dirección. El secreto de PayPal nunca llega al navegador.
 * ============================================================
 */
import { datosDeAfiliado } from './afiliado';
import { conSesion } from './misCursos';

const CLAVES = 'edv_paypal_v1';
const SDK = 'https://www.paypal.com/sdk/js';

/* ── Configuración ─────────────────────────────────────────── */

let config = null;

/**
 * { activo, clientId, ambiente } del servidor. Si el sitio se compiló con
 * VITE_PAYPAL_CLIENT_ID y no coincide con el del servidor (Sandbox y Live
 * mezclados), PayPal no se ofrece: así nunca se paga en un ambiente y se
 * confirma en el otro.
 */
export async function configPayPal({ fresco = false } = {}) {
  if (config && !fresco) return config;
  const res = await conSesion('/paypal/config');
  const d = res?.ok ? await res.json().catch(() => null) : null;
  if (!d?.activo || !d.clientId) {
    config = { activo: false };
    return config;
  }
  const delSitio = String(import.meta.env.VITE_PAYPAL_CLIENT_ID || '').trim();
  if (delSitio && delSitio !== d.clientId) {
    console.warn('[paypal] VITE_PAYPAL_CLIENT_ID no coincide con el client id del servidor: PayPal queda desactivado.');
    config = { activo: false, motivo: 'ambientes_mezclados' };
    return config;
  }
  config = { activo: true, clientId: d.clientId, ambiente: d.ambiente, moneda: d.moneda || 'USD', locale: d.locale || 'es_XC' };
  return config;
}

/** Solo para las pruebas. */
export const olvidarConfigPayPal = () => { config = null; sdk = null; };

/* ── SDK oficial ───────────────────────────────────────────── */

let sdk = null;

/** Dirección del SDK: USD, captura inmediata, botones, español. */
export function direccionDelSdk({ clientId, locale = 'es_XC' }) {
  const q = new URLSearchParams({
    'client-id': clientId, currency: 'USD', intent: 'capture', components: 'buttons', locale, commit: 'true',
  });
  return `${SDK}?${q.toString()}`;
}

/** Carga el SDK una vez y devuelve window.paypal. Falla si no carga en 15 s. */
export function cargarSdk({ clientId, locale }) {
  if (typeof window === 'undefined') return Promise.reject(new Error('sin navegador'));
  if (window.paypal?.Buttons) return Promise.resolve(window.paypal);
  if (sdk) return sdk;
  sdk = new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = direccionDelSdk({ clientId, locale });
    s.async = true;
    s.dataset.edvantaPaypal = '1';
    const t = setTimeout(() => { sdk = null; reject(new Error('El SDK de PayPal tardó demasiado')); }, 15000);
    s.onload = () => {
      clearTimeout(t);
      if (window.paypal?.Buttons) resolve(window.paypal);
      else { sdk = null; reject(new Error('El SDK de PayPal no se inició')); }
    };
    s.onerror = () => { clearTimeout(t); sdk = null; s.remove(); reject(new Error('No se pudo cargar el SDK de PayPal')); };
    document.head.appendChild(s);
  });
  return sdk;
}

/* ── Claves de las órdenes (solo esta pestaña) ─────────────── */

function claves() {
  try { return JSON.parse(window.sessionStorage.getItem(CLAVES) || '{}') || {}; } catch { return {}; }
}
export function guardarClave(ordenId, clave) {
  if (!ordenId || !clave) return;
  try {
    const todas = claves();
    todas[ordenId] = clave;
    // Solo las últimas cinco órdenes.
    const ultimas = Object.fromEntries(Object.entries(todas).slice(-5));
    window.sessionStorage.setItem(CLAVES, JSON.stringify(ultimas));
  } catch { /* sin almacenamiento: la cuenta del aula sirve igual */ }
}
export const claveDe = (ordenId) => claves()[ordenId] || null;

/** Un id nuevo por cada intento de pago: el doble clic reutiliza la misma orden. */
export function nuevoIntento() {
  const c = globalThis.crypto;
  if (c?.randomUUID) return c.randomUUID();
  return `i-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 12)}`;
}

/* ── Servidor ──────────────────────────────────────────────── */

const SIN_CONEXION = { ok: false, motivo: 'conexion', mensaje: 'No hay conexión con el servidor. Revisa tu internet e intenta de nuevo.' };

async function pedir(path, { method = 'GET', body, clave } = {}) {
  const res = await conSesion(path, {
    method,
    headers: { ...(body !== undefined ? { 'Content-Type': 'application/json' } : {}), ...(clave ? { 'X-Paypal-Clave': clave } : {}) },
    ...(body !== undefined ? { body: JSON.stringify(body) } : {}),
  });
  if (!res) return SIN_CONEXION;
  const datos = await res.json().catch(() => ({}));
  if (res.ok) return { ok: true, status: res.status, datos };
  return {
    ok: false,
    status: res.status,
    motivo: datos?.error?.code || 'error',
    mensaje: datos?.error?.message || 'No pudimos abrir el pago con PayPal. Intenta de nuevo en un momento.',
  };
}

const ids = (items) => items.map((i) => ({ id: i.id }));

/** Lo que se cobraría en dólares (precio, tasa y fuente), antes de abrir PayPal. */
export async function cotizarPayPal(items) {
  const r = await pedir('/paypal/cotizacion', { method: 'POST', body: { items: ids(items) } });
  return r.ok ? r.datos : null;
}

/** Crea (o reutiliza, si es el mismo intento) la orden. Guarda la clave. */
export async function crearOrdenPayPal({ items, correo, intento, aceptaTerminos = false, volverA = '/carrito/resultado' }) {
  const r = await pedir('/paypal/ordenes', {
    method: 'POST',
    body: { items: ids(items), correo: String(correo || '').trim() || undefined, intento, aceptaTerminos, volverA, ...datosDeAfiliado() },
  });
  if (r.ok) guardarClave(r.datos.ordenId, r.datos.clave);
  return r;
}

/** Captura la orden aprobada. El servidor verifica y entrega (una vez). */
export async function capturarOrdenPayPal(ordenId) {
  return pedir(`/paypal/ordenes/${encodeURIComponent(ordenId)}/capturar`, { method: 'POST', body: {}, clave: claveDe(ordenId) });
}

/** Estado de la orden, sin cobrar ni entregar nada nuevo. */
export async function consultarOrdenPayPal(ordenId) {
  return pedir(`/paypal/ordenes/${encodeURIComponent(ordenId)}`, { clave: claveDe(ordenId) });
}

/** Estado del servidor → estado de /carrito/resultado. */
export function estadoDeResultado(estado) {
  return {
    completada: 'aprobado',
    reembolso_parcial: 'aprobado',
    pendiente: 'pendiente',
    rechazada: 'rechazado',
    cancelada: 'cancelado',
    creada: 'cancelado',
    aprobada: 'por-confirmar',
    verificando: 'por-confirmar',
    error: 'por-confirmar',
    reembolsada: 'reembolsado',
    revertida: 'reembolsado',
  }[estado] || 'por-confirmar';
}

const espera = (ms) => new Promise((r) => setTimeout(r, ms));

/**
 * Al volver de PayPal: captura (o consulta) hasta tener una respuesta
 * firme. «verificando» y «aprobada» se reintentan unas veces: la captura
 * es idempotente y el servidor nunca cobra dos veces.
 */
export async function confirmarPayPal(ordenId, { intentos = 6, pausa = 4000 } = {}) {
  let ultimo = null;
  for (let i = 0; i < intentos; i += 1) {
    const r = i === 0 || ['verificando', 'aprobada'].includes(ultimo?.datos?.estado)
      ? await capturarOrdenPayPal(ordenId)
      : await consultarOrdenPayPal(ordenId);
    ultimo = r;
    if (!r.ok) {
      if (r.status === 404 || r.status === 400) return { estado: 'por-confirmar', mensaje: r.mensaje };
      if (r.status === 429) await espera(pausa * 3);
    } else if (!['verificando', 'aprobada'].includes(r.datos.estado)) {
      return { estado: estadoDeResultado(r.datos.estado), orden: r.datos };
    }
    if (i < intentos - 1) await espera(pausa);
  }
  return { estado: 'por-confirmar', orden: ultimo?.datos || null, mensaje: ultimo?.datos?.mensaje || ultimo?.mensaje || null };
}
