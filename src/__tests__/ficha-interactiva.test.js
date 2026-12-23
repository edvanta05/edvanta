/**
 * La ficha interactiva del vademécum (rediseño del 23-dic-2026).
 *
 * Lo que se vigila: que cada afirmación lleve su cita, que las
 * referencias citadas existan en la monografía, que el HTML del
 * prerender traiga el texto que la página muestra (si no, Google no
 * ve el rediseño) y que las imágenes que nombra estén publicadas.
 */
import { describe, expect, it } from 'vitest';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { FICHAS_INTERACTIVAS, fichaInteractiva } from '../data/vademecum/interactivas/index.js';
import { MONOGRAFIAS } from '../data/vademecum/index.js';
import { htmlDeFichaInteractiva, htmlDePagina } from '../lib/vademecum/html.js';

const RAIZ = join(import.meta.dirname, '..', '..');

/** Todo el texto de una ficha, para buscar citas y palabras. */
const textoDe = (datos) => JSON.stringify(datos).replace(/[{}",:]/g, ' ');

describe('fichas interactivas del vademécum', () => {
  const entradas = Object.entries(FICHAS_INTERACTIVAS);

  it('cada ficha corresponde a una monografía que existe', () => {
    for (const [slug] of entradas) {
      expect(MONOGRAFIAS.some((m) => m.slug === slug), slug).toBe(true);
    }
  });

  it('no cita una referencia que la monografía no tenga', () => {
    for (const [slug, datos] of entradas) {
      const mono = MONOGRAFIAS.find((m) => m.slug === slug);
      const citas = [...textoDe(datos).matchAll(/\[(\d+(?:,\d+)*)\]/g)]
        .flatMap((m) => m[1].split(',').map(Number));
      expect(citas.length, `${slug} sin citas`).toBeGreaterThan(20);
      for (const n of citas) {
        expect(n, `${slug}: la cita [${n}] no existe`).toBeLessThanOrEqual(mono.referencias.length);
        expect(n).toBeGreaterThan(0);
      }
    }
  });

  it('las imágenes que nombra están publicadas', () => {
    for (const [slug, datos] of entradas) {
      const rutas = [...textoDe(datos).matchAll(/\/img\/[^\s]+\.(?:webp|png|jpg|svg)/g)].map((m) => m[0]);
      expect(rutas.length, `${slug} sin imágenes`).toBeGreaterThan(0);
      for (const r of rutas) {
        expect(existsSync(join(RAIZ, 'public', r)), `${slug}: falta ${r}`).toBe(true);
      }
    }
  });

  it('el HTML del prerender trae el texto que la página muestra', () => {
    for (const [slug, datos] of entradas) {
      const html = htmlDeFichaInteractiva(datos);
      const texto = html.replace(/<[^>]+>/g, ' ');
      // Una frase de cada bloque, para que nada se quede solo en React.
      for (const frase of [
        datos.reloj.tramos[0].titulo,
        datos.umbral.tramos.at(-1).titulo,
        datos.tecnica.pasos[0].t,
        datos.cuerpo.puntos[0].t,
        datos.mostrador.minnesota[0].t,
        datos.ciencia.estructura.partes[0].t,
      ]) {
        expect(texto, `${slug}: falta «${frase}» en el HTML`).toContain(frase);
      }
      // Las citas se conservan: es lo que hace citable el texto.
      expect(texto).toMatch(/\[1\]/);
    }
  });

  it('la monografía con ficha la incluye en su HTML, y la que no la tiene no cambia', () => {
    const salbutamol = MONOGRAFIAS.find((m) => m.slug === 'salbutamol');
    const conFicha = htmlDePagina(salbutamol, { interactiva: fichaInteractiva('salbutamol') });
    const sinFicha = htmlDePagina(salbutamol, {});
    expect(conFicha).toContain('id="ficha-interactiva"');
    expect(sinFicha).not.toContain('id="ficha-interactiva"');
    expect(conFicha.length).toBeGreaterThan(sinFicha.length + 2000);

    const otra = MONOGRAFIAS.find((m) => m.slug === 'metformina');
    expect(fichaInteractiva(otra.slug)).toBe(null);
  });

  it('el primer párrafo del HTML sigue siendo el resumen, no la ficha', () => {
    const salbutamol = MONOGRAFIAS.find((m) => m.slug === 'salbutamol');
    const html = htmlDePagina(salbutamol, { interactiva: fichaInteractiva('salbutamol') });
    const primero = html.match(/<p>(.*?)<\/p>/s)[1].replace(/<[^>]+>/g, '');
    expect(salbutamol.resumen).toContain(primero.replace(/\s*\[\d+(?:,\d+)*\]\s*/g, '').trim().slice(0, 60));
  });
});
