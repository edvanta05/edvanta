/**
 * Escribe docs/aula/METODOLOGIA-INGLES.md desde contenido/idiomas/.
 *
 *   node scripts/documento-de-ingles.mjs
 *
 * Antes comprueba que las 72 clases estén completas, que cada repaso use algo
 * ya enseñado y que cada cita tenga su fuente (scripts/lib/ingles.mjs).
 */
import { writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { M, MOMENTOS, PARTES, QUE, UNIDADES, revisar } from './lib/ingles.mjs';

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const fallas = revisar();
if (fallas.length) { console.error(fallas.join('\n')); process.exit(1); }

// ── Markdown ─────────────────────────────────────────────────
const md = `<!-- Generado por scripts/documento-de-ingles.mjs desde contenido/idiomas/. No editar a mano. -->
# Metodología de los cursos de inglés

${M.IDEA}

Curso piloto: **Inglés A1 para químicos farmacéuticos**. Las doce unidades están en \`contenido/idiomas/ingles-a1-farmaceuticos/\`. Para verlas en láminas: \`node scripts/laminas-de-ingles.mjs 1 salida.pdf\`.

## Qué dice la investigación y qué hacemos

| Principio | Qué dice la investigación | Qué hacemos |
|---|---|---|
${M.PRINCIPIOS.map((p) => `| **${p.titulo}** | ${p.dice} | ${p.hacemos} |`).join('\n')}

## La clase: ocho momentos, 45 minutos

| Momento | Min | Qué pasa | Suma a |
|---|---|---|---|
${MOMENTOS.map((m) => `| ${m.nombre} | ${m.min} | ${QUE[m.id]} | ${PARTES[m.parte][0]} |`).join('\n')}

Después: una tarea de unos 15 minutos y tres repasos de 5, a los días 1, 3 y 7. La sexta clase de cada unidad es de repaso y prueba.

## Lo que se puede prometer

${M.PROMESA.no}

${M.PROMESA.si.map(([t, x]) => `- **${t}.** ${x}`).join('\n')}

## Horas y nivel

${M.HORAS}

${M.NIVEL}

${M.NECESIDAD}

## Mapa del curso

${UNIDADES.map(({ UNIDAD, CLASES, CIERRE }, i) => `### ${i + 1}. ${UNIDAD.titulo}\n\n${M.MAPA[i][1]}\n\n${[...CLASES, CIERRE].map((c) => `- Clase ${c.n}. **${c.titulo}** ${c.es}.`).join('\n')}`).join('\n\n')}

## Dudas abiertas

${M.DUDAS.map((d) => `- ${d}`).join('\n')}

## Fuentes

${M.FUENTES.map((f, i) => `${i + 1}. ${f.cita}${f.de ? ` ${f.de}.` : ''} ${f.url}`).join('\n')}
`;
writeFileSync(path.join(raiz, 'docs', 'aula', 'METODOLOGIA-INGLES.md'), md);
console.log('docs/aula/METODOLOGIA-INGLES.md');
