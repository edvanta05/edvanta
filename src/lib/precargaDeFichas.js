/**
 * ============================================================
 *  precargaDeFichas.js — La ficha de un curso, pedida antes del clic
 *
 *  Al entrar a una ficha desde el catálogo (sin recargar), la app hacía
 *  tres viajes uno tras otro: el código de la ruta (PaginaPublica), el de
 *  la ficha (FichaDeCurso y sus piezas) y, ya montada, los datos
 *  (/api/ficha/<ref>). En un celular lento eran ~3 s hasta ver el título.
 *
 *  Aquí se adelantan:
 *  · Al ver un enlace a una ficha, cuando la página ya pintó su contenido
 *    (App avisa con avisarRutaLista), 3 s después y con el navegador
 *    libre: el código, que es el mismo para todas. Antes de eso competía
 *    con la propia página: en /cursos, cuyo HTML ya trae enlaces a fichas,
 *    retrasaba ~0,7 s los datos del catálogo en un celular lento.
 *  · Al pasar el puntero, tocar o enfocar el enlace: el código y los datos
 *    de ese curso, a la vez. FichaDeCurso los toma de aquí (tomarFicha).
 *
 *  Nada de esto con «ahorro de datos» ni en redes 2G.
 * ============================================================
 */

import { apiUrl } from '../config/api';

/** /curso-de-… (la dirección pública de una ficha) → su referencia. */
export function refDeEnlace(a, origen = typeof location !== 'undefined' ? location.origin : '') {
  if (!a || !a.getAttribute || a.target === '_blank' || a.hasAttribute('download')) return null;
  const href = a.getAttribute('href') || '';
  let url;
  try { url = new URL(href, origen || 'https://edvanta.co'); } catch { return null; }
  if (origen && url.origin !== origen) return null;
  const m = /^\/(curso-[a-z0-9-]+)\/?$/i.exec(url.pathname);
  return m ? m[1].toLowerCase() : null;
}

/** Con «ahorro de datos» o en 2G no se pide nada por adelantado. */
export function puedePrecargar(nav = typeof navigator !== 'undefined' ? navigator : null) {
  const c = nav && nav.connection;
  return !(c && (c.saveData || /(^|-)2g$/.test(c.effectiveType || '')));
}

let codigo = null;
/** El código de la ruta y de la ficha (una sola vez por visita). */
export function precargarCodigoDeFicha() {
  if (!codigo) {
    codigo = Promise.all([import('../pages/PaginaPublica'), import('../pages/FichaDeCurso')])
      .catch(() => { codigo = null; });
  }
  return codigo;
}

/* ── Datos ─────────────────────────────────────────────────── */

// Lo pedido por adelantado vale un minuto y se usa una vez: la ficha que
// se abre después (o al volver) pide los datos de nuevo, como siempre.
const VIGENCIA_MS = 60_000;
const pedidas = new Map(); // ref → { promesa, desde, valor }

function pedir(ref) {
  return fetch(apiUrl(`/api/ficha/${encodeURIComponent(ref)}`))
    .then(async (r) => ({ ok: r.ok, j: await r.json().catch(() => null) }));
}

function vigente(ref, ahora = Date.now()) {
  const e = pedidas.get(ref);
  if (e && ahora - e.desde > VIGENCIA_MS) { pedidas.delete(ref); return null; }
  return e || null;
}

/** Pide los datos de la ficha y los guarda para cuando se abra. */
export function precargarFicha(ref) {
  const clave = String(ref || '').toLowerCase();
  if (!clave || vigente(clave)) return;
  const e = { desde: Date.now(), valor: null, promesa: null };
  e.promesa = pedir(clave).then(
    (v) => { e.valor = v; return v; },
    (err) => { if (pedidas.get(clave) === e) pedidas.delete(clave); throw err; },
  );
  e.promesa.catch(() => {});
  if (pedidas.size >= 12) pedidas.delete(pedidas.keys().next().value);
  pedidas.set(clave, e);
}

/**
 * La respuesta de /api/ficha/<ref>: la pedida por adelantado si sigue
 * vigente (y se gasta), o una nueva. Promesa de { ok, j }; falla solo si
 * no hubo red.
 */
export function tomarFicha(ref) {
  const clave = String(ref || '').toLowerCase();
  const e = vigente(clave);
  if (e) { pedidas.delete(clave); return e.promesa; }
  return pedir(clave);
}

/** Los datos ya llegados (sin gastarlos), para pintar la ficha de una vez. */
export function fichaYaPedida(ref) {
  const e = vigente(String(ref || '').toLowerCase());
  return e?.valor?.ok && e.valor.j?.ok ? e.valor.j : null;
}

/* ── En la página ──────────────────────────────────────────── */

/** El curso en vivo tiene dirección /curso-… pero no es una ficha. */
async function esFicha(ref) {
  try {
    const { PRODUCTOS } = await import('../data/edvanta/productos');
    return !PRODUCTOS.some((p) => p.to === `/${ref}`);
  } catch {
    return true;
  }
}

// La ruta ya pintó su contenido (no el HTML de respaldo): lo avisa App.
let rutaLista = false;
let alEstarLista = [];
export function avisarRutaLista() {
  if (rutaLista) return;
  rutaLista = true;
  const pendientes = alEstarLista;
  alEstarLista = [];
  pendientes.forEach((fn) => fn());
}
function cuandoLaRutaEsteLista(fn) {
  if (rutaLista) fn(); else alEstarLista.push(fn);
}

/** Lo que se pide al ver un enlace espera esto después de pintada la ruta. */
export const ESPERA_TRAS_PINTAR_MS = 3000;

function cuandoEsteLibre(fn) {
  if (typeof requestIdleCallback === 'function') requestIdleCallback(fn, { timeout: 3000 });
  else setTimeout(fn, 1500);
}

/**
 * Escucha la intención (puntero, toque, foco) en todo el documento y, ya
 * cargada la página, mira si hay enlaces a fichas a la vista.
 */
export function instalarPrecargaDeFichas(doc = typeof document !== 'undefined' ? document : null) {
  if (!doc || !puedePrecargar()) return () => {};

  const alIntentar = (ev) => {
    const a = ev.target && ev.target.closest ? ev.target.closest('a[href]') : null;
    const ref = refDeEnlace(a);
    if (!ref) return;
    precargarCodigoDeFicha();
    esFicha(ref).then((si) => { if (si) precargarFicha(ref); });
  };
  const opciones = { passive: true, capture: true };
  for (const tipo of ['pointerover', 'touchstart', 'focusin']) doc.addEventListener(tipo, alIntentar, opciones);

  let io = null;
  let mo = null;
  let pendiente = 0;
  const vistos = new WeakSet();
  const terminar = () => { io?.disconnect(); mo?.disconnect(); io = null; mo = null; clearTimeout(pendiente); };
  const buscar = () => {
    pendiente = 0;
    if (!io) return;
    for (const a of doc.querySelectorAll('a[href*="/curso-"]')) {
      if (!vistos.has(a) && refDeEnlace(a)) { vistos.add(a); io.observe(a); }
    }
  };
  const empezar = () => {
    if (typeof IntersectionObserver !== 'function') return;
    io = new IntersectionObserver((entradas) => {
      if (!entradas.some((e) => e.isIntersecting)) return;
      terminar();
      cuandoEsteLibre(precargarCodigoDeFicha);
    });
    buscar();
    if (typeof MutationObserver === 'function' && io) {
      mo = new MutationObserver(() => { if (!pendiente) pendiente = setTimeout(buscar, 400); });
      mo.observe(doc.body || doc.documentElement, { childList: true, subtree: true });
    }
  };
  // Después de la carga y de que la ruta pinte lo suyo (sus datos incluidos,
  // con margen), para no competir con lo que la página necesita.
  const despues = () => cuandoLaRutaEsteLista(() => setTimeout(() => cuandoEsteLibre(empezar), ESPERA_TRAS_PINTAR_MS));
  if (doc.readyState === 'complete') despues();
  else (doc.defaultView || window).addEventListener('load', despues, { once: true });

  return () => {
    for (const tipo of ['pointerover', 'touchstart', 'focusin']) doc.removeEventListener(tipo, alIntentar, opciones);
    terminar();
  };
}
