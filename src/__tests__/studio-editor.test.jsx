/** Editor de Studio: ida y vuelta del texto con sus marcas, bloques, autoguardado y conflicto. */
import { act, cleanup, fireEvent, render, renderHook, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { limpiarHtml, ETIQUETAS as DEL_SERVIDOR } from '../../api/lib/aula/studio/limpieza.js';
import { BLOQUES, datosNuevos } from '../../api/lib/estudio/bloques.js';
import { ToastProvider } from '../aula/ui/Toast';
import CampoRico from '../studio/editor/CampoRico';
import EditorDeBloques from '../studio/editor/EditorDeBloques';
import { CitasProvider } from '../studio/editor/citas';
import { ETIQUETAS } from '../studio/editor/limpiar';
import { ESPERA_MS, useBorrador } from '../studio/editor/useBorrador';

const api = vi.hoisted(() => ({ get: vi.fn(), put: vi.fn(), post: vi.fn(), del: vi.fn() }));
vi.mock('../studio/api', async (original) => ({ ...(await original()), ...api, useStudioGet: () => ({ data: null, error: null, loading: false, reload: () => {} }) }));
vi.mock('../studio/contexto', () => ({ useStudio: () => ({ puede: () => true, cursos: null, roles: [], tipos: {}, estados: {} }) }));

const caja = { width: 0, height: 0, top: 0, left: 0, right: 0, bottom: 0, x: 0, y: 0 };
beforeEach(() => {
  localStorage.clear();
  Object.values(api).forEach((f) => f.mockReset());
  api.get.mockResolvedValue({ referencias: [] });
  Range.prototype.getClientRects = () => [];
  Range.prototype.getBoundingClientRect = () => caja;
  Element.prototype.scrollIntoView = () => {};
  document.elementFromPoint = () => null;
});
afterEach(() => { cleanup(); vi.useRealTimers(); });

describe('texto con formato', () => {
  it('admite las mismas etiquetas que el servidor', () => expect([...ETIQUETAS].sort()).toEqual([...DEL_SERVIDOR].sort()));

  const casos = {
    marcas: '<p>Dosis <strong>alta</strong> [@12] y <em>baja</em>[@3][@4]. H<sub>2</sub>O, 10<sup>3</sup>, <mark>ojo</mark>, <small>nota</small>.</p>',
    listas: '<ul><li><p>uno [@7]</p></li><li><p>dos</p></li></ul>',
    enlace: '<p><a href="/vademecum/losartan">Losartán</a></p>',
    tabla: '<p>Antes</p><table><thead><tr><th scope="col">A</th></tr></thead><tbody><tr><td colspan="2">1 [@9]</td></tr></tbody></table><p>Fin</p>',
  };
  it.each(Object.entries(casos))('conserva %s al editar otra parte', async (_, html) => {
    const cambios = vi.fn();
    render(<CitasProvider ids={[3, 4, 7, 9, 12]}><CampoRico etiqueta="Texto" valor={html} onChange={cambios} /></CitasProvider>);
    fireEvent.focus(screen.getByRole('textbox', { name: 'Texto' }));
    const ed = await waitFor(() => { const e = document.querySelector('.ProseMirror')?.editor; expect(e).toBeTruthy(); return e; });
    act(() => { ed.commands.insertContentAt(ed.state.doc.content.size, '<p>Nuevo</p>'); });
    const salida = cambios.mock.calls.at(-1)[0];
    const plano = (h) => limpiarHtml(h).replace(/<li><p>([\s\S]*?)<\/p><\/li>/g, '<li>$1</li>');
    expect(plano(salida)).toContain(plano(html));
    expect(salida).toContain('Nuevo');
    expect((salida.match(/\[@\d+\]/g) || [])).toEqual(html.match(/\[@\d+\]/g) || []);
  });
});

describe('bloques', () => {
  const tres = () => [{ id: 'a', tipo: 'texto', datos: { html: '<p>Uno</p>' } }, { id: 'b', tipo: 'tabla', datos: { titulo: '', columnas: ['A', 'B'], filas: [['1', '2']], fuente: '' } }, { id: 'c', tipo: 'separador', datos: {} }];
  function montar(inicial) {
    const r = { bloques: inicial };
    const Caja = () => <ToastProvider><CitasProvider ids={[]}><EditorDeBloques raiz bloques={r.bloques} onChange={(b) => { r.bloques = b; vista.rerender(<Caja />); }} problemas={[]} /></CitasProvider></ToastProvider>;
    const vista = render(<Caja />);
    return r;
  }
  it('mueve un bloque; deshacer y rehacer', async () => {
    const r = montar(tres());
    fireEvent.click(screen.getByRole('button', { name: 'Subir el bloque 2' }));
    expect(r.bloques.map((b) => b.id)).toEqual(['b', 'a', 'c']);
    fireEvent.click(screen.getByRole('button', { name: 'Deshacer' }));
    expect(r.bloques.map((b) => b.id)).toEqual(['a', 'b', 'c']);
    fireEvent.click(screen.getByRole('button', { name: 'Rehacer' }));
    expect(r.bloques.map((b) => b.id)).toEqual(['b', 'a', 'c']);
  });
  it('dibuja el formulario de cada tipo de bloque con datos nuevos', () => {
    for (const [tipo, def] of Object.entries(BLOQUES)) {
      const { unmount } = render(<ToastProvider><CitasProvider ids={[]}><EditorDeBloques raiz bloques={[{ id: 'x', tipo, datos: datosNuevos(tipo) }]} onChange={() => {}} problemas={[]} /></CitasProvider></ToastProvider>);
      expect(screen.getByRole('region', { name: `Bloque 1: ${def.etiqueta}` })).toBeTruthy();
      unmount();
    }
  });
});

describe('autoguardado', () => {
  const base = { id: 5, revision: 1, titulo: 'T', formato: 'documento', datos: { v: 1, bloques: [] }, seo: {}, etiquetas: [], archivos: {} };
  const abrir = async (c = base) => { api.get.mockImplementation(async () => c); const h = renderHook(() => useBorrador(5)); await act(async () => { await vi.advanceTimersByTimeAsync(0); }); return h; };
  const pasar = (ms) => act(async () => { await vi.advanceTimersByTimeAsync(ms); });
  beforeEach(() => vi.useFakeTimers());

  it('guarda una sola vez, después de la pausa, solo lo que cambió', async () => {
    const { result } = await abrir();
    api.put.mockResolvedValue({ id: 5, revision: 2 });
    act(() => result.current.cambiar('titulo', 'A')); await pasar(1000); act(() => result.current.cambiar('titulo', 'AB'));
    await pasar(ESPERA_MS - 100); expect(api.put).not.toHaveBeenCalled(); expect(result.current.modo).toBe('pendiente');
    await pasar(200);
    expect(api.put).toHaveBeenCalledTimes(1);
    expect(api.put).toHaveBeenCalledWith('/contenidos/5', { revision: 1, titulo: 'AB', auto: true });
    expect(result.current.modo).toBe('limpio');
  });
  it('sin red deja una copia y vuelve a intentar; al reabrir la ofrece', async () => {
    const { result, unmount } = await abrir();
    api.put.mockRejectedValue(Object.assign(new Error('Sin conexión'), { status: 0, code: 'sin_conexion' }));
    act(() => result.current.cambiar('titulo', 'Sin red')); await pasar(ESPERA_MS + 50);
    expect(result.current.modo).toBe('sin_red');
    expect(JSON.parse(localStorage.getItem('edvanta.studio.borrador.5')).campos.titulo).toBe('Sin red');
    unmount(); await pasar(0);
    const otra = await abrir();
    expect(otra.result.current.copia.campos.titulo).toBe('Sin red');
    api.put.mockResolvedValue({ id: 5, revision: 2 });
    act(() => otra.result.current.recuperarCopia()); await pasar(ESPERA_MS + 50);
    expect(otra.result.current.local.titulo).toBe('Sin red');
    expect(otra.result.current.modo).toBe('limpio');
    expect(localStorage.getItem('edvanta.studio.borrador.5')).toBeNull();
  });
  it('ante un cambio ajeno se detiene, y conservar lo mío guarda antes lo de la otra persona', async () => {
    const { result } = await abrir();
    const ajeno = { ...base, revision: 4, datos: { v: 1, bloques: [], resumen: 'Ajeno' } };
    api.get.mockImplementation(async () => ajeno);
    api.put.mockRejectedValueOnce(Object.assign(new Error('Otra persona guardó.'), { status: 409, code: 'revision_vieja' }));
    act(() => result.current.cambiar('datos', (d) => ({ ...d, resumen: 'Mío' }))); await pasar(ESPERA_MS + 50);
    expect(result.current.modo).toBe('conflicto');
    expect(result.current.conflicto.servidor.datos.resumen).toBe('Ajeno');
    act(() => result.current.cambiar('titulo', 'Sigo')); await pasar(ESPERA_MS * 2);
    expect(api.put).toHaveBeenCalledTimes(1);
    api.put.mockResolvedValueOnce({ id: 5, revision: 5 }).mockResolvedValueOnce({ id: 5, revision: 6 });
    await act(async () => { await result.current.conservarLoMio(); });
    const [, copia, mio] = api.put.mock.calls;
    expect(copia[1]).toMatchObject({ revision: 4, datos: { resumen: 'Ajeno' } });
    expect(mio[1]).toMatchObject({ revision: 5, titulo: 'Sigo', datos: { resumen: 'Mío' } });
    expect(result.current.local.datos.resumen).toBe('Mío');
  });
});
