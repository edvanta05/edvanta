/** La clase contada como podcast: guion propio que no se separa de la lectura. */
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { leerExperiencia } from '../lib/experiencia.js';
import { huellaDeLectura, huellaDePodcast, revisarPodcast, sinIntencion, transcripcion } from '../../scripts/generar-podcast-clase.mjs';
import { CLASES } from '../../contenido/experiencias/liraglutida-visita-1/index.mjs';
import { PODCAST, VOCES } from '../../contenido/voz/podcast/liraglutida-visita-1.mjs';

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const AUDIO = JSON.parse(readFileSync(path.join(raiz, 'contenido/experiencias/liraglutida-visita-1/audio.json'), 'utf8'));
const casos = Object.entries(PODCAST).map(([titulo, podcast]) => {
  const { titulo: _, unidad, ...exp } = CLASES.find((c) => c.titulo === titulo);
  return [titulo, podcast, exp];
});

describe('el podcast de la clase', () => {
  it.each(casos)('cuenta todas las partes y se revisó con el texto vigente: %s', (titulo, podcast, exp) => {
    const d = leerExperiencia(exp);
    expect(revisarPodcast(podcast, VOCES, d)).toEqual([]);
    expect(podcast.lectura).toBe(huellaDeLectura(titulo, d));
  });

  it.each(casos)('el archivo publicado es el de este guion: %s', (titulo, podcast) => {
    const a = AUDIO[titulo];
    expect(a.huella).toBe(huellaDePodcast(podcast, VOCES));
    expect(a.textos).toEqual(transcripcion(podcast));
    expect(existsSync(path.join(raiz, 'public', a.url))).toBe(true);
    const tiempos = a.marcas.map((m) => m[0]);
    expect(tiempos).toEqual([...tiempos].sort((x, y) => x - y));
    expect(tiempos.at(-1)).toBeLessThan(a.segundos);
  });

  it.each(casos)('sus cifras son las de la lectura: %s', (titulo, podcast, exp) => {
    const lectura = JSON.stringify(leerExperiencia(exp));
    const dicho = Object.values(transcripcion(podcast)).flat().join(' ');
    const cifras = [...new Set(dicho.match(/\d+(?:,\d+)?/g))];
    expect(cifras.filter((c) => !lectura.includes(c))).toEqual([]);
  });

  it('la transcripción no muestra las indicaciones de tono', () => {
    expect(sinIntencion('[warm] Hola. [short pause] ¿Seguimos?')).toBe('Hola. ¿Seguimos?');
    for (const [, p] of casos) expect(Object.values(transcripcion(p)).flat().join(' ')).not.toMatch(/[[\]]/);
  });

  it('la clase acepta la transcripción y rechaza la de una parte que no suena', () => {
    const [titulo, , exp] = casos[0];
    const { url, segundos, voz, marcas, textos } = AUDIO[titulo];
    const audio = { url, segundos, voz, marcas, textos };
    expect(leerExperiencia({ ...exp, audio }).audio).toEqual(audio);
    expect(() => leerExperiencia({ ...exp, audio: { ...audio, textos: { s9: ['Hola'] } } })).toThrow(/no suena/);
  });
});
