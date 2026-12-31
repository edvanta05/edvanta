/**
 * Revisa las clases de los cursos de producto antes de llevarlas al aula.
 *
 *   node scripts/revisar-cursos-de-producto.mjs [producto] [visitadores|pacientes]
 */
import { PACIENTES, VISITADORES, cursoDePacientes, cursoDeVisita } from './lib/cursos-de-producto.mjs';

const [id, cual] = process.argv.slice(2);
let mal = 0;
for (const [tipo, ids, leer] of [['visitadores', VISITADORES, cursoDeVisita], ['pacientes', PACIENTES, cursoDePacientes]]) {
  if (cual && cual !== tipo) continue;
  for (const x of ids.filter((k) => !id || k === id)) {
    const { clases, fallas } = await leer(x);
    console.log(`${fallas.length ? '✗' : '✓'} ${x} · ${tipo}: ${clases.length} clases${fallas.length ? `, ${fallas.length} fallas` : ''}`);
    fallas.forEach((f) => console.log(`    ${f}`));
    mal += fallas.length;
  }
}
process.exitCode = mal ? 1 : 0;
