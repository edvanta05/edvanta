/**
 * ============================================================
 *  contenido-catalogo.mjs — /cursos con la lista de todas sus fichas
 *
 *  Auditoría del sitio (12-dic-2026): el HTML de /cursos, el catálogo,
 *  no enlazaba ninguna ficha. La lista llegaba solo por la API
 *  (/api/courses), que robots.txt bloqueaba hasta el 11-dic: Google veía
 *  el catálogo vacío y 33 fichas no tenían ningún enlace interno.
 *
 *  La fuente es /sitemap-cursos.xml (las fichas indexables, sin clases);
 *  los títulos y categorías salen de /api/courses y /api/cursos-edvanta,
 *  y los que falten, de /api/ficha/<slug>. Si algo no responde, /cursos
 *  queda como antes y la compilación sigue.
 * ============================================================
 */

const esc = (t) => String(t ?? '')
  .replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');

/** Lee las fichas del sitemap y les pone título y categoría. */
export async function cargarCatalogoDeCursos(sitio, { timeoutMs = 8000, fetcher = globalThis.fetch, api = sitio } = {}) {
  // Lo que empieza por /api/ sale de la API (otro origen); el resto, del sitio.
  // El sitemap de fichas también lo arma la API: la web estática no lo tiene.
  const pedir = async (ruta, tipo = 'json') => {
    try {
      const r = await fetcher(`${ruta.startsWith('/api/') ? api : sitio}${ruta}`, { signal: AbortSignal.timeout(timeoutMs), headers: { 'User-Agent': 'edvanta-prerender' } });
      if (!r.ok) return null;
      return tipo === 'json' ? await r.json() : await r.text();
    } catch {
      return null;
    }
  };
  const xml = await pedir('/api/sitemap-cursos.xml', 'text');
  if (!xml) return [];
  const fichas = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)]
    .map((m) => m[1].replace(sitio, ''))
    .filter((u) => /^\/curso-[a-z0-9-]+$/.test(u));
  if (!fichas.length) return [];

  const datos = new Map();
  for (let pagina = 1; pagina <= 10; pagina += 1) {
    const j = await pedir(`/api/courses?limit=100&page=${pagina}`);
    for (const c of j?.data || []) if (c?.url) datos.set(c.url, { titulo: c.title, categoria: c.category });
    if (!j || pagina >= (j.pagination?.totalPages || 1)) break;
  }
  for (const c of (await pedir('/api/cursos-edvanta'))?.data || []) {
    if (c?.to) datos.set(c.to, { titulo: c.title, categoria: c.category || c.area });
  }
  for (const url of fichas.filter((u) => !datos.get(u)?.titulo)) {
    const j = await pedir(`/api/ficha${url}`);
    const d = j?.data;
    if (d?.titulo) datos.set(url, { titulo: d.titulo, categoria: d.categoria || d.escuela?.nombre });
  }
  return fichas
    .map((url) => ({ url, titulo: datos.get(url)?.titulo, categoria: datos.get(url)?.categoria || 'Otros cursos' }))
    .filter((c) => c.titulo);
}

/** El catálogo agrupado por categoría, en orden alfabético. */
export function contenidoCatalogo(cursos = []) {
  const validos = cursos.filter((c) => c?.url && c?.titulo);
  if (!validos.length) return '';
  const grupos = new Map();
  for (const c of validos) {
    if (!grupos.has(c.categoria)) grupos.set(c.categoria, []);
    grupos.get(c.categoria).push(c);
  }
  const orden = [...grupos.keys()].sort((a, b) => (a === 'Otros cursos') - (b === 'Otros cursos') || a.localeCompare(b, 'es'));
  return `<section><h2>Todos los cursos (${validos.length})</h2>${orden.map((cat) => {
    const lista = grupos.get(cat).sort((a, b) => a.titulo.localeCompare(b.titulo, 'es'));
    return `<h3>${esc(cat)}</h3><ul>${lista.map((c) => `<li><a href="${esc(c.url)}">${esc(c.titulo)}</a></li>`).join('')}</ul>`;
  }).join('')}</section>`;
}
