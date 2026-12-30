/** La clase contada como podcast: guion propio que no se separa de la lectura. */
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { leerExperiencia } from '../lib/experiencia.js';
import { huellaDeLectura, huellaDePodcast, revisarPodcast, sinIntencion, transcripcion } from '../../scripts/generar-podcast-clase.mjs';

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const PAQUETES = ['liraglutida-visita-1', 'servicio-al-cliente'];
const AUDIO = {};
const casos = [];
for (const paquete of PAQUETES) {
  const { CLASES } = await import(`../../contenido/experiencias/${paquete}/index.mjs`);
  const { PODCAST, VOCES } = await import(`../../contenido/voz/podcast/${paquete}.mjs`);
  Object.assign(AUDIO, JSON.parse(readFileSync(path.join(raiz, `contenido/experiencias/${paquete}/audio.json`), 'utf8')));
  for (const [titulo, podcast] of Object.entries(PODCAST)) {
    const { titulo: _, unidad, ...exp } = CLASES.find((c) => c.titulo === titulo);
    casos.push([titulo, podcast, exp, VOCES]);
  }
}

describe('el podcast de la clase', () => {
  it.each(casos)('cuenta todas las partes y se revisó con el texto vigente: %s', (titulo, podcast, exp, VOCES) => {
    const d = leerExperiencia(exp);
    expect(revisarPodcast(podcast, VOCES, d)).toEqual([]);
    expect(podcast.lectura).toBe(huellaDeLectura(titulo, d));
  });

  it.each(casos)('el archivo publicado es el de este guion: %s', (titulo, podcast, _exp, VOCES) => {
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

  it.each(casos.filter(([, , exp]) => exp.presentaciones?.[0].estilo === 'lamina'))('cada lámina entra con su parte del audio: %s', (titulo, podcast, exp) => {
    const laminas = exp.presentaciones[0].diapositivas.map((d) => d.voz);
    expect(laminas).toEqual(podcast.partes.map((p) => p.id));
    // Una clase contada dura de tres a siete minutos.
    expect(AUDIO[titulo].segundos).toBeGreaterThan(180);
    expect(AUDIO[titulo].segundos).toBeLessThan(420);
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
