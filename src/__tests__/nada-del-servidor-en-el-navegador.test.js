/**
 * El sitio importa algunos archivos de api/lib. Ninguno puede arrastrar una
 * librería que solo existe en api/package.json ni un módulo de Node: Amplify
 * instala solo las del sitio, y en el navegador esas librerías dañan la página
 * entera (30-dic-2026: «Buffer is not defined» en todas las fichas de curso).
 */
import { readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

const RAIZ = process.cwd();
const deLaRaiz = JSON.parse(readFileSync(path.join(RAIZ, 'package.json'), 'utf8'));
const DEL_SITIO = new Set(Object.keys({ ...deLaRaiz.dependencies, ...deLaRaiz.devDependencies }));
const IMPORTA = /(?:^|\n)\s*(?:import|export)\s[^'"`;]*?from\s*['"]([^'"]+)['"]|(?:^|\n)\s*import\s*['"]([^'"]+)['"]/g;

const importaciones = (archivo) => [...readFileSync(archivo, 'utf8').matchAll(IMPORTA)].map((m) => m[1] || m[2]);
const paquete = (ruta) => ruta.split('/').slice(0, ruta.startsWith('@') ? 2 : 1).join('/');

describe('lo que el sitio toma de api/lib', () => {
  it('no arrastra librerías del servidor', () => {
    const entradas = readdirSync(path.join(RAIZ, 'src'), { recursive: true })
      .filter((f) => /\.jsx?$/.test(f) && !f.includes('__tests__'))
      .map((f) => path.join(RAIZ, 'src', f))
      .flatMap((f) => importaciones(f).filter((i) => i.startsWith('.') && i.includes('/api/')).map((i) => path.resolve(path.dirname(f), i)));
    const porVer = [...new Set(entradas)];
    const vistos = new Set(porVer);
    const malas = [];
    while (porVer.length) {
      const archivo = porVer.pop();
      for (const i of importaciones(archivo)) {
        if (i.startsWith('.')) {
          const destino = path.resolve(path.dirname(archivo), i);
          if (/\.jsx?$/.test(destino) && !vistos.has(destino)) { vistos.add(destino); porVer.push(destino); }
        } else if (i.startsWith('node:') || !DEL_SITIO.has(paquete(i))) {
          malas.push(`${path.relative(RAIZ, archivo)} → ${i}`);
        }
      }
    }
    expect(vistos.size).toBeGreaterThan(5);
    expect(malas).toEqual([]);
  });
});
