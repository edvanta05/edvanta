/** La ayuda por WhatsApp del aula: el mensaje dice quién escribe y desde dónde. */
import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';

const sesion = vi.hoisted(() => ({ user: null }));
vi.mock('../aula/session', () => ({ useAulaSessionOptional: () => sesion }));

import { AyudaDeKarla, AyudaFlotante, mensajeDeAyuda } from '../aula/components/AyudaWhatsApp';

const texto = (a) => new URL(a.getAttribute('href')).searchParams.get('text');
const montar = (x) => render(<MemoryRouter initialEntries={['/aula/curso-x/evaluacion']}>{x}</MemoryRouter>);
afterEach(cleanup);

describe('Ayuda por WhatsApp', () => {
  it('arma el mensaje con lo que se sabe', () => {
    expect(mensajeDeAyuda({ nombre: 'Andrea', curso: 'BPM', lugar: 'Tus entregas' })).toBe('Hola, Karla. Soy Andrea. Estoy en el curso «BPM», en «Tus entregas». Tengo una duda: ');
    expect(mensajeDeAyuda({ lugar: 'Mi aula' })).toBe('Hola, Karla. Estoy en «Mi aula». Tengo una duda: ');
    expect(mensajeDeAyuda()).toBe('Hola, Karla. Te escribo desde el aula de Edvanta. Tengo una duda: ');
  });

  it('la invitación y el botón flotante llevan el nombre y el curso', () => {
    sesion.user = { firstName: 'Andrea', role: 'participant' };
    montar(<><AyudaDeKarla curso="BPM" lugar="Tus entregas" origen="entregas" /><AyudaFlotante curso="BPM" /></>);
    const enlaces = screen.getAllByRole('link');
    expect(enlaces).toHaveLength(2);
    enlaces.forEach((a) => { expect(a.href).toContain('wa.me/573006332244'); expect(texto(a)).toContain('Soy Andrea. Estoy en el curso «BPM»'); });
  });

  it('no promete un tiempo de respuesta ni se muestra a quien administra', () => {
    sesion.user = { firstName: 'Andrea', role: 'participant' };
    const { container } = montar(<AyudaDeKarla origen="clase" />);
    expect(container.textContent).not.toMatch(/48 horas/);
    cleanup();
    sesion.user = { firstName: 'Admin', role: 'admin' };
    montar(<><AyudaDeKarla origen="clase" /><AyudaFlotante /></>);
    expect(screen.queryByRole('link')).toBeNull();
  });
});
