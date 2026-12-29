/** Identificadores, nombres y títulos: la misma forma venga de donde venga. */
import { textoPlano } from '../limpieza.js';

// Algunas bases mandan las etiquetas escapadas (&lt;b&gt;): se quitan después de decodificar, y solo las de formato, para no comerse un «p <0,05».
const ETIQUETAS = /<\/?(?:b|i|u|em|strong|sup|sub|sc|scp|p|br|span|h\d|title|jats:[\w-]+|mml:[\w-]+)\b[^<>]*>/gi;
export const plano = (v, max = 1000) => (v === null || v === undefined ? '' : textoPlano(String(v)).replace(ETIQUETAS, ' ').replace(/\s+/g, ' ').trim()).slice(0, max);
export const sinPunto = (t) => plano(t).replace(/\s*\.$/, '');

export function leerDoi(v) {
  const m = /\b(10\.\d{4,9}\/[^\s"<>]+)/i.exec(String(v || '').trim());
  if (!m) return null;
  let d = m[1].replace(/[.,;]+$/, '');
  // Un paréntesis final solo es del DOI si se abrió dentro de él.
  while (d.endsWith(')') && (d.match(/\(/g) || []).length < (d.match(/\)/g) || []).length) d = d.slice(0, -1);
  return d.slice(0, 300);
}
export const leerPmid = (v) => (/^(?:PMID:?\s*)?(\d{1,9})$/i.exec(String(v || '').trim()) || /pubmed\.ncbi\.nlm\.nih\.gov\/(\d{1,9})/i.exec(String(v || '')) || [])[1] || null;
export const leerNct = (v) => ((/\b(NCT\d{8})\b/i.exec(String(v || '')) || [])[1] || '').toUpperCase() || null;

/** «Fernando P.» → «FP»; «AJ» se queda igual. */
export function iniciales(nombre) {
  const t = plano(nombre).trim();
  if (/^\p{Lu}{1,3}$/u.test(t)) return t.slice(0, 2);
  return t.split(/[\s.\-‐–]+/).filter(Boolean).map((p) => p[0].toUpperCase()).join('').slice(0, 2);
}
/** «Wakefield AJ», «Smith JA Jr» → { apellido, iniciales } */
export function autorDeCadena(nombre) {
  const t = plano(nombre, 200).trim();
  const m = /^(.+?)\s+(\p{Lu}{1,4})(?:\s+(Jr|Sr|2nd|3rd|II|III|IV))?$/u.exec(t);
  return m ? { apellido: m[1], iniciales: [m[2], m[3]].filter(Boolean).join(' ') } : { grupo: t };
}

const palabras = (t) => plano(t, 3000).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/^retracted:?\s*/, '').match(/[a-z0-9]{2,}/g) || [];
/**
 * Cuánto del título de la fuente está en el nuestro (0 a 1). El nuestro
 * puede ser la cita completa, tal como venía escrita en un artículo.
 */
export function parecido(nuestro, deLaFuente) {
  const a = new Set(palabras(nuestro));
  const b = [...new Set(palabras(deLaFuente))];
  if (!a.size || !b.length) return 0;
  return b.filter((p) => a.has(p)).length / b.length;
}
export const claveDeTitulo = (t) => palabras(t).join(' ');

const anioDe = (v) => { const n = Number((/\b(1[5-9]\d{2}|20\d{2})\b/.exec(String(v || '')) || [])[1]); return n || null; };
/** Completa la forma común de lo que devuelve un conector. */
export const ficha = (o) => ({
  tipo: 'articulo', titulo: '', autores: [], anio: null, fecha_publicacion: null, revista: null, volumen: null, numero: null, paginas: null, editorial: null, ciudad: null,
  edicion: null, organismo: null, jurisdiccion: null, doi: null, pmid: null, pmcid: null, nct: null, isbn: null, url: null, resumen: null, licencia: null, acceso_abierto: null,
  retractada: false, avisos: [], ...o, anio: o.anio ?? anioDe(o.fecha_publicacion),
});
export const o = (v) => (v === '' || v === undefined ? null : v);
