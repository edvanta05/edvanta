/**
 * Control de las clases del formato de diciembre de 2026.
 *
 *   node scripts/revisar-clases-texto.mjs <clave> [enlaces]
 *
 * Revisa lo que una máquina puede medir (docs/PROMPT-MAESTRO-CLASES.md, 1.5).
 * No reemplaza la revisión científica ni la de Karla. Con «enlaces» abre cada
 * dirección: 404 es un error; 403 o sin respuesta se lista para mirarlo a mano.
 */
import path from 'node:path';
import { readdirSync, existsSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { sinCitas, partirCitas } from '../api/lib/citas-vancouver.js';
import { leerExperiencia, textoDeExperiencia } from '../api/lib/experiencia.js';

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const contenido = path.join(raiz, 'contenido', 'experiencias');
const [clave, accion] = process.argv.slice(2);
if (!clave || !existsSync(path.join(contenido, clave, 'index.mjs'))) {
  console.error('Uso: node scripts/revisar-clases-texto.mjs <clave> [enlaces]');
  process.exit(2);
}
const abrir = (c) => import(pathToFileURL(path.join(contenido, c, 'index.mjs')).href);
const { CURSO, CLASES } = await abrir(clave);

const palabras = (t) => sinCitas(t).replaceAll('**', '').split(/\s+/).filter(Boolean);
const lectura = (d) => d.secciones.flatMap((s) => s.parrafos).join(' ');
/** Parecido entre dos textos: proporción de secuencias de 5 palabras en común. */
const secuencias = (t) => { const p = palabras(t.toLowerCase()).map((x) => x.replace(/[^\p{L}\p{N}]/gu, '')); return new Set(p.slice(4).map((_, i) => p.slice(i, i + 5).join(' '))); };
const parecido = (a, b) => { const c = [...a].filter((x) => b.has(x)).length; return c / Math.max(1, Math.min(a.size, b.size)); };

/** Frases de relleno y tono mecánico que no se publican. */
const RELLENO = /\b(es importante destacar|cabe destacar|cabe resaltar|en este sentido|hoy en día|juega un papel|un papel (?:clave|fundamental|crucial)|en resumen,|en conclusión,|sin duda|es fundamental)\b/i;

const otras = [];
for (const c of readdirSync(contenido).filter((x) => existsSync(path.join(contenido, x, 'index.mjs')))) {
  for (const x of (await abrir(c)).CLASES) {
    // La versión anterior de la misma clase no cuenta como copia de otra.
    otras.push({ clave: c, titulo: x.titulo, s: secuencias((x.secciones || []).flatMap((s) => s.parrafos).join(' ')) });
  }
}

let fallos = 0;
for (const { titulo, unidad: _u, ...exp } of CLASES) {
  const errores = [];
  const avisos = [];
  let d;
  try { d = leerExperiencia(exp); } catch (e) { console.error(`✗ ${titulo}\n    ${e.message} (${e.field})`); fallos += 1; continue; }
  const n = palabras(lectura(d)).length;
  if (d.estiloCitas !== 'vancouver') errores.push('no usa citas Vancouver');
  if (n < 900 || n > 1500) errores.push(`la lectura tiene ${n} palabras; van de 900 a 1.500`);
  const figuras = (d.figuras || []).filter((f) => f.tipo !== 'clave');
  if (figuras.length < 2) errores.push(`${figuras.length} figuras; van 2 o más`);
  if (d.referencias.length < 4) errores.push(`${d.referencias.length} referencias; van 4 o más`);
  d.secciones.forEach((s, i) => { if (!s.parrafos.some((p) => partirCitas(p).some((x) => x.numeros))) errores.push(`la sección ${i + 1} no cita ninguna fuente`); });
  if (!d.activacion) errores.push('falta la activación');
  if (!d.ejemploResuelto) errores.push('falta el ejemplo resuelto');
  if (!d.practica) errores.push('falta la práctica');
  if (!d.caso) errores.push('falta el caso');
  if ((d.pausas || []).length < Math.floor(d.secciones.length / 2) - 1) errores.push('faltan pausas: una cada dos secciones');
  const evaluados = new Set([...(d.pausas || []), d.practica, d.caso, ...d.comprueba].flatMap((x) => x?.objetivo || []));
  d.objetivos.forEach((_, i) => { if (!evaluados.has(i + 1)) errores.push(`ninguna pregunta comprueba el objetivo ${i + 1}`); });
  for (const q of [...(d.pausas || []), d.caso].filter(Boolean)) {
    const ok = q.opciones.find((o) => o.correcta).texto.length;
    const resto = q.opciones.filter((o) => !o.correcta).map((o) => o.texto.length);
    if (ok > Math.max(...resto) * 1.25) avisos.push(`la opción correcta se delata por larga: «${q.pregunta.slice(0, 50)}…»`);
  }
  const relleno = JSON.stringify(d).match(RELLENO);
  if (relleno) avisos.push(`frase de relleno: «${relleno[0]}»`);
  const largas = lectura(d).split(/(?<=[.!?])\s+/).filter((f) => palabras(f).length > 40);
  if (largas.length) avisos.push(`${largas.length} frase(s) de más de 40 palabras: «${largas[0].slice(0, 60)}…»`);
  const mia = secuencias(lectura(d));
  for (const o of otras) {
    if (o.titulo === titulo) continue;
    const p = parecido(mia, o.s);
    if (p >= 0.3) errores.push(`se parece un ${Math.round(p * 100)} % a «${o.titulo}» (${o.clave})`);
  }
  if (/\[\d/.test(textoDeExperiencia(d))) errores.push('el texto para metadatos lleva números de cita');
  if (accion === 'enlaces') {
    const vistos = await Promise.all(d.referencias.map(async (r) => {
      try { return [r.url, (await fetch(r.url, { redirect: 'follow', signal: AbortSignal.timeout(20_000) })).status]; } catch { return [r.url, 0]; }
    }));
    for (const [u, s] of vistos) {
      if (s === 404 || s === 410) errores.push(`enlace caído (${s}): ${u}`);
      else if (s < 200 || s >= 400) avisos.push(`revisar a mano (${s || 'sin respuesta'}): ${u}`);
    }
  }
  console.log(`${errores.length ? '✗' : '✓'} ${titulo}\n    ${n} palabras de lectura · ${figuras.length} figuras · ${d.referencias.length} referencias · ${(d.pausas || []).length} pausas`);
  errores.forEach((e) => console.log(`    ERROR  ${e}`));
  avisos.forEach((e) => console.log(`    aviso  ${e}`));
  if (errores.length) fallos += 1;
}
console.log(`\n${CURSO}: ${CLASES.length - fallos} de ${CLASES.length} clases pasan el control.`);
process.exit(fallos ? 1 : 0);
