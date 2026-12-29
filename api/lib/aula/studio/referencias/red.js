/**
 * Peticiones a las bases bibliográficas: tiempo límite, tamaño máximo y
 * pocos reintentos con espera. No envía correos ni datos de nadie; el
 * cliente se identifica solo como EdvantaStudio/1.0.
 */
import { AulaError } from '../../http.js';
import { AGENTE_HTTP, leerCuerpo } from './enlaces.js';

const MAX_BYTES = 6_000_000;
const dormir = (ms) => new Promise((r) => setTimeout(r, ms));

// Las bases públicas piden pocas consultas por segundo: se hacen en fila.
const PAUSA_MS = 350;
const turno = new Map();
async function esperarTurno(nombre, fetch) {
  if (fetch !== globalThis.fetch) return; // pruebas
  const cuando = Math.max(Date.now(), (turno.get(nombre) || 0) + PAUSA_MS);
  turno.set(nombre, cuando);
  if (cuando > Date.now()) await dormir(cuando - Date.now());
}

/** La base externa no respondió: no dice nada sobre la referencia. */
export class FuenteNoDisponible extends AulaError {
  constructor(nombre, detalle) { super(503, 'fuente_no_disponible', `${nombre} no respondió. ${detalle || 'Intenta de nuevo en un momento.'}`); }
}

/**
 * JSON de una dirección fija de `nombre`. Devuelve null si no existe (404).
 * Reintenta solo lo pasajero (429, 5xx, red), respetando Retry-After corto.
 */
export async function pedirJson(nombre, url, { fetch = globalThis.fetch, ms = 15_000, intentos = 3, esperaMs = 700, max = MAX_BYTES } = {}) {
  let ultimo = {};
  for (let i = 0; i < intentos; i += 1) {
    if (i) await dormir(Math.max(esperaMs * 2 ** (i - 1), ultimo.espera || 0));
    ultimo = {};
    await esperarTurno(nombre, fetch);
    let res;
    try {
      res = await fetch(url, { headers: { 'User-Agent': AGENTE_HTTP, Accept: 'application/json' }, signal: AbortSignal.timeout(ms) });
    } catch { continue; }
    if (res.status === 404) { await res.body?.cancel?.().catch(() => {}); return null; }
    if (res.status === 429 || res.status >= 500) {
      const s = Number(res.headers.get('retry-after'));
      await res.body?.cancel?.().catch(() => {});
      if (s > 10) throw new FuenteNoDisponible(nombre, 'Pide esperar antes de otra consulta.');
      ultimo = { espera: Number.isFinite(s) ? s * 1000 : 0 };
      continue;
    }
    if (!res.ok) { await res.body?.cancel?.().catch(() => {}); throw new FuenteNoDisponible(nombre, `Rechazó la consulta (${res.status}).`); }
    try { return JSON.parse(await leerCuerpo(res, max, { estricto: true })); } catch (e) {
      throw new FuenteNoDisponible(nombre, e.code === 'MUY_GRANDE' ? 'La respuesta es demasiado grande.' : 'La respuesta no se pudo leer.');
    }
  }
  throw new FuenteNoDisponible(nombre);
}
