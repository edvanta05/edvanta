import { beforeEach, describe, expect, it } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import ExamenInteractivo from '../components/examenes/ExamenInteractivo';
import { EXAMENES } from '../data/examenes';
import { MONOGRAFIAS } from '../data/vademecum';
import { leerAvance, ordenDeOpciones } from '../lib/estudio/intento.js';
import { buscarMedicamento } from '../lib/vademecum/buscar.js';

const examen = EXAMENES[0];
const boton = (n) => screen.getByRole('button', { name: n });
const elegir = (p, n = p.correcta) => fireEvent.click(screen.getAllByRole('radio').find((r) => Number(r.value) === n));

describe('examen interactivo', () => {
  beforeEach(() => { cleanup(); window.localStorage.clear(); });

  it('modo estudio: exige responder, explica cada respuesta y da el puntaje', () => {
    render(<ExamenInteractivo examen={examen} />);
    expect(screen.getAllByRole('radio')).toHaveLength(4);
    fireEvent.click(boton('Comprobar'));
    expect(screen.getByRole('alert').textContent).toMatch(/Elige una opción/);
    examen.preguntas.forEach((p, i) => {
      expect(screen.getByRole('heading', { name: p.enunciado })).toBeTruthy();
      elegir(p);
      fireEvent.click(boton('Comprobar'));
      expect(screen.getByText(p.explicacion)).toBeTruthy();
      fireEvent.click(boton(i === examen.preguntas.length - 1 ? 'Ver resultado' : /Siguiente/));
    });
    expect(screen.getByText('100 % de aciertos')).toBeTruthy();
    expect(leerAvance(examen)).toBeNull();
  });

  it('simulacro: no revela nada, avisa lo que falta y repite solo las falladas', () => {
    render(<ExamenInteractivo examen={examen} modo="simulacro" />);
    elegir(examen.preguntas[0]);
    expect(screen.queryByText('Respuesta correcta')).toBeNull();
    fireEvent.click(boton(/^Pregunta 10,/));
    fireEvent.click(boton('Entregar examen'));
    expect(screen.getByRole('alert').textContent).toMatch(/Te faltan 9 preguntas: 2, 3/);
    fireEvent.click(boton('Entregar así'));
    expect(screen.getByText('10 % de aciertos')).toBeTruthy();
    fireEvent.click(boton('Practicar las falladas'));
    expect(screen.getByText('Pregunta 1 de 9')).toBeTruthy();
  });

  it('guarda el avance y lo retoma con las opciones en el mismo orden', () => {
    render(<ExamenInteractivo examen={examen} modo="simulacro" />);
    const orden = screen.getAllByRole('radio').map((r) => r.value);
    elegir(examen.preguntas[0], 2);
    cleanup();
    const avance = leerAvance(examen);
    expect(avance.respuestas).toEqual({ [examen.preguntas[0].id]: 2 });
    render(<ExamenInteractivo examen={examen} avance={avance} />);
    expect(screen.getAllByRole('radio').map((r) => r.value)).toEqual(orden);
  });

  it('baraja sin perder opciones y reparte la correcta entre las cuatro posiciones', () => {
    const veces = [0, 0, 0, 0];
    for (let s = 0; s < 4000; s += 1) {
      const o = ordenDeOpciones(4, s * 104729, s % 10);
      expect([...o].sort()).toEqual([0, 1, 2, 3]);
      veces[o.indexOf(1)] += 1;
    }
    veces.forEach((n) => { expect(n).toBeGreaterThan(850); expect(n).toBeLessThan(1150); });
  });

  it('descarta un avance dañado', () => {
    window.localStorage.setItem(`edvanta_examen_${examen.slug}`, '{"v":1,"modo":"estudio","semilla":1,"ids":["no-existe"]}');
    expect(leerAvance(examen)).toBeNull();
  });
});

describe('buscador del vademécum', () => {
  const primero = (q) => buscarMedicamento(MONOGRAFIAS, q)[0]?.slug;
  it('encuentra por nombre, marca, ATC, sin tildes y con un error', () => {
    for (const q of ['metformina', 'METFOR', 'Glucophage', 'A10BA02', 'metfromina', 'metformna']) {
      expect(primero(q), q).toBe('metformina');
    }
    expect(primero('losartan')).toBe('losartan');
    expect(buscarMedicamento(MONOGRAFIAS, 'zzzzzz')).toEqual([]);
  });
});
