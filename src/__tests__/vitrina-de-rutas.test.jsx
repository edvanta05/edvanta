import { existsSync, readFileSync } from 'node:fs';
import { cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { MemoryRouter, useLocation } from 'react-router-dom';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { CartProvider } from '../context/CartContext';
import { HeroeDeVitrina, PlanDeCursos, Vitrina, useVitrina } from '../components/edvanta/vitrina';
import LearningPathsIndex from '../pages/LearningPathsIndex';
import {
  COMPETENCIAS_CON_VITRINA, RUTAS_CON_VITRINA, TEMAS, catalogoDeCursos, cursosDe, enlaceDeCompra, enlaceGratis, minutosTotales, vitrinaDe,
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

vi.mock('../context/AuthContext', () => ({ useAuth: () => ({ user: null, profile: null }) }));

describe('qué lleva la vitrina de cada ruta y competencia', () => {
  it('cubre las 11 rutas y las 50 competencias publicadas', () => {
    expect(RUTAS_CON_VITRINA).toHaveLength(11);
    expect(COMPETENCIAS_CON_VITRINA).toHaveLength(50);
  });

  it('vende un plan de 3 a 5 cursos que existen, todos de Edvanta', () => {
    const paginas = [...RUTAS_CON_VITRINA.map((s) => ['ruta', s]), ...COMPETENCIAS_CON_VITRINA.map((s) => ['competencia', s])];
    for (const [tipo, slug] of paginas) {
      const { plan, cursos, foto } = vitrinaDe(tipo, slug);
      expect(plan.length, `${tipo} ${slug}`).toBeGreaterThanOrEqual(3);
      expect(plan.length, `${tipo} ${slug}`).toBeLessThanOrEqual(5);
      expect(new Set(plan).size).toBe(plan.length);
      for (const to of cursos) {
        expect(DE_EDUTIN.has(to), to).toBe(false);
        expect(CONOCIDAS.has(to) || DE_PRODUCTO.test(to), to).toBe(true);
      }
      // Cada foto existe y ninguna se repite dentro del plan ni con el héroe.
      const fotos = [`/img/${foto[0]}.webp`, ...catalogoDeCursos(plan.map((to, i) => ({ id: i + 1, title: to, to }))).map((c) => c.portada)];
      for (const f of fotos) expect(enPublico(f), f).toBe(true);
      expect(new Set(fotos).size, `${tipo} ${slug}`).toBe(fotos.length);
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

  it('las tarjetas no usan portadas con el título pintado, y las horas salen solo completas', () => {
    const catalogo = catalogoDeCursos(API);
    expect(catalogo.some((c) => c.portada.includes('portadas-2026'))).toBe(false);
    const [validacion] = cursosDe(catalogo, ['/curso-de-validacion-de-metodos-analiticos', '/curso-que-no-existe']);
    expect(enlaceGratis(validacion)).toBe('/curso-de-validacion-de-metodos-analiticos/inscripcion?camino=gratis');
    expect(enlaceDeCompra(validacion)).toBe('/curso-de-validacion-de-metodos-analiticos/inscripcion?camino=certificado');
    expect(minutosTotales(catalogo)).toBe(2700);
    expect(minutosTotales([...catalogo, { minutos: 0 }])).toBe(0);
  });
});

const PRECIOS = { 10: 120000, 17: 120000 };
const conApi = (precios = PRECIOS) => vi.fn(async (url) => {
  const n = /precio-certificado\/(\d+)/.exec(String(url))?.[1];
  if (n) return precios[n] ? { ok: true, json: async () => ({ precio: precios[n], lista: 171000, conDescuento: true }) } : { ok: false, json: async () => ({}) };
  if (/\/api\/ficha\//.test(String(url))) return { ok: false, json: async () => ({}) };
  return { ok: true, json: async () => ({ data: API }) };
});

function Pagina() {
  const vitrina = useVitrina('ruta', 'control-de-calidad');
  return (
    <>
      <HeroeDeVitrina migas={[]} titulo="Control de calidad" lead="" vitrina={vitrina} />
      <PlanDeCursos vitrina={vitrina} nombre="Control de calidad" />
      <Vitrina vitrina={vitrina} nombre="la ruta de Control de calidad" />
    </>
  );
}
const Donde = () => <p data-testid="donde">{useLocation().pathname}</p>;
const pintar = () => render(<MemoryRouter><CartProvider><Pagina /><Donde /></CartProvider></MemoryRouter>);
const enCarrito = () => JSON.parse(localStorage.getItem('bpkh_cart_v1') || '[]').map((i) => [i.id, i.price]);
const caja = () => within(screen.getByRole('complementary', { name: 'Tu compra' }));

describe('la página de todas las rutas', () => {
  afterEach(() => { cleanup(); vi.unstubAllGlobals(); });

  it('cada tarjeta lleva a su ruta con un solo botón, sin listar los cursos', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => ({ ok: true, json: async () => ({ data: [{ slug: 'control-de-calidad', name: 'Control de calidad', summary: 'Resumen', step_count: 4 }] }) })));
    render(<MemoryRouter><CartProvider><LearningPathsIndex /></CartProvider></MemoryRouter>);
    const enlace = await screen.findByRole('link', { name: 'Control de calidad' });
    expect(enlace.getAttribute('href')).toBe('/rutas/control-de-calidad');
    const tarjeta = within(enlace.closest('.vt-rut'));
    expect(tarjeta.getAllByText('Comprar ahora')).toHaveLength(1);
    expect(tarjeta.queryByText(/horas|Buenas Prácticas/)).toBeNull();
  });
});

describe('la vitrina en la página', () => {
  afterEach(() => { cleanup(); vi.unstubAllGlobals(); localStorage.clear(); });

  it('suma los precios del servidor y lleva la ruta completa al pago', async () => {
    vi.stubGlobal('fetch', conApi());
    pintar();
    expect(await screen.findByRole('heading', { name: 'Los 2 cursos de tu ruta' })).toBeTruthy();
    await waitFor(() => expect(caja().getByText(/240\.000/)).toBeTruthy());
    expect(caja().getByText(/Después, .*342\.000/)).toBeTruthy();
    fireEvent.click(caja().getByRole('button', { name: 'Finalizar compra' }));
    await waitFor(() => expect(screen.getByTestId('donde').textContent).toBe('/carrito/pago'));
    expect(enCarrito()).toEqual([['certificado-10', 120000], ['certificado-17', 120000]]);
  });

  it('se puede quitar un curso, y el total y la compra cambian', async () => {
    vi.stubGlobal('fetch', conApi());
    pintar();
    fireEvent.click(await screen.findByRole('checkbox', { name: 'Incluir en la compra: Validación de Métodos Analíticos' }));
    await waitFor(() => expect(caja().getByText(/120\.000/)).toBeTruthy());
    fireEvent.click(caja().getByRole('button', { name: 'Finalizar compra' }));
    await waitFor(() => expect(enCarrito()).toEqual([['certificado-10', 120000]]));
  });

  it('si falta un precio no muestra un total ni arma un carrito incompleto', async () => {
    vi.stubGlobal('fetch', conApi({ 10: 120000 }));
    pintar();
    fireEvent.click(await waitFor(() => caja().getByRole('button', { name: 'Finalizar compra' })));
    expect((await screen.findByRole('alert')).textContent).toMatch(/No pudimos llevar los cursos/);
    expect(caja().queryByText(/\$/)).toBeNull();
    expect(enCarrito()).toEqual([]);
  });

  it('muestra más cursos, guías y servicios, y filtra por clasificación', async () => {
    vi.stubGlobal('fetch', conApi());
    pintar();
    await waitFor(() => expect(document.getElementById('servicios')).toBeTruthy(), { timeout: 15000 });
    expect(screen.getAllByRole('heading', { level: 2 }).map((h) => h.textContent)).toEqual([
      'Los 2 cursos de tu ruta', 'Más cursos de Edvanta', 'Guías para tener a la mano', 'Servicios para tu empresa',
    ]);
    const mas = within(document.getElementById('mas-cursos'));
    fireEvent.click(mas.getByRole('button', { name: /^Calidad/ }));
    expect(mas.queryByText('Oratoria')).toBeNull();
    fireEvent.click(mas.getByRole('button', { name: /^Habilidades blandas/ }));
    expect(mas.getByRole('link', { name: 'Comprar con certificado: Oratoria' }).getAttribute('href')).toBe('/curso-de-oratoria/inscripcion?camino=certificado');
  });

  it('si la API falla, lo dice, y las guías siguen a la venta', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => { throw new TypeError('sin red'); }));
    pintar();
    expect((await screen.findByRole('alert')).textContent).toMatch(/No pudimos cargar los cursos/);
    await waitFor(() => expect(document.getElementById('guias')).toBeTruthy(), { timeout: 15000 });
  });
});
