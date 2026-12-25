import { describe, expect, it } from 'vitest';
import { ordenarConsigna, tituloDeActividad } from '../aula/entregas/consigna';

describe('tituloDeActividad', () => {
  it.each([
    ['Actividad de la unidad 1 · Marco de calidad', 1, 'Actividad 1. Marco de calidad'],
    ['Actividad 3 · Perfil', 1, 'Actividad 3. Perfil'],
    ['Proyecto integrador · Entrega 2: matriz de riesgos', 2, 'Proyecto, entrega 2. Matriz de riesgos'],
    ['Plan de muestreo', 4, 'Actividad 4. Plan de muestreo'],
    ['Plan de muestreo', null, 'Plan de muestreo'],
  ])('%s', (titulo, unidad, esperado) => expect(tituloDeActividad(titulo, unidad)).toBe(esperado));
});

describe('ordenarConsigna', () => {
  const c = ordenarConsigna({
    caseHtml: '<h2>Caso de estudio</h2><p>Cuatro laboratorios.</p>',
    instructionsHtml: '<h2>Para qué sirve esta actividad</h2><ul><li>Comparar marcos.</li></ul><p><strong>Nivel de la taxonomía de Bloom:</strong> analizar.</p><h2>Instrucciones paso a paso</h2><ol><li>Lee.</li></ol><h2>Tiempo y modalidad</h2><p>Tiempo estimado: 3 horas. Modalidad: individual.</p><h2>Rúbrica analítica</h2><table></table>',
    supportHtml: '<h2>Fuentes de apoyo y citación</h2><p>OMS.</p>',
    rubric: { criteria: [{}] },
  });
  it('separa introducción, caso, instrucciones y apoyo', () => {
    expect(c.intro).toHaveLength(1);
    expect(c.caso).toContain('Cuatro laboratorios');
    expect(c.instrucciones).toBe('<ol><li>Lee.</li></ol>');
    expect(c.tiempo).toBe('3 horas');
    expect(c.apoyo[0].titulo).toBe('Fuentes de apoyo y citación');
  });
  it('quita el nivel de Bloom y la rúbrica repetida', () => {
    expect(JSON.stringify(c)).not.toMatch(/Bloom|table/);
  });
  it('conserva la rúbrica del texto cuando no hay otra', () => {
    expect(ordenarConsigna({ instructionsHtml: '<h2>Cómo se evalúa</h2><p>x</p>' }).evaluacion).toBe('<p>x</p>');
  });
});
