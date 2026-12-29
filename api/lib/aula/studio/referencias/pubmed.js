/** PubMed (NCBI E-utilities): búsqueda y ficha en JSON. */
import { autorDeCadena, ficha, leerPmid, o, plano, sinPunto } from './normalizar.js';
import { pedirJson } from './red.js';

const BASE = 'https://eutils.ncbi.nlm.nih.gov/entrez/eutils';
const NOMBRE = 'PubMed';
const url = (que, q) => `${BASE}/${que}.fcgi?${new URLSearchParams({ db: 'pubmed', retmode: 'json', tool: 'EdvantaStudio', ...q })}`;

export function deSummary(r) {
  if (!r || r.error || !r.uid) return null;
  const id = (t) => r.articleids?.find((x) => x.idtype === t)?.value || null;
  const tipos = r.pubtype || [];
  const relacion = (t) => (r.references || []).filter((x) => x.reftype === t);
  const libro = Boolean(r.booktitle) || r.doctype === 'book';
  const avisos = [];
  if (tipos.some((t) => /^retraction (notice|of publication)$/i.test(t)) || relacion('Retraction of').length) avisos.push('Es el aviso de una retractación, no un estudio.');
  if (relacion('Erratum in').length) avisos.push('Tiene una corrección publicada.');
  if (relacion('Expression of concern in').length) avisos.push('Tiene una expresión de preocupación publicada.');
  return ficha({
    tipo: libro ? (r.chapter || (r.title && r.booktitle && r.title !== r.booktitle) ? 'capitulo' : 'libro') : 'articulo',
    titulo: sinPunto(r.title || r.booktitle),
    autores: (r.authors || []).filter((a) => a.name && a.authtype !== 'Editor').map((a) => (a.authtype === 'CollectiveName' ? { grupo: plano(a.name, 200) } : autorDeCadena(a.name))),
    fecha_publicacion: o(plano(r.pubdate, 40)), revista: o(plano(libro ? r.booktitle : r.source, 200)), volumen: o(r.volume), numero: o(r.issue), paginas: o(r.pages),
    editorial: o(plano(r.publishername, 200)), ciudad: o(plano(r.publisherlocation, 120)), edicion: o(plano(r.edition, 60)),
    doi: id('doi'), pmid: String(r.uid), pmcid: (/PMC\d+/.exec(id('pmc') || id('pmcid') || '') || [null])[0],
    url: `https://pubmed.ncbi.nlm.nih.gov/${r.uid}/`,
    retractada: tipos.includes('Retracted Publication') || relacion('Retraction in').length > 0,
    avisos,
  });
}

async function fichas(ids, opts) {
  if (!ids.length) return [];
  const r = await pedirJson(NOMBRE, url('esummary', { id: ids.join(',') }), opts);
  return ids.map((id) => deSummary(r?.result?.[id])).filter(Boolean);
}
export async function buscar(q, { limite = 10, ...opts } = {}) {
  const r = await pedirJson(NOMBRE, url('esearch', { term: q, retmax: String(limite), sort: 'relevance' }), opts);
  return fichas(r?.esearchresult?.idlist || [], opts);
}
export async function traer(id, opts) {
  const pmid = leerPmid(id);
  return pmid ? (await fichas([pmid], opts))[0] || null : null;
}
