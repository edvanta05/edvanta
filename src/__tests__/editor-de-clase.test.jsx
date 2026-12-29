// @vitest-environment jsdom
import { describe, test, expect, vi } from 'vitest';
import { render, fireEvent, screen, cleanup } from '@testing-library/react';
import { useState } from 'react';
import { leerExperiencia, archivosDeExperiencia } from '../../api/lib/experiencia.js';
import EditorDeClase, { documentoInicial, moverSeccion } from '../aula/blocks/EditorDeClase';
import { guardarLote, leerArchivo, revisarLote } from '../aula/blocks/ImportarClases';

const base = {
  gancho: { titulo: 'Introducción', texto: 'Una situación' }, objetivos: ['Identificar'],
  secciones: [{ titulo: 'Primera', parrafos: ['Una **idea**', 'Otra idea'] }, { titulo: 'Segunda', parrafos: ['Cierre'] }],
  resumen: ['Una conclusión'], referencias: [{ cita: 'Lectura sugerida' }],
};

describe('Autoría de clase', () => {
  test('una clase anterior no se convierte al abrir y sus pausas conservan el destino', () => {
    expect(leerExperiencia(base).secciones).toEqual(base.secciones);
    const original = { ...base, pausas: [{ despuesDe: 1 }], figuras: [{ despuesDe: 2 }] };
    const cambio = moverSeccion(original, 0, 1);
    expect(cambio.pausas[0].despuesDe).toBe(2);
    expect(cambio.figuras[0].despuesDe).toBe(1);
    expect(moverSeccion(cambio, 1, 0)).toEqual(original);
  });
  test('la imagen permanece entre dos párrafos y el servidor exige descripción', () => {
    const x = structuredClone(base);
    const doc = documentoInicial(x.secciones[0]);
    doc.content.splice(1, 0, { type: 'material', attrs: { tipo: 'imagen', titulo: 'Figura', fuente: 'Fuente', fileId: 21, alt: 'Diagrama' } });
    x.secciones[0].documento = doc;
    const salida = leerExperiencia(x);
    expect(archivosDeExperiencia(salida).map(a => a.fileId)).toEqual([21]);
    expect(leerExperiencia(salida)).toEqual(salida);
    expect(salida.secciones[0].documento.content[1].attrs.alt).toBe('Diagrama');
    doc.content[1].attrs.alt = '';
    expect(() => leerExperiencia(x)).toThrow();
  });
  test('aplica HTML de forma visual sin conservar scripts', async () => {
    let ultima;
    function Prueba() {
      const [clase, guardar] = useState(base);
      ultima = clase;
      return <EditorDeClase value={clase} onChange={guardar} />;
    }
    try {
      render(<Prueba />);
      fireEvent.click(await screen.findByRole('button', { name: 'Editar HTML' }));
      fireEvent.change(screen.getByLabelText('HTML de la sección'), { target: { value: '<p><b>Nuevo</b> texto</p><script>descartar()</script>' } });
      fireEvent.click(screen.getByRole('button', { name: 'Aplicar HTML' }));
      expect(ultima.secciones[0].parrafos).toEqual(['Nuevo texto']);
      expect(JSON.stringify(ultima)).not.toContain('descartar');
    } finally { cleanup(); }
  });
  test('identifica títulos y secciones antes de crear clases', async () => {
    const lote = await leerArchivo({ name: 'guia.txt', text: async () => '# Primera clase\n## Uno\nTexto\n# Segunda clase\n## Dos\nEjemplo' });
    expect(lote.map(f => f.title)).toEqual(['Primera clase','Segunda clase']);
    expect(lote[1].data.secciones[0].titulo).toBe('Dos');
  });
  test('la importación detecta duplicados antes de enviar y para al primer fallo', async () => {
    const fila = { type: 'experiencia', title: 'Clase', data: base };
    const modulo = { id: 4, lessons: [] };
    const post = vi.fn().mockResolvedValueOnce({ id: 20 }).mockRejectedValueOnce(Error('Fallo'));
    const progreso = vi.fn();
    expect(revisarLote([fila], [{ title: ' CLASE ' }])[0]).toMatch(/ya existe/);
    await expect(guardarLote(modulo, [fila, fila], progreso, post)).rejects.toThrow();
    expect(post).not.toHaveBeenCalled();
    await expect(guardarLote(modulo, [fila, { ...fila, title: 'Clase 2' }], progreso, post)).rejects.toThrow('Fallo');
    expect(post).toHaveBeenCalledTimes(2);
    expect(progreso).toHaveBeenCalledWith(0,20,false);
  });
});
