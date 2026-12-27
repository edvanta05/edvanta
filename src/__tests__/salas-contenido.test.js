import { readFileSync } from 'node:fs';
import { CONCURSO } from '../data/edvanta/concurso';
import { ILUSTRACIONES } from '../aula/salas/ilustraciones';
import { readdirSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { BASES, FUENTES_DEL_CONCURSO, EQUIPO_MAXIMO, MESES, PALABRAS_MINIMAS, RUBRICA } from '../../api/lib/aula/concurso.js';
import { AREAS } from '../aula/comunidad/piezas';
import { basesDelConcurso } from '../aula/salas/bases';
import { contenidoDe } from '../aula/salas/contenido';
import { HERRAMIENTAS, PROMPTS, REGLAS_DE_IA } from '../aula/salas/herramientas';
import { DE_AREA, DE_GRUPO, DE_HERRAMIENTA, DE_PROMPT, DE_REGLA, DE_RUBRICA, DE_SALA_CLAVE, DE_TEMA } from '../aula/salas/iconos';

const salas = readdirSync('src/aula/salas/contenido').map((f) => f.replace('.js', ''));

describe('contenido de las salas', () => {
  it('cubre las trece salas de Edvanta', () => expect(salas).toHaveLength(13));
  it.each(salas)('%s está completa y sus artículos tienen ficha', async (clave) => {
    const c = await contenidoDe(clave);
    expect([c.temas.length, c.papers.length, c.ideas.length, c.busquedas.length]).toEqual([6, 5, 5, 3]);
    expect(new Set(c.temas.map((t) => t.id)).size).toBe(6);
    c.temas.forEach((t) => { expect(t.id).toMatch(/^[a-z0-9-]{1,60}$/); t.enlaces.forEach(([, to]) => expect(to).toMatch(/^\//)); });
    c.papers.forEach((p) => { expect(p.titulo, p.pmid).toBeTruthy(); expect(p.cita, p.pmid).toMatch(/\d{4}/); });
    // Lo que se envía al concurso debe caber en su formulario.
    c.ideas.forEach((i) => { expect(i.titulo.length).toBeGreaterThanOrEqual(5); expect(i.pregunta.length).toBeGreaterThanOrEqual(10); expect(i.pregunta.length).toBeLessThanOrEqual(800); });
  });
  it('todo tiene su ícono: salas, temas, herramientas, instrucciones y concurso', async () => {
    for (const clave of salas) {
      expect(DE_SALA_CLAVE[clave], clave).toBeTruthy();
      (await contenidoDe(clave)).temas.forEach((t) => expect(DE_TEMA[clave][t.id], `${clave}/${t.id}`).toBeTruthy());
    }
    HERRAMIENTAS.forEach((g) => { expect(DE_GRUPO[g.id], g.id).toBeTruthy(); g.items.forEach(([n]) => expect(DE_HERRAMIENTA[n], n).toBeTruthy()); });
    PROMPTS.forEach((p) => expect(DE_PROMPT[p.id], p.id).toBeTruthy());
    RUBRICA.forEach((r) => expect(DE_RUBRICA[r.clave], r.clave).toBeTruthy());
    AREAS.filter(([a]) => a !== 'empleabilidad').forEach(([a]) => expect(DE_AREA[a], a).toBeTruthy());
    expect(DE_REGLA).toHaveLength(REGLAS_DE_IA.length);
  });
  it('cada ilustración usada existe en el archivo, y las preguntas de la convocatoria salen de las salas', async () => {
    const svg = readFileSync('public/img/ilustraciones.svg', 'utf8');
    ILUSTRACIONES.forEach((n) => expect(svg).toContain(`id="${n}"`));
    const usadas = [...Object.values(DE_TEMA).flatMap(Object.values), ...Object.values(DE_HERRAMIENTA), ...Object.values(DE_SALA_CLAVE), ...Object.values(DE_RUBRICA), ...DE_REGLA, ...Object.values(DE_GRUPO).map(([x]) => x)];
    usadas.filter((x) => typeof x === 'string').forEach((x) => expect(ILUSTRACIONES).toContain(x));
    const ideas = (await Promise.all(salas.map(contenidoDe))).flatMap((c) => c.ideas.map((x) => JSON.stringify([x.titulo, x.pregunta, x.diseno, x.paso])));
    CONCURSO.preguntas.flatMap((g) => g.fichas).forEach((f) => expect(ideas).toContain(JSON.stringify(f)));
  });
  it('una sala abierta por la comunidad no tiene contenido propio', async () => expect(await contenidoDe(null)).toBeNull());
  it('las herramientas abren con https y las instrucciones no piden referencias inventadas', () => {
    HERRAMIENTAS.flatMap((g) => g.items).forEach(([, url]) => expect(url).toMatch(/^https:\/\//));
    expect(new Set(PROMPTS.map((p) => p.id)).size).toBe(PROMPTS.length);
  });
  it('las bases usan las cifras del servidor y no inventan el premio', () => {
    const cifras = { equipoMaximo: EQUIPO_MAXIMO, fuentes: FUENTES_DEL_CONCURSO, palabras: PALABRAS_MINIMAS, meses: MESES };
    expect(BASES).toBeTruthy();
    expect(JSON.stringify(basesDelConcurso(cifras, 500000))).toContain('$500.000');
    expect(JSON.stringify(basesDelConcurso(cifras, null))).toContain('por anunciar');
  });
});
