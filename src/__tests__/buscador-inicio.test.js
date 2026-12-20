import { describe, expect, it } from 'vitest';
import { buscarEnIndice, indiceDeBusqueda } from '../components/inicio/EncabezadoInicio';

describe('buscador del inicio', () => {
  const cursos = [{ titulo: 'Farmacología Endocrina', to: '/curso-de-farmacologia-endocrina', area: 'farmacologia' }];

  it('encuentra sin tildes ni palabras vacías', () => {
    const r = buscarEnIndice(indiceDeBusqueda(cursos), 'registro del invima');
    expect(r[0].to).toBe('/curso-de-registro-sanitario-de-medicamentos-ante-el-invima');
    expect(buscarEnIndice(indiceDeBusqueda(cursos), 'farmacologia endocrina')[0].to).toBe('/curso-de-farmacologia-endocrina');
  });

  it('los destacados se pueden buscar aunque la API no los traiga', () => {
    const indice = indiceDeBusqueda(cursos);
    expect(indice.filter((r) => r.tipo === 'Curso').map((r) => r.to)).toContain('/curso-de-auditoria-de-calidad-farmaceutica');
    expect(indice.filter((r) => r.to === '/curso-de-farmacologia-endocrina')).toHaveLength(1);
  });

  it('sin coincidencias devuelve una lista vacía', () => {
    expect(buscarEnIndice(indiceDeBusqueda([]), 'zzzz')).toEqual([]);
  });
});
