import { existsSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { avatarAsignado } from '../lib/aula/avatares.js';
import { apoyoDeClase } from '../lib/clase-publica.js';

const sql = readFileSync(new URL('../migrations/350_correccion_curso_de_ingles.sql', import.meta.url), 'utf8');
const publico = (ruta) => existsSync(new URL(`../../public${ruta}`, import.meta.url));

describe('corrección del curso de inglés', () => {
  it('la tutora es Megan Collins, la misma de las láminas', () => {
    expect(avatarAsignado('curso-de-ingles-a1-para-quimicos-farmaceuticos').id).toBe('megan-collins');
    expect(sql).toContain('Abre a Megan, tu tutora virtual');
  });

  it('cada clase lleva una escena que existe, con texto alternativo', () => {
    const escenas = [...sql.matchAll(/\{"url":"([^"]+)","alt":"([^"]+)"/g)];
    expect(escenas).toHaveLength(72);
    for (const [, url, alt] of escenas) { expect(publico(url), url).toBe(true); expect(alt.length).toBeGreaterThan(15); }
    expect(publico(sql.match(/THEN '(\/img\/cursos[^']+)'/)[1])).toBe(true);
  });

  it('solo toca el curso en borrador', () => expect(sql).toContain("status = 'borrador'"));

  it('la clase pública muestra ilustraciones del sitio y ninguna otra dirección', () => {
    const url = '/img/clases/laminas/ingles-2.webp';
    expect(apoyoDeClase([{ type: 'imagen', data: { url, alt: 'Laura "mira"' } }])[0].html).toContain(`src="${url}"`);
    expect(apoyoDeClase([{ type: 'imagen', data: { url: 'https://otra.co/a.webp', alt: 'x' } }])).toEqual([]);
  });
});
