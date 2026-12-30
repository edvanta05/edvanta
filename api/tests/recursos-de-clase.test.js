/** Matrices y formatos para descargar dentro de la clase. */
import { describe, expect, it } from 'vitest';
import { htmlDeExperiencia, leerExperiencia } from '../lib/experiencia.js';
import { PROCEDIMIENTOS } from '../../contenido/experiencias/gestion-calidad-texto-1/procedimientos.mjs';
import { CLASES } from '../../contenido/experiencias/gestion-calidad-texto-1/index.mjs';

const { titulo: _t, unidad: _u, ...clase } = CLASES[0];
const { recursos } = PROCEDIMIENTOS[0];

describe('Recursos descargables de la clase', () => {
  it('se leen y salen en la página con su formato', () => {
    const d = leerExperiencia({ ...clase, recursos });
    expect(d.recursos).toEqual(recursos);
    const html = htmlDeExperiencia(d);
    expect(html).toContain('Formatos para tu trabajo');
    expect(html).toContain(`href="${recursos[0].archivo}" download>Descargar en Excel`);
  });

  it('solo se enlazan archivos propios', () => {
    for (const archivo of ['https://otro.co/a.xlsx', '/descargas/../a.xlsx', '/descargas/a.exe']) {
      expect(() => leerExperiencia({ ...clase, recursos: [{ ...recursos[0], archivo }] }), archivo).toThrow();
    }
  });
});
