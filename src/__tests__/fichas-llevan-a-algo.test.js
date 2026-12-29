/**
 * Cada ficha de medicamento tiene que llevar a algo de Edvanta.
 *
 * Las 100 fichas traían casi todo el tráfico de salud y no ofrecían una
 * sola guía, curso ni ficha del vademécum: quien llegaba buscando un
 * medicamento leía seis líneas y se iba. Estas reglas impiden que una
 * ficha vuelva a quedar sin salida, y que ofrezca una guía que no está
 * a la venta o un enlace a una página que no existe.
 */
import { describe, expect, it } from 'vitest';
import { FICHAS } from '../data/medicamentos/fichas.js';
import { siguientePasoDeFicha, siguientePasoDeSalud, temaDeFicha } from '../data/medicamentos/siguientePaso.js';
import { BIBLIOTECA_SALUD } from '../data/salud/biblioteca.js';
import { GUIAS_DEL_AULA } from '../data/ebooks/vitrina.js';

const A_LA_VENTA = new Set(GUIAS_DEL_AULA.map((g) => g.slug));
const ESCUELAS = new Set([
  '/escuelas/asuntos-regulatorios',
  '/escuelas/calidad-y-produccion-farmaceutica',
  '/escuelas/habilidades-blandas',
  '/escuelas/marketing-y-comunicacion-farmaceutica',
  '/escuelas/salud-y-farmacia-clinica',
]);

describe('a dónde lleva una ficha de medicamento', () => {
  it('las 100 fichas reconocen su tema', () => {
    const sinTema = FICHAS.filter((f) => !temaDeFicha(f)).map((f) => f.slug);
    expect(sinTema).toEqual([]);
  });

  it.each(FICHAS.map((f) => [f.slug, f]))('%s ofrece de dos a tres destinos, y todos existen', (_, ficha) => {
    const pasos = siguientePasoDeFicha(ficha);
    expect(pasos.length).toBeGreaterThanOrEqual(2);
    expect(pasos.length).toBeLessThanOrEqual(3);
    for (const paso of pasos) {
      expect(paso.para).toBeTruthy();
      expect(paso.titulo).toBeTruthy();
      expect(paso.que).toBeTruthy();
      if (paso.url.startsWith('/ebooks/')) {
        // Una guía pendiente de revisión clínica no se ofrece.
        expect(A_LA_VENTA.has(paso.url.replace('/ebooks/', ''))).toBe(true);
      } else if (paso.url.startsWith('/escuelas/')) {
        expect(ESCUELAS.has(paso.url)).toBe(true);
      } else {
        expect(paso.url).toBe('/vademecum');
      }
    }
  });

  it('ninguna ficha repite el mismo destino dos veces', () => {
    for (const ficha of FICHAS) {
      const urls = siguientePasoDeFicha(ficha).map((p) => p.url);
      expect(new Set(urls).size).toBe(urls.length);
    }
  });

  it.each(BIBLIOTECA_SALUD.map((a) => [a.slug, a]))('/salud/%s también ofrece a dónde seguir', (_, articulo) => {
    const pasos = siguientePasoDeSalud(articulo);
    expect(pasos.length).toBeGreaterThanOrEqual(2);
    expect(new Set(pasos.map((p) => p.url)).size).toBe(pasos.length);
    for (const paso of pasos) {
      expect(paso.para).toBeTruthy();
      if (paso.url.startsWith('/ebooks/')) {
        expect(A_LA_VENTA.has(paso.url.replace('/ebooks/', ''))).toBe(true);
      } else if (paso.url.startsWith('/escuelas/')) {
        expect(ESCUELAS.has(paso.url)).toBe(true);
      } else {
        expect(paso.url).toBe('/vademecum');
      }
    }
  });

  it('cada ficha dice para quién es cada camino', () => {
    const paras = new Set(FICHAS.flatMap((f) => siguientePasoDeFicha(f).map((p) => p.para)));
    expect(paras.has('Si lo tomas tú o alguien que acompañas')).toBe(true);
    expect(paras.has('Si lo formulas o lo dispensas')).toBe(true);
  });
});
