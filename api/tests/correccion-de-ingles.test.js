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

  it('las 408 láminas existen, sin repetir y con texto alternativo', () => {
    const laminas = [...sql.matchAll(/\{"url":"([^"]+)","alt":"([^"]+)"/g)];
    expect(laminas).toHaveLength(408);
    expect(new Set(laminas.map((x) => x[1])).size).toBe(408);
    for (const [, url, alt] of laminas) { expect(publico(url), url).toBe(true); expect(alt.length).toBeGreaterThan(15); }
    expect(publico(sql.match(/THEN '(\/img\/temas[^']+)'/)[1])).toBe(true);
  });

  it('solo toca el curso en borrador', () => expect(sql).toContain("status = 'borrador'"));

  it('la clase pública muestra ilustraciones del sitio y ninguna otra dirección', () => {
    const url = '/img/clases/laminas/ingles-2.webp';
    expect(apoyoDeClase([{ type: 'imagen', data: { url, alt: 'Laura "mira"' } }])[0].html).toContain(`src="${url}"`);
    expect(apoyoDeClase([{ type: 'imagen', data: { url: 'https://otra.co/a.webp', alt: 'x' } }])).toEqual([]);
  });
});

describe('la práctica con Megan (353)', () => {
  const sql = readFileSync('api/migrations/353_practica_con_megan.sql', 'utf8');
  it('dice cómo se practica hoy, no promete calificar la pronunciación y no publica el curso', () => {
    expect(sql).toContain('Toca «Practicar la conversación»');
    expect(sql).toContain('No califica tu pronunciación');
    expect(sql).not.toMatch(/status\s*=\s*'publicado'/);
  });
});
