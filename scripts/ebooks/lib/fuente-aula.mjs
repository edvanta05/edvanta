/**
 * Fuente «aula»: las clases reescritas en el formato de diciembre de 2026
 * (citas Vancouver, figuras e imágenes de revistas), en el orden del
 * temario de cada curso (docs/temarios/*.md).
 *
 * Solo entran clases con estiloCitas 'vancouver' que pasan la validación
 * del aula (api/lib/experiencia.js). Las versiones antiguas de una clase
 * con el mismo título se ignoran.
 */
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { leerExperiencia } from '../../../api/lib/experiencia.js';
import { revisionDeCurso, fechaDelTexto } from '../../../api/lib/revision-de-clases.js';
import { slugDe } from './texto.mjs';

/** «## Unidad 2. Título» y «9. Título — `/curso-…/clase-…`» */
export function leerTemario(texto, archivo) {
  const titulo = texto.match(/^# Temario: (.+)$/m)?.[1]?.trim();
  if (!titulo) throw new Error(`${archivo}: falta «# Temario: …»`);
  const unidades = [];
  let slug = null;
  let actual = null;
  for (const linea of texto.split('\n')) {
    const u = linea.match(/^## Unidad (\d+)\.\s+(.+)$/);
    if (u) { actual = { numero: Number(u[1]), titulo: u[2].trim(), clases: [] }; unidades.push(actual); continue; }
    // Otros apartados («## Anexo. Fichas de medicamentos») no son unidades del libro.
    if (/^## /.test(linea)) { actual = null; continue; }
    // Los cursos sin publicar dicen «por asignar al publicar»: la clase no tiene dirección todavía.
    const c = linea.match(/^(\d+)\.\s+(.+?)\s+—\s+`([^`]+)`/);
    if (c && actual) {
      const ruta = c[3].match(/^\/(curso-[a-z0-9-]+)\/[a-z0-9-]+$/);
      if (ruta) slug ??= ruta[1];
      actual.clases.push({ n: Number(c[1]), titulo: c[2].trim(), ruta: ruta ? c[3] : null });
    }
  }
  slug ??= slugDe(titulo);
  if (!unidades.some((u) => u.clases.length)) throw new Error(`${archivo}: no encuentro las clases`);
  return { titulo, slug, unidades };
}

const normal = (t) => t.normalize('NFC').replace(/\s+/g, ' ').trim().toLowerCase();

/** Todas las clases vancouver de contenido/experiencias, por curso y título. */
async function clasesPorCurso(raiz) {
  const dir = path.join(raiz, 'contenido', 'experiencias');
  const porCurso = new Map();
  const paquetes = readdirSync(dir).filter((p) => existsSync(path.join(dir, p, 'index.mjs'))).sort((a, b) => {
    // Las correcciones van al final: su versión manda.
    const ca = a.endsWith('-correcciones') ? 1 : 0;
    const cb = b.endsWith('-correcciones') ? 1 : 0;
    return ca - cb || a.localeCompare(b, 'es', { numeric: true });
  });
  for (const p of paquetes) {
    const m = await import(pathToFileURL(path.join(dir, p, 'index.mjs')).href);
    for (const c of m.CLASES || []) {
      if (c.estiloCitas !== 'vancouver' || !c.titulo) continue;
      if (!porCurso.has(m.CURSO)) porCurso.set(m.CURSO, new Map());
      porCurso.get(m.CURSO).set(normal(c.titulo), { paquete: p, bruto: c });
    }
  }
  return porCurso;
}

/**
 * Cursos con sus unidades; cada clase trae `datos` (normalizados por el
 * validador del aula) o null si todavía no está en el formato nuevo.
 */
export async function cargarCursosDelAula(raiz) {
  const dirTemarios = path.join(raiz, 'docs', 'temarios');
  const porCurso = await clasesPorCurso(raiz);
  const cursos = [];
  const avisos = [];
  for (const archivo of readdirSync(dirTemarios).filter((f) => f.endsWith('.md')).sort()) {
    const temario = leerTemario(readFileSync(path.join(dirTemarios, archivo), 'utf8'), archivo);
    const clases = porCurso.get(temario.titulo) || new Map();
    let usadas = 0;
    for (const u of temario.unidades) {
      for (const c of u.clases) {
        const hallada = clases.get(normal(c.titulo));
        if (!hallada) { c.datos = null; continue; }
        try {
          c.datos = leerExperiencia(hallada.bruto);
          c.paquete = hallada.paquete;
          usadas++;
        } catch (e) {
          c.datos = null;
          avisos.push(`${temario.slug} · ${c.titulo}: no pasa la validación del aula (${e.message})`);
        }
      }
      u.completa = u.clases.length > 0 && u.clases.every((c) => c.datos);
    }
    cursos.push({
      ...temario,
      archivo,
      clasesNuevas: usadas,
      revision: revisionDeCurso(temario.slug),
      fechaTexto: fechaDelTexto(temario.slug),
    });
  }
  return { cursos, avisos };
}
