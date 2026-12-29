/** Los controles de respuesta: el valor que producen es el que entiende el motor de calificación. */
import { useState } from 'react';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { completa } from '../../api/lib/aula/tipos-de-pregunta.js';
import { ControlDeRespuesta } from '../aula/entregas/pregunta';

afterEach(cleanup);
let ultimo;
function Prueba({ q }) {
  const [v, setV] = useState(null);
  ultimo = v;
  return <ControlDeRespuesta q={q} valor={v} onChange={setV} nombre="p" />;
}
const opciones = [{ id: 1, text: 'Planear' }, { id: 2, text: 'Hacer' }, { id: 3, text: 'Verificar' }];

describe('responder cada tipo', () => {
  it('múltiple: marca y desmarca', () => {
    const q = { type: 'multiple', options: opciones };
    render(<Prueba q={q} />);
    fireEvent.click(screen.getByLabelText(/Planear/)); fireEvent.click(screen.getByLabelText(/Hacer/));
    expect(ultimo).toEqual({ optionIds: [1, 2] });
    fireEvent.click(screen.getByLabelText(/Planear/));
    expect(ultimo).toEqual({ optionIds: [2] });
    expect(completa(q, ultimo)).toBe(true);
  });
  it('ordenar: solo con botones, y se puede confirmar el orden como viene', () => {
    const q = { type: 'ordenar', options: opciones };
    render(<Prueba q={q} />);
    expect(completa(q, ultimo)).toBe(false);
    fireEvent.click(screen.getByRole('button', { name: 'Este es el orden' }));
    expect(ultimo).toEqual({ orden: [1, 2, 3] });
    fireEvent.click(screen.getByRole('button', { name: 'Bajar «Planear»' }));
    expect(ultimo).toEqual({ orden: [2, 1, 3] });
  });
  it('relacionar: falta algo hasta que todos tienen pareja', () => {
    const q = { type: 'relacionar', options: opciones.slice(0, 2), parejas: [{ id: 'a', text: 'A' }, { id: 'b', text: 'B' }] };
    render(<Prueba q={q} />);
    fireEvent.change(screen.getByLabelText(/Planear/), { target: { value: 'b' } });
    expect(completa(q, ultimo)).toBe(false);
    fireEvent.change(screen.getByLabelText(/Hacer/), { target: { value: 'a' } });
    expect(completa(q, ultimo)).toBe(true);
  });
  it('numérica: avisa si no es un número', () => {
    render(<Prueba q={{ type: 'numerica', unidad: 'mg', options: [] }} />);
    fireEvent.change(screen.getByLabelText(/en mg/), { target: { value: 'doce' } });
    expect(screen.getByRole('alert').textContent).toMatch(/solo un número/);
    fireEvent.change(screen.getByLabelText(/en mg/), { target: { value: '12,5' } });
    expect(screen.queryByRole('alert')).toBeNull();
  });
  it('caso ramificado: avanza, termina y deja cambiar una decisión', () => {
    const q = { type: 'caso_ramificado', options: [], caso: { inicio: 'a', nodos: [{ id: 'a', html: '<p>Llega</p>', opciones: [{ id: 'a1', texto: 'Tratar', siguiente: 'b' }] }, { id: 'b', html: '<p>Mejora</p>', opciones: [] }] } };
    render(<Prueba q={q} />);
    fireEvent.click(screen.getByLabelText(/Tratar/));
    expect(ultimo).toEqual({ camino: ['a1'] });
    expect(completa(q, ultimo)).toBe(true);
    fireEvent.click(screen.getByRole('button', { name: /^Cambiar/ }));
    expect(ultimo).toBeNull();
  });
});
