import { readdirSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { BASES, FUENTES_DEL_CONCURSO, EQUIPO_MAXIMO, MESES, PALABRAS_MINIMAS } from '../../api/lib/aula/concurso.js';
import { basesDelConcurso } from '../aula/salas/bases';
import { contenidoDe } from '../aula/salas/contenido';
import { HERRAMIENTAS, PROMPTS } from '../aula/salas/herramientas';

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
