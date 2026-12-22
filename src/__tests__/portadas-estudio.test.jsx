import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import ExamenesIndex from '../pages/ExamenesIndex';
import CasosClinicosIndex, { casoRecomendado } from '../pages/CasosClinicosIndex';
import VademecumIndex from '../pages/VademecumIndex';
import MedicamentosIndex from '../pages/MedicamentosIndex';
import { EXAMENES } from '../data/examenes';
import { CASOS } from '../data/casosClinicos';
import { GRUPOS_VADEMECUM, MONOGRAFIAS } from '../data/vademecum';
import { FICHAS } from '../data/medicamentos/fichas.js';
import { guardarAvance } from '../lib/estudio/intento.js';
import { guardarIntento } from '../lib/casosClinicos/progreso.js';

vi.mock('../components/edvanta/SiteHeader', () => ({ default: () => null }));
vi.mock('../components/edvanta/SiteFooter', () => ({ default: () => null }));

const abrir = (Pagina) => render(<MemoryRouter><Pagina /></MemoryRouter>);
const rutas = () => new Set([...document.querySelectorAll('main a')].map((a) => a.getAttribute('href')));
// Las filas ocultas siguen en la página (para los buscadores); aquí se cuentan las que se ven.
const visibles = (zona = '#lista') => [...document.querySelectorAll(`${zona} li`)].filter((li) => !li.closest('[hidden]')).length;
const buscar = (t) => fireEvent.change(screen.getByRole('searchbox'), { target: { value: t } });

beforeEach(() => { window.localStorage.clear(); window.scrollTo = () => {}; });
afterEach(cleanup);

describe('portada de exámenes', () => {
  it('enlaza todos los exámenes, con su nombre completo', () => {
    abrir(ExamenesIndex);
    const r = rutas();
    EXAMENES.forEach((e) => expect(r.has(e.ruta), e.ruta).toBe(true));
    expect(screen.getByRole('link', { name: /^Examen de hipertensión arterial/i })).toBeTruthy();
    expect(visibles()).toBeLessThan(EXAMENES.length);
    fireEvent.click(screen.getByRole('button', { name: 'Mostrar más' }));
    expect(visibles()).toBe(EXAMENES.length);
  });

  it('busca sin tildes, filtra por área y ofrece salida si no hay nada', () => {
    abrir(ExamenesIndex);
    buscar('anticoagulacion');
    expect(visibles()).toBeGreaterThan(0);
    expect(visibles()).toBeLessThan(EXAMENES.length);
    buscar('zzzz');
    expect(visibles()).toBe(0);
    fireEvent.click(screen.getByRole('button', { name: /^Ver todo/ }));
    expect(visibles()).toBeGreaterThan(0);
    const antimicrobianos = EXAMENES.filter((e) => e.categoria === 'Antimicrobianos').length;
    fireEvent.click(screen.getByRole('button', { name: `Antimicrobianos ${antimicrobianos}` }));
    expect(visibles()).toBe(antimicrobianos);
  });

  it('muestra por dónde va un examen sin terminar', () => {
    const e = EXAMENES[0];
    guardarAvance(e.slug, { modo: 'estudio', semilla: 1, ids: e.preguntas.map((p) => p.id), i: 3, respuestas: {} });
    abrir(ExamenesIndex);
    expect(screen.getByText('Vas en la 4 de 10')).toBeTruthy();
  });
});

describe('portada de casos clínicos', () => {
  it('enlaza todos los casos y filtra por área', () => {
    abrir(CasosClinicosIndex);
    const r = rutas();
    CASOS.forEach((c) => expect(r.has(`/casos-clinicos/${c.slug}`), c.slug).toBe(true));
    fireEvent.click(screen.getByRole('button', { name: /^Digestivo/ }));
    expect(visibles()).toBe(CASOS.filter((c) => c.area === 'digestivo').length);
  });

  it('deja probar una pregunta real y explica la respuesta', () => {
    abrir(CasosClinicosIndex);
    const caso = CASOS.find((c) => c.slug === 'hipertension-arterial');
    const [p] = caso.preguntas;
    const opciones = within(screen.getByRole('group', { name: 'Opciones de respuesta' }));
    fireEvent.click(opciones.getByText(p.opciones[(p.correcta + 1) % p.opciones.length]).closest('button'));
    expect(screen.getByText(/^No es correcto/)).toBeTruthy();
    fireEvent.click(opciones.getByText(p.opciones[p.correcta]).closest('button'));
    expect(screen.getByText(/^Correcto/)).toBeTruthy();
    expect(screen.getByRole('link', { name: /Resolver el caso completo/ }).getAttribute('href')).toBe('/casos-clinicos/hipertension-arterial');
  });

  it('recomienda el siguiente caso sin hacer y muestra el avance', () => {
    const primero = casoRecomendado({});
    expect(primero.nivel).toBe('Básico');
    guardarIntento(primero.slug, { porcentaje: 80, nota: 4, puntos: 120 });
    abrir(CasosClinicosIndex);
    const panel = screen.getByRole('region', { name: 'Tu avance' });
    expect(within(panel).getByText('120')).toBeTruthy();
    expect(within(panel).queryByRole('heading', { name: primero.enfermedad })).toBeNull();
    expect(screen.getByText(/^Tu nota: 4,0$/)).toBeTruthy();
  });
});

it('la portada dice «10 en cada uno» porque todos tienen diez preguntas', () => {
  [...EXAMENES, ...CASOS].forEach((x) => expect(x.preguntas, x.slug).toHaveLength(10));
});

describe('portada del vademécum', () => {
  it('enlaza todos los grupos y todos los medicamentos', () => {
    abrir(VademecumIndex);
    const r = rutas();
    [...GRUPOS_VADEMECUM, ...MONOGRAFIAS].forEach((m) => expect(r.has(`/vademecum/${m.slug}`), m.slug).toBe(true));
  });

  it('cambia la monografía al tocar un lomo', () => {
    abrir(VademecumIndex);
    const g = GRUPOS_VADEMECUM[1];
    const lomo = screen.getByRole('button', { name: 'Hipertensión arterial' });
    fireEvent.click(lomo);
    expect(lomo.getAttribute('aria-pressed')).toBe('true');
    expect(screen.getByRole('link', { name: /^Abrir la monografía/ }).getAttribute('href')).toBe(`/vademecum/${g.slug}`);
  });

  it('el buscador encuentra grupos y medicamentos, y tiene salida', () => {
    abrir(VademecumIndex);
    buscar('semaglutida');
    expect(screen.getByRole('link', { name: /^Semaglutida/ })).toBeTruthy();
    const repisa = within(screen.getByRole('group', { name: 'Elegir una monografía' }));
    expect(repisa.getByRole('button', { name: 'Obesidad' }).className).not.toMatch(/off/);
    expect(repisa.getByRole('button', { name: 'Tiroides' }).className).toMatch(/off/);
    buscar('zzzzzz');
    fireEvent.click(screen.getByRole('button', { name: /^Ver todo/ }));
    expect(visibles('#medicamentos')).toBeGreaterThan(0);
  });
});

describe('fichas de medicamentos', () => {
  it('enlaza todas las fichas, cambia de letra y busca en todas', () => {
    abrir(MedicamentosIndex);
    const r = rutas();
    FICHAS.forEach((f) => expect(r.has(`/medicamentos/${f.slug}`), f.slug).toBe(true));
    const conB = FICHAS.filter((f) => f.nombre.startsWith('B')).length;
    fireEvent.click(screen.getByRole('button', { name: 'Letra B' }));
    expect(visibles()).toBe(conB);
    buscar('aspirina');
    expect(screen.getByRole('link', { name: /^Aspirina/ })).toBeTruthy();
    expect(visibles()).toBeLessThan(FICHAS.length);
  });
});
