import { existsSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { esVideoPropio } from '../lib/aula/blocks.js';
import { CLASES_DEL_AULA } from '../../scripts/lib/ingles.mjs';

const leer = (r) => readFileSync(new URL(`../../${r}`, import.meta.url), 'utf8');
const videos = JSON.parse(leer('contenido/idiomas/ingles-a1-farmaceuticos/videos.json'));
const sql = leer('api/migrations/351_videos_del_curso_de_ingles.sql');
const siembra = leer('api/migrations/344_curso_de_ingles_a1.sql');

describe('videos del curso de inglés', () => {
  it('las 72 clases tienen el suyo, con portada y subtítulos', () => {
    expect(Object.keys(videos)).toHaveLength(72);
    for (const { llave, titulo } of CLASES_DEL_AULA) {
      const { url, segundos } = videos[llave];
      expect(esVideoPropio({ source: 'sitio', url }), titulo).toBe(true);
      expect(segundos, titulo).toBeGreaterThan(60);
      for (const ext of ['mp4', 'webp', 'vtt']) expect(existsSync(new URL(`../../public${url.replace(/mp4$/, ext)}`, import.meta.url)), `${titulo} ${ext}`).toBe(true);
      expect(sql, titulo).toContain(url);
      expect(siembra, titulo).toContain(titulo);
    }
  });
});
