/** La tutora virtual en el aula: se presenta, responde con enlaces a las clases y no entra a los quizzes. */
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';

const red = vi.hoisted(() => ({ get: vi.fn(), post: vi.fn() }));
vi.mock('../aula/api', async (real) => ({ ...(await real()), get: red.get, post: red.post }));

import TutoraVirtual from '../aula/avatar/TutoraVirtual';
import { elegirVoz } from '../aula/avatar/voz';

const snapshot = { modules: [{ lessons: [{ id: 11, slug: 'desviaciones', title: 'Desviaciones' }] }] };
const rutas = { clase: (id) => `/aula/curso-x/clase/${id}` };
const info = {
  modo: 'busqueda', paraPacientes: false, sugerencias: ['¿Cuándo se abre una CAPA?'],
  avatar: { id: 'megan-collins', nombre: 'Megan Collins', rol: 'Tutora virtual', foto: '/img/avatares/megan-collins.webp', color: '#2f63a0', voz: { ritmo: 1, tono: 1 }, saludo: 'Hola, soy Megan.' },
};
const montar = (ruta) => render(<MemoryRouter initialEntries={[ruta]}><TutoraVirtual courseId={5} snapshot={snapshot} rutas={rutas} /></MemoryRouter>);

beforeEach(() => { red.get.mockReset().mockResolvedValue(info); red.post.mockReset(); localStorage.clear(); });
afterEach(cleanup);

describe('Tutora virtual', () => {
  it('pide las sugerencias de la clase abierta y conversa con enlaces', async () => {
    red.post.mockResolvedValue({ modo: 'busqueda', texto: 'Esto dice la clase:', puntos: ['Cuando se repite.'], clases: [{ id: 11, titulo: 'Desviaciones' }] });
    montar('/aula/curso-x/clase/desviaciones');
    fireEvent.click(await screen.findByRole('button', { name: /Megan Collins, tutora virtual/ }));
    expect(red.get).toHaveBeenCalledWith('/avatar/5?clase=11');
    expect(screen.getByRole('dialog').textContent).toMatch(/tutora virtual y puede equivocarse/);
    fireEvent.click(screen.getByRole('button', { name: '¿Cuándo se abre una CAPA?' }));
    expect((await screen.findByRole('link', { name: 'Desviaciones' })).getAttribute('href')).toBe('/aula/curso-x/clase/11');
    expect(red.post).toHaveBeenCalledWith('/avatar/5/preguntar', { pregunta: '¿Cuándo se abre una CAPA?', claseId: 11, historial: [] });
    fireEvent.keyDown(screen.getByRole('dialog'), { key: 'Escape' });
    expect(screen.queryByRole('dialog')).toBeNull();
  });

  it('no aparece en un quiz ni si la API no responde', async () => {
    const { container } = montar('/aula/curso-x/evaluacion/quiz/3');
    expect(red.get).not.toHaveBeenCalled();
    expect(container.innerHTML).toBe('');
    cleanup();
    red.get.mockRejectedValue(new Error('404'));
    const otra = montar('/aula/curso-x');
    await waitFor(() => expect(red.get).toHaveBeenCalled());
    expect(otra.container.innerHTML).toBe('');
  });

  it('el correo la abre directo y un error se explica', async () => {
    red.post.mockRejectedValue(Object.assign(new Error('Espera unos minutos.'), { status: 429 }));
    montar('/aula/curso-x?tutora=1');
    const caja = await screen.findByRole('textbox');
    fireEvent.change(caja, { target: { value: '¿Qué es una CAPA?' } });
    fireEvent.keyDown(caja, { key: 'Enter' });
    expect(await screen.findByText('Espera unos minutos.')).toBeTruthy();
  });

  it('lee en español y prefiere una voz de mujer de América', () => {
    const v = (name, lang) => ({ name, lang });
    expect(elegirVoz([v('Samantha', 'en-US'), v('Jorge', 'es-ES'), v('Paulina', 'es-MX')]).name).toBe('Paulina');
    expect(elegirVoz([v('Samantha', 'en-US')])).toBeNull();
  });
});
