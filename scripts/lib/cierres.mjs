/** Lectura y revisión de los minicasos de cierre (contenido/cierres). */
import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { TIPOS_DE_CIERRE } from '../../api/lib/aula/cierres.js';

const carpeta = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..', 'contenido', 'cierres');
const palabras = (s) => s.trim().split(/\s+/).length;
export const esDePacientes = (curso) => /para pacientes$|^Autocuidado/.test(curso);

export const leerCierres = () => readdirSync(carpeta).filter((f) => f.endsWith('.json')).sort()
  .map((f) => ({ archivo: f, ...JSON.parse(readFileSync(path.join(carpeta, f), 'utf8')) }));

/** Lista de fallas de un curso; vacía si está bien. */
export function revisarCurso({ curso, clases }) {
  const fallas = [];
  const preguntas = new Set();
  clases.forEach((x, i) => {
    const falla = (m) => fallas.push(`[${i + 1}] ${x.titulo}: ${m}`);
    const todo = `${x.situacion} ${x.pregunta}`;
    if (!TIPOS_DE_CIERRE.includes(x.tipo)) falla(`tipo «${x.tipo}»`);
    if (palabras(x.situacion) < 22 || palabras(x.situacion) > 60) falla('la situación va de 22 a 60 palabras');
    if (palabras(x.pregunta) > 28) falla('la pregunta pasa de 28 palabras');
    if ((x.pregunta.match(/\?/g) || []).length !== 1 || !x.pregunta.endsWith('?')) falla('va una sola pregunta, y termina en «?»');
    if (preguntas.has(x.pregunta.toLowerCase())) falla('la pregunta se repite en el curso');
    preguntas.add(x.pregunta.toLowerCase());
    if (/\p{Extended_Pictographic}|<[a-z]|caso real|lo correcto es/iu.test(todo)) falla('texto que no va aquí');
    if (i > 1 && clases[i - 1].tipo === x.tipo && clases[i - 2].tipo === x.tipo) falla('tres clases seguidas con el mismo tipo');
    // El comentario lo lee todo el curso: a un paciente no se le pide su propia salud.
    if (esDePacientes(curso) && /\btus?\b[^?]{0,30}(diagnóstico|síntoma|exam|dosis|enfermedad|resultado|peso|tratamiento|medicamento|medicina)/i.test(x.pregunta)) falla('pide datos de salud de quien lee');
  });
  return fallas;
}
