/**
 * La marca de la empresa en su campus (src/data/marcasDeEmpresa.js).
 */
import { existsSync, readFileSync } from 'node:fs';
import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import PortadaDeCurso from '../aula/components/PortadaDeCurso';
import { marcaDeEmpresa, portadaDeEmpresa } from '../data/marcasDeEmpresa';

const curso = { kind: 'empresa', title: 'LIRATIDA® · Entrenamiento de la fuerza comercial', companyName: 'Pharmarket AI S.A.S.', coverUrl: null, coverFileId: null };
const src = (c) => render(<PortadaDeCurso curso={c} />).container.querySelector('img')?.getAttribute('src');

describe('la marca de la empresa', () => {
  it('reconoce a Pharmarket por su razón social y a nadie más', () => {
    expect(marcaDeEmpresa('Pharmarket AI S.A.S.').nombre).toBe('Pharmarket');
    expect(marcaDeEmpresa(' pharmarket ').nombre).toBe('Pharmarket');
    for (const otra of ['Pharmarketing Ltda.', 'Droguería Central', '', null, undefined]) expect(marcaDeEmpresa(otra)).toBeNull();
  });

  it('su logo y su portada existen', () => {
    const m = marcaDeEmpresa('Pharmarket');
    for (const ruta of [m.logo, m.portada]) expect(existsSync(`public${ruta}`), ruta).toBe(true);
    expect(readFileSync(`public${m.logo}`, 'utf8')).not.toMatch(/<script/i);
  });

  it('un curso privado sin portada usa la de su empresa', () => {
    expect(src(curso)).toBe('/img/empresas/pharmarket-capacitacion.webp');
  });

  it('la portada propia manda, y los cursos de Edvanta no la usan', () => {
    expect(src({ ...curso, coverUrl: '/img/x.webp' })).toBe('/img/x.webp');
    expect(portadaDeEmpresa({ ...curso, kind: 'edvanta' })).toBeUndefined();
    expect(portadaDeEmpresa({ ...curso, companyName: 'Otra empresa' })).toBeUndefined();
  });
});
