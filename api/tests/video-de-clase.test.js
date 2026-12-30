/**
 * El video propio de una clase: sus láminas y su voz en un MP4
 * (scripts/generar-video-clase.mjs), en lugar del video de YouTube.
 */
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { readBlockData } from '../lib/aula/blocks.js';
import { htmlDeVideo } from '../lib/clase-publica.js';
import { videosDeClase } from '../lib/videos-youtube.js';
import { frasesDeLinea, momentos } from '../../scripts/lib/momentos-de-lamina.mjs';

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const url = '/videos/clases/servicio-al-cliente/una-clase-1a2b3c4d.mp4';

describe('Video propio de la clase', () => {
  it('solo acepta los publicados con el sitio', () => {
    expect(readBlockData('video', { source: 'sitio', url, segundos: 262.3, title: 'Clase' }).data).toEqual({ source: 'sitio', url, segundos: 262.3, title: 'Clase', transcriptHtml: '' });
    for (const mala of ['https://otro.co/videos/clases/a/b.mp4', '/videos/clases/../b.mp4', '/videos/clases/a/b.mov', '//otro.co/videos/clases/a/b.mp4']) {
      expect(() => readBlockData('video', { source: 'sitio', url: mala }), mala).toThrow();
    }
  });

  it('en la página pública va con portada y subtítulos, sin YouTube', () => {
    const [v] = videosDeClase([{ type: 'video', data: { source: 'sitio', url, title: 'Clase «1»' } }]);
    expect(v).toMatchObject({ propio: true, portada: url.replace('mp4', 'webp'), subtitulos: url.replace('mp4', 'vtt') });
    const html = htmlDeVideo(v);
    expect(html).toContain(`<video src="${url}"`);
    expect(html).toContain('kind="captions"');
    expect(html).not.toMatch(/youtube|iframe/i);
  });

  it('cada elemento aparece cuando la voz lo nombra', () => {
    const frases = frasesDeLinea({ t: 10, fin: 20, texto: 'Arriba, lo que hace el cliente. Abajo quedan los apoyos.' }, [{ t: 5.2, dura: 0.6 }]);
    expect(frases.map((f) => [f.t, f.fin])).toEqual([[10, 15.2], [15.8, 20]]);
    const { tiempos, nombrados } = momentos(['El cliente', 'Los apoyos'], frases, { desde: 10.5, hasta: 19 });
    expect(nombrados).toBe(2);
    expect(tiempos[0]).toBeCloseTo(10.5, 1);
    expect(tiempos[1]).toBeCloseTo(15.6, 1);
  });

  it('lo que nadie nombra también aparece, en orden y dentro de la lámina', () => {
    const { tiempos } = momentos(['Uno distinto', 'Dos raro', 'Tres ajeno'], [{ t: 0, fin: 20, texto: 'Nada que ver aquí.' }], { desde: 1, hasta: 18 });
    expect([...tiempos].sort((a, b) => a - b)).toEqual(tiempos);
    expect(tiempos[0]).toBeGreaterThanOrEqual(1);
    expect(tiempos[2]).toBeLessThanOrEqual(18);
  });

  const experiencias = path.join(raiz, 'contenido', 'experiencias');
  const paquetes = readdirSync(experiencias).filter((p) => existsSync(path.join(experiencias, p, 'videos.json')));
  it.each(paquetes)('%s: sus archivos están y duran lo mismo que el audio de la clase', (p) => {
    const leer = (f) => JSON.parse(readFileSync(path.join(experiencias, p, f), 'utf8'));
    const audio = leer('audio.json');
    for (const [titulo, v] of Object.entries(leer('videos.json'))) {
      for (const ext of ['mp4', 'webp', 'vtt']) expect(existsSync(path.join(raiz, 'public', v.url.replace(/mp4$/, ext))), `${titulo} ${ext}`).toBe(true);
      // Si el podcast se vuelve a grabar, el video se vuelve a armar.
      expect(Math.abs(v.segundos - audio[titulo].segundos), titulo).toBeLessThan(0.2);
      const horas = [...readFileSync(path.join(raiz, 'public', v.url.replace(/mp4$/, 'vtt')), 'utf8').matchAll(/([\d:.]{12}) --> ([\d:.]{12})/g)];
      expect(horas.length, titulo).toBeGreaterThan(20);
      horas.forEach(([, a, b], i) => { expect(a < b, `${titulo} ${a}`).toBe(true); if (i) expect(a >= horas[i - 1][2], `${titulo} ${a}`).toBe(true); });
    }
  });
});
