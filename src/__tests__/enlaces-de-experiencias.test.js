/**
 * Los enlaces de las clases a artículos llevan a un artículo que existe.
 * Una dirección inventada responde 200 con la aplicación vacía, así que un
 * barrido por código de estado no la detecta (24-dic-2026).
 */
import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { articulos } from '../data/articulos.js';

const RAIZ = path.resolve(__dirname, '../../contenido/experiencias');
const archivos = readdirSync(RAIZ, { recursive: true }).map(String).filter((f) => f.endsWith('.mjs'));

describe('enlaces de las clases', () => {
  it('cada /articulos/<slug> existe', () => {
    const slugs = new Set(articulos.map((a) => a.slug));
    const rotos = [];
    let vistos = 0;
    for (const f of archivos) {
      for (const [, slug] of readFileSync(path.join(RAIZ, f), 'utf8').matchAll(/['"`]\/articulos\/([a-z0-9-]+)['"`#?]/g)) {
        vistos += 1;
        if (!slugs.has(slug)) rotos.push(`${f}: /articulos/${slug}`);
      }
    }
    expect(vistos).toBeGreaterThan(0);
    expect(rotos).toEqual([]);
  });
});
