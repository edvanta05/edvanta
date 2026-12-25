import { describe, expect, it } from 'vitest';
import { MONOGRAFIAS } from '../data/vademecum';
import { articulos } from '../data/articulos';
import { articuloParaPacientes, htmlDePagina } from '../lib/vademecum/html.js';
import { puedeIndexarse } from '../lib/seo/indexabilidad.js';

// La monografía (profesionales) y el artículo «para qué sirve» (pacientes)
// del mismo medicamento responden a búsquedas distintas: se conservan las
// dos y cada una señala a la otra desde arriba (P3 del diagnóstico de
// Search Console, decisión del 24-dic-2026). El artículo ya enlaza la
// monografía en su bloque «Para profesionales» (102 de 102 en el build).
const indexables = new Set(articulos.filter((a) => puedeIndexarse(a)).map((a) => a.slug));
const conArticulo = MONOGRAFIAS.filter((p) => indexables.has(`${p.slug}-para-que-sirve`));

describe('monografía y artículo para pacientes del mismo medicamento', () => {
  it('hay pares para comprobar', () => {
    expect(conArticulo.length).toBeGreaterThanOrEqual(100);
  });

  it('cada monografía enlaza arriba su artículo para pacientes', () => {
    const sinEnlace = conArticulo.filter((p) => !articuloParaPacientes(p)).map((p) => p.slug);
    expect(sinEnlace).toEqual([]);
    const p = conArticulo.find((x) => x.slug === 'metformina') || conArticulo[0];
    const html = htmlDePagina(p, {});
    expect(html).toMatch(new RegExp(`Información para profesionales de la salud[^]*?Para pacientes: <a href="/articulos/${p.slug}-para-que-sirve">`));
  });

});
