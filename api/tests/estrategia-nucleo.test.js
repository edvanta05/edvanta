/** El núcleo estadístico contra valores conocidos (tablas y ejemplos de libro). */
import { describe, expect, it } from 'vitest';
import {
  anomalias, auc, azar, compararProporciones, curvaDeConversion, entrenar, muestraPorVersion, normalAcumulada, normalInversa,
  pendiente, percentil, predecir, probabilidadDeSerMejor, pronosticar, reglasDeCompra, repartir, suma, wilson,
} from '../lib/aula/estrategia/nucleo.js';

describe('proporciones', () => {
  it('normal: valores de tabla', () => {
    expect(normalAcumulada(1.96)).toBeCloseTo(0.975, 4);
    expect(normalAcumulada(-1)).toBeCloseTo(0.1587, 4);
    expect(normalInversa(0.975)).toBeCloseTo(1.95996, 4);
  });
  it('Wilson: 10 de 100 da 5,5 %–17,4 %, y 0 de 20 no da certeza de cero', () => {
    const w = wilson(10, 100);
    expect(w.min).toBeCloseTo(0.0552, 3);
    expect(w.max).toBeCloseTo(0.1744, 3);
    expect(wilson(0, 20)).toMatchObject({ tasa: 0, min: 0 });
    expect(wilson(0, 20).max).toBeCloseTo(0.1611, 3);
    expect(wilson(0, 0)).toBeNull();
  });
  it('dos versiones: 200/1000 contra 250/1000 da z = 2,68 y p = 0,0073', () => {
    const c = compararProporciones(200, 1000, 250, 1000);
    expect(c.z).toBeCloseTo(2.677, 2);
    expect(c.p).toBeCloseTo(0.0074, 3);
    expect(c.mejora).toBeCloseTo(0.25, 6);
    expect(c.min).toBeGreaterThan(0);
    expect(compararProporciones(0, 50, 0, 50).p).toBeCloseTo(1, 6);
  });
  it('muestra: pasar de 10 % a 12 % pide unas 3.841 personas por versión', () => {
    expect(muestraPorVersion({ base: 0.10, mejora: 0.2 })).toBeGreaterThan(3830);
    expect(muestraPorVersion({ base: 0.10, mejora: 0.2 })).toBeLessThan(3850);
    expect(muestraPorVersion({ base: 0, mejora: 0.2 })).toBeNull();
    expect(muestraPorVersion({ base: 0.6, mejora: 1 })).toBeNull();
  });
  it('probabilidad de ser mejor: suma 1, es repetible y sigue a los datos', () => {
    const v = [{ x: 200, n: 1000 }, { x: 250, n: 1000 }];
    const p = probabilidadDeSerMejor(v);
    expect(suma(p)).toBeCloseTo(1, 9);
    expect(p[1]).toBeGreaterThan(0.99);
    expect(probabilidadDeSerMejor(v)).toEqual(p);
    const iguales = probabilidadDeSerMejor([{ x: 5, n: 100 }, { x: 5, n: 100 }]);
    expect(iguales[0]).toBeGreaterThan(0.47);
    expect(iguales[0]).toBeLessThan(0.53);
  });
});

describe('series', () => {
  it('percentil interpolado y pendiente que no se deja llevar por un pico', () => {
    expect(percentil([1, 2, 3, 4], 0.5)).toBe(2.5);
    expect(pendiente([1, 2, 3, 100, 5, 6, 7])).toBe(1);
    expect(pendiente([5])).toBe(0);
  });
  it('anomalías: ve la caída a cero, no el ruido de siempre', () => {
    const s = [20, 22, 19, 21, 20, 23, 18, 20, 22, 19, 21, 20, 23, 18, 20, 21, 0];
    expect(anomalias(s).map((a) => a.i)).toEqual([16]);
    expect(anomalias([0, 1, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 0, 0, 2, 1])).toEqual([]);
  });
  it('pronóstico: con una serie semanal constante acierta y el rango es cero', () => {
    const semana = [10, 10, 10, 10, 10, 0, 0];
    const serie = Array.from({ length: 56 }, (_, i) => semana[i % 7]);
    const p = pronosticar(serie, 0, 14, { vueltas: 200 });
    expect(p.dias.map((d) => d.medio)).toEqual([...semana, ...semana]);
    expect(p.total.medio).toBeCloseTo(100, 6);
    expect(p.total.min).toBeCloseTo(100, 6);
    expect(pronosticar(serie.slice(0, 20), 0, 7)).toBeNull();
  });
  it('pronóstico: el rango del 80 % contiene lo que pasa cerca del 80 % de las veces', () => {
    const r = azar(5);
    let dentro = 0;
    for (let k = 0; k < 150; k += 1) {
      const dia = () => (r() < 0.4 ? 40000 + r() * 60000 : 0);
      const serie = Array.from({ length: 90 }, dia);
      const real = suma(Array.from({ length: 30 }, dia));
      const p = pronosticar(serie, k % 7, 30, { vueltas: 300, semilla: k });
      if (real >= p.total.min && real <= p.total.max) dentro += 1;
    }
    expect(dentro / 150).toBeGreaterThan(0.7);
    expect(dentro / 150).toBeLessThan(0.92);
  });
});

describe('personas', () => {
  it('Kaplan–Meier: cuenta a quien aún no ha tenido tiempo', () => {
    // 4 personas: compra al día 1, sale (sin comprar) al 2, compra al 3, sigue al 10.
    const c = curvaDeConversion([{ t: 1, paso: true }, { t: 2, paso: false }, { t: 3, paso: true }, { t: 10, paso: false }], [1, 3, 30]);
    expect(c[0].fraccion).toBeCloseTo(0.25, 9);
    expect(c[1].fraccion).toBeCloseTo(1 - 0.75 * 0.5, 9);
    expect(c[2].fraccion).toBeNull();
    expect(curvaDeConversion([], [7])[0].fraccion).toBeNull();
  });
  it('compras juntas: confianza y elevación', () => {
    const r = reglasDeCompra([['a', 'b'], ['a', 'b'], ['a', 'b', 'c'], ['a'], ['c'], ['c']]);
    const ab = r.find((x) => x.a === 'a' && x.b === 'b');
    expect(ab).toMatchObject({ juntos: 3, compraronA: 4, confianza: 0.75, elevacion: 1.5 });
    expect(r.every((x) => x.juntos >= 3)).toBe(true);
  });
  it('atribución: cada modelo reparte exactamente una venta', () => {
    const d = [20, 7, 0];
    for (const m of ['ultimo', 'primero', 'lineal', 'posicion', 'decaimiento']) {
      for (const t of [d, [3], [9, 1]]) expect(suma(repartir(m, t))).toBeCloseTo(1, 9);
    }
    expect(repartir('ultimo', d)).toEqual([0, 0, 1]);
    expect(repartir('posicion', d)).toEqual([0.4, 0.2, 0.4]);
    expect(repartir('decaimiento', [7, 0])[1]).toBeCloseTo(2 / 3, 9);
    expect(repartir('lineal', [])).toEqual([]);
  });
  it('logística: aprende la señal y no la inventa', () => {
    const r = azar(9);
    const X = Array.from({ length: 600 }, () => [r() * 10, r()]);
    const y = X.map(([a]) => (r() < 1 / (1 + Math.exp(-(a - 6))) ? 1 : 0));
    const m = entrenar(X, y);
    expect(m.w[1]).toBeGreaterThan(1);
    expect(Math.abs(m.w[2])).toBeLessThan(0.35);
    const p = X.map((x) => predecir(m, x).p);
    expect(auc(p, y)).toBeGreaterThan(0.85);
    // Calibrada: la media de lo previsto es la media de lo que pasó.
    expect(suma(p) / 600).toBeCloseTo(suma(y) / 600, 3);
  });
  it('AUC: perfecto, al revés y empates', () => {
    expect(auc([1, 2, 3, 4], [0, 0, 1, 1])).toBe(1);
    expect(auc([4, 3, 2, 1], [0, 0, 1, 1])).toBe(0);
    expect(auc([1, 1, 1, 1], [0, 1, 0, 1])).toBe(0.5);
    expect(auc([1, 2], [1, 1])).toBeNull();
  });
});
