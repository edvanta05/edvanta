/** Europe PMC: suma resumen, licencia y acceso abierto. */
import { autorDeCadena, ficha, leerDoi, leerPmid, o, plano, sinPunto } from './normalizar.js';
import { pedirJson } from './red.js';

const NOMBRE = 'Europe PMC';
const url = (query, n) => `https://www.ebi.ac.uk/europepmc/webservices/rest/search?${new URLSearchParams({ query, format: 'json', resultType: 'core', pageSize: String(n) })}`;

export function deResultado(r) {
  if (!r?.title) return null;
  const j = r.journalInfo || {};
  const relacion = (t) => (r.commentCorrectionList?.commentCorrection || []).some((x) => x.type === t);
  const tipos = r.pubTypeList?.pubType || [];
  const avisos = [];
  if (tipos.some((t) => /^retraction (notice|of publication)$/i.test(t)) || relacion('Retraction of')) avisos.push('Es el aviso de una retractación, no un estudio.');
  if (relacion('Erratum in')) avisos.push('Tiene una corrección publicada.');
  if (relacion('Expression of concern in')) avisos.push('Tiene una expresión de preocupación publicada.');
  if (r.source === 'PPR') avisos.push('Es una preimpresión: no ha pasado por revisión de pares.');
  const abstracto = plano(r.abstractText, 6000);
  return ficha({
    titulo: sinPunto(r.title),
    autores: (r.authorList?.author || []).map((a) => (a.collectiveName ? { grupo: plano(a.collectiveName, 200) } : a.lastName ? { apellido: plano(a.lastName, 160), iniciales: plano(a.initials, 10) } : autorDeCadena(a.fullName))),
    anio: Number(r.pubYear) || null, fecha_publicacion: o(plano(j.dateOfPublication, 40)) || o(r.pubYear),
    revista: o(plano(j.journal?.isoabbreviation || j.journal?.medlineAbbreviation || j.journal?.title || r.bookOrReportDetails?.publisher, 200)) || (r.source === 'PPR' ? 'Preimpresión' : null),
    volumen: o(j.volume), numero: o(j.issue), paginas: o(r.pageInfo),
    doi: o(r.doi), pmid: o(r.pmid), pmcid: o(r.pmcid), url: r.pmid || r.doi ? null : `https://europepmc.org/article/${r.source}/${r.id}`,
    resumen: o(abstracto), licencia: o(plano(r.license, 60)), acceso_abierto: r.isOpenAccess ? r.isOpenAccess === 'Y' : null,
    retractada: tipos.includes('Retracted Publication') || relacion('Retraction in'),
    avisos,
    idFuente: `${r.source}:${r.id}`,
  });
}

export async function buscar(q, { limite = 10, ...opts } = {}) {
  return ((await pedirJson(NOMBRE, url(q, limite), opts))?.resultList?.result || []).map(deResultado).filter(Boolean);
}
export async function traer(id, opts) {
  const m = /^([A-Z]{3}):([\w./-]{1,60})$/.exec(String(id || ''));
  const doi = leerDoi(id); const pmid = leerPmid(id);
  const query = m ? `EXT_ID:${m[2]} AND SRC:${m[1]}` : pmid ? `EXT_ID:${pmid} AND SRC:MED` : doi ? `DOI:"${doi.replace(/"/g, '')}"` : null;
  return query ? (await buscar(query, { ...opts, limite: 1 }))[0] || null : null;
}
