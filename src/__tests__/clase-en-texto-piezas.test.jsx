import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import ExperienciaDeClase from '../components/experiencia/ExperienciaDeClase';
import { leerExperiencia } from '../../api/lib/experiencia.js';
import metformina from '../../contenido/experiencias/farmacoterapia-diabetes-texto-1/metformina.mjs';

const { titulo: _t, ...exp } = metformina;
const datos = leerExperiencia(exp);

afterEach(cleanup);

describe('clase en texto con el formato nuevo', () => {
  it('cita con enlace a la referencia y vuelve al mismo lugar', () => {
    Element.prototype.scrollIntoView = vi.fn();
    render(<ExperienciaDeClase data={datos} idBase="m" />, { wrapper: MemoryRouter });
    const citas = screen.getAllByRole('link', { name: 'Referencia 5' });
    fireEvent.click(citas[1]);
    expect(document.activeElement.id).toBe('m-ref-5');
    fireEvent.click(screen.getByRole('button', { name: /se cita la referencia 5/ }));
    expect(document.activeElement).toBe(citas[1]);
  });

  it('las referencias se ven sin abrir nada', () => {
    const { container } = render(<ExperienciaDeClase data={datos} idBase="m" />, { wrapper: MemoryRouter });
    expect(container.querySelector('.exp-referencias details').open).toBe(true);
    expect(container.querySelectorAll('.exp-referencias li')).toHaveLength(14);
  });

  it('numera las figuras y describe cada una', () => {
    const { container } = render(<ExperienciaDeClase data={datos} idBase="m" />, { wrapper: MemoryRouter });
    const numeros = [...container.querySelectorAll('.fig figcaption > span')].map((n) => n.textContent);
    expect(numeros).toEqual(['Figura 1', 'Figura 2', 'Figura 3', 'Figura 4', 'Figura 5', 'Figura 6']);
  });

  it('la pausa explica la opción elegida y la correcta', () => {
    render(<ExperienciaDeClase data={datos} idBase="m" />, { wrapper: MemoryRouter });
    const pausa = screen.getAllByLabelText('Pausa para comprobar')[0];
    fireEvent.click(within(pausa).getByRole('button', { name: /porque frena la producción/ }));
    expect(within(pausa).getByRole('status').textContent).toContain('Todavía no');
    expect(within(pausa).getByRole('status').textContent).toContain('Es una sulfonilurea');
  });

  it('la práctica da las pistas una a una y la solución al pedirla', () => {
    render(<ExperienciaDeClase data={datos} idBase="m" />, { wrapper: MemoryRouter });
    expect(screen.queryByText(/calculadora CKD-EPI 2021 con creatinina/)).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: 'Ver una pista' }));
    expect(screen.getByText(/calculadora CKD-EPI 2021 con creatinina/)).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Ver la solución' }));
    expect(screen.getByText('Solución explicada')).toBeTruthy();
  });
});
