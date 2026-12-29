/** Crossref: el registro de los DOI, con sus avisos de retractación. */
import { ficha, iniciales, leerDoi, o, plano, sinPunto } from './normalizar.js';
import { pedirJson } from './red.js';

const NOMBRE = 'Crossref';
// Los que admite `select` en la búsqueda; la ficha completa (con avisos de retractación) se pide al importar.
const CAMPOS = 'DOI,type,title,author,issued,published-print,container-title,short-container-title,volume,issue,page,article-number,publisher,publisher-location,ISBN,URL,abstract,license,update-to';
const TIPOS = {
  'journal-article': 'articulo', 'proceedings-article': 'articulo', 'posted-content': 'articulo', 'peer-review': 'articulo',
  book: 'libro', monograph: 'libro', 'edited-book': 'libro', 'reference-book': 'libro', 'book-chapter': 'capitulo', 'reference-entry': 'capitulo', 'book-section': 'capitulo',
  report: 'informe', 'report-component': 'informe', standard: 'norma',
};
const RETIRADA = new Set(['retraction', 'withdrawal', 'removal']);
const MESES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export function deTrabajo(m) {
  if (!m?.DOI || !m.title?.[0]) return null;
  const f = (m['published-print'] || m.published || m.issued)?.['date-parts']?.[0] || [];
  const tipo = TIPOS[m.type] || (m['container-title']?.[0] ? 'articulo' : 'informe');
  const cambios = m['updated-by'] || [];
  const avisos = [];
  if ((m['update-to'] || []).some((u) => RETIRADA.has(u.type))) avisos.push('Es el aviso de una retractación, no un estudio.');
  if (cambios.some((u) => /correction|corrigendum|erratum/.test(u.type))) avisos.push('Tiene una corrección publicada.');
  if (cambios.some((u) => u.type === 'expression_of_concern')) avisos.push('Tiene una expresión de preocupación publicada.');
  if (cambios.some((u) => u.type === 'partial_retraction')) avisos.push('Tiene una retractación parcial.');
  if (m.type === 'posted-content') avisos.push('Es una preimpresión: no ha pasado por revisión de pares.');
  const titulo = sinPunto(m.title[0]);
  const lic = (m.license || []).map((l) => l.URL).find((u) => /creativecommons\.org/i.test(u || ''));
  return ficha({
    tipo, titulo: titulo.replace(/^(RETRACTED|WITHDRAWN)( ARTICLE)?:?\s+/, ''),
    autores: (m.author || []).map((a) => (a.family ? { apellido: plano(a.family, 160), iniciales: iniciales(a.given) } : { grupo: plano(a.name, 200) })).filter((a) => a.apellido || a.grupo),
    anio: f[0] || null, fecha_publicacion: tipo === 'articulo' && f[0] ? [f[0], MESES[f[1] - 1], f[2]].filter(Boolean).join(' ') : o(f[0] ? String(f[0]) : ''),
    revista: o(plano((tipo === 'articulo' && m['short-container-title']?.[0]) || m['container-title']?.[0], 300)) || (m.type === 'posted-content' ? `${plano(m.institution?.[0]?.name || m.publisher, 160)} [Preprint]` : null),
    volumen: o(m.volume), numero: o(m.issue), paginas: o(m.page || m['article-number']),
    editorial: tipo === 'articulo' ? null : o(plano(m.publisher, 200)), ciudad: tipo === 'articulo' ? null : o(plano(m['publisher-location'], 120)),
    edicion: m['edition-number'] ? `${m['edition-number']}.ª ed` : null, isbn: o((m.ISBN || [])[0]),
    doi: m.DOI, url: `https://doi.org/${m.DOI}`, resumen: o(plano(m.abstract, 6000)),
    licencia: lic || null, acceso_abierto: lic ? true : null,
    retractada: cambios.some((u) => RETIRADA.has(u.type)) || /^(RETRACTED|WITHDRAWN)( ARTICLE)?:/.test(titulo),
    avisos,
  });
}

export async function buscar(q, { limite = 10, ...opts } = {}) {
  const r = await pedirJson(NOMBRE, `https://api.crossref.org/works?${new URLSearchParams({ 'query.bibliographic': q, rows: String(limite), select: CAMPOS })}`, opts);
  return (r?.message?.items || []).map(deTrabajo).filter(Boolean);
}
export async function traer(id, opts) {
  const doi = leerDoi(id);
  if (!doi) return null;
  return deTrabajo((await pedirJson(NOMBRE, `https://api.crossref.org/works/${encodeURIComponent(doi)}`, opts))?.message);
}
/** ¿El DOI existe en otra agencia (DataCite, mEDRA…)? */
export async function existeDoi(doi, opts) {
  const r = await pedirJson('doi.org', `https://doi.org/api/handles/${encodeURIComponent(doi)}`, opts);
  return r?.responseCode === 1;
}
