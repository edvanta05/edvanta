/**
 * ============================================================
 *  config/api.js — Endpoint base del backend
 *
 *  En desarrollo (Vite local) → '/api'  (proxy del dev server
 *                                  o fallback a localhost)
 *  En producción (build de Coolify) → process.env.VITE_API_URL
 *
 *  VITE_API_URL se puede setear en build-time desde Coolify.
 *  Recomendado en produccion actual: dejarlo vacio para usar
 *  rutas relativas /api/* servidas por nginx en edvanta.co.
 *
 *  En Coolify puedes dejarlo vacío si vas a usar un proxy
 *  reverso (Traefik) que enrute /api/* al contenedor backend.
 *  En ese caso, devolvemos '/api' y todo queda relativo.
 * ============================================================
 */
const RAW = (import.meta.env.VITE_API_URL || '').trim();

export const API_BASE = RAW
  ? RAW.replace(/\/+$/, '')              // sin slash final
  : (import.meta.env.DEV ? '/api' : ''); // dev: relativo al proxy; prod sin var: relativo al mismo host

export function apiUrl(path) {
  const p = path.startsWith('/') ? path : `/${path}`;
  if (API_BASE && (p === API_BASE || p.startsWith(`${API_BASE}/`))) return p;
  return API_BASE ? `${API_BASE}${p}` : p;
}

/* ── Adaptador de fetch ───────────────────────────────────────
 *  Cuando la API vive en otro origen (VITE_API_URL absoluta, p. ej.
 *  https://api.edvanta.co) las llamadas a '/api/...' ya no pueden ir al
 *  host de la página. Este adaptador las reescribe hacia la API y, para esas
 *  peticiones, envía las cookies de sesión (credentials: 'include') salvo que
 *  quien llama pida 'omit'. Sin base absoluta (dev, mismo origen) no
 *  hace nada: devuelve el fetch original.
 * ============================================================ */
const ES_ABSOLUTA = /^https?:\/\//i;

export function crearFetchDeApi(fetchOriginal, base = API_BASE, origenActual = '') {
  const raiz = String(base || '').trim().replace(/\/+$/, '');
  if (!ES_ABSOLUTA.test(raiz)) return fetchOriginal;

  const urlDe = (entrada) => {
    if (typeof entrada === 'string') return entrada;
    if (typeof URL !== 'undefined' && entrada instanceof URL) return entrada.href;
    return entrada && typeof entrada.url === 'string' ? entrada.url : null;
  };

  // Devuelve la URL ya apuntando a la API, o null si no es una llamada a /api/.
  const reescribir = (url) => {
    if (url === null) return null;
    if (url.startsWith(`${raiz}/`) || url === raiz) return url;
    if (url.startsWith('/api/') && !url.startsWith('//')) return `${raiz}${url}`;
    if (origenActual && url.startsWith(`${origenActual}/api/`)) return `${raiz}${url.slice(origenActual.length)}`;
    return null;
  };

  // La sesión del aula es una cookie de api.edvanta.co. Con la API en otro
  // origen, 'same-origin' no la manda y la API contesta 401 (pasó el 16-dic:
  // el aula pedía con 'same-origin', de cuando web y API compartían dominio).
  // En este código 'same-origin' siempre quiso decir "con la sesión": se
  // envía como 'include'. Solo 'omit' se respeta tal cual.
  const credencialesPara = (pedidas) => (pedidas === 'omit' ? 'omit' : 'include');

  const adaptado = function fetchDeApi(entrada, init) {
    const url = urlDe(entrada);
    const destino = reescribir(url);
    if (destino === null) return fetchOriginal(entrada, init);

    const opciones = { ...(init || {}), credentials: credencialesPara(init?.credentials) };
    if (typeof entrada === 'string' || (typeof URL !== 'undefined' && entrada instanceof URL)) {
      return fetchOriginal(destino, opciones);
    }
    // Request: se reconstruye con la nueva URL conservando método, headers, body y signal.
    // Lo que traiga la Request se pisa: vale init.credentials, con la misma regla.
    const credentials = credencialesPara(init?.credentials);
    // (se copian los campos a mano: pasar la Request como init no conserva el método en todos los entornos)
    const sinCuerpo = entrada.method === 'GET' || entrada.method === 'HEAD';
    const peticion = new Request(destino, {
      method: entrada.method,
      headers: entrada.headers,
      body: sinCuerpo ? undefined : entrada.body,
      duplex: 'half',
      signal: entrada.signal,
      redirect: entrada.redirect,
      cache: entrada.cache,
      integrity: entrada.integrity,
      keepalive: entrada.keepalive,
      referrerPolicy: entrada.referrerPolicy,
    });
    return fetchOriginal(peticion, { ...(init || {}), credentials });
  };
  adaptado.__fetchDeApi = true;
  return adaptado;
}

/** Envuelve globalThis.fetch una sola vez (idempotente). */
export function instalarFetchDeApi() {
  if (typeof globalThis === 'undefined' || typeof globalThis.fetch !== 'function') return;
  if (globalThis.fetch.__fetchDeApi) return;
  const origen = typeof window !== 'undefined' && window.location ? window.location.origin : '';
  const nuevo = crearFetchDeApi(globalThis.fetch.bind(globalThis), API_BASE, origen);
  if (nuevo !== globalThis.fetch) globalThis.fetch = nuevo;
}
