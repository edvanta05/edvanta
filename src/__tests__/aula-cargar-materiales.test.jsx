import { describe, expect, it, vi, afterEach, beforeEach } from 'vitest';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { canalesDe, clasificarMaterial, mismoTitulo } from '../aula/clasificar-material';

const api = vi.hoisted(() => ({ post: vi.fn(), patch: vi.fn(), uploadFile: vi.fn(), cancelUpload: vi.fn() }));
vi.mock('../aula/api', async (real) => ({ ...(await real()), ...api }));
vi.mock('../aula/ui/Toast', () => ({ useToast: () => ({ success: vi.fn(), error: vi.fn() }) }));
const { CargarMaterialesModal } = await import('../aula/pages/admin/CargarMateriales');

describe('clasificación sugerida por el nombre', () => {
  it.each([
    ['LIRATIDA_Cartilla-farmacología (1).pdf', 'LIRATIDA Cartilla farmacología', 'guia', 'interno', 'publicado'],
    ['Plan de Marketing 2027.pptx', 'Plan de Marketing 2027', 'otro', 'interno', 'publicado'],
    ['PM-CO-000001_ficha-comercial.pdf', 'Ficha comercial', 'ficha', 'medico', 'borrador'],
    ['triptico.pdf', 'Triptico', 'triptico', 'medico', 'borrador'],
    ['Guía para pacientes.pdf', 'Guía para pacientes', 'guia', 'paciente', 'borrador'],
    ['revista.pdf', 'Revista', 'otro', 'medico', 'borrador'],
    ['planta.pdf', 'Planta', 'otro', 'medico', 'borrador'],
  ])('%s', (nombre, title, kind, audience, status) => {
    expect(clasificarMaterial(nombre)).toMatchObject({ title, kind, audience, status });
  });
  it('separa el código, compara sin tildes y no deja imprimir lo interno', () => {
    expect(clasificarMaterial('PM-CO-000001_ficha.pdf').code).toBe('PM-CO-000001');
    expect(mismoTitulo('Tríptico de visita', 'triptico-de-visita')).toBe(true);
    expect(canalesDe('interno')).toMatchObject({ mostrar: false, imprimir: false });
    expect(canalesDe('medico')).toMatchObject({ imprimir: true, correo: false, mensajeria: false, redes: false });
  });
});

describe('subir varios materiales', () => {
  const archivo = (n) => new File(['x'.repeat(20)], n, { type: 'application/pdf' });
  const abrir = async (nombres, materiales = []) => {
    const onClose = vi.fn();
    render(<CargarMaterialesModal open onClose={onClose} empresa={{ id: 7, name: 'Laboratorio' }} materiales={materiales} onSaved={vi.fn()} />);
    await waitFor(() => expect(screen.getByRole('button', { name: 'Elegir archivos' }).disabled).toBe(false));
    fireEvent.change(screen.getByLabelText('Archivos de material'), { target: { files: nombres.map(archivo) } });
    return onClose;
  };
  const guardados = () => api.post.mock.calls.filter(([u]) => u.includes('/materiales'));

  afterEach(cleanup);
  beforeEach(() => {
    let id = 0;
    Object.values(api).forEach((f) => f.mockReset());
    api.post.mockImplementation(async (u) => (u === '/uploads/rules' ? { extensions: ['pdf'], maxBytes: { pdf: 1e6 } } : {}));
    api.uploadFile.mockImplementation(async () => ({ id: ++id }));
  });

  it('crea las nuevas y a la que ya existe solo le cambia el archivo', async () => {
    const onClose = await abrir(['cartilla.pdf', 'ficha.pdf', 'foto.exe'], [{ id: 3, title: 'Ficha', status: 'publicado' }]);
    expect(screen.getByText(/foto\.exe» tiene un formato/)).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: /Guardar 2 piezas/ }));
    await waitFor(() => expect(onClose).toHaveBeenCalled());
    expect(guardados()).toHaveLength(1);
    expect(guardados()[0]).toEqual(['/admin/empresarial/7/materiales', expect.objectContaining({ title: 'Cartilla', audience: 'interno', status: 'publicado', fileId: 1 })]);
    expect(api.patch).toHaveBeenCalledWith('/admin/empresarial/materiales/3', { fileId: 2, externalUrl: null });
  });

  it('si una falla, las demás quedan y al reintentar no vuelve a subir el archivo', async () => {
    let falla = true;
    api.post.mockImplementation(async (u, b) => {
      if (u === '/uploads/rules') return { extensions: ['pdf'], maxBytes: { pdf: 1e6 } };
      if (b.title === 'Lamina' && falla) { falla = false; throw new Error('Se cayó la conexión.'); }
      return {};
    });
    const onClose = await abrir(['cartilla.pdf', 'lamina.pdf']);
    fireEvent.click(screen.getByRole('button', { name: /Guardar 2/ }));
    expect(await screen.findByText('Se cayó la conexión.')).toBeTruthy();
    expect(onClose).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole('button', { name: /Guardar 1 pieza/ }));
    await waitFor(() => expect(onClose).toHaveBeenCalled());
    expect(api.uploadFile).toHaveBeenCalledTimes(2);
  });

  it('no guarda dos piezas con el mismo título', async () => {
    await abrir(['ficha.pdf', 'Ficha (1).pdf']);
    fireEvent.click(screen.getByRole('button', { name: /Guardar 2/ }));
    expect(await screen.findByText(/tiene el mismo título/)).toBeTruthy();
    expect(api.uploadFile).not.toHaveBeenCalled();
  });
});
