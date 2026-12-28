/**
 * Dónde vive Edvanta Docs (docs/docs-edvanta/CONTRATO.md, punto 1).
 *
 * En producción tiene su propio subdominio, docs.edvanta.co, y se monta en
 * la raíz. En cualquier otro host (desarrollo, vistas previas, edvanta.co)
 * la misma aplicación vive en /docs. Los enlaces internos se arman siempre
 * con `ruta()`: así funcionan igual en los dos lugares.
 */

const HOST_DOCS = /^docs\./i;

/** ¿La página se abrió en el subdominio de Docs (docs.edvanta.co, docs.localhost…)? */
export function esHostDeDocs(hostname = typeof window !== 'undefined' ? window.location.hostname : '') {
  return HOST_DOCS.test(String(hostname || ''));
}

/** Prefijo de las rutas de Docs: '' en el subdominio, '/docs' en el sitio. */
export const DOCS_BASE = esHostDeDocs() ? '' : '/docs';

/** Ruta interna de Docs: ruta('/cursos/3') → '/cursos/3' o '/docs/cursos/3'. */
export function ruta(path = '/', base = DOCS_BASE) {
  const p = !path || path === '/' ? '' : (path.startsWith('/') ? path : `/${path}`);
  return `${base}${p}` || '/';
}

/** Dirección pública de Docs, para enlaces que salen del sitio (correos, avisos). */
export const DOCS_URL = String(import.meta.env?.VITE_DOCS_URL || 'https://docs.edvanta.co').replace(/\/+$/, '');

/** ¿Esta ruta del sitio es de Docs? (para montar la aplicación en /docs/*). */
export function esRutaDeDocs(pathname = '') {
  return pathname === '/docs' || pathname.startsWith('/docs/');
}
