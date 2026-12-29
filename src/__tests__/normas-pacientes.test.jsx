// Normas de las páginas para pacientes: qué rutas son de salud, qué debe
// traer cada una y qué no puede decir. Reglas: src/lib/salud/.
import { readFileSync } from 'node:fs';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, render } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { AuthProvider } from '../context/AuthContext';
import { CartProvider } from '../context/CartContext';
import {
  AVISO, ELEMENTOS, NORMAS, PENDIENTES_DE_KARLA, REGLAS_DE_TEXTO, htmlDeAviso, revisarTexto,
} from '../lib/salud/normasPacientes';
import { ebookEsDePacientes, estaClasificada, guiaEsDePacientes, paginaDeSalud } from '../lib/salud/paginasDeSalud';
import { COMUNIDADES } from '../data/comunidadesSalud';
import { GUIAS_VENTA } from '../data/guiasVenta';
import { ebooksALaVenta } from '../data/ebooks/catalogo';
import ContigoHome from '../pages/contigo/ContigoHome';
import ContigoTiroides from '../pages/contigo/ContigoTiroides';
import ContigoRutas from '../pages/contigo/ContigoRutas';
import ContigoGuias from '../pages/contigo/ContigoGuias';
import ContigoAltoCosto from '../pages/contigo/ContigoAltoCosto';
import ContigoPlanes from '../pages/contigo/ContigoPlanes';
import MiCuidado from '../pages/contigo/MiCuidado';
import FelizSinTiroides from '../pages/FelizSinTiroides';
import NutriFstPublic from '../pages/NutriFstPublic';
import RecetasFinder from '../pages/RecetasFinder';
import RecursoLevotiroxina from '../pages/RecursoLevotiroxina';
import RetosIndex from '../pages/RetosIndex';
import AcademiaIndex from '../pages/AcademiaIndex';
import Vida360Pro from '../pages/Vida360Pro';
import ComunidadesIndex from '../pages/ComunidadesIndex';
import ComunidadDetalle from '../pages/ComunidadDetalle';
import BibliotecaSaludIndex from '../pages/BibliotecaSaludIndex';
import MedicamentosIndex from '../pages/MedicamentosIndex';
import GuiaVenta from '../pages/GuiaVenta';
import EbookVenta from '../pages/ebooks/EbookVenta';

const LANDINGS = {
  '/contigo': ContigoHome,
  '/contigo/tiroides': ContigoTiroides,
  '/contigo/tiroides/guias': ContigoGuias,
  '/contigo/rutas': ContigoRutas,
  '/contigo/alto-costo': ContigoAltoCosto,
  '/contigo/planes': ContigoPlanes,
  '/mi-cuidado': MiCuidado,
  '/feliz-sin-tiroides': FelizSinTiroides,
  '/nutrifst': NutriFstPublic,
  '/recetas': RecetasFinder,
  '/recurso/levotiroxina': RecursoLevotiroxina,
  '/academia': AcademiaIndex,
  '/academia/retos': RetosIndex,
  '/vida-360-pro': Vida360Pro,
  '/comunidades': ComunidadesIndex,
  '/salud': BibliotecaSaludIndex,
  '/medicamentos': MedicamentosIndex,
};
const DE_PRODUCTO = [
  ...COMUNIDADES.map((c) => [c.ruta, '/comunidades/:slug', ComunidadDetalle]),
  ...GUIAS_VENTA.filter(guiaEsDePacientes).map((g) => [`/guia/${g.slug}`, '/guia/:slug', GuiaVenta]),
  ...ebooksALaVenta().filter(ebookEsDePacientes).map((e) => [`/ebooks/${e.slug}`, '/ebooks/:slug', EbookVenta]),
];

const fetchBase = global.fetch;
beforeEach(() => { global.fetch = vi.fn(() => Promise.reject(new Error('sin red'))); });
afterEach(() => { cleanup(); global.fetch = fetchBase; });

function abrir(ruta, patron, Pagina) {
  const { container } = render(
    <MemoryRouter initialEntries={[ruta]}>
      <AuthProvider><CartProvider><Routes><Route path={patron} element={<Pagina />} /></Routes></CartProvider></AuthProvider>
    </MemoryRouter>,
  );
  // Un renglón por bloque: así una oración no se pega con el título de al lado.
  for (const b of container.querySelectorAll('p,li,h1,h2,h3,h4,a,button,span,div')) b.append('\n');
  return { container, texto: container.textContent, enlaces: [...container.querySelectorAll('a[href]')].map((a) => a.getAttribute('href')) };
}
const bloquean = (texto) => revisarTexto(texto).filter((h) => h.gravedad === 'bloquea').map((h) => `${h.regla}: …${h.contexto}…`);

describe('qué páginas son de salud', () => {
  it('toda ruta de App.jsx está clasificada: de salud o no', () => {
    const rutas = [...readFileSync('src/App.jsx', 'utf8').matchAll(/<Route[^>]*\bpath="([^"]+)"/g)].map((m) => m[1]);
    expect(rutas.length).toBeGreaterThan(100);
    expect(rutas.filter((r) => !estaClasificada(r)), 'Clasifica estas rutas en src/lib/salud/paginasDeSalud.js').toEqual([]);
  });
  it('las de pacientes caen en salud y las profesionales no', () => {
    for (const r of [...Object.keys(LANDINGS), ...DE_PRODUCTO.map(([x]) => x), '/enfermedades/levotiroxina', '/salud/jengibre']) expect(paginaDeSalud(r), r).toBeTruthy();
    for (const r of ['/', '/cursos', '/vademecum/warfarina', '/empleo', '/atenfarmaclinic', '/ebooks', '/articulos', '/guias']) expect(paginaDeSalud(r), r).toBeNull();
  });
});

describe('lo que toda landing de pacientes trae y no dice', () => {
  const casos = [...Object.entries(LANDINGS).map(([r, P]) => [r, r, P]), ...DE_PRODUCTO];
  it.each(casos)('%s', (ruta, patron, Pagina) => {
    const { container, texto, enlaces } = abrir(ruta, patron, Pagina);
    expect(container.querySelectorAll('h1').length, 'no abrió').toBe(1);
    for (const e of Object.values(ELEMENTOS)) expect(e.esta(texto, enlaces), `Falta: ${e.nombre}`).toBe(true);
    expect(container.querySelectorAll('.aviso-salud'), 'el aviso va una sola vez').toHaveLength(1);
    expect(bloquean(texto)).toEqual([]);
    // Ley 1581, art. 6 y Decreto 1377, art. 6: nada llega marcado.
    expect([...container.querySelectorAll('input[type="checkbox"]')].filter((x) => x.checked)).toHaveLength(0);
  });
  it('las guías para profesionales no llevan el aviso de pacientes', () => {
    const g = GUIAS_VENTA.find((x) => !guiaEsDePacientes(x));
    expect(abrir(`/guia/${g.slug}`, '/guia/:slug', GuiaVenta).container.querySelector('.aviso-salud')).toBeNull();
  });
});

describe('las reglas de texto', () => {
  it.each([
    ['promesa-de-cura', 'Este plan cura el hipotiroidismo.'],
    ['resultado-garantizado', 'Resultados garantizados en tu próximo examen.'],
    ['milagro-o-detox', 'Haz este detox tres días.'],
    ['resultado-corporal', 'Baja 5 kilos antes de fin de mes.'],
    ['cambio-de-tratamiento', 'Deja de tomar tu medicamento y prueba esto.'],
    ['dosis-personal', 'Toma 50 mg en ayunas.'],
    ['venta-con-formula', 'Compra tu semaglutida con descuento.'],
    ['superlativo-sin-soporte', 'La comunidad de diabetes más grande del país.'],
    ['cifra-de-pacientes', 'Más de 3.000 pacientes confían en el programa.'],
  ])('%s se detiene', (regla, frase) => {
    expect(revisarTexto(frase, { pendientes: [] }).map((h) => h.regla)).toContain(regla);
  });
  it.each([
    'No hay curas milagro para la diabetes.',
    'Sin promesas de cura.',
    'Desconfía de quien te ofrece un detox.',
    '¿Sirve para curar la gastritis?',
    'No dejes de tomar tu medicamento.',
    'Con la garantía de reembolso de Hotmart.',
    'La dosis la define tu médico según tu examen.',
    'La biblioteca de contenido está curada por una química farmacéutica.',
  ])('«%s» se permite', (frase) => { expect(revisarTexto(frase).filter((h) => h.gravedad === 'bloquea')).toEqual([]); });

  it('cada regla dice por qué y con qué norma', () => {
    for (const r of REGLAS_DE_TEXTO) {
      expect(r.porque.length).toBeGreaterThan(10);
      expect(r.normas.length).toBeGreaterThan(0);
      for (const n of r.normas) expect(NORMAS[n]?.url, n).toMatch(/^https:/);
    }
  });
  it('lo pendiente de Karla sigue en el sitio; si ya se corrigió, se borra de la lista', () => {
    const fuentes = ['src/pages/FelizSinTiroides.jsx', 'src/data/guiasVenta.js', 'src/data/fst.js', 'src/data/productos.js', 'src/data/articulosSalud.js', 'src/data/edvanta/guias.js']
      .map((f) => { try { return readFileSync(f, 'utf8'); } catch { return ''; } }).join('\n').replace(/<\/?em>/g, '').toLowerCase();
    for (const p of PENDIENTES_DE_KARLA) expect(fuentes.includes(p.frase.toLowerCase()), `Ya no aparece «${p.frase}»: bórrala de PENDIENTES_DE_KARLA`).toBe(true);
  });
  it('el HTML estático lleva el mismo aviso que la página', () => {
    for (const t of [AVISO.titulo, AVISO.educativo, AVISO.urgencia, AVISO.responsable]) expect(htmlDeAviso()).toContain(t);
  });
});
