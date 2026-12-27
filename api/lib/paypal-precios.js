/**
 * ============================================================
 *  paypal-precios.js — Cuánto se cobra en dólares con PayPal
 *
 *  El precio comercial de Edvanta está en pesos colombianos y no cambia
 *  aquí. PayPal cobra en USD, así que cada producto lleva un precio en
 *  dólares que sale, en este orden, de:
 *
 *   1. paypal_precios_usd: el precio internacional que fija la dueña
 *      (panel del aula, /admin/paypal/precios). Empieza vacía.
 *   2. Todo lo demás, cursos incluidos: el precio en COP de esa persona
 *      (su nivel, su país y su plazo; lib/precio-certificado.js) dividido
 *      por la TRM vigente, la tasa oficial que certifica la
 *      Superintendencia Financiera de Colombia y publica datos.gov.co.
 *      Redondeo a dos decimales. (Hasta el 27-dic-2026 los cursos tenían
 *      un precio fijo de USD 15 / 50; con los precios por nivel, la TRM
 *      mantiene el mismo valor en pesos con cualquier medio de pago.)
 *
 *  Sin TRM vigente (la consulta falla o el dato está viejo) el producto
 *  no se ofrece con PayPal: nunca se inventa una tasa. Cada orden guarda
 *  la tasa, su fecha y de dónde salió cada precio.
 *
 *  PAYPAL_CONVERSION=apagada desactiva el paso 2 (solo los precios de la tabla).
 * ============================================================
 */
import { one } from './aula/db.js';
import { redondearUsd } from './paypal.js';

export const FUENTE_TRM = 'trm-superfinanciera';
export const URL_TRM = 'https://www.datos.gov.co/resource/32sa-8pi3.json?$order=vigenciadesde%20DESC&$limit=1';

const UNA_HORA = 60 * 60 * 1000;
const DIA = 24 * UNA_HORA;
// Un fin de semana largo deja la última TRM publicada con vigencia hasta el
// lunes; más de dos días de atraso es un dato viejo.
const TOLERANCIA_DIAS = 2;

let cache = null; // { trm, hasta }

/** Fecha de Bogotá (AAAA-MM-DD) de un instante. */
const diaBogota = (ms) => new Date(ms - 5 * UNA_HORA).toISOString().slice(0, 10);

/**
 * La TRM vigente: { valor, desde, hasta, fuente } o null si no hay una
 * confiable. `fetchFn` y `ahora` se reemplazan en las pruebas.
 */
export async function obtenerTrm({ fetchFn = globalThis.fetch, ahora = Date.now(), fresco = false } = {}) {
  if (!fresco && cache && cache.hasta > ahora) return cache.trm;
  let fila = null;
  try {
    const res = await fetchFn(URL_TRM, { headers: { Accept: 'application/json' }, signal: AbortSignal.timeout(6000) });
    if (res.ok) fila = (await res.json())?.[0] || null;
  } catch {
    fila = null;
  }
  const trm = trmValida(fila, ahora);
  if (trm) {
    cache = { trm, hasta: ahora + UNA_HORA };
    return trm;
  }
  // La anterior sirve mientras siga vigente; si no, no hay TRM.
  return cache?.trm && trmValida({ valor: cache.trm.valor, unidad: 'COP', vigenciadesde: cache.trm.desde, vigenciahasta: cache.trm.hasta }, ahora)
    ? cache.trm : null;
}

/** Revisa el dato de datos.gov.co. null si no sirve para cobrar. */
export function trmValida(fila, ahora = Date.now()) {
  const valor = Number(fila?.valor);
  if (!(valor >= 1000 && valor <= 20000)) return null;
  if (fila?.unidad && String(fila.unidad).toUpperCase() !== 'COP') return null;
  const desde = String(fila?.vigenciadesde || '').slice(0, 10);
  const hasta = String(fila?.vigenciahasta || fila?.vigenciadesde || '').slice(0, 10);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(desde) || !/^\d{4}-\d{2}-\d{2}$/.test(hasta)) return null;
  const hoy = diaBogota(ahora);
  if (desde > hoy) return null;
  const atraso = (Date.parse(`${hoy}T00:00:00Z`) - Date.parse(`${hasta}T00:00:00Z`)) / DIA;
  if (atraso > TOLERANCIA_DIAS) return null;
  return { valor, desde, hasta, fuente: FUENTE_TRM };
}

/** Solo para las pruebas. */
export const olvidarTrm = () => { cache = null; };

export const conversionActiva = (env = process.env) => String(env.PAYPAL_CONVERSION || '').trim().toLowerCase() !== 'apagada';

/** Precio fijado por la dueña para PayPal, o null. */
export async function precioUsdDefinido(db, productoId) {
  try {
    const fila = await one(db, 'SELECT usd FROM paypal_precios_usd WHERE producto_id = $1 AND activo', [String(productoId)]);
    return fila ? redondearUsd(fila.usd) : null;
  } catch {
    // Base sin la migración 292: se sigue con las demás reglas.
    return null;
  }
}

/**
 * Precio en USD de un producto. `item` = { id, cop, curso: boolean }.
 * Devuelve { usd, origen } o null si no se puede cobrar con PayPal.
 *   origen: 'precio-usd-definido' | 'trm'
 */
export async function precioEnDolares(db, item, { trm = null, env = process.env } = {}) {
  const definido = await precioUsdDefinido(db, item.id);
  if (definido > 0) return { usd: definido, origen: 'precio-usd-definido' };
  if (!conversionActiva(env) || !trm || !(Number(item.cop) > 0)) return null;
  const valor = redondearUsd(Number(item.cop) / trm.valor);
  return valor >= 1 ? { usd: valor, origen: 'trm' } : null;
}
