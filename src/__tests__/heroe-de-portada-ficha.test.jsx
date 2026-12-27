/**
 * El héroe con la portada del curso pinta el mismo H1 de siempre, con
 * «Curso de» como en la portada, y deja a la vista los botones que le pasa
 * la ficha (crear la cuenta y estudiar con certificado).
 */
import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { HeroeDeCurso, TituloDeHeroe } from '../components/curso/ficha/SeccionesDeCurso';
import { fotoDeCurso } from '../data/edvanta/presentacionDeCurso';

afterEach(cleanup);

const FICHA = {
  id: 'edvanta-30',
  titulo: 'Curso de Registro Sanitario de Vacunas',
  url: '/curso-de-registro-sanitario-de-vacunas',
  portada: '/img/cursos/portadas-2026/vacunas.webp',
  categoria: 'Asuntos regulatorios',
  capacidades: { inscribirse: true },
  proveedor: {},
};

describe('héroe con la portada del curso', () => {
  it('lleva el fondo y la foto de la portada, el H1 completo y los botones', () => {
    const foto = fotoDeCurso(FICHA);
    const { container } = render(
      <MemoryRouter>
        <HeroeDeCurso
          ficha={FICHA}
          nombre={FICHA.titulo}
          foto={foto}
          acciones={<><button type="button">Crear cuenta gratis</button><button type="button">Estudiar con certificado</button></>}
          nota="La primera unidad completa es gratis."
        />
      </MemoryRouter>,
    );
    const seccion = container.querySelector('section');
    expect(seccion.className).toContain('u-po');
    expect(seccion.style.getPropertyValue('--po-fondo')).toBe(foto.fondo);
    expect(container.querySelector('img.ph').getAttribute('src')).toBe('/img/cursos/heroe/vacunas.webp');
    expect(container.querySelector('source').getAttribute('srcset')).toBe('/img/cursos/heroe/vacunas-movil.webp');

    const h1 = screen.getByRole('heading', { level: 1 });
    expect(h1.textContent).toBe('Curso de Registro Sanitario de Vacunas');
    expect(h1.querySelector('.u-po-ey').textContent).toBe('Curso de');
    expect(screen.getByRole('button', { name: 'Crear cuenta gratis' })).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Estudiar con certificado' })).toBeTruthy();
  });

  it('en la inscripción dice «Inscríbete en el curso de …»', () => {
    render(<TituloDeHeroe nombre="Curso de Farmacología Renal" portada antesDe="Inscríbete en el" />);
    const h1 = screen.getByRole('heading', { level: 1 });
    expect(h1.textContent).toBe('Inscríbete en el curso de Farmacología Renal');
  });

  it('sin portada, el héroe de siempre', () => {
    const ficha = { ...FICHA, portada: null };
    const { container } = render(
      <MemoryRouter>
        <HeroeDeCurso ficha={ficha} nombre={ficha.titulo} foto={fotoDeCurso(ficha)} acciones={null} nota="" />
      </MemoryRouter>,
    );
    expect(container.querySelector('section').className).not.toContain('u-po');
    expect(container.querySelector('h1 em')).toBeTruthy();
  });
});
