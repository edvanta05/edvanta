#!/usr/bin/env node
/**
 * ============================================================
 *  verificar-evidencia.mjs — Comprueba, afirmación por afirmación, que lo
 *  que dice una página de salud está en la fuente que cita.
 *
 *  Lee cada expediente de seo/calidad/evidencia/*.json y la página curada
 *  que respalda (src/data/enfermedadesCuradas/<slug>.js, o el .md de su
 *  campo «pagina» si es un artículo). Abre cada fuente
 *  en vivo y BLOQUEA (✗) si:
 *   - la fuente no abre, no existe en PubMed o fue retractada;
 *   - la cita literal del expediente no aparece en el texto de la fuente;
 *   - un [n] de la página no tiene afirmación en el expediente, o al revés;
 *   - una frase con cifras no lleva cita;
 *   - la página depende de una sola fuente o no llega al puntaje mínimo.
 *
 *  Puntaje (0-100): 50 citas literales halladas + 30 nivel de las fuentes
 *  + 20 vigencia. Mínimo para pasar a la revisión de Karla: 85.
 *
 *  Lo que NO hace: decidir si la frase en español dice lo mismo que la cita.
 *  Eso lo lee el agente verificador-de-evidencia y después Karla.
 *
 *  Uso:
 *    node scripts/verificar-evidencia.mjs [slug …]       (todos si no se da ninguno)
 *    node scripts/verificar-evidencia.mjs --sin-cache    vuelve a bajar las fuentes
 *    node scripts/verificar-evidencia.mjs --informe      escribe seo/calidad/evidencia.md
 *    node scripts/verificar-evidencia.mjs --texto=<url>  muestra el texto que ve el
 *         verificador (para copiar la cita literal); --buscar=<palabra> lo filtra
 * ============================================================
 */
import { readFileSync, readdirSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIR = path.join(RAIZ, 'seo', 'calidad', 'evidencia');
const CACHE = path.join(tmpdir(), 'edvanta-evidencia');
const argv = process.argv.slice(2);
const opcion = (n) => argv.find((a) => a === `--${n}` || a.startsWith(`--${n}=`));
const valor = (n) => (opcion(n) || '').split('=').slice(1).join('=');
const pedidos = argv.filter((a) => !a.startsWith('--'));
const MINIMO = 85;

/** Nivel de cada tipo de fuente. Una guía o la ficha técnica pesan más que una revisión narrativa. */
export const NIVEL = {
  guia: 5, 'ficha-tecnica': 5, 'revision-sistematica': 5, norma: 5,
  ensayo: 4, agencia: 4, cohorte: 3, revision: 3, otro: 1,
};
/** Años tras los que una fuente deja de sumar vigencia (la ficha y la agencia se leen como están hoy). */
const VIGENCIA = { guia: 11, 'revision-sistematica': 10, ensayo: 15, cohorte: 12, revision: 8, 'ficha-tecnica': 99, agencia: 99, norma: 99, otro: 0 };

const ENTIDADES = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', ndash: '-', mdash: '-', micro: 'µ', aacute: 'á', eacute: 'é', iacute: 'í', oacute: 'ó', uacute: 'ú', ntilde: 'ñ', uuml: 'ü', Aacute: 'Á', Eacute: 'É', Iacute: 'Í', Oacute: 'Ó', Uacute: 'Ú', Ntilde: 'Ñ', iquest: '¿', iexcl: '¡', deg: '°', ge: '≥', le: '≤', rsquo: "'", lsquo: "'", ldquo: '"', rdquo: '"', reg: '®', bull: '•' };
const aTexto = (html) => html
  .replace(/<(script|style|noscript)\b[\s\S]*?<\/\1>/gi, ' ')
  .replace(/<\/?(?:sup|sub|b|i|em|strong|a|span|xref|italic|bold|ext-link|named-content)\b[^>]*>/gi, '')
  .replace(/<[^>]+>/g, ' ')
  .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
  .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)))
  .replace(/&([a-zA-Z]+);/g, (m, n) => ENTIDADES[n] ?? m)
  .replace(/\s+/g, ' ').trim();
const normal = (s) => String(s).normalize('NFKC').toLowerCase()
  .replace(/[‐-―−]/g, '-').replace(/[‘’´`]/g, "'").replace(/[“”«»]/g, '"').replace(/μ/g, 'µ').replace(/[​­]/g, '')
  .replace(/\s*([-/=<>≤≥%()[\],;:.])\s*/g, '$1').replace(/\s+/g, ' ').trim();

const espera = (ms) => new Promise((r) => { setTimeout(r, ms); });
// NCBI admite 3 consultas por segundo sin clave: se piden en fila, espaciadas.
let turnoNcbi = Promise.resolve();
const conTurno = (url, fn) => {
  if (!/ncbi\.nlm\.nih\.gov/.test(url)) return fn();
  const salida = turnoNcbi.then(() => espera(400)).then(fn);
  turnoNcbi = salida.catch(() => {});
  return salida;
};
async function bajar(url) {
  mkdirSync(CACHE, { recursive: true });
  const archivo = path.join(CACHE, `${createHash('sha1').update(url).digest('hex')}.txt`);
  if (!opcion('sin-cache') && existsSync(archivo)) return readFileSync(archivo, 'utf8');
  let ultimo = '';
  for (let i = 0; i < 3; i++) {
    try {
      const r = await conTurno(url, () => fetch(url, { signal: AbortSignal.timeout(20000), headers: { 'user-agent': 'Mozilla/5.0 (verificacion de fuentes)', accept: 'text/html,application/xml,*/*' } }));
      if (r.ok) { const t = await r.text(); writeFileSync(archivo, t); return t; }
      ultimo = `HTTP ${r.status}`;
      if (r.status === 404) break;
    } catch (e) { ultimo = e.cause?.code || e.message; }
    await espera(700 * (i + 1));
  }
  throw new Error(ultimo);
}

const EUTILS = 'https://eutils.ncbi.nlm.nih.gov/entrez/eutils/efetch.fcgi';
/** Texto de la fuente. PubMed y PMC se leen por su API (la página web bloquea robots). */
export async function leerFuente(url) {
  const pmid = url.match(/pubmed\.ncbi\.nlm\.nih\.gov\/(\d+)/)?.[1];
  if (pmid) {
    const xml = await bajar(`${EUTILS}?db=pubmed&id=${pmid}&retmode=xml`);
    if (!xml.includes('<PubmedArticle')) throw new Error(`el PMID ${pmid} no existe`);
    if (/<PublicationType[^>]*>Retracted Publication</.test(xml)) throw new Error(`el PMID ${pmid} fue RETRACTADO`);
    // Sin la lista de referencias: citar un título de la bibliografía no respalda nada.
    return aTexto(xml.replace(/<ReferenceList>[\s\S]*<\/ReferenceList>/g, ' '));
  }
  const pmc = url.match(/pmc\.ncbi\.nlm\.nih\.gov\/articles\/PMC(\d+)/i)?.[1];
  if (pmc) {
    const xml = await bajar(`${EUTILS}?db=pmc&id=${pmc}&retmode=xml`);
    if (!/<body[\s>]/.test(xml)) throw new Error(`PMC${pmc} no entrega el texto completo por la API: cita el resumen de PubMed`);
    return aTexto(xml.replace(/<ref-list[\s\S]*?<\/ref-list>/g, ' '));
  }
  return aTexto(await bajar(url));
}

if (valor('texto')) {
  const t = await leerFuente(valor('texto'));
  const q = valor('buscar');
  if (!q) console.log(t);
  else {
    const re = new RegExp(q, 'gi'); let m; let n = 0; let fin = -1;
    while ((m = re.exec(t)) && n < 12) { if (m.index < fin) continue; n++; fin = m.index + 350; console.log(`… ${t.slice(Math.max(0, m.index - 250), fin)} …\n`); }
    if (!n) console.log(`«${q}» no aparece (${t.length} caracteres leídos).`);
  }
  process.exit(0);
}

const aplanar = (v) => (typeof v === 'string' ? [v] : v && typeof v === 'object' ? Object.values(v).flatMap(aplanar) : []);
const numeros = (s) => [...s.matchAll(/\[(\d{1,2})\]/g)].map((m) => Number(m[1]));
/** Frases con una cifra que hay que respaldar (no cuentan «T4», «paso 1» ni las líneas 123 y 106). */
const cifraSinCita = (texto) => texto.split(/(?<=[.!?])\s+(?=[A-ZÁÉÍÓÚÑ¿¡])/)
  .filter((f) => !/\[\d{1,2}\]/.test(f))
  .filter((f) => /\d/.test(f.replace(/\b(?:T3|T4|I-?131|B12|D3|FT4|HbA1c|TI-?RADS ?\d?|l[íi]nea 1(?:23|06)|123|diabetes tipo [12]|tipo [12])\b/gi, '')));

/** Un artículo .md como { fuentes, textos }: una línea, una viñeta o una fila es un texto. */
function leerMd(archivo) {
  const md = readFileSync(archivo, 'utf8').replace(/^---\n[\s\S]*?\n---\n/, '');
  const [cuerpo, resto = ''] = md.split(/\n## (?:Fuentes|Referencias)\s*\n/);
  const fuentes = [...resto.split(/\n## /)[0].matchAll(/^\d+\.\s+(.+)$/gm)].map((m) => ({ texto: m[1], url: m[1].match(/https?:\/\/[^\s)>]+/)?.[0].replace(/\.$/, '') }));
  let enCaso = false; const textos = []; const sinCifras = new Set();
  for (const l of cuerpo.split('\n')) {
    if (/^#+\s/.test(l)) { if (/^##\s/.test(l)) enCaso = /^##\s+Caso/i.test(l); continue; }
    const t = l.replace(/^\s*(?:[-*>]|\d+\.)\s+/, '').trim();
    if (!t || /^\|[\s|:-]+\|$/.test(t)) continue;
    textos.push(t);
    // Los datos del paciente y las cuentas de un caso inventado no llevan fuente; las reglas sí, y se citan arriba.
    if (enCaso) sinCifras.add(t);
  }
  return { fuentes, textos, sinCifras };
}

async function revisar(slug) {
  const exp = JSON.parse(readFileSync(path.join(DIR, `${slug}.json`), 'utf8'));
  const md = exp.pagina ? leerMd(path.join(RAIZ, exp.pagina)) : null;
  const pagina = md || (await import(pathToFileURL(path.join(RAIZ, exp.modulo || `src/data/enfermedadesCuradas/${slug}.js`)).href)).default;
  const fallas = []; const avisos = [];
  // Texto que ve el lector: sin las fuentes, los enlaces ni las notas internas.
  const { fuentes, seo, cambios, slug: _s, ...visible } = pagina;
  const textos = md ? md.textos : aplanar(visible);
  const porId = new Map(exp.fuentes.map((f) => [f.id, f]));

  for (const [i, f] of (fuentes || []).entries()) {
    const e = porId.get(i + 1);
    if (!e || e.url !== f.url) fallas.push(`la fuente [${i + 1}] de la página no coincide con la del expediente`);
  }
  if ((fuentes || []).length !== exp.fuentes.length) fallas.push(`la página lista ${(fuentes || []).length} fuentes y el expediente ${exp.fuentes.length}`);

  const leidas = new Map();
  await Promise.all(exp.fuentes.map(async (f) => {
    if (!NIVEL[f.tipo]) fallas.push(`[${f.id}] tipo de fuente desconocido: «${f.tipo}»`);
    try { leidas.set(f.id, normal(await leerFuente(f.url))); } catch (e) { fallas.push(`[${f.id}] no se pudo leer ${f.url}: ${e.message}`); }
  }));

  let halladas = 0;
  const usos = new Map();
  const cuerpo = textos.join('\n');
  const respaldados = new Set();
  for (const a of exp.afirmaciones) {
    usos.set(a.fuente, (usos.get(a.fuente) || 0) + 1);
    if (!cuerpo.includes(a.texto)) fallas.push(`el expediente respalda una frase que ya no está en la página: «${a.texto.slice(0, 90)}»`);
    else if (!numeros(a.texto).includes(a.fuente)) fallas.push(`la frase no lleva [${a.fuente}]: «${a.texto.slice(0, 90)}»`);
    else respaldados.add(`${a.fuente}|${a.texto}`);
    const trozos = String(a.cita).split(/\s*(?:…|\[\.\.\.\]|\.\.\.)\s*/).filter(Boolean);
    if (normal(a.cita).length < 25) { fallas.push(`cita demasiado corta para comprobar [${a.fuente}]: «${a.cita}»`); continue; }
    const fuente = leidas.get(a.fuente);
    if (!fuente) continue;
    if (trozos.every((t) => fuente.includes(normal(t)))) halladas++;
    else fallas.push(`[${a.fuente}] la cita NO está en la fuente: «${String(a.cita).slice(0, 140)}»`);
  }
  // Cada [n] de la página tiene que tener su afirmación en el expediente.
  for (const t of textos) for (const n of new Set(numeros(t))) {
    if (!exp.afirmaciones.some((a) => a.fuente === n && t.includes(a.texto))) fallas.push(`[${n}] sin respaldo en el expediente: «${t.slice(0, 110)}»`);
  }
  for (const t of textos) if (!md?.sinCifras.has(t)) for (const f of cifraSinCita(t.replace(/\]\([^)]*\)/g, ']'))) fallas.push(`cifra sin cita: «${f.slice(0, 130)}»`);

  const total = exp.afirmaciones.length || 1;
  const hoy = Number(String(exp.consultado).slice(0, 4));
  const media = exp.afirmaciones.reduce((s, a) => s + (NIVEL[porId.get(a.fuente)?.tipo] || 0), 0) / total;
  const vigentes = exp.fuentes.filter((f) => hoy - f.anio <= (VIGENCIA[f.tipo] ?? 0)).length / (exp.fuentes.length || 1);
  const puntaje = Math.round((halladas / total) * 50 + (media / 5) * 30 + vigentes * 20);
  const mayor = Math.max(...usos.values()) / total;
  // Un bloque corto (las señales de una comunidad, `modulo`) no necesita las fuentes de una página entera.
  const [minFuentes, maxDeUna] = exp.modulo ? [2, 0.75] : [4, 0.6];
  if (exp.fuentes.length < minFuentes) fallas.push(`solo ${exp.fuentes.length} fuentes (mínimo ${minFuentes})`);
  if (mayor > maxDeUna) fallas.push(`el ${Math.round(mayor * 100)} % de las afirmaciones sale de una sola fuente (máximo ${maxDeUna * 100} %)`);
  for (const f of exp.fuentes) if (!usos.has(f.id)) fallas.push(`la fuente [${f.id}] no respalda ninguna afirmación: quítala`);
  if (puntaje < MINIMO) fallas.push(`puntaje ${puntaje}, mínimo ${MINIMO}`);
  if (exp.discrepancias?.length) avisos.push(`${exp.discrepancias.length} discrepancias entre fuentes anotadas para Karla`);
  return { slug, ruta: exp.ruta || `/enfermedades/${slug}`, puntaje, halladas, total: exp.afirmaciones.length, fuentes: exp.fuentes.length, nivel: media.toFixed(1), palabras: cuerpo.split(/\s+/).length, fallas: [...new Set(fallas)], avisos };
}

const slugs = pedidos.length ? pedidos : readdirSync(DIR).filter((f) => f.endsWith('.json')).map((f) => f.slice(0, -5));
if (!slugs.length) { console.log('No hay expedientes en seo/calidad/evidencia/.'); process.exit(0); }
const res = await Promise.all(slugs.map((s) => revisar(s).catch((e) => ({ slug: s, ruta: s, puntaje: 0, halladas: 0, total: 0, fuentes: 0, nivel: '0', palabras: 0, fallas: [e.message], avisos: [] }))));
for (const r of res) {
  console.log(`${r.fallas.length ? '✗' : '✓'} ${r.slug}: ${r.puntaje}/100 · ${r.halladas}/${r.total} citas halladas en la fuente · ${r.fuentes} fuentes · nivel ${r.nivel}/5 · ${r.palabras} palabras`);
  r.fallas.forEach((f) => console.log(`    ✗ ${f}`)); r.avisos.forEach((f) => console.log(`    ⚠ ${f}`));
}
if (opcion('informe')) {
  writeFileSync(path.join(DIR, '..', 'evidencia.md'), `# Evidencia comprobada por página\n\nGenerado por \`node scripts/verificar-evidencia.mjs --informe\`. Cada cita literal se buscó en la fuente en vivo.\n\n| Página | Puntaje | Citas halladas | Fuentes | Nivel medio (de 5) | Palabras | Estado |\n|---|---|---|---|---|---|---|\n${res.map((r) => `| \`${r.ruta}\` | ${r.puntaje} | ${r.halladas}/${r.total} | ${r.fuentes} | ${r.nivel} | ${r.palabras} | ${r.fallas.length ? `✗ ${r.fallas.length} fallas` : '✓ lista para la revisión de Karla'} |`).join('\n')}\n`);
}
process.exit(res.some((r) => r.fallas.length) ? 1 : 0);
