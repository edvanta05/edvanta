/** Formato de diciembre de 2026: citas Vancouver, figuras y piezas pedagógicas. */
import { describe, expect, it } from 'vitest';
import { partirCitas, sinCitas } from '../lib/citas-vancouver.js';
import { ErrorDeExperiencia, caracteresDeExperiencia, faqDeExperiencia, htmlDeExperiencia, leerExperiencia, textoDeExperiencia } from '../lib/experiencia.js';

const ref = (n) => ({ cita: `Fuente ${n}`, url: `https://example.org/${n}` });
const base = (mas = {}) => ({
  estiloCitas: 'vancouver',
  gancho: { titulo: 'Situación', texto: 'Dato inicial [1].' },
  objetivos: ['Aprender algo.', 'Aplicarlo.'],
  secciones: [{ titulo: 'Uno', parrafos: ['Idea [2].'] }, { titulo: 'Dos', parrafos: ['Otra idea [1,3].'] }],
  comprueba: [{ pregunta: '¿Qué?', respuesta: 'Esto.', objetivo: 1 }],
  resumen: ['Idea.'],
  referencias: [ref(1), ref(2), ref(3)],
  ...mas,
});
const falla = (d, patron) => { expect(() => leerExperiencia(d)).toThrow(ErrorDeExperiencia); expect(() => leerExperiencia(d)).toThrow(patron); };

describe('citas Vancouver', () => {
  it('lee grupos y rangos', () => {
    expect(partirCitas('a [2,4-6] b')).toEqual([{ texto: 'a ' }, { cita: '2,4-6', numeros: [2, 4, 5, 6] }, { texto: ' b' }]);
    expect(sinCitas('Baja 1,1 puntos [5]. Fin [2-4].')).toBe('Baja 1,1 puntos. Fin.');
  });

  it('acepta citas en orden, repetidas y en grupo', () => {
    expect(leerExperiencia(base()).estiloCitas).toBe('vancouver');
  });

  it('rechaza saltos, citas sin referencia y referencias sin cita', () => {
    falla(base({ gancho: { titulo: 'S', texto: 'Dato [2].' } }), /orden de aparición/);
    falla(base({ referencias: [ref(1), ref(2)] }), /no tiene referencia/);
    falla(base({ referencias: [ref(1), ref(2), ref(3), ref(4)] }), /La referencia 4 no se cita/);
  });

  it('rechaza una cita dentro de un título o un botón', () => {
    falla(base({ objetivos: ['Aprender [1].'] }), /título o un botón/);
  });

  it('una fuente no se estrena en un texto que está cerrado', () => {
    falla(base({ activacion: [{ pregunta: '¿?', respuesta: 'Sí [4].' }], referencias: [ref(1), ref(2), ref(3), ref(4)] }), /La referencia 4 no se cita/);
  });

  it('el HTML enlaza la cita con su referencia y la referencia con el texto', () => {
    const html = htmlDeExperiencia(leerExperiencia(base()));
    expect(html).toContain('<sup>[<a href="#ref-1" id="cita-1">1</a>]</sup>');
    expect(html).toContain('<li id="ref-3">');
    for (const [, id] of html.matchAll(/href="#([^"]+)"/g)) expect(html.split(`id="${id}"`), id).toHaveLength(2);
  });

  it('los metadatos, el conteo y las preguntas para Google van sin números', () => {
    const d = leerExperiencia(base());
    expect(textoDeExperiencia(d)).toBe('Dato inicial. Idea. Otra idea.');
    expect(caracteresDeExperiencia(d)).toBeLessThan(caracteresDeExperiencia({ ...d, estiloCitas: undefined }));
    expect(JSON.stringify(faqDeExperiencia(d))).not.toMatch(/\[\d/);
  });

  it('una clase anterior con corchetes en el texto no cambia', () => {
    const d = leerExperiencia({ ...base(), estiloCitas: undefined, gancho: { titulo: 'S', texto: 'Concentración [9].' } });
    expect(htmlDeExperiencia(d)).toContain('Concentración [9].');
    expect(htmlDeExperiencia(d)).not.toContain('<sup>');
  });
});

describe('figuras y piezas', () => {
  const op = (texto, correcta) => ({ texto, correcta, retro: `Porque ${texto}` });

  it('valida cada tipo y lo escribe en el HTML', () => {
    const d = leerExperiencia(base({
      figuras: [
        { tipo: 'tabla', despuesDe: 1, titulo: 'T', alt: 'a', columnas: ['A', 'B'], filas: [['1', 'dos [2]']] },
        { tipo: 'grafico', despuesDe: 2, titulo: 'G', alt: 'a', eje: 'mg', fuente: 'x [3].', barras: [{ etiqueta: 'uno', valor: 1, min: 0.5, max: 2, rotulo: '1' }, { etiqueta: 'dos', valor: 2, rotulo: '2' }] },
      ],
      pausas: [{ despuesDe: 1, pregunta: '¿P?', opciones: [op('sí', true), op('no', false)], objetivo: 1 }],
      ejemploResuelto: { titulo: 'E', enunciado: 'x', conclusion: 'c', pasos: [{ titulo: 'p1', accion: 'a', porque: 'b' }, { titulo: 'p2', accion: 'a', porque: 'b' }] },
      practica: { titulo: 'P', enunciado: 'x', preguntas: ['¿?'], pistas: ['pista'], solucion: ['sol'], objetivo: [1, 2] },
    }));
    const html = htmlDeExperiencia(d);
    expect(html).toContain('<th scope="col">B</th>');
    expect(html).toContain('<h2>Ejemplo resuelto: E</h2>');
    expect(html.indexOf('<figure>')).toBeLessThan(html.indexOf('<h2>Dos'));
    expect(d.practica.objetivo).toEqual([1, 2]);
  });

  it('rechaza datos que no se pueden dibujar', () => {
    const tabla = { tipo: 'tabla', despuesDe: 1, titulo: 'T', alt: 'a', columnas: ['A', 'B'], filas: [['solo una']] };
    falla(base({ figuras: [tabla] }), /no tiene 2 celdas/);
    falla(base({ figuras: [{ ...tabla, tipo: 'mapa3d' }] }), /tipo de figura/);
    falla(base({ figuras: [{ ...tabla, despuesDe: 9 }] }), /después de qué sección/);
    falla(base({ figuras: [{ tipo: 'grafico', despuesDe: 1, titulo: 'G', alt: 'a', eje: 'e', fuente: 'f', barras: [{ etiqueta: 'u', valor: 5, min: 6, max: 7, rotulo: '5' }, { etiqueta: 'd', valor: 1, rotulo: '1' }] }] }), /dentro de su intervalo/);
    falla(base({ pausas: [{ despuesDe: 1, pregunta: '¿?', opciones: [op('a', true), op('b', true)] }] }), /exactamente una/);
    falla(base({ comprueba: [{ pregunta: '¿?', respuesta: 'r', objetivo: 7 }] }), /entre 1 y 2/);
  });

  it('no deja pasar HTML en ninguna pieza', () => {
    const x = '<img src=x onerror=alert(1)>';
    const html = htmlDeExperiencia(leerExperiencia(base({
      figuras: [{ tipo: 'clave', despuesDe: 1, titulo: x, texto: x }],
      activacion: [{ pregunta: x, respuesta: x }],
      practica: { titulo: x, enunciado: x, preguntas: [x], pistas: [x], solucion: [x] },
    })));
    expect(html).not.toContain('<img');
  });
});
