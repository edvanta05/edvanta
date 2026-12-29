/**
 * ============================================================
 *  analitica.js — Rastreador propio del sitio (docs/ANALITICA.md)
 *
 *  Mide lo que pasa en edvanta.co y en el aula: páginas vistas, tiempo de
 *  lectura, clics a otros sitios, descargas y los eventos que ya manda el
 *  sitio con trackEvent (edvanta:analytics) y trackLeadEvent. Lo envía por
 *  tandas a POST /api/aula/analitica/eventos (api/lib/aula/analitica.js).
 *
 *  PRIVACIDAD
 *    · Sin permiso (sin «Aceptar» en el aviso): la visita se cuenta con un
 *      identificador de pestaña (sessionStorage, se borra al cerrarla). No
 *      hay identificador persistente ni se manda el correo.
 *    · Con permiso: un identificador al azar en este navegador, y el correo
 *      que la persona dejó en un formulario (leadIdentity.js). Si entra a
 *      su cuenta, el servidor usa la cuenta.
 *    · Nunca lee lo que se escribe en los formularios.
 *    · No mide administración ni docencia, ni corre en pruebas o en
 *      navegadores automatizados.
 * ============================================================
 */
import { apiUrl } from '../config/api';
import { getLeadEmail } from './leadIdentity';

const CONSENTIMIENTO = 'edvanta_analytics_consent';
const VISITANTE = 'edv_visitante_v1';
const SESION = 'edv_sesion_v1';
const INACTIVIDAD_MS = 30 * 60 * 1000;
const CADA_MS = 5000;
const MAX_TANDA = 25;
const EXCLUIDAS = ['/admin', '/admin-paneles', '/aula/admin', '/campus/admin', '/aula/docente'];
const DESCARGA = /\.(pdf|docx?|xlsx?|pptx?|zip|csv|epub)(\?|#|$)/i;
const CLIC_PAGADO = ['gclid', 'gbraid', 'wbraid', 'fbclid', 'msclkid', 'ttclid', 'li_fat_id'];

const estado = {
  iniciado: false,
  activo: false,
  cola: [],
  temporizador: null,
  primeraCarga: true,
  pagina: null, // { ruta, visibleDesde, acumulado, scroll }
  pendiente: null, // página por registrar cuando llegue su título
};

const ahora = () => Date.now();
const excluida = (ruta) => EXCLUIDAS.some((p) => ruta === p || ruta.startsWith(`${p}/`));

function nuevoId() {
  if (window.crypto?.randomUUID) return window.crypto.randomUUID();
  const b = window.crypto.getRandomValues(new Uint8Array(16));
  b[6] = (b[6] & 0x0f) | 0x40; b[8] = (b[8] & 0x3f) | 0x80;
  const h = [...b].map((x) => x.toString(16).padStart(2, '0')).join('');
  return `${h.slice(0, 8)}-${h.slice(8, 12)}-${h.slice(12, 16)}-${h.slice(16, 20)}-${h.slice(20)}`;
}

function leer(almacen, clave) {
  try { return JSON.parse(almacen.getItem(clave) || 'null'); } catch { return null; }
}
function escribir(almacen, clave, valor) {
  try {
    if (valor === null) almacen.removeItem(clave);
    else almacen.setItem(clave, JSON.stringify(valor));
  } catch { /* sin almacenamiento: la visita se cuenta igual */ }
}

/** ¿La persona aceptó la analítica en el aviso? */
export function hayPermiso() {
  try { return window.localStorage.getItem(CONSENTIMIENTO) === 'granted'; } catch { return false; }
}

function visitante(permiso) {
  if (!permiso) return null;
  let v = leer(window.localStorage, VISITANTE);
  if (!v?.id) {
    v = { id: nuevoId(), el: ahora() };
    escribir(window.localStorage, VISITANTE, v);
  }
  return v.id;
}

/** De dónde llegó la visita: página anterior y parámetros de campaña. */
function origenDe({ conReferente }) {
  const q = new URLSearchParams(window.location.search);
  const o = {};
  for (const k of ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term']) {
    const v = q.get(k);
    if (v) o[k] = v.slice(0, 160);
  }
  if (CLIC_PAGADO.some((k) => q.has(k))) o.pagado = true;
  if (/^[a-z0-9]{6,16}$/i.test(q.get('ref') || '')) o.afiliado = true;
  if (conReferente && document.referrer) o.ref = document.referrer.slice(0, 500);
  return o;
}

/**
 * La visita en curso. Con permiso vive en localStorage (la comparten las
 * pestañas); sin permiso, en sessionStorage (muere con la pestaña). Una
 * visita termina tras 30 minutos sin actividad o si cambia el permiso.
 */
function sesion(permiso) {
  const almacen = permiso ? window.localStorage : window.sessionStorage;
  const otro = permiso ? window.sessionStorage : window.localStorage;
  let s = leer(almacen, SESION);
  const t = ahora();
  if (!s?.id || t - s.ultimo > INACTIVIDAD_MS || s.permiso !== permiso) {
    s = { id: nuevoId(), inicio: t, permiso, origen: origenDe({ conReferente: estado.primeraCarga }) };
    escribir(otro, SESION, null);
  }
  s.ultimo = t;
  escribir(almacen, SESION, s);
  estado.primeraCarga = false;
  return s;
}

function contexto() {
  let zona = '';
  try { zona = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch { /* sin Intl */ }
  return { zona, idioma: (navigator.language || '').slice(0, 20) };
}

function enviar({ alSalir = false } = {}) {
  if (estado.temporizador) { clearTimeout(estado.temporizador); estado.temporizador = null; }
  if (!estado.cola.length) return;
  const permiso = hayPermiso();
  const s = sesion(permiso);
  const eventos = estado.cola.splice(0, MAX_TANDA);
  const correo = permiso ? getLeadEmail() : '';
  const cuerpo = JSON.stringify({
    s: s.id,
    v: visitante(permiso),
    p: permiso,
    o: s.origen || {},
    c: contexto(),
    ...(correo ? { id: { correo } } : {}),
    e: eventos,
  });
  const url = apiUrl('/api/aula/analitica/eventos');
  try {
    if (alSalir && navigator.sendBeacon) {
      navigator.sendBeacon(url, new Blob([cuerpo], { type: 'text/plain;charset=UTF-8' }));
    } else {
      fetch(url, { method: 'POST', body: cuerpo, keepalive: true, credentials: 'include', headers: { 'Content-Type': 'text/plain;charset=UTF-8' } })
        .catch(() => {});
    }
  } catch { /* la medición nunca interrumpe la navegación */ }
  if (estado.cola.length) enviar({ alSalir });
}

function programar() {
  if (estado.cola.length >= MAX_TANDA) return enviar();
  if (!estado.temporizador) estado.temporizador = setTimeout(() => enviar(), CADA_MS);
  return undefined;
}

function encolar(evento) {
  if (!estado.activo) return;
  const ruta = evento.r || window.location.pathname;
  if (excluida(ruta)) return;
  estado.cola.push({ ...evento, r: ruta, ts: ahora() });
  programar();
}

const nombre = (n) => String(n || '').toLowerCase().replace(/[^a-z0-9_.:-]+/g, '_').replace(/^_+|_+$/g, '').slice(0, 60);

/** Un evento con nombre propio (también lo usan trackEvent y trackLeadEvent). */
export function registrarEvento(tipo, datos = {}) {
  const t = nombre(tipo);
  if (!t || t === 'pagina' || t === 'lectura') return;
  encolar({ t, d: datos && typeof datos === 'object' ? datos : {} });
}

// ── Lectura de la página: tiempo visible y hasta dónde bajó ──

function cerrarLectura() {
  const p = estado.pagina;
  if (!p) return;
  const visible = p.visibleDesde ? ahora() - p.visibleDesde : 0;
  const segundos = Math.round((p.acumulado + visible) / 1000);
  estado.pagina = null;
  if (segundos >= 1 || p.scroll > 0) encolar({ t: 'lectura', r: p.ruta, s: Math.min(segundos, 3600), d: { scroll: p.scroll } });
}

function medirScroll() {
  const p = estado.pagina;
  if (!p) return;
  const alto = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
  const pct = Math.min(100, Math.round(((window.scrollY || 0) / alto) * 100));
  // Por tramos de 25 %: no hace falta más detalle.
  const tramo = Math.floor(pct / 25) * 25;
  if (tramo > p.scroll) p.scroll = tramo;
}

function registrarPendiente() {
  const p = estado.pendiente;
  if (!p) return;
  clearTimeout(p.temporizador);
  estado.pendiente = null;
  encolar({ t: 'pagina', r: p.ruta, ti: (document.title || '').slice(0, 200) });
  estado.pagina = { ruta: p.ruta, visibleDesde: document.visibilityState === 'visible' ? ahora() : null, acumulado: 0, scroll: 0 };
}

/**
 * Una página vista. Espera un momento a que la página escriba su título;
 * si la persona sigue de largo antes, se registra igual.
 */
export function registrarPagina(ruta = window.location.pathname) {
  if (!estado.activo) return;
  if (estado.pendiente?.ruta === ruta || (estado.pagina?.ruta === ruta && !estado.pendiente)) return;
  registrarPendiente();
  cerrarLectura();
  if (excluida(ruta)) return;
  estado.pendiente = { ruta, temporizador: setTimeout(registrarPendiente, 900) };
}

// ── Clics que dicen algo: salir a otro sitio, descargar, escribir ──

function alHacerClic(e) {
  const el = e.target?.closest?.('a[href], [data-analitica]');
  if (!el) return;
  const texto = (el.getAttribute('aria-label') || el.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 60);
  const marcado = el.getAttribute('data-analitica');
  if (marcado) {
    registrarEvento('clic', { id: marcado.slice(0, 60), texto });
    return;
  }
  const href = el.getAttribute('href') || '';
  if (/^mailto:/i.test(href)) return registrarEvento('correo_click', { texto });
  if (/^tel:/i.test(href)) return registrarEvento('llamada_click', { texto });
  let url;
  try { url = new URL(href, window.location.href); } catch { return undefined; }
  if (DESCARGA.test(url.pathname)) {
    return registrarEvento('descarga', { archivo: url.pathname.split('/').pop().slice(0, 80), destino: url.host === window.location.host ? url.pathname : url.host });
  }
  if (url.host && url.host !== window.location.host && !/(^|\.)edvanta\.co$/.test(url.hostname)) {
    return registrarEvento('clic_externo', { destino: url.hostname.replace(/^www\./, ''), texto });
  }
  return undefined;
}

// ── Arranque ─────────────────────────────────────────────────

function automatizado() {
  try {
    return navigator.webdriver === true || /HeadlessChrome|Lighthouse|Prerender/i.test(navigator.userAgent || '');
  } catch { return true; }
}

/**
 * Se llama una vez (componente RastreadorAnalitica). No hace nada en
 * pruebas, en desarrollo ni en navegadores automatizados.
 */
export function iniciarAnalitica({ forzar = false } = {}) {
  if (estado.iniciado || typeof window === 'undefined') return;
  estado.iniciado = true;
  if (!forzar && (import.meta.env.MODE === 'test' || import.meta.env.DEV || automatizado())) return;
  estado.activo = true;

  window.addEventListener('edvanta:analytics', (e) => {
    const { event, page_path: _ruta, ...datos } = e.detail || {};
    registrarEvento(event, datos);
  });
  // Cambió el permiso: visita nueva, y el identificador se crea o se borra.
  window.addEventListener('edvanta:consentimiento', () => {
    enviar();
    if (!hayPermiso()) escribir(window.localStorage, VISITANTE, null);
    escribir(window.localStorage, SESION, null);
    escribir(window.sessionStorage, SESION, null);
  });
  // Dejó su correo en un formulario: se manda pronto para unirlo.
  window.addEventListener('edvanta:identidad', () => { if (hayPermiso()) registrarEvento('identificado', {}); });
  document.addEventListener('click', alHacerClic, { capture: true, passive: true });
  let enCola = false;
  window.addEventListener('scroll', () => {
    if (enCola) return;
    enCola = true;
    window.requestAnimationFrame(() => { enCola = false; medirScroll(); });
  }, { passive: true });
  document.addEventListener('visibilitychange', () => {
    const p = estado.pagina;
    if (document.visibilityState === 'hidden') {
      if (p?.visibleDesde) { p.acumulado += ahora() - p.visibleDesde; p.visibleDesde = null; }
      registrarPendiente();
      // Se manda lo leído hasta ahora: puede que no vuelva.
      if (p) {
        cerrarLectura();
        estado.pagina = { ...p, acumulado: 0, visibleDesde: null };
      }
      enviar({ alSalir: true });
    } else if (p && !p.visibleDesde) {
      p.visibleDesde = ahora();
    }
  });
  window.addEventListener('pagehide', () => { registrarPendiente(); cerrarLectura(); enviar({ alSalir: true }); });
}

/** Solo para pruebas: estado interno y reinicio. */
export const __analitica = {
  estado,
  reiniciar() {
    estado.iniciado = false; estado.activo = false; estado.cola = []; estado.pagina = null; estado.pendiente = null; estado.primeraCarga = true;
    if (estado.temporizador) clearTimeout(estado.temporizador);
    estado.temporizador = null;
  },
  enviar,
};
