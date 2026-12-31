#!/usr/bin/env node
/**
 * ============================================================
 *  referencias-vancouver.mjs — Referencias en estilo Vancouver, sacadas de
 *  PubMed y no de la memoria de nadie
 *
 *  Norma: ICMJE / NLM «Citing Medicine». Guía: docs/NORMAS-VANCOUVER.md.
 *
 *  1. compilar <slug…>   Numera un borrador. En el .md se cita con el PMID
 *     («…menos eventos [@34010531,@36018037].») y el script pone [1,2] por
 *     orden de aparición y escribe la lista bajo «## Referencias».
 *     Lo que no está en PubMed (normas, OMS) se cita con una clave de
 *     seo/vancouver/referencias-otras.json: [@oms-adherencia-2003].
 *
 *  2. verificar <slug…>  Comprueba un artículo terminado: que toda cita tenga
 *     referencia y toda referencia esté citada, que vayan en orden, y que cada
 *     referencia con PMID diga lo mismo que PubMed y no esté retractada.
 *
 *  3. auditar [carpeta…] Busca en PubMed las referencias de los artículos que
 *     ya existen (por PMID, PMCID, DOI o título) y dice cuáles coinciden,
 *     cuáles enlazan a otro artículo y cuáles no aparecen. Con --aplicar
 *     reescribe en Vancouver SOLO las que coinciden (y corrige el enlace si el
 *     artículo citado existe con otro PMID); las demás quedan igual y en el
 *     informe (--informe=archivo.json), para revisarlas a mano.
 *
 *  Sale con código 1 si «verificar» encuentra un error.
 * ============================================================
 */
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIR_ART = path.join(RAIZ, 'public', 'articulos', 'articulos_edvanta');
const EUTILS = 'https://eutils.ncbi.nlm.nih.gov/entrez/eutils';
// Igual que en src/lib/articulos/citasVancouver.js.
const SECCION = /^##\s+(referencias|fuentes(?!\s+(alimentarias|de datos))|bibliograf[ií]a)/i;

const argv = process.argv.slice(2);
const opciones = Object.fromEntries(argv.filter((a) => a.startsWith('--')).map((a) => {
  const [k, ...v] = a.slice(2).split('=');
  return [k, v.join('=') || true];
}));
const [modo, ...pedidos] = argv.filter((a) => !a.startsWith('--'));

// ── PubMed ───────────────────────────────────────────────────
const espera = (ms) => new Promise((r) => { setTimeout(r, ms); });
let ultima = 0;
/** NCBI pide como máximo 3 consultas por segundo sin clave. */
async function ncbi(ruta, params) {
  for (let intento = 0; ; intento++) {
    const falta = ultima + 360 - Date.now();
    if (falta > 0) await espera(falta);
    ultima = Date.now();
    try {
      const r = await fetch(`${EUTILS}/${ruta}`, {
        method: 'POST', body: new URLSearchParams({ db: 'pubmed', retmode: 'json', ...params }), signal: AbortSignal.timeout(30000),
      });
      if (!r.ok) throw new Error(`NCBI respondió ${r.status}`);
      return await r.json();
    } catch (e) {
      if (intento >= 4) throw e;
      await espera(1500 * (intento + 1));
    }
  }
}

export const fichas = new Map();
export async function traerFichas(pmids) {
  const faltan = [...new Set(pmids)].filter((p) => p && !fichas.has(p));
  for (let i = 0; i < faltan.length; i += 150) {
    const { result = {} } = await ncbi('esummary.fcgi', { id: faltan.slice(i, i + 150).join(',') });
    for (const p of faltan.slice(i, i + 150)) if (result[p] && !result[p].error) fichas.set(p, result[p]);
  }
}
async function buscar(term) {
  const { esearchresult } = await ncbi('esearch.fcgi', { term, retmax: '5' });
  return esearchresult?.idlist || [];
}

// ── Formato ──────────────────────────────────────────────────
const idDe = (f, tipo) => f.articleids?.find((a) => a.idtype === tipo)?.value || '';
const sinEtiquetas = (s) => String(s || '').replace(/<[^>]+>/g, '').replaceAll('&amp;', '&').replaceAll('&lt;', '<').replaceAll('&gt;', '>').replace(/\s+/g, ' ').trim();
const escapar = (s) => s.replace(/([*_[\]])/g, '\\$1');

function autores(f) {
  // «Writing Committee Members» no es un autor: los nombres van aparte.
  const limpio = (a) => a.name.replace(/\*+$/, '').trim();
  const personas = (f.authors || []).filter((a) => a.authtype === 'Author').map(limpio);
  const grupos = (f.authors || []).filter((a) => a.authtype === 'CollectiveName').map(limpio);
  if (!personas.length) return grupos.slice(0, 1).join('');
  return personas.length > 6 ? `${personas.slice(0, 6).join(', ')}, et al` : personas.join(', ');
}

/** Una ficha de PubMed → «Autores. Título. Revista. Año;vol(núm):págs. doi. PMID.» */
export function vancouver(f) {
  const anio = (f.pubdate || f.epubdate || '').slice(0, 4);
  const volumen = f.volume ? `;${f.volume}${f.issue ? `(${f.issue.replace(/_/g, ' ')})` : ''}` : '';
  const paginas = f.pages ? `:${f.pages}` : (f.elocationid || '').match(/pii: ?(e?\d+)/i)?.[1]?.replace(/^/, ':') || '';
  const titulo = escapar(sinEtiquetas(f.title)).replace(/\.$/, '');
  const doi = idDe(f, 'doi');
  // Capítulo de un libro de la biblioteca del NCBI.
  if (!f.source && f.booktitle) {
    return [
      `${autores(f)}.`, `${titulo}.`,
      `In: ${escapar(sinEtiquetas(f.booktitle))}.${f.edition ? ` ${f.edition}.` : ''} ${[f.publisherlocation, f.publishername].filter(Boolean).join(': ')}; ${anio}.`,
      `PMID: [${f.uid}](https://pubmed.ncbi.nlm.nih.gov/${f.uid}/).`,
    ].join(' ').replace(/^\. /, '');
  }
  return [
    `${autores(f)}.`,
    /[?!]$/.test(titulo) ? titulo : `${titulo}.`,
    `${f.source}. ${anio}${volumen}${volumen ? paginas : ''}.`,
    doi && `doi: [${doi}](https://doi.org/${encodeURI(doi).replaceAll('(', '%28').replaceAll(')', '%29')}).`,
    `PMID: [${f.uid}](https://pubmed.ncbi.nlm.nih.gov/${f.uid}/).`,
  ].filter(Boolean).join(' ').replace(/^\. /, '');
}
const RETRACTADO = (f) => (f.pubtype || []).some((t) => /^Retract/i.test(t));

// ── Archivos ─────────────────────────────────────────────────
function rutaDe(slug) {
  for (const c of readdirSync(DIR_ART)) {
    const r = path.join(DIR_ART, c, `${slug}.md`);
    if (c !== 'noticias-farmaceuticas' && existsSync(r)) return r;
  }
  throw new Error(`No existe el artículo ${slug}`);
}
/** Parte el .md en cuerpo, título de la sección y lo que sigue. */
function partir(md) {
  const lineas = md.replace(/\r\n/g, '\n').split('\n');
  const i = lineas.findIndex((l) => SECCION.test(l));
  if (i < 0) return { cuerpo: lineas, titulo: null, refs: [], resto: [] };
  let j = lineas.findIndex((l, k) => k > i && /^(##\s|---\s*$)/.test(l));
  if (j < 0) j = lineas.length;
  return { cuerpo: lineas.slice(0, i), titulo: lineas[i], refs: lineas.slice(i + 1, j), resto: lineas.slice(j) };
}

// ── 1. compilar ──────────────────────────────────────────────
async function compilar(slug) {
  const ruta = rutaDe(slug);
  const p = partir(readFileSync(ruta, 'utf8'));
  const otrasRuta = path.join(RAIZ, 'seo', 'vancouver', 'referencias-otras.json');
  const otras = existsSync(otrasRuta) ? JSON.parse(readFileSync(otrasRuta, 'utf8')) : {};
  const orden = [];
  const sacar = (texto, vuelta) => texto.replace(/\[(@[\w-]+(?:\s*,\s*@[\w-]+)*)\]/g, (_, g) => vuelta(g.split(',').map((x) => x.trim().slice(1))));
  const numerar = (texto) => sacar(texto, (claves) => {
    const nums = claves.map((c) => {
      if (!orden.includes(c)) orden.push(c);
      return orden.indexOf(c) + 1;
    }).sort((a, b) => a - b);
    // 1,2,3 → 1-3
    const tramos = [];
    for (const n of nums) {
      const t = tramos.at(-1);
      if (t && n === t[1] + 1) t[1] = n; else tramos.push([n, n]);
    }
    return `[${tramos.map(([a, b]) => (a === b ? `${a}` : b === a + 1 ? `${a},${b}` : `${a}-${b}`)).join(',')}]`;
  });
  const cuerpo = numerar(p.cuerpo.join('\n'));
  const resto = numerar(p.resto.join('\n'));
  if (!orden.length) throw new Error(`${slug}: no tiene citas [@PMID]`);
  await traerFichas(orden.filter((c) => /^\d+$/.test(c)));
  const lista = orden.map((c, i) => {
    if (!/^\d+$/.test(c)) {
      if (!otras[c]) throw new Error(`${slug}: falta «${c}» en referencias-otras.json`);
      return `${i + 1}. ${otras[c]}`;
    }
    const f = fichas.get(c);
    if (!f) throw new Error(`${slug}: PubMed no tiene el PMID ${c}`);
    if (RETRACTADO(f)) throw new Error(`${slug}: el PMID ${c} está retractado`);
    return `${i + 1}. ${vancouver(f)}`;
  });
  writeFileSync(ruta, `${cuerpo.trimEnd()}\n\n## Referencias\n\n${lista.join('\n')}\n${resto.trim() ? `\n${resto.trim()}\n` : ''}`);
  console.log(`✓ ${slug}: ${lista.length} referencias`);
}

// ── Comparar una referencia escrita con PubMed ───────────────
const palabras = (s) => sinEtiquetas(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().split(/[^a-z0-9]+/).filter((w) => w.length > 2);
/** Qué parte de las palabras del título de PubMed aparece en la referencia. */
function parecido(f, linea) {
  const titulo = [...new Set(palabras(f.title))];
  if (!titulo.length) return 0;
  const en = new Set(palabras(linea));
  return titulo.filter((w) => en.has(w)).length / titulo.length;
}

// ── 2. verificar ─────────────────────────────────────────────
async function verificar(slug) {
  const { cuerpo, refs, resto } = partir(readFileSync(rutaDe(slug), 'utf8'));
  const errores = [];
  const lista = refs.filter((l) => /^\d+\.\s/.test(l));
  if (!lista.length) errores.push('no tiene lista numerada de referencias');
  const texto = [...cuerpo, ...resto].filter((l) => !/^#/.test(l)).join('\n');
  if (/\[@/.test(texto)) errores.push('quedan citas [@PMID] sin compilar');
  const vistas = [];
  for (const [, g] of texto.matchAll(/\[(\d{1,3}(?:\s*[,\-–]\s*\d{1,3})*)\](?!\()/g)) {
    for (const parte of g.split(',')) {
      const [a, b = a] = parte.split(/[-–]/).map(Number);
      for (let n = a; n <= b; n++) if (!vistas.includes(n)) vistas.push(n);
    }
  }
  vistas.forEach((n, i) => {
    if (n > lista.length) errores.push(`la cita [${n}] no tiene referencia`);
    else if (n !== i + 1 && !errores.some((e) => e.startsWith('orden'))) errores.push(`orden: la cita [${n}] aparece antes que la [${i + 1}]`);
  });
  lista.forEach((_, i) => { if (!vistas.includes(i + 1)) errores.push(`la referencia ${i + 1} no se cita en el texto`); });
  const pmid = (l) => l.match(/pubmed\.ncbi\.nlm\.nih\.gov\/(\d+)/)?.[1];
  await traerFichas(lista.map(pmid).filter(Boolean));
  lista.forEach((l, i) => {
    const id = pmid(l);
    if (!id) return;
    const f = fichas.get(id);
    if (!f) errores.push(`referencia ${i + 1}: el PMID ${id} no existe`);
    else if (RETRACTADO(f)) errores.push(`referencia ${i + 1}: el artículo está retractado`);
    else if (l.replace(/^\d+\.\s+/, '').trim() !== vancouver(f)) errores.push(`referencia ${i + 1}: no coincide con PubMed\n      dice:   ${l.replace(/^\d+\.\s+/, '')}\n      PubMed: ${vancouver(f)}`);
  });
  const anios = lista.map((l) => Number(l.match(/\. (\d{4})[;.]/)?.[1])).filter(Boolean);
  const recientes = anios.filter((a) => a >= new Date().getFullYear() - 5).length;
  console.log(`${errores.length ? '✗' : '✓'} ${slug}: ${lista.length} referencias, ${lista.filter(pmid).length} en PubMed, ${anios.length ? Math.round((recientes / anios.length) * 100) : 0} % de los últimos 5 años`);
  errores.forEach((e) => console.log(`   - ${e}`));
  return errores.length;
}

// ── 3. auditar ───────────────────────────────────────────────
/** El título que trae escrito la referencia, para buscarlo en PubMed. */
function tituloEscrito(linea) {
  const t = sinEtiquetas(linea.replace(/^\s*([-*]|\d+\.)\s+/, '').replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/[*_]/g, ''));
  const partes = t.split(/(?<=[.?])\s+/).map((x) => x.replace(/\.$/, '').trim());
  return partes.filter((x) => palabras(x).length >= 4).sort((a, b) => b.length - a.length)[0] || '';
}
const COMUNES = new Set('the and for with from los las del que una por para con and its into between'.split(' '));
/** Por título; si no aparece, por revista, año, volumen y página (ecitmatch). */
async function porTitulo(linea) {
  const titulo = tituloEscrito(linea);
  const ids = [];
  const claves = palabras(titulo).filter((w) => !COMUNES.has(w)).slice(0, 12);
  if (claves.length >= 3) ids.push(...await buscar(claves.map((w) => `${w}[ti]`).join(' AND ')));
  const c = linea.match(/[.*]\s*\*?([A-Z][^.*;:]{2,70}?)\*?\.\s*(\d{4})[^;.]*;\s*(\d+)[^:]*:\s*([a-zA-Z]?\d+)/);
  if (c) {
    const autor = linea.replace(/^\s*([-*]|\d+\.)\s+/, '').match(/^[^,.]+/)?.[0] || '';
    ids.push(...await buscar(`"${c[1].trim()}"[ta] AND ${c[2]}[dp] AND ${c[3]}[vi] AND ${c[4]}[pg]`));
    if (!ids.length && autor) ids.push(...await buscar(`${autor}[au] AND ${c[2]}[dp] AND ${c[3]}[vi] AND ${c[4]}[pg]`));
  }
  await traerFichas(ids);
  return [...new Set(ids)].map((i) => fichas.get(i)).filter(Boolean);
}
/**
 * ¿La ficha es la de esa referencia? Es deliberadamente estricta: dar por
 * buena una ficha ajena escribiría una cita falsa con aspecto impecable.
 * Si la referencia trae volumen y página, tienen que ser los mismos. Si no,
 * el título, el primer autor y el año (±1, por la publicación en línea).
 */
export function coincide(f, linea) {
  const texto = linea.replace(/^\s*\d+\.\s*/, '');
  const escritas = [...new Set(palabras(tituloEscrito(linea)))].filter((w) => !COMUNES.has(w));
  const enTitulo = new Set(palabras(f.title));
  const q = escritas.length >= 2 ? escritas.filter((w) => enTitulo.has(w)).length / escritas.length : 0;
  const titulo = Math.max(parecido(f, linea), q);
  const anioFicha = [f.pubdate, f.epubdate].filter(Boolean).map((d) => Number(d.slice(0, 4)));
  const anio = [...texto.matchAll(/\b(19|20)\d{2}\b/g)].some(([y]) => anioFicha.some((x) => Math.abs(x - Number(y)) <= 1));
  const llano = (t) => ` ${t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim()} `;
  const apellido = llano((f.authors?.[0]?.name || '').replace(/\s+[A-Z]{1,4}$/, ''));
  const autor = apellido.trim() !== '' && llano(texto.slice(0, 80)).includes(apellido);
  // Con volumen y página escritos, mandan: así no entra un comentario, una
  // errata o una reimpresión que lleva el mismo título.
  const cita = texto.match(/\b(?:19|20)\d{2}[^;.]{0,15};\s*(\d+)\s*(?:\([^)]*\))?\s*:\s*([A-Za-z]?\d+)/);
  if (cita) {
    const pagina = (f.pages || f.elocationid || '').match(/[A-Za-z]?\d+/)?.[0] || '';
    return anio && titulo >= 0.5 && f.volume === cita[1] && pagina.toLowerCase() === cita[2].toLowerCase();
  }
  const esOtraCosa = /^\W*(comments? on|re:|corrections?\b|corrigend|errat|reply|response to)/i.test(f.title || '');
  return titulo >= 0.7 && autor && anio && !esOtraCosa;
}
async function resolver(linea) {
  const pm = linea.match(/pubmed(?:\.ncbi\.nlm\.nih\.gov|\/)\/?(\d{5,9})/)?.[1] || linea.match(/PMID:?\s*(\d{5,9})/)?.[1];
  const pmc = linea.match(/PMC\d{5,9}/)?.[0];
  const doi = linea.match(/10\.\d{4,9}\/[^\s)\]"<]+/)?.[0]?.replace(/[.,;]$/, '');
  const via = pm ? 'PMID' : pmc ? 'PMCID' : doi ? 'DOI' : null;
  if (via) {
    const [id] = pm ? [pm] : await buscar(pmc ? `${pmc}[pmcid]` : `"${doi}"[doi]`);
    if (id) await traerFichas([id]);
    const f = fichas.get(id);
    if (f && coincide(f, linea)) return { via, f, estado: 'coincide' };
    const real = (await porTitulo(linea)).find((x) => coincide(x, linea));
    if (real) return { via, f: real, enlazaba: f, estado: f ? 'enlace corregido' : 'coincide' };
    return { via, f, estado: f ? 'apunta a otro' : 'no aparece' };
  }
  if (/https?:\/\//.test(linea)) return { via: 'web', estado: 'web' };
  const f = (await porTitulo(linea)).find((x) => coincide(x, linea));
  return { via: 'título', f, estado: f ? 'coincide' : 'no aparece' };
}
async function auditar(carpetas) {
  const informe = [];
  for (const carpeta of carpetas) {
    for (const archivo of readdirSync(path.join(DIR_ART, carpeta)).filter((x) => x.endsWith('.md'))) {
      const ruta = path.join(DIR_ART, carpeta, archivo);
      const md = readFileSync(ruta, 'utf8');
      const { refs } = partir(md);
      let nuevo = md;
      for (const linea of refs.filter((l) => /^\s*([-*]|\d+\.)\s+\S/.test(l))) {
        const r = await resolver(linea);
        const estado = r.f && RETRACTADO(r.f) ? 'RETRACTADO' : r.estado;
        informe.push({ slug: archivo.slice(0, -3), carpeta, estado, via: r.via, linea: linea.trim(), pubmed: r.f ? vancouver(r.f) : null, enlazaba: r.enlazaba ? vancouver(r.enlazaba) : undefined });
        if (opciones.aplicar && ['coincide', 'enlace corregido'].includes(estado)) {
          nuevo = nuevo.replace(linea, () => `${linea.match(/^\s*([-*]|\d+\.)\s+/)[0]}${vancouver(r.f)}`);
        }
      }
      if (nuevo !== md) writeFileSync(ruta, nuevo);
    }
  }
  const cuenta = {};
  for (const x of informe) cuenta[x.estado] = (cuenta[x.estado] || 0) + 1;
  console.log(cuenta);
  if (opciones.informe) writeFileSync(path.resolve(opciones.informe), `${JSON.stringify(informe, null, 1)}\n`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  if (modo === 'compilar' && pedidos.length) for (const s of pedidos) await compilar(s);
  else if (modo === 'verificar' && pedidos.length) {
    let malos = 0;
    for (const s of pedidos) malos += await verificar(s);
    process.exit(malos ? 1 : 0);
  } else if (modo === 'auditar') await auditar(pedidos.length ? pedidos : ['atencion-farmaceutica', 'salud', 'feliz-sin-tiroides', 'calidad-farmaceutica']);
  else { console.error('Uso: node scripts/referencias-vancouver.mjs <compilar|verificar> <slug…> | auditar [carpeta…] [--aplicar] [--informe=x.json]'); process.exit(2); }
}
