import { existsSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { esVideoPropio } from '../lib/aula/blocks.js';
import { aperturaDe } from '../../contenido/idiomas/ingles-a1-farmaceuticos/aperturas.mjs';
import { CLASES_DEL_AULA } from '../../scripts/lib/ingles.mjs';

const leer = (r) => readFileSync(new URL(`../../${r}`, import.meta.url), 'utf8');
const videos = JSON.parse(leer('contenido/idiomas/ingles-a1-farmaceuticos/videos.json'));
const sql = leer('api/migrations/352_videos_de_ingles_con_bienvenida.sql');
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

  it('cada video da la bienvenida, dice qué se aprende y cierra con su actividad', () => {
    const vistas = new Set();
    let antes = null;
    for (const { llave, titulo } of CLASES_DEL_AULA) {
      const a = aperturaDe(...llave.split('.').map(Number));
      const t = videos[llave].transcripcion;
      expect(a.saludo, titulo).toMatch(/te doy la bienvenida/i);
      expect(a.aprende, titulo).toMatch(/aprender/);
      expect(a.empecemos, titulo).toMatch(/empecemos!/i);
      expect(a.actividad, titulo).toMatch(/comentarios/);
      expect(t.slice(0, 4), titulo).toEqual([a.saludo, expect.stringMatching(/^Megan: /), a.aprende, a.empecemos]);
      expect(t.slice(-6), titulo).toEqual([a.teToca, a.actividad, 'Por ejemplo:', `Megan: ${a.ejemplo}`, a.conversa, `Megan: ${a.despedida}`]);
      for (const k of ['saludo', 'empecemos', 'teToca', 'conversa', 'despedida']) expect(a[k], `${titulo} repite ${k}`).not.toBe(antes?.[k]);
      vistas.add(a.actividad); antes = a;
    }
    expect(vistas.size).toBe(72);
  });
});
