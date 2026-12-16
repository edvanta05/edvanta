/**
 * El HTML que el build mete en #root se veía como texto pelado mientras
 * llegaba la aplicación (16-dic-2026): ahora el <main> va marcado con
 * data-estatico y src/index.css le da estilo solo a ese <main>.
 */
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { conContenidoEstatico, marcarEstatico } from '../../scripts/lib/contenido-estatico.mjs';

const leer = (...partes) => readFileSync(path.resolve(__dirname, '../..', ...partes), 'utf8');
const PLANTILLA = '<html><head></head><body><div id="root"></div><script src="/a.js"></script></body></html>';

describe('contenido estático del build', () => {
  it('marca solo el primer <main> y conserva sus clases', () => {
    expect(marcarEstatico('<main><h1>Hola</h1></main>')).toBe('<main data-estatico><h1>Hola</h1></main>');
    expect(marcarEstatico('\n<main class="mx-auto max-w-3xl">x</main><main>y</main>'))
      .toBe('\n<main data-estatico class="mx-auto max-w-3xl">x</main><main>y</main>');
  });

  it('no marca dos veces ni toca lo que no tiene <main>', () => {
    expect(marcarEstatico('<main data-estatico>x</main>')).toBe('<main data-estatico>x</main>');
    expect(marcarEstatico('<div>x</div>')).toBe('<div>x</div>');
    expect(marcarEstatico('<mainx>')).toBe('<mainx>');
  });

  it('lo mete en el #root vacío de la plantilla', () => {
    expect(conContenidoEstatico(PLANTILLA, '<main><h1>Hola</h1></main>'))
      .toBe('<html><head></head><body><div id="root"><main data-estatico><h1>Hola</h1></main></div><script src="/a.js"></script></body></html>');
  });

  it('las páginas prerenderizadas usan el ayudante y no inyectan a mano', () => {
    for (const script of ['prerenderizar-paginas.mjs', 'prerenderizar-articulos.mjs']) {
      const s = leer('scripts', script);
      expect(s, script).toContain('conContenidoEstatico');
      expect(s, script).not.toMatch(/`<div id="root">\$\{/);
    }
  });

  it('index.css le da estilo solo al contenido marcado', () => {
    const css = leer('src', 'index.css');
    expect(css).toContain(':where(main[data-estatico])');
    expect(css).toMatch(/main\[data-estatico\] h1 \{/);
    expect(css).toMatch(/main\[data-estatico\] article ul,/);
  });
});
