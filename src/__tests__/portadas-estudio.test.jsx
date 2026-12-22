import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import ExamenesIndex from '../pages/ExamenesIndex';
import CasosClinicosIndex, { casoRecomendado } from '../pages/CasosClinicosIndex';
import VademecumIndex from '../pages/VademecumIndex';
import { EXAMENES } from '../data/examenes';
import { CASOS } from '../data/casosClinicos';
import { GRUPOS_VADEMECUM, MONOGRAFIAS } from '../data/vademecum';
import { guardarAvance } from '../lib/estudio/intento.js';
import { guardarIntento } from '../lib/casosClinicos/progreso.js';

vi.mock('../components/edvanta/SiteHeader', () => ({ default: () => null }));
vi.mock('../components/edvanta/SiteFooter', () => ({ default: () => null }));

const abrir = (Pagina) => render(<MemoryRouter><Pagina /></MemoryRouter>);
const rutas = () => new Set([...document.querySelectorAll('main a')].map((a) => a.getAttribute('href')));
const tarjetas = () => document.querySelectorAll('.es-carta').length;
const buscar = (t) => fireEvent.change(screen.getByRole('textbox'), { target: { value: t } });

beforeEach(() => { window.localStorage.clear(); window.scrollTo = () => {}; });
afterEach(cleanup);

describe('portada de exámenes', () => {
  it('enlaza todos los exámenes, con su nombre completo', () => {
    abrir(ExamenesIndex);
    const r = rutas();
    EXAMENES.forEach((e) => expect(r.has(e.ruta), e.ruta).toBe(true));
    expect(tarjetas()).toBe(EXAMENES.length);
    expect(screen.getByRole('link', { name: /^Examen de Hipertensión arterial$/ })).toBeTruthy();
  });

  it('busca sin tildes, filtra por nivel y ofrece salida si no hay nada', () => {
    abrir(ExamenesIndex);
    buscar('anticoagulacion');
    expect(tarjetas()).toBeGreaterThan(0);
    expect(tarjetas()).toBeLessThan(EXAMENES.length);
    buscar('zzzz');
    expect(tarjetas()).toBe(0);
    fireEvent.click(screen.getByRole('button', { name: 'Ver todos' }));
    fireEvent.click(screen.getByRole('button', { name: /^Avanzado/ }));
    expect(tarjetas()).toBe(EXAMENES.filter((e) => e.nivel === 'Avanzado').length);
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
    expect(tarjetas()).toBe(CASOS.filter((c) => c.area === 'digestivo').length);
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
    expect(screen.getByRole('combobox', { name: 'Buscar un medicamento' })).toBeTruthy();
  });
});
