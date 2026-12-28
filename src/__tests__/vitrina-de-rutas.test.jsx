import { existsSync, readFileSync } from 'node:fs';
import { cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { Vitrina, useVitrina } from '../components/edvanta/vitrina';
import {
  COMPETENCIAS_CON_VITRINA, RUTAS_CON_VITRINA, TEMAS, catalogoDeCursos, cursosDeVitrina, enlaceDeCompra, enlaceGratis, vitrinaDe,
} from '../data/edvanta/vitrinaDeRutas';
import { CURSOS_EDUTIN } from '../data/edvanta/catalogoInicio';
import { GUIAS_DEL_AULA } from '../data/ebooks/vitrina';
import { guiasDeVitrina, serviciosDeVitrina } from '../data/edvanta/vitrinaGuiasYServicios';

// Las direcciones que el repositorio conoce: fichas del aula, cursos con ebook y Edutin.
const CONOCIDAS = new Set([
  ...readFileSync('api/data/articulos-de-cursos.json', 'utf8').match(/curso-[a-z0-9-]+/g).map((s) => `/${s}`),
  ...GUIAS_DEL_AULA.map((g) => g.cursoRelacionado),
]);
const DE_EDUTIN = new Set(CURSOS_EDUTIN.map((c) => c.to));
// Los cursos por producto se crean desde el aula y no están en el repositorio.
const DE_PRODUCTO = /^\/curso-de-[a-z0-9-]+-para-visitadores-medicos$/;
const enPublico = (ruta) => existsSync(`public${ruta}`);

const API = [
  { id: 10, title: 'Curso de Control de Calidad de Medicamentos', to: '/curso-de-control-de-calidad-de-medicamentos', area: 'Calidad', coverUrl: '/img/cursos/portadas-2026/control-calidad-medicamentos.webp', lessons: 35, durationMinutes: 1200 },
  { id: 17, title: 'Curso de Validación de Métodos Analíticos', to: '/curso-de-validacion-de-metodos-analiticos', area: 'Calidad', coverUrl: null, lessons: 33, durationMinutes: 1200 },
  { id: 57, title: 'Curso de Oratoria', to: '/curso-de-oratoria', area: 'Habilidades Blandas', coverUrl: null, lessons: 9, durationMinutes: 300 },
];

describe('qué lleva la vitrina de cada ruta y competencia', () => {
  it('cubre las 11 rutas y las 50 competencias publicadas', () => {
    expect(RUTAS_CON_VITRINA).toHaveLength(11);
    expect(COMPETENCIAS_CON_VITRINA).toHaveLength(50);
  });

  it('solo nombra cursos que existen y recomienda uno de Edvanta', () => {
    const paginas = [...RUTAS_CON_VITRINA.map((s) => ['ruta', s]), ...COMPETENCIAS_CON_VITRINA.map((s) => ['competencia', s])];
    for (const [tipo, slug] of paginas) {
      const { cursos } = vitrinaDe(tipo, slug);
      expect(DE_EDUTIN.has(cursos[0]), `${tipo} ${slug}`).toBe(false);
      for (const to of cursos) expect(DE_EDUTIN.has(to) || CONOCIDAS.has(to) || DE_PRODUCTO.test(to), to).toBe(true);
    }
  });

  it('cada tema tiene guías y servicios, con su imagen y sin repetir', () => {
    for (const [clave, tema] of Object.entries(TEMAS)) {
      const { nuevas, ruta, todas } = guiasDeVitrina(tema);
      expect(nuevas.length, clave).toBeGreaterThan(3);
      expect(ruta.length, clave).toBeGreaterThan(5);
      expect(new Set(todas.map((g) => g.id)).size).toBe(todas.length);
      for (const g of todas) expect(enPublico(g.portada), g.portada).toBe(true);
      const servicios = serviciosDeVitrina(tema);
      expect(servicios.filter((s) => s.id.startsWith('area-'))).toHaveLength(tema.empresas.length);
      expect(servicios.filter((s) => s.id.startsWith('mkt-'))).toHaveLength((tema.marketing || []).length);
      for (const s of servicios) expect(enPublico(s.imagen), s.imagen).toBe(true);
    }
  });

  it('un curso sin portada usa la foto de su tema, y Edutin no se vende', () => {
    const catalogo = catalogoDeCursos(API);
    const validacion = catalogo.find((c) => c.numero === 17);
    expect(enPublico(validacion.portada)).toBe(true);
    expect(enlaceGratis(validacion)).toBe('/curso-de-validacion-de-metodos-analiticos/inscripcion?camino=gratis');
    const edutin = catalogo.find((c) => c.origen === 'edutin');
    expect(enlaceDeCompra(edutin)).toBeNull();
    expect(enlaceGratis(edutin)).toBe(edutin.to);
    const orden = cursosDeVitrina(catalogo, vitrinaDe('ruta', 'control-de-calidad', ['/curso-de-power-bi']).cursos).map((c) => c.origen);
    expect(orden.lastIndexOf('edvanta')).toBeLessThan(orden.indexOf('edutin'));
  });
});

function Pagina() {
  const vitrina = useVitrina('ruta', 'control-de-calidad');
  return <Vitrina vitrina={vitrina} nombre="la ruta de Control de calidad" />;
}

describe('la vitrina en la página', () => {
  afterEach(() => { cleanup(); vi.unstubAllGlobals(); });

  it('muestra cursos, guías y servicios en orden, y filtra por clasificación', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => ({ ok: true, json: async () => ({ data: API }) })));
    render(<MemoryRouter><Pagina /></MemoryRouter>);
    await waitFor(() => expect(document.getElementById('servicios')).toBeTruthy(), { timeout: 15000 });
    expect(screen.getAllByRole('heading', { level: 2 }).map((h) => h.textContent)).toEqual([
      'Cursos nuevos', 'Todos los cursos', 'Guías nuevas', 'Todas las guías', 'Consultoría y servicios para tu empresa',
    ]);
    const todos = within(document.getElementById('todos-los-cursos'));
    expect(todos.queryByText('Oratoria')).toBeNull();
    fireEvent.click(todos.getByRole('button', { name: /^Habilidades blandas/ }));
    expect(todos.getByText('Oratoria')).toBeTruthy();
    expect(todos.getByRole('link', { name: 'Comprar con certificado: Oratoria' }).getAttribute('href')).toBe('/curso-de-oratoria/inscripcion?camino=certificado');
  });

  it('si la API falla, lo dice, y las guías siguen a la venta', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => { throw new TypeError('sin red'); }));
    render(<MemoryRouter><Pagina /></MemoryRouter>);
    expect((await screen.findByRole('alert')).textContent).toMatch(/No pudimos cargar los cursos/);
    await waitFor(() => expect(document.getElementById('guias')).toBeTruthy(), { timeout: 15000 });
  });
});
