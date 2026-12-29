/**
 * Escribe una referencia de la biblioteca en formato Vancouver (ICMJE/NLM).
 *
 * Solo usa los datos que tiene: lo que falta no se rellena ni se supone.
 * Seis autores como máximo; con siete o más, los seis primeros y «et al.».
 */
const limpio = (v) => String(v ?? '').replace(/\s+/g, ' ').trim();
const punto = (t) => (t && !/[.?!]$/.test(t) ? `${t}.` : t);
const MESES = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];

export function autoresVancouver(autores = []) {
  const nombres = (Array.isArray(autores) ? autores : []).map((a) => limpio(a?.grupo) || limpio(`${limpio(a?.apellido)} ${limpio(a?.iniciales)}`)).filter(Boolean);
  if (!nombres.length) return '';
  return nombres.length > 6 ? `${nombres.slice(0, 6).join(', ')}, et al.` : `${nombres.join(', ')}.`;
}

/** 2026-12-29 → «29 dic 2026» */
export function fechaCita(ymd) {
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(ymd || ''));
  return m ? `${Number(m[3])} ${MESES[Number(m[2]) - 1]} ${m[1]}` : '';
}

/** 123-129 → «123-9», como en NLM. */
export function paginasCortas(p) {
  const m = /^(\d+)\s*[-–]\s*(\d+)$/.exec(limpio(p));
  if (!m || m[1].length !== m[2].length) return limpio(p);
  let i = 0;
  while (i < m[1].length - 1 && m[1][i] === m[2][i]) i += 1;
  return `${m[1]}-${m[2].slice(i)}`;
}

export function vancouver(r = {}) {
  const partes = [];
  const autores = autoresVancouver(r.autores);
  if (autores) partes.push(autores);
  const enLinea = Boolean(r.url || r.doi) && !['articulo'].includes(r.tipo);
  const titulo = limpio(r.titulo).replace(/\.$/, '');
  partes.push(punto(enLinea ? `${titulo} [Internet]` : titulo));
  if (r.edicion) partes.push(punto(limpio(r.edicion)));

  if (r.tipo === 'articulo') {
    if (r.revista) partes.push(punto(limpio(r.revista)));
    const vol = limpio(r.volumen) + (r.numero ? `(${limpio(r.numero)})` : '');
    const pag = paginasCortas(r.paginas);
    const fecha = limpio(r.fecha_publicacion || r.anio);
    if (fecha || vol || pag) partes.push(punto(`${fecha}${vol ? `;${vol}` : ''}${pag ? `:${pag}` : ''}`));
  } else {
    if (r.tipo === 'capitulo' && r.revista) partes.push(punto(`En: ${limpio(r.revista)}`));
    const casa = limpio(r.editorial || r.organismo);
    const lugar = [limpio(r.ciudad), casa].filter(Boolean).join(': ');
    const anio = limpio(r.anio);
    const consulta = r.url && r.fecha_consulta ? ` [citado ${fechaCita(r.fecha_consulta)}]` : '';
    const pie = [lugar, anio].filter(Boolean).join('; ') + consulta;
    if (pie.trim()) partes.push(punto(pie.trim()));
    if (r.tipo === 'capitulo' && r.paginas) partes.push(`p. ${paginasCortas(r.paginas)}.`);
  }
  if (r.nct) partes.push(`Registro: ${limpio(r.nct)}.`);
  if (r.doi) partes.push(`doi:${limpio(r.doi)}`);
  else if (r.url) partes.push(`Disponible en: ${limpio(r.url)}`);
  if (r.pmid) partes.push(`${r.doi ? '. ' : ''}PMID: ${limpio(r.pmid)}`);
  return partes.join(' ').replace(/ \. PMID/, '. PMID').replace(/\s+/g, ' ').trim();
}

/** El enlace que se ofrece a quien lee: DOI, PubMed, registro o la página. */
export function enlaceDeReferencia(r = {}) {
  if (r.doi) return `https://doi.org/${encodeURI(limpio(r.doi))}`;
  if (r.pmid) return `https://pubmed.ncbi.nlm.nih.gov/${encodeURIComponent(limpio(r.pmid))}/`;
  if (r.nct) return `https://clinicaltrials.gov/study/${encodeURIComponent(limpio(r.nct))}`;
  return /^https?:\/\//i.test(r.url || '') ? r.url : '';
}
