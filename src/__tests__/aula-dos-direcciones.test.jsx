/**
 * Las dos aulas, cada una en su dirección.
 *
 *   /aula    el profesional que estudia por su cuenta
 *   /campus  el equipo de una institución y quien lo administra
 *
 * Lo que estas pruebas cuidan: que cada quien llegue a la suya, que los
 * enlaces internos no se salgan de la dirección donde se está navegando y
 * que nadie termine en el aula que no le toca.
 */
import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import {
  AULA_INSTITUCIONAL, AULA_PROFESIONAL, BaseAulaProvider, enBase, Link, LinkDeOtraAula, otraAula,
} from '../aula/navegacion';
import { homeFor, safeReturn } from '../aula/session';

const enAula = (base, nodo) => render(
  <MemoryRouter><BaseAulaProvider base={base}>{nodo}</BaseAulaProvider></MemoryRouter>,
);

describe('aula · dos direcciones independientes', () => {
  it('cada persona empieza en el aula que le corresponde', () => {
    expect(homeFor({ role: 'participant' })).toBe('/aula');
    expect(homeFor({ role: 'participant', companyId: 7 })).toBe('/campus');
    expect(homeFor({ role: 'empresa', companyId: 7 })).toBe('/campus/equipo');
    // La administración y la docencia de Edvanta no cambian de sitio.
    expect(homeFor({ role: 'admin' })).toBe('/aula/admin');
    expect(homeFor({ role: 'docente' })).toBe('/aula/docente');
  });

  it('traduce las direcciones del aula a la base donde se navega', () => {
    expect(enBase('/aula/muro', AULA_INSTITUCIONAL)).toBe('/campus/muro');
    expect(enBase('/aula', AULA_INSTITUCIONAL)).toBe('/campus');
    expect(enBase('/aula/muro', AULA_PROFESIONAL)).toBe('/aula/muro');
    // Lo que no es del aula se queda igual: el catálogo es del sitio.
    expect(enBase('/cursos', AULA_INSTITUCIONAL)).toBe('/cursos');
    expect(enBase('/aulatorio', AULA_INSTITUCIONAL)).toBe('/aulatorio');
    expect(otraAula(AULA_INSTITUCIONAL)).toBe(AULA_PROFESIONAL);
    expect(otraAula(AULA_PROFESIONAL)).toBe(AULA_INSTITUCIONAL);
  });

  it('un enlace del aula lleva al campus cuando se abre desde el campus', () => {
    const { container } = enAula(AULA_INSTITUCIONAL, <Link to="/aula/salas">Salas</Link>);
    expect(container.querySelector('a').getAttribute('href')).toBe('/campus/salas');
  });

  it('el mismo enlace se queda en /aula desde el aula del profesional', () => {
    const { container } = enAula(AULA_PROFESIONAL, <Link to="/aula/salas">Salas</Link>);
    expect(container.querySelector('a').getAttribute('href')).toBe('/aula/salas');
  });

  it('el enlace de una aula a la otra no se traduce', () => {
    const { container } = enAula(AULA_INSTITUCIONAL, <LinkDeOtraAula to="/aula">Mi aula personal</LinkDeOtraAula>);
    expect(container.querySelector('a').getAttribute('href')).toBe('/aula');
  });

  it('al volver del acceso, nadie entra al aula que no le toca', () => {
    const profesional = { role: 'participant' };
    const equipo = { role: 'participant', companyId: 7 };
    const jefe = { role: 'empresa', companyId: 7 };

    expect(safeReturn('/campus/materiales', equipo)).toBe('/campus/materiales');
    expect(safeReturn('/campus/materiales', profesional)).toBe('/aula');
    expect(safeReturn('/campus/equipo', jefe)).toBe('/campus/equipo');
    expect(safeReturn('/campus/equipo', equipo)).toBe('/campus');
    expect(safeReturn('/aula/admin/cursos', profesional)).toBe('/aula');
    expect(safeReturn('https://otro.co/aula', profesional)).toBe('/aula');
    expect(safeReturn('//otro.co', equipo)).toBe('/campus');
  });

  it('las dos direcciones están montadas en la aplicación', () => {
    const app = readFileSync('src/App.jsx', 'utf8');
    expect(app).toMatch(/path="\/aula\/\*"/);
    expect(app).toMatch(/path="\/campus\/\*" element=\{<AulaApp base="\/campus" \/>\}/);
  });

  it('el campus se nota: su marco lleva el nombre de la institución', () => {
    const marco = readFileSync('src/aula/layout/MarcoAula.jsx', 'utf8');
    expect(marco).toMatch(/const campus = base === AULA_INSTITUCIONAL/);
    expect(marco).toMatch(/campus && 'campus'/);
    expect(marco).toMatch(/user\.companyName/);
    expect(readFileSync('src/aula/aula-nueva.css', 'utf8')).toMatch(/\.pa\.campus\)/);
    // La sesión trae el nombre de la institución para poder mostrarlo.
    expect(readFileSync('api/lib/aula/accounts.js', 'utf8')).toMatch(/companyName: row\.company_name/);
  });
});
