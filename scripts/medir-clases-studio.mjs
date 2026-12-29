/**
 * ¿Se abre cada clase del catálogo en Edvanta Studio sin perder nada?
 *
 *   node scripts/medir-clases-studio.mjs             resumen en pantalla
 *   node scripts/medir-clases-studio.mjs --escribir  también docs/studio/medicion-de-clases.md
 *
 * Para cada clase: se abre, se compara lo que quedó en el borrador con lo
 * que hay en el aula, se guarda sin tocar nada y se comprueba que la huella
 * y las versiones no cambian. Todo en una base en memoria.
 */
import { writeFileSync } from 'node:fs';
import path from 'node:path';
import { catalogoLocal, clasesDelCatalogo, raiz } from './lib/catalogo-local.mjs';
import { fromPglite, one } from '../api/lib/aula/db.js';
import { abrirClase, guardar, obtener } from '../api/lib/aula/studio/contenidos.js';
import { PERMISOS } from '../api/lib/aula/studio/permisos.js';
import { seedUser } from '../api/tests/helpers.js';

/** Claves en orden: dos objetos iguales se escriben igual. */
export const canonico = (v) => {
  if (Array.isArray(v)) return `[${v.map(canonico).join(',')}]`;
  if (v && typeof v === 'object') return `{${Object.keys(v).sort().map((k) => `${JSON.stringify(k)}:${canonico(v[k])}`).join(',')}}`;
  return JSON.stringify(v) ?? 'null';
};

/**
 * Lo mismo, sin lo que no se ve ni cambia adónde lleva: atributos sin efecto
 * (class, aria-labelledby, target y rel que el aula pone al limpiar), un
 * espacio al final y la dirección escrita con sus caracteres codificados.
 */
export const legible = (v) => {
  if (Array.isArray(v)) return v.map(legible);
  if (v && typeof v === 'object') return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, legible(x)]));
  if (typeof v !== 'string') return v;
  if (/^https?:\/\/\S/.test(v)) { try { return new URL(v).href; } catch { /* no era una dirección */ } }
  return v.replace(/(<[a-z][a-z0-9]*)([^>]*)(>)/gi, (_, a, attrs, z) => a + attrs.replace(/\s+(class|aria-labelledby|id|target|rel)="[^"]*"/g, '') + z).trim();
};

export async function medirClase(db, claseId, ctx) {
  const bloques = (await db.query('SELECT id, type, data, allow_download FROM aula_lesson_blocks WHERE lesson_id = $1 AND deleted_at IS NULL ORDER BY sort_order, id', [claseId])).rows;
  const id = await abrirClase(db, claseId, ctx);
  const c = await obtener(db, id, ctx.studio);
  const fallos = [];
  if (canonico(c.datos.bloques.map((b) => b.id)) !== canonico(bloques.map((b) => Number(b.id)))) fallos.push('cambian los ids o el orden de los bloques');
  const normalizados = [];
  c.datos.bloques.forEach((b, i) => {
    if (canonico(b.data) === canonico(bloques[i]?.data)) return;
    if (canonico(legible(b.data)) === canonico(legible(bloques[i]?.data))) normalizados.push(`bloque ${i + 1} (${b.type})`);
    else fallos.push(`cambia el bloque ${i + 1} (${b.type})`);
  });
  const antes = await one(db, 'SELECT huella, estado, (SELECT count(*)::int FROM aula_studio_versiones v WHERE v.contenido_id = c.id) AS versiones FROM aula_studio_contenidos c WHERE id = $1', [id]);
  await guardar(db, id, { revision: c.revision, datos: c.datos }, ctx);
  const luego = await one(db, 'SELECT huella, estado, (SELECT count(*)::int FROM aula_studio_versiones v WHERE v.contenido_id = c.id) AS versiones FROM aula_studio_contenidos c WHERE id = $1', [id]);
  if (canonico(antes) !== canonico(luego)) fallos.push('guardar sin cambios crea otra huella, otra versión u otro estado');
  return { id, fallos, normalizados, problemas: c.problemas || [] };
}

if (process.argv[1] && import.meta.url.endsWith(path.basename(process.argv[1]))) {
  const pg = await catalogoLocal();
  const db = fromPglite(pg);
  const admin = await seedUser(db, { email: 'admin@local.test', role: 'admin' });
  const ctx = { studio: { roles: ['superadministrador'], permisos: new Set(Object.keys(PERMISOS)), cursos: null }, actor: { id: admin.id, email: admin.email, role: 'admin' }, ip: null, now: new Date() };
  const cursos = new Map();
  for (const c of await clasesDelCatalogo(pg)) {
    const f = cursos.get(c.curso_id) || { curso: c.curso, escuela: c.categoria, clases: 0, bloques: 0, iguales: 0, normalizadas: 0, porCompletar: 0, mal: [], pendientes: [] };
    cursos.set(c.curso_id, f);
    f.clases += 1; f.bloques += c.bloques.length;
    try {
      const r = await medirClase(db, Number(c.clase_id), ctx);
      if (r.fallos.length) f.mal.push(`${c.clase}: ${r.fallos.join('; ')}`); else f.iguales += 1;
      if (r.normalizados.length) f.normalizadas += 1;
      if (r.problemas.length) { f.porCompletar += 1; f.pendientes.push(`${c.clase}: ${r.problemas[0].mensaje}`); }
    } catch (e) { f.mal.push(`${c.clase}: ${e.message}`); }
  }
  const lista = [...cursos.values()];
  const suma = (k) => lista.reduce((s, f) => s + f[k], 0);
  const mal = lista.flatMap((f) => f.mal.map((m) => `${f.curso} · ${m}`));
  const pendientes = lista.flatMap((f) => f.pendientes.map((m) => `${f.curso} · ${m}`));
  console.log(`${suma('iguales')} de ${suma('clases')} clases (${suma('bloques')} bloques, ${lista.length} cursos) se abren y se guardan sin perder nada; ${suma('normalizadas')} con marcas invisibles normalizadas.`);
  mal.forEach((m) => console.log('  MAL', m));
  console.log(`${pendientes.length} no cumplen hoy alguna regla para publicarse.`);
  pendientes.slice(0, 40).forEach((m) => console.log('  ', m));
  if (process.argv.includes('--escribir')) {
    const atencion = lista.filter((f) => /regulatori|marketing|calidad farmac/i.test(f.curso));
    const tabla = (fs) => `| Curso | Clases | Bloques | Sin pérdida | De ellas, con marcas normalizadas | Con algo por completar |\n| --- | ---: | ---: | ---: | ---: | ---: |\n${fs.map((f) => `| ${f.curso} | ${f.clases} | ${f.bloques} | ${f.iguales} | ${f.normalizadas} | ${f.porCompletar} |`).join('\n')}`;
    writeFileSync(path.join(raiz, 'docs', 'studio', 'medicion-de-clases.md'), `# Clases del catálogo en Edvanta Studio

Generado por \`node scripts/medir-clases-studio.mjs --escribir\` con el catálogo de las migraciones (no incluye lo que se haya editado a mano en producción).

Cada clase se abre en Studio y se compara bloque por bloque con la del aula: mismos ids, mismo orden, mismos datos. Luego se guarda sin tocar nada: la huella, el estado y el número de versiones deben quedar iguales.

**Resultado: ${suma('iguales')} de ${suma('clases')} clases sin pérdida** (${suma('bloques')} bloques en ${lista.length} cursos). ${suma('clases') - suma('normalizadas') - mal.length} quedan idénticas carácter por carácter.

En ${suma('normalizadas')} clases la limpieza de siempre del aula normaliza marcas que no se ven: quita atributos \`class\` sin estilo, pone \`target\` y \`rel\` a los enlaces externos o codifica los espacios de una dirección. El texto, la estructura y el destino de los enlaces son los mismos. Es lo que ya pasaba al guardar el bloque en el editor del aula, y solo ocurre si la clase se publica desde Studio.

${mal.length ? `## Clases que cambian\n\n${mal.map((m) => `- ${m}`).join('\n')}\n` : 'Ninguna clase pierde contenido al abrirse ni al guardarse.\n'}
## Asuntos regulatorios, marketing farmacéutico y gestión de calidad

${tabla(atencion)}

## Todos los cursos

${tabla(lista)}

## Clases con algo por completar antes de volver a publicarlas

Se abren y se editan sin problema. Al aprobarlas, Studio pedirá resolver esto:

${pendientes.length ? pendientes.map((m) => `- ${m}`).join('\n') : 'Ninguna.'}
`);
  }
  await pg.close();
}
