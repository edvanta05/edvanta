/**
 * Fila «Artículos» del inicio sin el índice completo de artículos (21-dic-2026).
 */
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, readdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { articulos } from '../data/articulos';
import { cargarRecientes, elegirRecientes, RUTA_RECIENTES } from '../lib/articulosRecientes';

const respuesta = (cuerpo, tipo = 'application/json', ok = true) => async () => ({
  ok, headers: { get: () => tipo }, json: async () => cuerpo,
});

describe('artículos recientes del inicio', () => {
  it('elige 12 por público, del más reciente al más antiguo, con a lo sumo dos por portada', () => {
    for (const publico of ['profesionales', 'pacientes']) {
      const lista = elegirRecientes(articulos, publico, 12);
      expect(lista).toHaveLength(12);
      for (const a of lista) expect(Object.keys(a).sort()).toEqual(['category', 'id', 'image', 'readingTime', 'slug', 'title']);
      const fechas = lista.map((a) => articulos.find((x) => x.slug === a.slug).date || '');
      expect([...fechas].sort().reverse()).toEqual(fechas);
    }
  });

  it('el JSON del build trae las mismas tarjetas que el índice completo', () => {
    const dist = mkdtempSync(join(tmpdir(), 'recientes-'));
    execFileSync(process.execPath, ['scripts/articulos-recientes.mjs', dist], { cwd: process.cwd() });
    const datos = JSON.parse(readFileSync(join(dist, RUTA_RECIENTES), 'utf8'));
    expect(datos.profesionales).toEqual(elegirRecientes(articulos, 'profesionales', 12));
    expect(datos.pacientes).toEqual(elegirRecientes(articulos, 'pacientes', 12));
    expect(readdirSync(join(dist, 'datos'))).toEqual(['articulos-recientes.json']);
  });

  it('usa el JSON cuando existe y el índice completo cuando no', async () => {
    const guardadas = { profesionales: [{ slug: 'a' }, { slug: 'b' }], pacientes: [{ slug: 'c' }] };
    expect(await cargarRecientes('profesionales', 1, respuesta(guardadas))).toEqual([{ slug: 'a' }]);

    const delIndice = elegirRecientes(articulos, 'pacientes', 12);
    // Sin archivo, con el HTML de la aplicación en su lugar (spa_fallback) o sin red.
    expect(await cargarRecientes('pacientes', 12, respuesta(null, 'text/html'))).toEqual(delIndice);
    expect(await cargarRecientes('pacientes', 12, async () => { throw new Error('sin red'); })).toEqual(delIndice);
    expect(await cargarRecientes('pacientes', 12, respuesta(null, 'application/json', false))).toEqual(delIndice);
  });
});
