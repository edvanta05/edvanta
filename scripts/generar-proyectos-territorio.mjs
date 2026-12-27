/**
 * Escribe docs/proyectos/edvanta-en-territorio desde api/lib/aula/territorio.
 * Uso: node scripts/generar-proyectos-territorio.mjs
 * Las pruebas (api/tests/proyectos-territorio.test.js) fallan si los
 * documentos no están al día.
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { documentosMarkdown } from '../api/lib/aula/territorio/index.js';

const raiz = join(dirname(fileURLToPath(import.meta.url)), '..');
const carpeta = join(raiz, 'docs', 'proyectos', 'edvanta-en-territorio');
mkdirSync(carpeta, { recursive: true });
const docs = documentosMarkdown();
for (const [archivo, texto] of Object.entries(docs)) writeFileSync(join(carpeta, archivo), texto);
console.log(`${Object.keys(docs).length} documentos en ${carpeta}`);
