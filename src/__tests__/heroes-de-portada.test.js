/**
 * El héroe de la ficha con la portada del curso (27-dic-2026).
 *
 * Cada portada editorial (public/img/cursos/portadas-2026/) tiene su
 * héroe sin el título pintado (scripts/heroes-de-portadas.py), y la ficha
 * y la inscripción lo usan cuando el curso declara esa portada.
 */
import { existsSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { claveDePortada, fotoDeCurso, precargaDeFotoDeCurso } from '../data/edvanta/presentacionDeCurso.js';
import { HEROES_DE_PORTADA } from '../data/edvanta/heroesDePortada.js';
import { partirComoPortada } from '../lib/textosDeFicha.js';

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const publico = (ruta) => path.join(RAIZ, 'public', ruta);
const PORTADAS = readdirSync(publico('img/cursos/portadas-2026'))
  .filter((f) => /^[a-z0-9-]+\.webp$/.test(f) && !/-\d+\.webp$/.test(f))
  .map((f) => f.replace(/\.webp$/, ''));

describe('héroes hechos con las portadas de los cursos', () => {
  it('cada portada editorial tiene su héroe, con sus tres tamaños y sus colores', () => {
    expect(PORTADAS.length).toBeGreaterThanOrEqual(53);
    for (const clave of PORTADAS) {
      expect(HEROES_DE_PORTADA[clave], clave).toBeTruthy();
      expect(HEROES_DE_PORTADA[clave].fondo, clave).toMatch(/^#[0-9a-f]{6}$/);
      expect(HEROES_DE_PORTADA[clave].arriba, clave).toHaveLength(2);
      for (const archivo of [`${clave}.webp`, `${clave}-1280.webp`, `${clave}-movil.webp`]) {
        expect(existsSync(publico(`img/cursos/heroe/${archivo}`)), archivo).toBe(true);
      }
    }
  });

  it('la ficha usa el héroe de la portada que declara el curso', () => {
    const ficha = { titulo: 'Curso de Registro Sanitario de Vacunas', portada: '/img/cursos/portadas-2026/vacunas.webp', categoria: 'Asuntos regulatorios' };
    const foto = fotoDeCurso(ficha);
    expect(foto).toMatchObject({
      portada: true,
      ancha: true,
      src: '/img/cursos/heroe/vacunas',
      movil: '/img/cursos/heroe/vacunas-movil.webp',
      fondo: HEROES_DE_PORTADA.vacunas.fondo,
    });
    expect(foto.alt).toContain('Registro Sanitario de Vacunas');
    // Con «?v=…» (portada versionada) también.
    expect(claveDePortada({ portada: '/img/cursos/portadas-2026/vacunas.webp?v=2' })).toBe('vacunas');
  });

  it('gana sobre la foto hecha para el curso y sobre la de su escuela', () => {
    const hta = {
      url: '/curso-de-farmacoterapia-de-la-hipertension-arterial',
      portada: '/img/cursos/portadas-2026/farmacoterapia-hipertension.webp',
      categoria: 'Farmacoterapia',
    };
    expect(fotoDeCurso(hta).src).toBe('/img/cursos/heroe/farmacoterapia-hipertension');
    // Sin portada editorial, lo de antes: la foto del curso o la de su escuela.
    expect(fotoDeCurso({ ...hta, portada: null }).src).toBe('/img/recursos/curso-hipertension');
    expect(fotoDeCurso({ categoria: 'Calidad', portada: '/api/cursos-edvanta/3/portada' }).src).toBe('/img/recursos/area-calidad.webp');
    expect(fotoDeCurso({ categoria: 'Calidad', portada: '/img/cursos/portadas-2026/no-existe.webp' }).portada).toBeUndefined();
  });

  it('la precarga anuncia los mismos archivos que pinta el héroe', () => {
    const html = precargaDeFotoDeCurso({ portada: '/img/cursos/portadas-2026/vacunas.webp' });
    expect(html).toContain('href="/img/cursos/heroe/vacunas.webp"');
    expect(html).toContain('imagesrcset="/img/cursos/heroe/vacunas-1280.webp 1280w, /img/cursos/heroe/vacunas.webp 1920w"');
    expect(html).toContain('media="not all and (max-width: 900px)"');
  });

  it('el título se parte como en la portada, sin cambiar su texto', () => {
    expect(partirComoPortada('Curso de Farmacología Renal')).toEqual(['Curso de', 'Farmacología Renal']);
    expect(partirComoPortada('Curso para perder el miedo a hablar en público')).toEqual(['Curso para', 'perder el miedo a hablar en público']);
    expect(partirComoPortada('Diplomado en Farmacia')).toEqual([null, 'Diplomado en Farmacia']);
  });
});
