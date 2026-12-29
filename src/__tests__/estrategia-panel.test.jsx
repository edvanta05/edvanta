/**
 * Panel de estrategia comercial: que diga la verdad con pocos datos, que las
 * recomendaciones se atiendan, y que las cuentas del simulador cuadren.
 */
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const api = vi.hoisted(() => ({ get: vi.fn(), post: vi.fn(), put: vi.fn(), del: vi.fn(), downloadFrom: vi.fn() }));
vi.mock('../aula/api', async (original) => ({ ...(await original()), ...api }));
const { QueHacer } = await import('../aula/pages/admin/estrategia/Estrategia');
const { default: Pronostico, probabilidadEnTexto } = await import('../aula/pages/admin/estrategia/Pronostico');
const { default: Clientes } = await import('../aula/pages/admin/estrategia/Clientes');
const { default: Campanas } = await import('../aula/pages/admin/estrategia/Campanas');
const { default: Experimentos } = await import('../aula/pages/admin/estrategia/Experimentos');
const { inscritosPara, simular } = await import('../aula/pages/admin/estrategia/Simulador');
const { ToastProvider } = await import('../aula/ui/Toast');

const ver = (que, ruta = '/') => render(<MemoryRouter initialEntries={[ruta]}><ToastProvider>{que}</ToastProvider></MemoryRouter>);
const responder = (mapa) => api.get.mockImplementation(async (r) => { const k = Object.keys(mapa).find((x) => r.startsWith(x)); if (!k) throw new Error(`sin respuesta para ${r}`); return mapa[k]; });
beforeEach(() => { Object.values(api).forEach((f) => f.mockReset()); });
afterEach(cleanup);

const accion = { clave: 'pagos', tipo: 'venta', titulo: 'Recupera 2 pagos', detalle: 'Llegaron a pagar.', evidencia: 'Suman $160.000.', valor: 64000, comoSeCalcula: '$160.000 por 40 %.', ir: '/aula/admin/assist', boton: 'Abrir la bandeja' };

describe('qué hacer', () => {
  it('dice de dónde sale el valor y lleva a donde se resuelve', async () => {
    responder({ '/admin/estrategia/acciones': { pendientes: [accion], guardadas: [] } });
    ver(<QueHacer />);
    expect(await screen.findByText('Recupera 2 pagos')).toBeTruthy();
    expect(screen.getByText(/Cómo se calcula: \$160\.000 por 40 %/)).toBeTruthy();
    expect(screen.getByRole('link', { name: 'Abrir la bandeja' }).getAttribute('href')).toMatch(/\/admin\/assist$/);
  });
  it('marcar como hecha se guarda', async () => {
    responder({ '/admin/estrategia/acciones': { pendientes: [accion], guardadas: [] } });
    api.post.mockResolvedValue({});
    ver(<QueHacer />);
    fireEvent.click(await screen.findByRole('button', { name: 'Marcar como hecha: Recupera 2 pagos' }));
    await waitFor(() => expect(api.post).toHaveBeenCalledWith('/admin/estrategia/acciones', { clave: 'pagos', estado: 'hecha', titulo: 'Recupera 2 pagos' }));
  });
});

describe('pronóstico', () => {
  it('sin historia suficiente lo dice y no muestra un cierre', async () => {
    responder({ '/admin/estrategia/pronostico': { listo: false, hoy: '2026-12-16', mes: '2026-12-01', necesita: { tieneDias: 12, tieneVentas: 3 }, llevamos: 80000, ventasDelMes: 1, faltanDias: 15, metaIngresos: null, faltaParaMeta: null, acumuladoReal: [{ dia: '2026-12-16', valor: 80000 }], proyeccion: [], otrasMonedas: 0, series: [] } });
    ver(<Pronostico />);
    expect(await screen.findByText(/Todavía no hay ventas suficientes/)).toBeTruthy();
    expect(screen.queryByText('Cierre más probable')).toBeNull();
    expect(screen.queryByText('Próximos meses')).toBeNull();
  });
  it('nunca promete un 100 % ni un 0 %', () => {
    expect(probabilidadEnTexto(1)).toBe('Casi segura');
    expect(probabilidadEnTexto(0)).toBe('Casi nula');
    expect(probabilidadEnTexto(0.42)).toBe('42 %');
  });
});

describe('clientes', () => {
  const plazos = [1, 7, 30, 90, 180].map((plazo) => ({ plazo, fraccion: null, min: null, max: null }));
  const datos = { totales: { clientes: 0, compras: 0, valorPorCliente: null, vuelven: null, diasASegunda: null, top20: null, sinCorreo: 0 }, grupos: [], conversion: { todas: { plazos }, recientes: { plazos }, anteriores: { plazos } }, cohortes: [], juntas: { compras: [], inscripciones: [] } };
  it('si el modelo no acierta, no hay lista', async () => {
    responder({ '/admin/estrategia/clientes': datos, '/admin/estrategia/propension': { listo: false, motivo: 'no-acierta', compras: 60, necesita: 40 } });
    ver(<Clientes />);
    expect(await screen.findByText('Hoy no hay una lista confiable')).toBeTruthy();
    expect(screen.queryByRole('button', { name: 'Etiquetar' })).toBeNull();
  });
});

const tablero = { items: [], canales: [], modelos: { ultimo: 'Último toque' }, canalesDeCampana: { social: 'Redes sociales' }, objetivos: { ventas: 'Ventas' }, totales: { ventas: 0, valor: 0, conRastro: 0, inversion: 0, inversionSinCampana: 0, toquesPorVenta: null }, orden: { sinRegistrar: [] } };
const momento = { compras: Array(56).fill(0), clics: Array(56).fill(0), totalCompras: 0, totalClics: 0 };

describe('campañas', () => {
  it('?nueva=1 abre el formulario y el error del servidor queda en su campo', async () => {
    responder({ '/admin/estrategia/campanas': tablero, '/admin/analitica/segmentos': { segmentos: [] }, '/admin/estrategia/momento': momento });
    api.post.mockRejectedValue(Object.assign(new Error('Ya hay una campaña con ese nombre.'), { field: 'nombre' }));
    ver(<Campanas />, '/?nueva=1');
    fireEvent.change(await screen.findByLabelText(/^Nombre/), { target: { value: 'Enero 2027' } });
    fireEvent.click(screen.getByRole('button', { name: 'Guardar campaña' }));
    expect(await screen.findByText('Ya hay una campaña con ese nombre.')).toBeTruthy();
    expect(api.post.mock.calls[0][1]).toMatchObject({ nombre: 'Enero 2027', canal: 'social', objetivo: 'ventas' });
  });
});

describe('pruebas A/B', () => {
  it('sin campañas invita a crear una, y la calculadora avisa si es demasiado tiempo', async () => {
    responder({ '/admin/estrategia/experimentos': { items: [] }, '/admin/estrategia/campanas': tablero });
    ver(<Experimentos />);
    expect(await screen.findByRole('link', { name: 'Crear una campaña primero' })).toBeTruthy();
    expect(screen.getByText(/Es demasiado tiempo/)).toBeTruthy();
    fireEvent.change(screen.getByLabelText('Personas por día, en total'), { target: { value: '5000' } });
    expect(screen.queryByText(/Es demasiado tiempo/)).toBeNull();
  });
});

describe('simulador', () => {
  it('la cuenta cuadra y el camino inverso llega a la meta', () => {
    const v = { inscritos: 200, conversion: 10, ticket: 80000, comision: 5, inversion: 300000 };
    const r = simular(v);
    expect(r).toMatchObject({ ventas: 20, ingresos: 1600000, neto: 1520000, resultado: 1220000, costoPorVenta: 15000, maximoPorVenta: 76000 });
    const n = inscritosPara(5000000, v);
    expect(simular({ ...v, inscritos: n }).ingresos).toBeGreaterThanOrEqual(5000000);
    expect(simular({ ...v, inscritos: n - 1 }).ingresos).toBeLessThan(5000000);
    expect(inscritosPara(5000000, { ...v, conversion: 0 })).toBeNull();
  });
});
