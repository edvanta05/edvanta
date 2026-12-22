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
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { sinCitas, partirCitas } from '../api/lib/citas-vancouver.js';
import { leerExperiencia, textoDeExperiencia } from '../api/lib/experiencia.js';
import { palabrasDeLectura, revisarPlantilla } from '../api/lib/plantilla-clase.js';
import { CASOS } from '../src/data/casosClinicos/index.js';
import { EXAMENES } from '../src/data/examenes/index.js';
import { MONOGRAFIAS } from '../src/data/vademecum/index.js';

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
  let vecino;
  // Otra unidad a medio escribir no detiene el control de esta.
  try { vecino = await abrir(c); } catch (e) { if (c === clave) throw e; console.warn(`Aviso: no se pudo leer ${c} (${e.message}).`); continue; }
  for (const x of vecino.CLASES) {
    // La versión anterior de la misma clase no cuenta como copia de otra.
    otras.push({ clave: c, titulo: x.titulo, s: secuencias((x.secciones || []).flatMap((s) => s.parrafos).join(' ')) });
  }
}

const lista = (x) => (Array.isArray(x) ? x : Object.values(x)).map((y) => y.slug);
const PAGINAS = { vademecum: new Set(lista(MONOGRAFIAS)), 'casos-clinicos': new Set(lista(CASOS)), examenes: new Set(lista(EXAMENES)) };
/** ¿La página a la que lleva un llamado existe en el sitio? null si no se puede saber aquí. */
const existe = (ruta) => { const [, seccion, slug] = ruta.split('/'); return PAGINAS[seccion] && slug ? PAGINAS[seccion].has(slug) : null; };
const usadas = new Map();
/** Créditos leídos del XML de cada artículo (scripts/imagenes-revista.py). */
const registro = path.join(contenido, clave, 'imagenes.json');
const IMAGENES = existsSync(registro) ? JSON.parse(readFileSync(registro, 'utf8')) : null;

/** Títulos de la plataforma, si el curso ya tiene su temario en docs/temarios. */
const temarios = path.join(raiz, 'docs', 'temarios');
const temario = (existsSync(temarios) ? readdirSync(temarios) : []).map((f) => readFileSync(path.join(temarios, f), 'utf8')).find((t) => t.startsWith(`# Temario: ${CURSO}\n`));

let fallos = 0;
for (const { titulo, unidad: _u, ...exp } of CLASES) {
  const errores = [];
  const avisos = [];
  let d;
  try { d = leerExperiencia(exp); } catch (e) { console.error(`✗ ${titulo}\n    ${e.message} (${e.field})`); fallos += 1; continue; }
  const n = palabrasDeLectura(d);
  errores.push(...revisarPlantilla(d));
  if (d.estiloCitas !== 'vancouver') errores.push('no usa citas Vancouver');
  const figuras = (d.figuras || []).filter((f) => f.tipo !== 'clave');
  for (const m of d.ilustraciones || []) {
    if (!existsSync(path.join(raiz, 'public', m.src))) errores.push(`no existe la imagen ${m.src}`);
    if (m.tipo === 'lamina' && !m.src.endsWith('.svg')) errores.push(`la lámina va en SVG: ${m.src}`);
    if (m.tipo === 'revista' && m.src.endsWith('.svg')) errores.push(`la imagen de revista no es un dibujo: ${m.src}`);
    if (m.tipo === 'revista' && IMAGENES) {
      const r = IMAGENES[m.src];
      if (!r) errores.push(`${m.src} no está en imagenes.json: guárdala con scripts/imagenes-revista.py`);
      else {
        for (const k of ['fuente', 'url', 'licencia']) if (m.credito[k] !== r.credito[k]) errores.push(`el crédito de ${m.src} no coincide con el artículo: «${r.credito[k]}»`);
        if (m.ancho !== r.ancho || m.alto !== r.alto) errores.push(`${m.src} mide ${r.ancho} × ${r.alto}`);
        if (r.recorte && !m.credito.cambios) errores.push(`${m.src} se recortó: dilo en «cambios»`);
      }
    }
    if (usadas.has(m.src)) errores.push(`la imagen ${m.src} ya la usa «${usadas.get(m.src)}»`);
    usadas.set(m.src, titulo);
  }
  for (const a of d.acciones || []) {
    if (existe(a.ruta) === false) errores.push(`el llamado «${a.boton}» lleva a una página que no existe: ${a.ruta}`);
    else if (existe(a.ruta) === null) avisos.push(`revisar a mano el llamado «${a.boton}»: ${a.ruta}`);
  }
  d.secciones.forEach((s, i) => { if (!s.parrafos.some((p) => partirCitas(p).some((x) => x.numeros))) errores.push(`la sección ${i + 1} no cita ninguna fuente`); });
  const evaluados = new Set([...(d.pausas || []), d.practica, d.caso, ...d.comprueba].flatMap((x) => x?.objetivo || []));
  d.objetivos.forEach((_, i) => { if (!evaluados.has(i + 1)) errores.push(`ninguna pregunta comprueba el objetivo ${i + 1}`); });
  for (const q of [...(d.pausas || []), d.caso].filter(Boolean)) {
    const ok = q.opciones.find((o) => o.correcta).texto.length;
    const resto = q.opciones.filter((o) => !o.correcta).map((o) => o.texto.length);
    if (ok > Math.max(...resto) * 1.25) avisos.push(`la opción correcta se delata por larga: «${q.pregunta.slice(0, 50)}…»`);
  }
  if (temario && !temario.includes(`. ${titulo} — \``)) errores.push('el título no es el de la plataforma (docs/temarios)');
  // Karla lo pidió así: toda clase abre dándole la bienvenida al curso, por su nombre.
  if (d.bienvenida && !(/bienvenid/i.test(d.bienvenida.texto) && d.bienvenida.texto.includes(CURSO))) errores.push(`la bienvenida no saluda al «${CURSO}»`);
  if (/\bESCRIBIR\b/.test(JSON.stringify(d))) errores.push('quedan textos por escribir («ESCRIBIR»)');
  const relleno = JSON.stringify(d).match(RELLENO);
  if (relleno) avisos.push(`frase de relleno: «${relleno[0]}»`);
  const largas = lectura(d).split(/(?<=[.!?])\s+/).filter((f) => palabras(f).length > 40);
  if (largas.length) avisos.push(`${largas.length} frase(s) de más de 40 palabras: «${largas[0].slice(0, 60)}…»`);
  // La clase se entiende sin mirarla (docs/PLANTILLA-CLASE.md, «Tono de podcast»).
  const oido = [d.bienvenida?.texto, d.objetivo, d.gancho.texto, lectura(d)].filter(Boolean).join(' ');
  const frases = sinCitas(oido).replaceAll('**', '').split(/(?<=[.!?])\s+/).map((f) => palabras(f).length);
  const media = frases.reduce((s, x) => s + x, 0) / frases.length;
  if (media > 16) errores.push(`para escuchar: las frases tienen ${media.toFixed(1)} palabras en promedio; máximo 16`);
  const parentesis = sinCitas(oido).match(/\([^)]*\)/g) || [];
  if (parentesis.length) errores.push(`para escuchar: ${parentesis.length} paréntesis en la lectura, por ejemplo ${parentesis[0]}`);
  const signos = sinCitas(oido).replaceAll('mg/dL', '').match(/[≥≤→×<>]|\S\/\S/g);
  if (signos) errores.push(`para escuchar: hay signos en la lectura («${signos[0]}»); escríbelos en palabras`);
  const ubicacion = oido.match(/\b(?:abajo|arriba|siguiente tabla|tabla siguiente|la figura \d)\b/i);
  if (ubicacion) avisos.push(`para escuchar: «${ubicacion[0]}» obliga a mirar`);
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
  console.log(`${errores.length ? '✗' : '✓'} ${titulo}\n    ${n} palabras de lectura · ${(d.ilustraciones || []).length} imágenes · ${figuras.length} figuras · ${(d.acciones || []).length} llamados · ${d.referencias.length} referencias · ${(d.pausas || []).length} pausas`);
  errores.forEach((e) => console.log(`    ERROR  ${e}`));
  avisos.forEach((e) => console.log(`    aviso  ${e}`));
  if (errores.length) fallos += 1;
}
console.log(`\n${CURSO}: ${CLASES.length - fallos} de ${CLASES.length} clases pasan el control.`);
process.exit(fallos ? 1 : 0);
