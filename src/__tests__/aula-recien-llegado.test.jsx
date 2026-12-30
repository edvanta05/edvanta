/**
 * Lo primero que ve quien crea su cuenta con «Estudiar gratis»: el catálogo
 * entero, por áreas y en el orden del sitio, antes que las guías y la ruta.
 */
import { afterEach, describe, expect, it, vi } from 'vitest';
import { act, cleanup, render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';

const datos = vi.hoisted(() => ({ cursos: [] }));
const CATALOGO = [
  { courseId: '1', slug: 'curso-a', title: 'Curso de Marketing Digital', category: 'Marketing farmacéutico', lessons: 5 },
  { courseId: '2', slug: 'curso-b', title: 'Curso de Dossiers', category: 'Asuntos regulatorios', lessons: 5 },
  { courseId: '3', slug: 'curso-c', title: 'Curso de Farmacología Oncológica', category: 'Farmacología', lessons: 5 },
  { courseId: '4', slug: 'curso-d', title: 'Curso de Documentación', category: 'Calidad farmacéutica', lessons: 5 },
  { courseId: '5', slug: 'curso-de-gestion-de-calidad-farmaceutica', title: 'Curso de Gestión de Calidad', category: 'Calidad farmacéutica', lessons: 5 },
];
vi.mock('../aula/api', async (original) => ({
  ...await original(),
  get: async (ruta) => ({
    '/me/courses': datos.cursos,
    '/me/catalog': CATALOGO,
    '/perfil/semana': { guardados: [], repaso: { vistas: [] } },
    '/perfil': { perfil: { carreraObjetivo: null }, certificados: [], constancias: [] },
  }[ruta] ?? {}),
}));
vi.mock('../aula/session', () => ({ useAulaSession: () => ({ user: { firstName: 'Ana', companyId: null } }) }));
vi.mock('../aula/comunidad/GuiasParaTi', () => ({ default: () => <h2>Guías</h2> }));

import MiAula from '../aula/pages/MiAula';

afterEach(cleanup);
const titulos = async () => {
  const { container } = render(<MemoryRouter initialEntries={['/aula']}><MiAula /></MemoryRouter>);
  await act(async () => { await new Promise((r) => { setTimeout(r, 20); }); });
  return { container, h2: [...container.querySelectorAll('h2')].map((h) => h.textContent) };
};

describe('Mi aula de quien acaba de registrarse', () => {
  it('abre con todos los cursos: Calidad, Farmacología y Asuntos regulatorios', async () => {
    datos.cursos = [];
    const { container, h2 } = await titulos();
    expect(h2).toEqual(['Elige tu primer curso', 'Calidad farmacéutica', 'Farmacología y farmacia clínica', 'Asuntos regulatorios', 'Marketing farmacéutico', 'Guías', 'Mi ruta activa']);
    expect(container.querySelectorAll('.fda-p .cd')).toHaveLength(CATALOGO.length);
    expect(container.querySelector('.fda-p h3').textContent).toBe('Curso de Gestión de Calidad');
  });

  it('quien ya estudia ve primero lo suyo y el catálogo al final', async () => {
    datos.cursos = [{ enrollmentId: 'e1', courseId: '9', slug: 'curso-z', title: 'Curso Z', status: 'en_curso', open: false, closedMessage: 'Cerrado', progressPct: 10, lessons: { done: 1, required: 5 } }];
    const { h2 } = await titulos();
    expect(h2.indexOf('Mis cursos')).toBeLessThan(h2.indexOf('Más cursos para ti'));
    expect(h2.indexOf('Mi ruta activa')).toBeLessThan(h2.indexOf('Más cursos para ti'));
  });
});
