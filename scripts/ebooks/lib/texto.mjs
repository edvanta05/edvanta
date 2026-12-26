/**
 * Texto de los ebooks: escape, negritas, citas por capítulo y el paso
 * de «clase» a «capítulo» cuando el texto habla de sí mismo.
 */
import { numerosDeCita, sinCitas } from '../../../api/lib/citas-vancouver.js';

export const esc = (t) => String(t ?? '')
  .replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');

export { sinCitas };

const CITA = /\[(\d{1,2}(?:\s*[-–,]\s*\d{1,2})*)\]/g;

/**
 * En el libro, cada capítulo es una clase del curso y lleva su mismo
 * número. Solo se cambian las frases en que la clase habla de sí misma
 * o de otra clase por su número; «clase» como grupo de fármacos
 * («clase funcional», «la clase de las estatinas») no se toca.
 */
const CAMBIOS = [
  [/\b([Dd])e la clase (\d+)/g, (_, d, n) => `${d}el capítulo ${n}`],
  [/\b([Aa]) la clase (\d+)/g, (_, a, n) => `${a}l capítulo ${n}`],
  [/\b([Ll])a clase (\d+)/g, (_, l, n) => `${l === 'L' ? 'E' : 'e'}l capítulo ${n}`],
  [/\b([Ll])as clases (\d+)/g, (_, l, n) => `${l === 'L' ? 'L' : 'l'}os capítulos ${n}`],
  [/\bClase (\d+)\b/g, 'Capítulo $1'],
  [/\b([Ee])sta clase\b/g, (_, e) => `${e}ste capítulo`],
  [/\b([Dd])e la clase (anterior|pasada)\b/g, (_, d) => `${d}el capítulo anterior`],
  [/\b([Ee])n la clase (anterior|pasada)\b/g, (_, e) => `${e}n el capítulo anterior`],
  [/\b([Ll])a clase (anterior|pasada)\b/g, (_, l) => `${l === 'L' ? 'E' : 'e'}l capítulo anterior`],
  [/\b([Dd])e la próxima clase\b/g, (_, d) => `${d}el próximo capítulo`],
  [/\b([Ee])n la próxima clase\b/g, (_, e) => `${e}n el próximo capítulo`],
  [/\b([Ll])a próxima clase\b/g, (_, l) => `${l === 'L' ? 'E' : 'e'}l próximo capítulo`],
  [/\b([Dd])e la (primera|segunda|tercera|última) clase\b/g, (_, d, o) => `${d}el ${ORD[o]} capítulo`],
  [/\b([Ll])a (primera|segunda|tercera|última) clase\b/g, (_, l, o) => `${l === 'L' ? 'E' : 'e'}l ${ORD[o]} capítulo`],
  [/\b([Ee])sta lección\b/g, (_, e) => `${e}ste capítulo`],
];
const ORD = { primera: 'primer', segunda: 'segundo', tercera: 'tercer', última: 'último' };

export function comoCapitulo(t) {
  let s = String(t ?? '');
  for (const [re, por] of CAMBIOS) s = s.replace(re, por);
  return s;
}

/** Escapa, admite **negrita** y deja las citas para `conCitas`. */
export const enLinea = (t) => esc(comoCapitulo(t)).replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');

/** Sin citas (ediciones que no listan referencias en esa pieza). */
export const llano = (t) => enLinea(sinCitas(t));

/**
 * HTML ya escapado → cada [n] como superíndice enlazado a la referencia
 * del capítulo (`pref` evita choques entre capítulos).
 */
const CITA_CON_ESPACIO = new RegExp(`\\s*${CITA.source}`, 'g');
export function conCitas(html, pref) {
  return html.replace(CITA_CON_ESPACIO, (_, dentro) => {
    const partes = dentro.split(',').map((parte) => {
      const nums = numerosDeCita(parte);
      return `<a href="#${pref}-ref-${nums[0]}">${parte.trim().replace('-', '–')}</a>`;
    });
    return `<sup class="cita">${partes.join(',')}</sup>`;
  });
}

/** Números de cita que aparecen en un texto. */
export function citasDe(t) {
  return [...String(t || '').matchAll(CITA)].flatMap((m) => numerosDeCita(m[1]));
}

export const slugDe = (t) => String(t).normalize('NFD').replace(/[\u0300-\u036f]/g, '')
  .toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export const mayus = (s) => (s ? s.charAt(0).toUpperCase() + s.slice(1) : s);
/** Minúsculas que respetan las siglas («la EPOC», «el VIH», «GLP-1»). */
const sigla = (w) => /\p{Lu}[^\s]*\p{Lu}|\p{Lu}-?\d/u.test(w);
export const minuscula = (s) => s.split(/(\s+)/).map((w) => (sigla(w) ? w : w.toLowerCase())).join('');
/** Pone en minúscula solo la inicial, salvo que la primera palabra sea una sigla. */
export const inicialMinuscula = (s) => (!s || sigla(s.split(/\s/)[0]) ? s : s.charAt(0).toLowerCase() + s.slice(1));

/** 2 → «dos», para títulos («Volumen dos»). */
export const NUMEROS = ['cero', 'uno', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve', 'diez'];

export function fechaLarga(iso) {
  const meses = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
  const [a, m, d] = iso.split('-').map(Number);
  return `${d} de ${meses[m - 1]} de ${a}`;
}
