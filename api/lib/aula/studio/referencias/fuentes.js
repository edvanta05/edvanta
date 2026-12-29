/** Las bases que se pueden consultar, con la misma interfaz: buscar(q) y traer(id). */
import * as clinicaltrials from './clinicaltrials.js';
import * as crossref from './crossref.js';
import * as europepmc from './europepmc.js';
import { leerDoi, leerNct, leerPmid } from './normalizar.js';
import * as pubmed from './pubmed.js';

export const FUENTES = {
  pubmed: { nombre: 'PubMed', ...pubmed, idDe: (r) => r.pmid },
  europepmc: { nombre: 'Europe PMC', ...europepmc, idDe: (r) => r.idFuente || (r.pmid ? `MED:${r.pmid}` : r.doi) },
  crossref: { nombre: 'Crossref (DOI)', ...crossref, idDe: (r) => r.doi },
  clinicaltrials: { nombre: 'ClinicalTrials.gov', ...clinicaltrials, idDe: (r) => r.nct },
};

/** Un DOI, PMID o NCT escrito en el buscador se trae directo; lo demás se busca por palabras. */
export async function buscarEn(fuente, q, opts) {
  const f = FUENTES[fuente];
  const exacto = { pubmed: /^\d{1,9}$|^pmid/i.test(q.trim()) || /pubmed\.ncbi/i.test(q) ? leerPmid(q.replace(/^pmid:?\s*/i, '')) : null, europepmc: leerDoi(q) || (/^\d{5,9}$/.test(q.trim()) ? q.trim() : null), crossref: leerDoi(q), clinicaltrials: leerNct(q) }[fuente];
  if (exacto) { const r = await f.traer(exacto, opts); return r ? [r] : []; }
  if (fuente === 'pubmed' && leerDoi(q)) return f.buscar(`${leerDoi(q)}[doi]`, opts);
  return f.buscar(q, opts);
}
