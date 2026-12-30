#!/usr/bin/env node
/**
 * ============================================================
 *  auditar-contenido-salud.mjs — Puntaje de confianza de TODO el contenido
 *  de salud del sitio, y en qué orden conviene arreglarlo.
 *
 *  Mide cada artículo de salud, ficha de /medicamentos, ficha de /salud,
 *  monografía del vademécum y enfermedad, de 0 a 100:
 *
 *    Evidencia      40  fuentes de primer nivel, enlazadas a su documento
 *                       (no a una portada) y citadas junto al dato
 *    Originalidad   25  parecido con otras páginas y frases repetidas en serie
 *    Profundidad    20  palabras propias (sin las frases repetidas)
 *    Confianza      15  revisión clínica con fecha, y texto no posterior a ella
 *
 *  El puntaje mide si la página SE PUEDE COMPROBAR, no si lo que dice es
 *  cierto: eso lo decide la lectura contra la fuente (agente
 *  verificador-de-evidencia) y la revisión de Karla.
 *
 *  Además lista los choques de intención (canibalismo): páginas del mismo
 *  público que responden la misma búsqueda.
 *
 *  Uso:
 *    node scripts/auditar-contenido-salud.mjs            escribe seo/calidad/auditoria.{md,json}
 *    node scripts/auditar-contenido-salud.mjs <slug|ruta> …   solo muestra esas páginas
 * ============================================================
 */
import { readFileSync, readdirSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { articulos } from '../src/data/articulos.js';
import { esContenidoDeSalud, robotsDeArticulo, esLoteMasivo } from '../src/lib/seo/indexabilidad.js';
import { FICHAS, REVISION_FICHAS, robotsDeFicha } from '../src/data/medicamentos/fichas.js';
import { FICHAS_AMPLIADAS } from '../src/data/medicamentos/ampliadas.js';
import { BIBLIOTECA_SALUD, REVISION_BIBLIOTECA, robotsDeArticuloSalud } from '../src/data/salud/biblioteca.js';
import { MONOGRAFIAS } from '../src/data/vademecum/index.js';
import { enfermedades } from '../src/data/enfermedades.js';

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const pedidos = process.argv.slice(2).filter((a) => !a.startsWith('--'));

const sinTildes = (s) => String(s ?? '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const tokens = (s) => sinTildes(s).replace(/[^a-z0-9]+/g, ' ').trim().split(/\s+/).filter(Boolean);
/** Todo el texto y los enlaces de un objeto de datos, en orden. */
const aplanar = (v) => (v == null || typeof v === 'boolean' ? ''
  : typeof v === 'object' ? Object.values(v).map(aplanar).join('\n') : String(v));

// ── Fuentes ─────────────────────────────────────────────────
// Primer nivel: agencias, guías, revisiones y literatura indexada.
const PRIMER_NIVEL = /(^|\.)(aemps\.es|aemps\.gob\.es|fda\.gov|dailymed\.nlm\.nih\.gov|pubmed\.ncbi\.nlm\.nih\.gov|pmc\.ncbi\.nlm\.nih\.gov|ncbi\.nlm\.nih\.gov|nih\.gov|cdc\.gov|who\.int|paho\.org|ema\.europa\.eu|invima\.gov\.co|minsalud\.gov\.co|datos\.gov\.co|funcionpublica\.gov\.co|ins\.gov\.co|iets\.org\.co|cochranelibrary\.com|cochrane\.org|nice\.org\.uk|doi\.org|scielo\.org(\.co)?|acc\.org|ahajournals\.org|escardio\.org|diabetesjournals\.org|thyroid\.org|cancer\.gov|ginasthma\.org|goldcopd\.org|gastro\.org|kdigo\.org|idsociety\.org|crediblemeds\.org|nejm\.org|thelancet\.com|jamanetwork\.com|bmj\.com|academic\.oup\.com|nature\.com|link\.springer\.com|sciencedirect\.com|wiley\.com|liebertpub\.com|frontiersin\.org|mdpi\.com)$/;
const SEGUNDO_NIVEL = /(^|\.)(medlineplus\.gov|gov|gov\.co|edu|edu\.co|mayoclinic\.org|heart\.org|diabetes\.org|nhs\.uk|gob\.es|europa\.eu|iso\.org|ich\.org)$/;
const analizarFuentes = (texto) => {
  const urls = new Set([...texto.matchAll(/https?:\/\/[^\s)"'<>\]]+/g)].map((m) => m[0].replace(/[.,;]+$/, '')));
  // Muchas referencias van con «doi:10.…» sin enlace: también llevan a su documento.
  for (const m of texto.matchAll(/\bdoi:\s*(10\.\d{4,}\/[^\s"'<>|]+)/gi)) urls.add(`https://doi.org/${m[1].replace(/[.,;)]+$/, '')}`);
  let primarias = 0; let secundarias = 0; let portadas = 0;
  for (const u of urls) {
    let url; try { url = new URL(u); } catch { continue; }
    const host = url.hostname.replace(/^www\./, '');
    const nivel = host === 'medlineplus.gov' ? 2 : PRIMER_NIVEL.test(host) ? 1 : SEGUNDO_NIVEL.test(host) ? 2 : 0;
    if (!nivel) continue;
    // Una portada no respalda un dato concreto.
    if (url.pathname.replace(/\/(es|en|spanish|index\.html?)?\/?$/, '').length < 2 && !url.search) { portadas++; continue; }
    if (nivel === 1) primarias++; else secundarias++;
  }
  return { primarias, secundarias, portadas };
};
/** Citas junto al dato: [1], o un enlace externo dentro del cuerpo (no en «Fuentes»). */
const contarCitas = (texto) => {
  const cuerpo = texto.split(/\n#{2,3}\s*(?:Fuentes|Referencias|Bibliograf)/i)[0];
  return (cuerpo.match(/\[\d{1,2}\](?!\()/g) || []).length + (cuerpo.match(/\]\(https?:\/\/(?!(?:www\.)?edvanta\.co)/g) || []).length;
};

// ── Páginas ─────────────────────────────────────────────────
const paginas = [];
const sumar = (p) => paginas.push({ ...p, indexa: /^index/.test(p.robots) });
for (const a of articulos) {
  if (!esContenidoDeSalud(a) || esLoteMasivo(a)) continue;
  const archivo = path.join(RAIZ, 'public', String(a.mdPath || '').replace(/^\//, ''));
  if (!a.mdPath || !existsSync(archivo)) continue;
  sumar({ tipo: 'artículo', ruta: `/articulos/${a.slug}`, slug: a.slug, titulo: a.title, publico: a.publico || '', texto: readFileSync(archivo, 'utf8'), revisado: a.reviewedAt, actualizado: a.updated || a.date, robots: robotsDeArticulo(a), archivo: path.relative(RAIZ, archivo) });
}
for (const f of FICHAS) {
  const amp = FICHAS_AMPLIADAS[f.slug];
  sumar({ tipo: 'medicamento', ruta: `/medicamentos/${f.slug}`, slug: f.slug, titulo: `${f.nombre}: para qué sirve`, publico: 'pacientes', texto: aplanar(amp || [f.clase, f.para, f.cuidados, f.efectos]), ampliada: Boolean(amp), revisado: amp ? null : REVISION_FICHAS[f.slug]?.reviewedAt, robots: robotsDeFicha(f.slug), archivo: amp ? 'src/data/medicamentos/ampliadas.js' : 'src/data/medicamentos/fichas.js' });
}
for (const f of BIBLIOTECA_SALUD) sumar({ tipo: 'salud', ruta: `/salud/${f.slug}`, slug: f.slug, titulo: `${f.nombre}: para qué sirve`, publico: 'pacientes', texto: aplanar([f.para, f.precauciones, f.evidencia, f.ampliada]), revisado: REVISION_BIBLIOTECA[f.slug]?.reviewedAt, robots: robotsDeArticuloSalud(f.slug), archivo: 'src/data/salud/biblioteca.js' });
for (const m of MONOGRAFIAS) sumar({ tipo: 'vademécum', ruta: `/vademecum/${m.slug}`, slug: m.slug, titulo: m.titulo || m.nombre, publico: 'profesionales', texto: aplanar([m.resumen, m.datosClave, m.secciones, m.preguntas, m.referencias]), revisado: m.reviewedAt, actualizado: m.actualizado, robots: m.reviewedAt ? 'index' : 'noindex', archivo: `src/data/vademecum (${m.slug})` });
for (const e of enfermedades) sumar({ tipo: 'enfermedad', ruta: `/enfermedades/${e.slug}`, slug: e.slug, titulo: e.title || e.titulo || e.nombre || e.slug, publico: 'pacientes', texto: aplanar(e), revisado: e.reviewedAt, robots: e.reviewedAt ? 'index' : 'noindex', archivo: 'src/data/enfermedades.js' });

// ── Repetición: índice invertido (rápido: una pasada, sin comparar todos con todos) ──
const visible = (t) => t.replace(/!\[[^\]]*\]\([^)]*\)/g, ' ').replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/https?:\/\/\S+/g, ' ');
const porTeja = new Map(); const porFrase = new Map();
paginas.forEach((p, i) => {
  // Las fuentes se comparan aparte: dos fármacos pueden citar la misma guía sin repetir contenido.
  const cuerpo = visible(p.texto.split(/\n#{2,3}\s*(?:Fuentes|Referencias|Bibliograf)/i)[0]);
  const t = tokens(cuerpo);
  p.palabras = t.length;
  p.tejas = new Set();
  for (let k = 0; k + 5 <= t.length; k++) p.tejas.add(t.slice(k, k + 5).join(' '));
  for (const x of p.tejas) { const l = porTeja.get(x); if (l) l.push(i); else porTeja.set(x, [i]); }
  p.frases = [...new Set(cuerpo.split(/(?<=[.!?])\s+|\n+/).map((f) => tokens(f)).filter((f) => f.length >= 8).map((f) => f.join(' ')))];
  for (const x of p.frases) { const l = porFrase.get(x); if (l) l.push(i); else porFrase.set(x, [i]); }
});
for (const [i, p] of paginas.entries()) {
  const comunes = new Map();
  for (const x of p.tejas) for (const j of porTeja.get(x)) if (j !== i) comunes.set(j, (comunes.get(j) || 0) + 1);
  p.similitud = 0; p.parecidaA = '';
  for (const [j, n] of comunes) {
    const s = n / (p.tejas.size + paginas[j].tejas.size - n);
    if (s > p.similitud) { p.similitud = s; p.parecidaA = paginas[j].ruta; }
  }
  const serie = p.frases.filter((x) => porFrase.get(x).length >= 3);
  p.palabrasEnSerie = serie.reduce((n, x) => n + x.split(' ').length, 0);
  p.enSerie = p.palabras ? p.palabrasEnSerie / p.palabras : 0;
  p.ejemploEnSerie = serie[0] || '';
}

// ── Puntaje ─────────────────────────────────────────────────
const tope = (v, max) => Math.max(0, Math.min(max, v));
for (const p of paginas) {
  Object.assign(p, analizarFuentes(p.texto), { citas: contarCitas(p.texto) });
  const propias = p.palabras - p.palabrasEnSerie;
  const porMil = p.palabras ? (p.citas / p.palabras) * 1000 : 0;
  const evidencia = tope(p.primarias * 8 + p.secundarias * 3, 24) + tope(porMil * 2, 16);
  const originalidad = tope(25 - Math.max(0, p.similitud - 0.08) * 90 - p.enSerie * 60, 25);
  const profundidad = tope((propias / 900) * 20, 20);
  const vigente = p.revisado && (!p.actualizado || p.actualizado <= p.revisado);
  const confianza = p.revisado ? (vigente ? 15 : 8) : 0;
  p.partes = { evidencia: Math.round(evidencia), originalidad: Math.round(originalidad), profundidad: Math.round(profundidad), confianza };
  p.puntaje = Object.values(p.partes).reduce((a, b) => a + b, 0);
}

// ── Demanda: keywords del CSV y del backlog ─────────────────
const demanda = new Map();
const dirKw = path.join(RAIZ, 'seo', 'articulos');
for (const f of readdirSync(dirKw).filter((x) => /^keywords-.*\.csv$/.test(x))) {
  const [cab, ...filas] = readFileSync(path.join(dirKw, f), 'utf8').replace(/^﻿/, '').trim().split(/\r?\n/);
  const col = cab.split(';').map((c) => c.trim());
  const iK = col.indexOf('keyword'); const iV = col.indexOf('volumen_mes'); const iU = col.indexOf('url_actual');
  for (const l of filas) {
    const c = l.split(';'); const v = Number(c[iV]) || 0;
    const url = String(c[iU] || '').replace(/^https?:\/\/[^/]+/, '').replace(/\/$/, '');
    if (url) demanda.set(url, (demanda.get(url) || 0) + v);
    else demanda.set(`kw:${sinTildes(c[iK])}`, v);
  }
}
for (const p of paginas) p.busquedas = demanda.get(p.ruta) || 0;
// Lo que más afecta: página visible en Google, con búsquedas y con puntaje bajo.
const RIESGO = /embaraz|lactan|dosis|insulin|anticoag|warfarin|tiroid|levotirox|antibiot|cancer|quimio|opioid|tramadol|infart|suicid|diabet|presion|asma/;
for (const p of paginas) {
  const riesgo = RIESGO.test(sinTildes(`${p.slug} ${p.titulo}`)) ? 1.3 : 1;
  p.prioridad = Math.round((100 - p.puntaje) * (p.indexa ? 1 : 0.25) * (1 + Math.log10(1 + p.busquedas) / 4) * riesgo);
}

// ── Canibalismo: mismo público, misma búsqueda ──────────────
const HUECAS = new Set('a al como con de del el en es la las lo los o para por que se su sus un una y sirve guia completa paso cual son si tu mi cuando colombia 2025 2026 edvanta sobre desde sin ser hay sintoma tratamiento medicamento ajuste farmaco curso'.split(' '));
const huella = (p) => new Set(tokens(p.slug.replace(/-/g, ' ')).filter((t) => !HUECAS.has(t) && !HUECAS.has(t.replace(/s$/, ''))).map((t) => t.replace(/(es|s)$/, '')));
const choques = [];
const pub = (p) => (p.publico === 'pacientes' ? 'pacientes' : 'profesionales');
paginas.forEach((p) => { p.huella = huella(p); });
for (let i = 0; i < paginas.length; i++) for (let j = i + 1; j < paginas.length; j++) {
  const a = paginas[i]; const b = paginas[j];
  if (pub(a) !== pub(b) || !a.huella.size || !b.huella.size) continue;
  let n = 0; for (const t of a.huella) if (b.huella.has(t)) n++;
  const s = n / (a.huella.size + b.huella.size - n);
  if (s >= 0.6) choques.push({ a: a.ruta, b: b.ruta, solape: Number(s.toFixed(2)), activo: a.indexa && b.indexa, puntajeA: a.puntaje, puntajeB: b.puntaje });
}
choques.sort((x, y) => Number(y.activo) - Number(x.activo) || y.solape - x.solape);

// ── Salida ──────────────────────────────────────────────────
const fila = (p) => `| ${p.puntaje} | ${p.partes.evidencia}/${p.partes.originalidad}/${p.partes.profundidad}/${p.partes.confianza} | \`${p.ruta}\` | ${p.palabras} | ${p.primarias}+${p.secundarias} | ${p.citas} | ${p.similitud.toFixed(2)} | ${Math.round(p.enSerie * 100)} % | ${p.busquedas || ''} | ${p.prioridad} |`;
const CAB = '| Puntaje | E/O/P/C | Página | Palabras | Fuentes 1.º+2.º | Citas | Parecido | En serie | Búsq./mes | Prioridad |\n|---|---|---|---|---|---|---|---|---|---|';

if (pedidos.length) {
  const sel = paginas.filter((p) => pedidos.includes(p.slug) || pedidos.includes(p.ruta));
  console.log(CAB); sel.forEach((p) => { console.log(fila(p)); if (p.similitud > 0.15) console.log(`    ↳ se parece a ${p.parecidaA}`); });
  choques.filter((c) => sel.some((p) => p.ruta === c.a || p.ruta === c.b)).forEach((c) => console.log(`choque${c.activo ? ' ACTIVO' : ''} (${c.solape}): ${c.a} ↔ ${c.b}`));
  process.exit(sel.length ? 0 : 1);
}
const nivel = (n) => (n >= 80 ? 'alto' : n >= 60 ? 'medio' : n >= 40 ? 'bajo' : 'crítico');
const tipos = [...new Set(paginas.map((p) => p.tipo))];
const resumen = tipos.map((t) => {
  const l = paginas.filter((p) => p.tipo === t); const c = (n) => l.filter((p) => nivel(p.puntaje) === n).length;
  return `| ${t} | ${l.length} | ${l.filter((p) => p.indexa).length} | ${Math.round(l.reduce((s, p) => s + p.puntaje, 0) / l.length)} | ${c('alto')} | ${c('medio')} | ${c('bajo')} | ${c('crítico')} |`;
});
const orden = [...paginas].sort((a, b) => b.prioridad - a.prioridad);
const frases = [...porFrase].filter(([, l]) => l.filter((i) => paginas[i].tipo === 'artículo').length >= 5).sort((a, b) => b[1].length - a[1].length).slice(0, 40);
const md = `# Auditoría de confianza del contenido de salud

Generada por \`node scripts/auditar-contenido-salud.mjs\`. No se edita a mano.

El puntaje (0 a 100) mide si una página **se puede comprobar**: evidencia (40), originalidad (25), profundidad (20) y revisión vigente (15). No dice si lo escrito es cierto; eso lo decide la lectura contra la fuente y la revisión de Karla. Alto ≥ 80, medio 60-79, bajo 40-59, crítico < 40.

## Resumen

| Tipo | Páginas | En Google | Puntaje medio | Alto | Medio | Bajo | Crítico |
|---|---|---|---|---|---|---|---|
${resumen.join('\n')}

## Lo que más afecta (60 primeras)

Prioridad = lo que le falta a la página × si está en Google × sus búsquedas × su riesgo clínico.

${CAB}
${orden.slice(0, 60).map(fila).join('\n')}

## Choques de intención entre páginas que están en Google

| Solape | Página A | Puntaje | Página B | Puntaje |
|---|---|---|---|---|
${choques.filter((c) => c.activo).map((c) => `| ${c.solape} | \`${c.a}\` | ${c.puntajeA} | \`${c.b}\` | ${c.puntajeB} |`).join('\n') || '| — | ninguno | | | |'}

Hay ${choques.filter((c) => !c.activo).length} choques más en los que al menos una página ya está fuera del índice (ver \`auditoria.json\`).

## Frases repetidas en serie (en 5 artículos o más)

| Páginas | Frase |
|---|---|
${frases.map(([f, l]) => `| ${l.length} | ${f.slice(0, 160)} |`).join('\n') || '| — | ninguna |'}
`;
const DESTINO = path.join(RAIZ, 'seo', 'calidad');
mkdirSync(DESTINO, { recursive: true });
writeFileSync(path.join(DESTINO, 'auditoria.md'), md);
writeFileSync(path.join(DESTINO, 'auditoria.json'), `${JSON.stringify({
  paginas: orden.map((p) => ({ ruta: p.ruta, tipo: p.tipo, archivo: p.archivo, indexa: p.indexa, puntaje: p.puntaje, ...p.partes, palabras: p.palabras, primarias: p.primarias, secundarias: p.secundarias, portadas: p.portadas, citas: p.citas, similitud: Number(p.similitud.toFixed(2)), parecidaA: p.parecidaA, enSerie: Number(p.enSerie.toFixed(2)), busquedas: p.busquedas, prioridad: p.prioridad })),
  choques,
}, null, 1)}\n`);
console.log(md.split('## Frases')[0]);
