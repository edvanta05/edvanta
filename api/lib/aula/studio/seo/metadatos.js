/**
 * Títulos y descripciones para buscadores: qué se repite y qué falta.
 *
 * Es JavaScript puro: el navegador une lo de Studio (GET /seo/paginas) con
 * el catálogo del sitio, que la API no tiene, y lo analiza aquí mismo.
 */
import { MAX_DESCRIPCION, MAX_TITULO } from '../../../meta-seo.js';

export { MAX_DESCRIPCION, MAX_TITULO };

/** Dos títulos que solo difieren en la marca, la tilde o las mayúsculas son el mismo. */
export const normalizar = (t) => String(t || '').replace(/\s*[|·–-]\s*Edvanta.*$/i, '').normalize('NFD').replace(/[\u0300-\u036f]/g, '')
  .toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();

const agrupar = (paginas, campo) => {
  const m = new Map();
  for (const p of paginas) {
    const k = normalizar(p[campo]);
    if (!k) continue;
    if (!m.has(k)) m.set(k, []);
    m.get(k).push(p);
  }
  return [...m.values()].filter((g) => g.length > 1).map((g) => ({ texto: g[0][campo], paginas: g })).sort((a, b) => b.paginas.length - a.paginas.length);
};

/** Una sola fila por dirección: lo de Studio manda y completa con lo del sitio. */
export function unirPaginas(deStudio, delSitio) {
  const m = new Map(delSitio.map((p) => [p.ruta, { ...p, origen: 'sitio' }]));
  for (const p of deStudio) {
    const base = m.get(p.ruta);
    m.set(p.ruta, { ...base, ...p, origen: 'studio', titulo: p.titulo || base?.titulo || '', descripcion: p.descripcion || base?.descripcion || '' });
  }
  return [...m.values()];
}

/** paginas: [{ ruta, titulo, descripcion, indexar }]. Las que no se indexan no compiten. */
export function analizarMetadatos(paginas) {
  const p = paginas.filter((x) => x.indexar !== false);
  return {
    total: p.length,
    titulosRepetidos: agrupar(p, 'titulo'),
    descripcionesRepetidas: agrupar(p, 'descripcion'),
    sinTitulo: p.filter((x) => !String(x.titulo || '').trim()),
    sinDescripcion: p.filter((x) => !String(x.descripcion || '').trim()),
  };
}

/** Otras páginas con el mismo título o descripción que la que se edita. */
export function repetidasDe(paginas, { ruta, titulo, descripcion }) {
  const t = normalizar(titulo); const d = normalizar(descripcion);
  const otras = paginas.filter((p) => p.ruta !== ruta && p.indexar !== false);
  return {
    titulo: t ? otras.filter((p) => normalizar(p.titulo) === t) : [],
    descripcion: d ? otras.filter((p) => normalizar(p.descripcion) === d) : [],
  };
}
