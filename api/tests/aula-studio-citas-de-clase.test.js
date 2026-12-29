/** La renumeración de citas, sobre TODAS las clases reales del catálogo. */
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { catalogoLocal, clasesDelCatalogo } from '../../scripts/lib/catalogo-local.mjs';
import { revisarCitas, usaVancouver } from '../lib/citas-vancouver.js';
import { numerosEn } from '../lib/estudio/citas.js';
import { agregarFuente, fuentesSinCitar, quitarFuente, renumerar, sumarCita, textosEnOrden, traducirClase } from '../lib/estudio/citas-de-clase.js';
import { leerExperiencia } from '../lib/experiencia.js';

let db;
let clases;
beforeAll(async () => {
  db = await catalogoLocal();
  clases = (await clasesDelCatalogo(db)).flatMap((c) => c.bloques.filter((b) => b.type === 'experiencia' && usaVancouver(b.data)).map((b) => ({ nombre: `${c.curso} · ${c.clase}`, d: b.data })));
}, 180000);
afterAll(() => db?.close());

/** Qué fuentes cita cada texto, sin importar su número: dos que se estrenan juntas pueden intercambiarse. */
const citado = (d) => textosEnOrden(d).map((t) => [...new Set(numerosEn(t))].map((n) => d.referencias[n - 1].cita).sort());

describe('citas de las clases reales', () => {
  it('hay clases que citan', () => expect(clases.length).toBeGreaterThan(50));
  it('una clase en orden no se toca', () => {
    const cambian = clases.filter((c) => renumerar(c.d) !== c.d).map((c) => c.nombre);
    expect(cambian).toEqual([]);
  });
  it('con la lista al revés, vuelve a quedar en orden y sin perder una cita', () => {
    const mal = [];
    for (const { nombre, d } of clases) {
      const n = d.referencias.length;
      const alReves = new Map(Array.from({ length: n }, (_, i) => [i + 1, n - i]));
      const revuelta = { ...traducirClase(d, alReves), referencias: [...d.referencias].reverse() };
      const r = renumerar(revuelta);
      if (revisarCitas(r) !== null || JSON.stringify(citado(r)) !== JSON.stringify(citado(d))) mal.push(nombre);
      else leerExperiencia(r);
    }
    expect(mal).toEqual([]);
  });
  it('mover una sección y renumerar deja revisarCitas sin errores', () => {
    const mal = [];
    for (const { nombre, d } of clases.filter((c) => c.d.secciones.length > 1)) {
      const s = [...d.secciones]; s.push(s.shift());
      const r = renumerar({ ...d, secciones: s });
      const error = revisarCitas(r);
      if (error) mal.push(`${nombre}: ${error.mensaje}`);
    }
    expect(mal).toEqual([]);
  });
  it('citar una fuente nueva al principio la deja de primera; quitarla devuelve la clase', () => {
    const mal = [];
    for (const { nombre, d } of clases.filter((c) => c.d.referencias.length < 25)) {
      const { datos, numero } = agregarFuente(d, { cita: 'Fuente de prueba. 2026.', url: 'https://example.org/x' });
      const con = renumerar({ ...datos, gancho: { ...datos.gancho, texto: `Al empezar [${numero}]. ${datos.gancho.texto}` } });
      if (revisarCitas(con) || con.referencias[Number(/\[(\d+)\]/.exec(con.gancho.texto)[1]) - 1].cita !== 'Fuente de prueba. 2026.') { mal.push(nombre); continue; }
      const de = con.referencias.findIndex((r) => r.cita.startsWith('Fuente de prueba')) + 1;
      const sin = quitarFuente(con, de);
      if (revisarCitas(sin) || sin.referencias.length !== d.referencias.length || JSON.stringify(sin.referencias) !== JSON.stringify(d.referencias)) mal.push(`${nombre} (al quitar)`);
    }
    expect(mal).toEqual([]);
  });
  it('suma la cita al final del texto y la junta con la que ya haya', () => {
    expect(sumarCita('Un dato', 3)).toBe('Un dato [3]');
    expect(sumarCita('Un dato [2]', 5)).toBe('Un dato [2,5]');
    expect(sumarCita('Un dato [1,2]', 3)).toBe('Un dato [1-3]');
    expect(sumarCita('Un dato [2]', 2)).toBe('Un dato [2]');
  });
  it('dice qué fuentes nadie cita y no se rompe con una clase a medias', () => {
    const { d } = clases[0];
    expect(fuentesSinCitar({ ...d, referencias: [...d.referencias, { cita: 'x', url: '' }] })).toEqual([d.referencias.length + 1]);
    expect(textosEnOrden({ secciones: [{ titulo: '' }] })).toEqual([]);
    expect(renumerar({ secciones: [] })).toEqual({ secciones: [] });
    expect(agregarFuente(d, d.referencias[0]).numero).toBe(1);
  });
});
