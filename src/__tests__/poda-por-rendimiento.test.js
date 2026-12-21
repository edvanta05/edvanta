/**
 * Poda por rendimiento (12-dic-2026): lo delgado y sin impresiones en 3
 * meses sale del índice; lo que Google sí muestra sigue indexado.
 */
import { describe, expect, it } from 'vitest';
import { RUTAS_PODADAS, estaPodada } from '../data/seo/podaPorRendimiento.js';
import { robotsDeArticuloSalud } from '../data/salud/biblioteca.js';
import { robotsDeFicha } from '../data/medicamentos/fichas.js';
import { robotsDeArticulo } from '../lib/seo/indexabilidad.js';

describe('poda por rendimiento', () => {
  it('saca las fichas delgadas sin impresiones', () => {
    expect(estaPodada('/salud/acai')).toBe(true);
    expect(robotsDeArticuloSalud('acai')).toBe('noindex,follow');
    expect(robotsDeFicha('acarbosa')).toBe('noindex,follow');
  });

  it('conserva lo que Google ya muestra', () => {
    expect(estaPodada('/salud/poleo')).toBe(false);
    // Las fichas de /salud y /medicamentos salen todas hasta reescribirse
    // (21-dic-2026, salud-y-medicamentos-reescritas.test.js).
    expect(robotsDeArticuloSalud('poleo')).toBe('noindex,follow');
    expect(robotsDeFicha('aspirina')).toBe('noindex,follow');
    expect(estaPodada('/articulos/como-consultar-registro-sanitario-invima')).toBe(false);
  });

  it('no toca cursos, clases, páginas institucionales ni la portada', () => {
    const rutas = [...RUTAS_PODADAS];
    expect(rutas.some((r) => r.startsWith('/curso-'))).toBe(false);
    expect(rutas).not.toContain('/');
    expect(rutas).not.toContain('/sobre-edvanta');
    expect(rutas).not.toContain('/contacto');
  });

  it('acepta la URL absoluta y con barra final', () => {
    expect(estaPodada('https://edvanta.co/salud/acai')).toBe(true);
    expect(estaPodada('/salud/acai/')).toBe(true);
  });

  it('las noticias podadas quedan en noindex', () => {
    const noticia = [...RUTAS_PODADAS].find((r) => r.startsWith('/articulos/'));
    expect(robotsDeArticulo({ slug: noticia.replace('/articulos/', ''), category: 'Noticias' })).toBe('noindex,follow');
  });
});
