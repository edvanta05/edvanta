/** Todas las páginas del sitio y de Studio en una lista, y lo que un contenido dice y enlaza. */
import { unirPaginas } from '../../../api/lib/aula/studio/seo/metadatos.js';
import { recorrerTextos } from '../../../api/lib/estudio/rutas.js';
import { useAsync } from '../../aula/hooks';
import { apiUrl } from '../../config/api';
import { get } from '../api';
import { rutaDeCurso } from '../../lib/slug';
import { paginasDelSitio } from '../catalogo';

export const SITIO = 'https://edvanta.co';
export const todasLasPaginas = async () => {
  const [sitio, studio] = await Promise.all([paginasDelSitio(), get('/seo/paginas')]);
  return unirPaginas(studio.paginas, sitio);
};
/** Los cursos con ficha pública. Si el sitio no responde, la lista queda vacía y se escribe la dirección. */
export const cursosPublicos = async () => {
  try {
    const r = await fetch(apiUrl('/api/cursos-edvanta?limit=400'), { credentials: 'omit' });
    const { data } = r.ok ? await r.json() : {};
    return (data || []).map((c) => ({ etiqueta: c.title, destino: rutaDeCurso(c) })).filter((c) => c.destino !== '/cursos');
  } catch { return []; }
};
export const usePaginas = () => useAsync(todasLasPaginas, []);

export function textoYEnlaces(datos) {
  const partes = [];
  recorrerTextos(datos || {}, (t) => partes.push(t));
  const enlaces = [...JSON.stringify(datos || {}).matchAll(/(?:https:\/\/(?:www\.)?edvanta\.co)?\/[a-z0-9][a-z0-9/_-]*/gi)].map((m) => m[0]);
  return { texto: partes.join('\n'), enlaces };
}
/** Lo que ve un buscador si el campo de SEO está vacío. */
export function porDefecto(contenido) {
  const d = contenido.datos || {};
  if (contenido.formato === 'monografia') return { titulo: d.seo?.titulo || contenido.titulo, descripcion: d.seo?.descripcion || d.resumenCorto || d.resumen || '' };
  return { titulo: contenido.titulo, descripcion: d.resumen || '' };
}
