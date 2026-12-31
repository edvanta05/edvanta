/**
 * Junta y revisa las clases cortas para visitadores médicos. Cada cifra tiene
 * que estar en su clase larga, en un texto que cite la misma fuente, o en una
 * fuente propia del curso corto (FUENTES, con la cita y lo que dice). Los
 * productos sin clases largas solo usan FUENTES.
 */
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { revisarCurso } from './cierres.mjs';
import { CARAS, MOMENTOS } from '../../contenido/visitadores/metodo.mjs';

export { CARAS, MOMENTOS };
const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const MARCAS = /saxenda|victoza|liratida|ozempic|wegovy|rybelsus|trulicity|byetta|betaloc|lopres|\btoprol|betaprol|priligy|adimod|targretin/i;
const PROMESAS = /garantiz|sin riesgo|100 ?% segur|milagr|la mejor opción/i;

const CITA = /\[[a-z\d,]+\]/g;
const textos = (x) => (typeof x === 'string' ? [x] : Array.isArray(x) ? x.flatMap(textos) : x && typeof x === 'object' ? Object.values(x).flatMap(textos) : typeof x === 'number' ? [String(x).replace('.', ',')] : []);
const citas = (t) => [...String(t).matchAll(/\[([a-z]?\d+(?:,[a-z]?\d+)*)\]/g)].flatMap((m) => m[1].split(','));
const cifras = (t) => [...String(t).replace(CITA, '').matchAll(/\d+(?:[.,]\d+)*/g)].map((m) => m[0].replace(/^(\d+)\.(\d{3})$/, '$1$2').replace(/,0$/, ''));
const palabras = (t) => String(t).replace(CITA, '').trim().split(/\s+/).length;
const cuenta = { uno: '1', dos: '2', tres: '3', cuatro: '4', cinco: '5', seis: '6', siete: '7', ocho: '8', nueve: '9', diez: '10', once: '11', doce: '12', quince: '15', noventa: '90' };
const enLetras = (t) => String(t).replace(/\b(uno|dos|tres|cuatro|cinco|seis|siete|ocho|nueve|diez|once|doce|quince|noventa)\b/gi, (w) => `${w} ${cuenta[w.toLowerCase()]}`);

export async function cargar(id) {
  const m = await import(`../../contenido/visitadores/${id}.mjs`);
  const largas = [];
  if (m.CURSO.fuente) for (const [u] of m.UNIDADES.entries()) largas.push((await import(`../../contenido/experiencias/${m.CURSO.fuente}-${u + 1}/index.mjs`)).CLASES);
  // El minicaso con el que cierra cada clase: contenido/visitadores/cierres/<producto>.json, en orden.
  const cierres = JSON.parse(readFileSync(path.join(raiz, 'contenido', 'visitadores', 'cierres', `${id}.json`), 'utf8'));
  let n = 0;
  const unidades = m.UNIDADES.map((u, k) => ({ ...u, n: k + 1, clases: u.clases.map((c) => ({ ...c, n: (n += 1), cierre: cierres[n - 1], larga: c.de ? largas[c.de[0] - 1][c.de[1] - 1] : { referencias: [] } })) }));
  return { curso: m.CURSO, unidades, derivadas: m.DERIVADAS || {}, propias: m.FUENTES || {} };
}

export function revisar({ curso, unidades, derivadas, propias }) {
  const f = [];
  const bolsas = unidades.flatMap((u) => u.clases.map((c) => { const { referencias, presentaciones, keywords, ...resto } = c.larga; const t = [...textos(resto), ...Object.entries(propias).flatMap(([k, x]) => x.dice.map((d) => `${d.es || d} [${k}]`))].map(enLetras); return { t, n: new Set(t.flatMap(cifras)) }; }));
  const todas = new Set(bolsas.flatMap((b) => [...b.n]));
  const minutos = MOMENTOS.reduce((s, m) => s + m.min, 0);
  if (minutos !== 15) f.push(`Los momentos suman ${minutos} minutos y no 15.`);
  if (!existsSync(path.join(raiz, 'public', 'img', 'avatares', `${curso.tutora}.webp`))) f.push(`Falta la foto de ${curso.tutora}.`);
  const clases = unidades.flatMap((u) => u.clases);
  if (clases.some((c) => !c.cierre)) f.push('Hay clases sin minicaso de cierre.');
  else f.push(...revisarCurso({ curso: curso.titulo, clases: clases.map((c) => ({ ...c.cierre, titulo: c.titulo })) }));
  for (const u of unidades) {
    if (!existsSync(path.join(raiz, 'public', 'img', 'clases', 'laminas', `${u.dibujo}.webp`))) f.push(`Unidad ${u.n}: falta el dibujo ${u.dibujo}.`);
    if (u.mision?.criterios?.length !== 4) f.push(`Unidad ${u.n}: la misión lleva cuatro criterios.`);
    for (const c of u.clases) {
      const donde = `Clase ${c.n}`; const b = bolsas[c.n - 1]; const max = c.larga.referencias.length;
      if (!existsSync(path.join(raiz, 'public', 'img', 'clases', 'laminas', `${c.dibujo}.webp`))) f.push(`${donde}: falta el dibujo ${c.dibujo}.`);
      for (const [k, n] of [['puedo', 2], ['dialogo', 6], ['preguntas', 3], ['datos', 5], ['pares', 3], ['practica', 3], ['conversa', 3], ['repaso', 4]]) if (c[k]?.length !== n) f.push(`${donde}: «${k}» lleva ${n}.`);
      for (const [q, t] of c.dialogo) { if (!CARAS[q]) f.push(`${donde}: ${q} no tiene rostro.`); if (palabras(t) > 32) f.push(`${donde}: turno de ${palabras(t)} palabras.`); }
      const { larga, cierre, n: _n, de, dibujo, repaso, recuerda, ...propio } = c;
      const permitidas = derivadas[c.n] || {};
      for (const t of textos({ ...propio, mira: { ...c.mira, min: 0, max: 0 } })) {
        for (const x of cifras(t)) if (!b.n.has(x) && !(x in permitidas) && !/^[012356]$/.test(x)) f.push(`${donde}: ${x} no está en la clase larga. «${t}»`);
        for (const x of citas(t)) if (!propias[x] && !(Number(x) <= max)) f.push(`${donde}: la fuente [${x}] no existe.`);
        if (MARCAS.test(t)) f.push(`${donde}: nombra una marca. «${t}»`);
        if (PROMESAS.test(t)) f.push(`${donde}: promesa. «${t}»`);
      }
      for (const t of textos({ repaso, recuerda, cierre })) for (const x of cifras(t)) if (!todas.has(x) && !/^[1-9]$|^1[012]$/.test(x)) f.push(`${donde}: ${x} no está en el curso. «${t}»`);
      if (MARCAS.test(textos(cierre).join(' ')) || PROMESAS.test(textos(cierre).join(' '))) f.push(`${donde}: el minicaso nombra una marca o promete.`);
      // Una cifra con cita tiene que aparecer en la clase larga junto a esa misma cita.
      const conCita = [...c.datos.map((d) => d.join(' ')), ...textos(c.mira), ...c.pares.map((p) => p.join(' '))].filter((t) => citas(t).length);
      for (const t of conCita) for (const x of cifras(t)) if (!(x in permitidas) && !b.t.some((l) => cifras(l).includes(x) && citas(l).some((k) => citas(t).includes(k)))) f.push(`${donde}: ${x} no va con esa cita en la clase larga. «${t}»`);
    }
  }
  return f;
}
