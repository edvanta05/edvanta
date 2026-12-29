/** Propuestas de los agentes: lo señalado no se aprueba solo y solo viaja lo que la persona marcó. */
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { ToastProvider } from '../aula/ui/Toast';
import { VistaPropuesta } from '../studio/ia/Propuesta';

const m = vi.hoisted(() => ({ post: vi.fn(), permisos: ['contenido.editar'] }));
vi.mock('../studio/api', async (original) => ({ ...(await original()), post: m.post, get: vi.fn().mockResolvedValue({ referencias: [] }), useStudioGet: () => ({ data: null, error: null, loading: false, reload: () => {} }) }));
vi.mock('../studio/contexto', () => ({ useStudio: () => ({ puede: (p) => m.permisos.includes(p), cursos: null, roles: [], tipos: {}, estados: {} }) }));

const texto = (id, extra = {}) => ({ id, tipo: 'texto', ruta: 'resumen', html: false, antes: 'Texto largo.', despues: 'Texto breve.', motivo: 'Más corto.', alertas: [], vigente: true, lugar: null, ...extra });
const item = (cambios, extra = {}) => ({ id: 7, estado: 'propuesto', propuesta: { cambios, descartados: [], advertencias: [], busquedas: [] }, ...extra });
const ver = (i, props) => render(<ToastProvider><VistaPropuesta item={i} {...props} /></ToastProvider>);

beforeEach(() => { m.post.mockReset(); m.permisos = ['contenido.editar']; });
afterEach(cleanup);

describe('propuesta de un agente', () => {
  it('deja sin marcar lo señalado y sin poder marcar lo que ya no está vigente', async () => {
    m.post.mockResolvedValue({ estado: 'aplicado', aplicados: 1 });
    const antes = vi.fn();
    ver(item([texto('a'), texto('b', { alertas: [{ tipo: 'cifra', mensaje: 'Cambian cifras: 5 mg.' }] }), texto('c', { vigente: false })]), { antes });
    expect(screen.getAllByRole('checkbox').map((x) => [x.checked, x.disabled])).toEqual([[true, false], [false, false], [false, true]]);
    fireEvent.click(screen.getByRole('button', { name: 'Aplicar 1 cambio' }));
    await waitFor(() => expect(m.post).toHaveBeenCalledWith('/ia/items/7/resolver', { aprobar: ['a'], editados: {} }));
    expect(antes).toHaveBeenCalledOnce();
  });

  it('si el borrador cambió, avisa y vuelve a cargar', async () => {
    m.post.mockRejectedValue(Object.assign(new Error('El borrador cambió.'), { code: 'borrador_cambio' }));
    const onRecargar = vi.fn();
    ver(item([texto('a')]), { onRecargar });
    fireEvent.click(screen.getByRole('button', { name: 'Aplicar 1 cambio' }));
    expect(await screen.findByText('El borrador cambió.')).toBeTruthy();
    expect(onRecargar).toHaveBeenCalledOnce();
  });

  it('quien solo maneja SEO decide sobre SEO, no sobre el texto', () => {
    m.permisos = ['seo.editar'];
    const { unmount } = ver(item([texto('a')]));
    expect(screen.queryByRole('button', { name: /^Aplicar/ })).toBeNull();
    unmount();
    ver(item([{ ...texto('s'), tipo: 'seo', ruta: 'descripcion' }]));
    expect(screen.getByRole('button', { name: 'Aplicar 1 cambio' })).toBeTruthy();
  });

  it('una propuesta ya resuelta solo se lee', () => {
    ver(item([texto('a', { decision: 'aprobado', editado: true })], { estado: 'aplicado' }));
    expect(screen.queryByRole('checkbox')).toBeNull();
    expect(screen.getByText('Aprobado con correcciones')).toBeTruthy();
  });
});
