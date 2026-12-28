import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import ExperienciaDeClase from '../components/experiencia/ExperienciaDeClase';
import { leerExperiencia } from '../../api/lib/experiencia.js';

const datos = leerExperiencia({
  gancho: { titulo: 'Situación', texto: 'Un texto de prueba.' },
  objetivos: ['Conducir la visita.'],
  secciones: [{ titulo: 'Sección', parrafos: ['Párrafo.'] }],
  resumen: ['Idea.'],
  referencias: [{ cita: 'Fuente', url: 'https://example.org/doc' }],
  dialogos: [{
    titulo: 'Visita a la doctora', despuesDe: 1, codigo: 'PM-CO-000016',
    personajes: [{ id: 'v', nombre: 'Laura Montoya', rol: 'Visitadora', lado: 'visitador' }, { id: 'm', nombre: 'Doctora Restrepo', rol: 'Internista', lado: 'cliente' }],
    turnos: [
      { quien: 'v', texto: 'Buenos días, doctora.', paso: 'Abrir' },
      { quien: 'm', texto: 'Yo prefiero el semanal.', paso: 'Objeciones' },
      { decision: { pregunta: '¿Qué respondes?', opciones: [
        { texto: 'No hago comparaciones.', correcta: true, retro: 'Bien.' }, { texto: 'La diaria es mejor.', correcta: false, retro: 'No.' },
      ] } },
      { quien: 'v', texto: 'Lo que dice su registro es esto.', claves: ['M-03'], paso: 'Objeciones' },
    ],
    cierre: 'Un paciente con nombre.',
  }],
});

afterEach(() => { cleanup(); localStorage.clear(); });

describe('diálogo de visita dentro de la clase', () => {
  it('se lee turno a turno y no sigue hasta responder la decisión', () => {
    render(<MemoryRouter><ExperienciaDeClase data={datos} /></MemoryRouter>);
    const dg = screen.getByRole('region', { name: 'Diálogo de visita: Visita a la doctora' });
    expect(within(dg).getByText('Buenos días, doctora.')).toBeTruthy();
    expect(within(dg).queryByText('Yo prefiero el semanal.')).toBeNull();
    fireEvent.click(within(dg).getByRole('button', { name: /Siguiente/ }));
    fireEvent.click(within(dg).getByRole('button', { name: /Siguiente/ }));
    expect(within(dg).getByText('¿Qué respondes?')).toBeTruthy();
    expect(within(dg).getByRole('button', { name: /Elige una respuesta/ }).disabled).toBe(true);
    fireEvent.click(within(dg).getByRole('button', { name: /No hago comparaciones/ }));
    fireEvent.click(within(dg).getByRole('button', { name: /Siguiente/ }));
    expect(within(dg).getByText('Lo que dice su registro es esto.')).toBeTruthy();
    expect(within(dg).getByText('M-03')).toBeTruthy();
    expect(within(dg).getByText('Un paciente con nombre.')).toBeTruthy();
  });
});
