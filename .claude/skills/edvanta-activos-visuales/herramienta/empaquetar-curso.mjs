/**
 * Junta curso.json y sus archivos en un solo paquete para el aula de la empresa.
 *
 *   node empaquetar-curso.mjs <carpeta> <salida.json>
 *
 * La carpeta tiene curso.json y los archivos que nombra. El resultado se carga
 * en /aula/admin/cursos › Importar curso. Es material del cliente: guárdalo
 * fuera del repositorio, que es público.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { FORMATO, leerPaquete, resumenDe } from '../../../../src/aula/importarCurso.js';

const [carpeta, salida] = process.argv.slice(2);
if (!carpeta || !salida) {
  console.error('Uso: node empaquetar-curso.mjs <carpeta> <salida.json>');
  process.exit(1);
}
const curso = JSON.parse(readFileSync(path.join(carpeta, 'curso.json'), 'utf8'));
const nombres = [
  ...(curso.modulos || []).flatMap((m) => m.clases.flatMap((c) => c.bloques.map((b) => b.archivo))),
  ...(curso.recursos || []).map((r) => r.archivo),
  curso.portada,
].filter(Boolean);
const archivos = Object.fromEntries([...new Set(nombres)].map((n) => [n, readFileSync(path.join(carpeta, n)).toString('base64')]));
const texto = JSON.stringify({ formato: FORMATO, ...curso, archivos });
console.log(resumenDe(leerPaquete(texto)));
writeFileSync(salida, texto);
