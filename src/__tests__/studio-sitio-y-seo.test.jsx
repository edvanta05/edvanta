/** Secciones del sitio en Studio: catálogo, monografía, ficha, SEO y relaciones. */
import { cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { useState } from 'react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { ToastProvider } from '../aula/ui/Toast';
import { fichasDe } from '../studio/catalogo/fichas.js';
import { perdidasDe } from '../studio/catalogo/articulos.js';
import { convertirMonografia, indiceDelVademecum } from '../studio/catalogo/vademecum.js';
import { MONOGRAFIAS } from '../data/vademecum/index.js';
import { CitasProvider } from '../studio/editor/citas';
import CuerpoFicha from '../studio/editor/CuerpoFicha';
import CuerpoMonografia from '../studio/editor/CuerpoMonografia';
import { camposDeFicha, reparo } from '../studio/editor/ficha/campos.js';
import { numerarNuevas, ordenarPorLectura, quitarReferencia } from '../studio/editor/monografia/citas.js';
import PanelRelaciones from '../studio/editor/paneles/PanelRelaciones';
import PanelSeo from '../studio/editor/paneles/PanelSeo';
import Seccion, { unir } from '../studio/paginas/Seccion';
import Seo from '../studio/paginas/Seo';

const h = vi.hoisted(() => ({ yo: {}, datos: {}, api: { get: vi.fn(), put: vi.fn(), post: vi.fn(), del: vi.fn() }, sitio: [] }));
vi.mock('../studio/api', async (original) => ({ ...(await original()), ...h.api, useStudioGet: (ruta) => ({ data: ruta ? h.datos[Object.keys(h.datos).find((k) => ruta.startsWith(k))] ?? null : null, error: null, loading: false, reload: () => {} }) }));
vi.mock('../studio/contexto', () => ({ useStudio: () => h.yo }));
vi.mock('../studio/catalogo', () => ({ cargarCatalogo: async () => h.sitio, paginasDelSitio: async () => h.sitio, TIPOS_DEL_CATALOGO: [] }));

beforeEach(() => {
  h.yo = { puede: () => true, cursos: null, roles: [], tipos: { articulo: { nombre: 'Artículo', plural: 'Artículos científicos', formato: 'documento' }, comunidad: { nombre: 'Comunidad', plural: 'Comunidades', formato: 'ficha' } }, estados: { borrador: 'Borrador', publicado: 'Publicado', archivado: 'Archivado' } };
  h.datos = {}; h.sitio = [];
  Object.values(h.api).forEach((f) => f.mockReset()); h.api.get.mockResolvedValue({ paginas: [], referencias: [] });
  Element.prototype.scrollIntoView = () => {};
  vi.stubGlobal('fetch', vi.fn(async () => ({ ok: true, json: async () => ({ data: [] }) })));
});
afterEach(() => { cleanup(); vi.unstubAllGlobals(); });
const marco = (x, ruta = '/studio') => render(<MemoryRouter initialEntries={[ruta]}><ToastProvider><CitasProvider ids={[]}>{x}</CitasProvider></ToastProvider></MemoryRouter>);
const conEstado = (Cuerpo, inicial, props) => { const r = { datos: inicial }; const Caja = () => { const [d, setD] = useState(inicial); r.datos = d; return <Cuerpo datos={d} onChange={(v) => setD((x) => (typeof v === 'function' ? v(x) : v))} archivos={{}} onArchivo={() => {}} problemas={[]} {...props} />; }; marco(<Caja />); return r; };

describe('traer del sitio', () => {
  it('detecta una palabra, un enlace o una imagen que se perderían', () => {
    const md = 'La dosis es [600 mg](/vademecum/x) al día.\n\n![Gráfica](/img/a.webp)';
    const bien = [{ id: 'a', tipo: 'texto', datos: { html: '<p>La dosis es <a href="/vademecum/x">600 mg</a> al día.</p>' } }, { id: 'b', tipo: 'imagen', datos: { src: '/img/a.webp', alt: 'Gráfica' } }];
    expect(perdidasDe(md, { bloques: bien })).toEqual({ palabras: [], enlaces: [], imagenes: [] });
    expect(perdidasDe(md, { bloques: [{ id: 'a', tipo: 'texto', datos: { html: '<p>La dosis es al día.</p>' } }] })).toEqual({ palabras: ['600', 'mg', 'Gráfica'], enlaces: ['/vademecum/x'], imagenes: ['/img/a.webp'] });
  });
  it('una monografía con campos que Studio no conserva se niega', () => {
    expect(() => convertirMonografia({ ...MONOGRAFIAS[0], campoNuevo: 'x' })).toThrow(/no conserva completos/);
    expect(convertirMonografia(MONOGRAFIAS[0], 'Grupo').categoria).toBe('Grupo');
  });
  it('los índices traen dirección, título y descripción de cada página', async () => {
    const todas = [...await indiceDelVademecum(), ...(await Promise.all(['comunidad', 'guia', 'contigo'].map((t) => fichasDe(t)))).flat()];
    expect(todas.filter((x) => !x.ruta?.startsWith('/') || !x.titulo || !x.seoTitulo || !x.descripcion || x.seoTitulo.length > 90)).toEqual([]);
    expect(new Set(todas.map((x) => x.ruta)).size).toBe(todas.length);
  });
});

describe('Sección', () => {
  const enStudio = { id: 7, tipo: 'articulo', formato: 'documento', slug: 'a', ruta: '/articulos/a', titulo: 'Alfa en Studio', estado: 'borrador', categoria: 'Otra', origen: 'importado', publicado: false, actualizadoEn: '2026-12-01', sinFuentes: true };
  it('une por dirección: lo de Studio manda', () => {
    const f = unir([enStudio], [{ slug: 'a', ruta: '/articulos/a', titulo: 'Alfa', categoria: 'Calidad' }, { slug: 'b', ruta: '/articulos/b', titulo: 'Beta', categoria: 'Calidad' }]);
    expect(f.map((x) => [x.titulo, x.estado, x.categoria])).toEqual([['Alfa en Studio', 'borrador', 'Calidad'], ['Beta', 'sitio', 'Calidad']]);
  });
  it('trae una página del sitio al editarla y dice por qué si no puede', async () => {
    h.datos['/contenidos/indice'] = { contenidos: [enStudio] };
    const cargar = vi.fn(async () => { throw new Error('«Beta» perdería una tabla.'); });
    h.sitio = [{ slug: 'b', ruta: '/articulos/b', titulo: 'Beta', categoria: 'Calidad', formato: 'documento', cargar }];
    marco(<Seccion tipo="articulo" />);
    fireEvent.click(await screen.findByRole('button', { name: 'Acciones de Beta' }));
    expect(screen.queryByRole('menuitem', { name: 'Archivar' })).toBeNull();
    fireEvent.click(screen.getByRole('menuitem', { name: 'Editar' }));
    expect(await screen.findByText('«Beta» perdería una tabla.')).toBeTruthy();
    expect(h.api.post).not.toHaveBeenCalled();
    cargar.mockResolvedValue({ tipo: 'articulo', slug: 'b' }); h.api.post.mockResolvedValue({ id: 9 });
    fireEvent.click(screen.getByRole('button', { name: 'Acciones de Beta' }));
    fireEvent.click(screen.getByRole('menuitem', { name: 'Editar' }));
    await waitFor(() => expect(h.api.post).toHaveBeenCalledWith('/contenidos/importar', { tipo: 'articulo', slug: 'b' }));
  });
  it('con cursos asignados explica el alcance y no ofrece nada', () => {
    h.yo = { ...h.yo, cursos: [1] };
    marco(<Seccion tipo="articulo" />);
    expect(screen.getByText('Tu acceso es para los cursos que tienes asignados')).toBeTruthy();
    expect(screen.queryByRole('button')).toBeNull();
    cleanup(); marco(<Seo />);
    expect(screen.getByText('Tu acceso es para los cursos que tienes asignados')).toBeTruthy();
  });
});

describe('citas de una monografía', () => {
  const m = { resumen: 'Uno [1]. Dos [2,3].', datosClave: [['Vida media', '2 h [3]']], secciones: [{ id: 's', titulo: 'S', bloques: ['Tres [@40] y [@41].', { cta: { titulo: 'T', texto: 'x [1]', url: '/a' } }] }], referencias: [{ texto: 'A' }, { texto: 'B' }, { texto: 'C' }] };
  it('«Citar» agrega la fuente a la lista y la numera', () => {
    const n = numerarNuevas({ ...m, referencias: [...m.referencias, { texto: 'D', refId: 41 }] }, new Map([[40, { cita: 'Cuarenta', url: 'https://a.co' }]]));
    expect(n.secciones[0].bloques[0]).toBe('Tres [5] y [4].');
    expect(n.referencias.at(-1)).toEqual({ texto: 'Cuarenta', url: 'https://a.co', refId: 40 });
  });
  it('quitar una fuente quita sus citas y corre las demás', () => {
    const n = quitarReferencia(numerarNuevas(m), 1);
    expect(n.resumen).toBe('Uno. Dos [1,2].');
    expect(n.datosClave[0][1]).toBe('2 h [2]');
    expect(n.referencias.map((r) => r.texto).slice(0, 2)).toEqual(['B', 'C']);
  });
  it('numera en el orden del texto', () => {
    const n = ordenarPorLectura({ ...m, resumen: 'Uno [3]. Dos [1].', datosClave: [], secciones: [] , referencias: m.referencias });
    expect(n.resumen).toBe('Uno [1]. Dos [2].');
    expect(n.referencias.map((r) => r.texto).slice(0, 2)).toEqual(['C', 'A']);
  });
});

describe('editor de monografía', () => {
  it('se recorre por secciones, agrega la que falta y no toca lo demás', async () => {
    const { datos } = convertirMonografia(MONOGRAFIAS.find((x) => x.slug === 'metformina'));
    const r = conEstado(CuerpoMonografia, datos, { contenido: { id: 1, datos_base: datos, comercial: true } });
    const nav = screen.getByRole('navigation');
    fireEvent.click(within(nav).getByRole('button', { name: /DCI y estructura/ }));
    fireEvent.change(screen.getByLabelText('Fórmula molecular'), { target: { value: 'C4H11N5' } });
    expect(r.datos.formula).toBe('C4H11N5');
    fireEvent.click(within(nav).getByRole('button', { name: /Monitorización/ }));
    fireEvent.click(screen.getByRole('button', { name: /Agregar la sección/ }));
    await waitFor(() => expect(r.datos.secciones).toHaveLength(datos.secciones.length + 1));
    const { formula, secciones, ...resto } = r.datos; const { secciones: antes, ...original } = datos;
    expect(resto).toEqual(original);
    expect(secciones.filter((s) => antes.some((a) => a.id === s.id))).toEqual(antes);
  });
});

describe('ficha', () => {
  const base = { nombre: 'Uno', precio: 'COP 10.000', enlace: '/contacto', puntos: ['A', 'B'], icono: 'Pill', pares: [['Dato', 'Texto']] };
  it('separa textos, enlaces y datos de venta; lo técnico no aparece', () => {
    const c = camposDeFicha(base);
    expect(c.map((x) => x.ruta)).not.toContain('icono');
    expect(c.find((x) => x.ruta === 'precio').clase).toBe('comercial');
    expect(c.find((x) => x.ruta === 'puntos').forma).toBe('lista');
    expect(reparo({ clase: 'texto', forma: 'uno' }, 'Hola <b>x</b>', 'Hola')).toMatch(/etiquetas/);
    expect(reparo({ clase: 'enlace', forma: 'uno' }, 'javascript:alert(1)', '/a')).toMatch(/dirección completa/);
  });
  it('muestra el original al cambiar, vuelve a él y bloquea la venta sin permiso', () => {
    h.yo = { ...h.yo, puede: (p) => p !== 'contenido.comercial' };
    const r = conEstado(CuerpoFicha, base, { contenido: { id: 1, base } });
    const nombre = screen.getByRole('textbox', { name: 'Nombre' });
    fireEvent.change(nombre, { target: { value: 'Otro' } });
    expect(r.datos.nombre).toBe('Otro');
    fireEvent.click(screen.getByRole('button', { name: /Volver al original/ }));
    expect(r.datos).toEqual(base);
    expect((screen.getByLabelText('Precio').readOnly || screen.getByLabelText('Precio').disabled)).toBe(true);
  });
});

describe('SEO', () => {
  const contenido = { id: 3, tipo: 'articulo', formato: 'documento', ruta: '/articulos/a', titulo: 'Título del artículo', estado: 'publicado', datos: { resumen: 'Resumen.', bloques: [{ id: 'a', tipo: 'texto', datos: { html: '<p>La metformina se usa mucho.</p>' } }] } };
  const paginas = [{ ruta: '/articulos/b', titulo: 'Titulo del articulo | Edvanta', descripcion: 'Otra', nombre: 'Beta', tipo: 'articulo', indexar: true }, { ruta: '/vademecum/metformina', titulo: 'Metformina: guía', nombre: 'Metformina', descripcion: 'x', tipo: 'monografia', indexar: true }];
  it('avisa del título repetido, sugiere enlaces y no guarda una canónica de fuera', async () => {
    h.sitio = paginas;
    const cambios = vi.fn();
    marco(<PanelSeo contenido={contenido} seo={{ palabraClave: 'insulina' }} onChange={cambios} />);
    expect(await screen.findByText(/Otra página tiene el mismo título/)).toBeTruthy();
    expect(screen.getByRole('link', { name: '/vademecum/metformina' })).toBeTruthy();
    expect(screen.getByText('No está en el título ni en la descripción.')).toBeTruthy();
    const canonica = screen.getByLabelText('Dirección canónica');
    fireEvent.change(canonica, { target: { value: 'https://otro.com/x' } });
    expect(cambios).not.toHaveBeenCalled();
    expect(screen.getByText(/Así no se guarda/)).toBeTruthy();
    fireEvent.change(canonica, { target: { value: '/articulos/b' } });
    expect(cambios).toHaveBeenLastCalledWith({ palabraClave: 'insulina', canonica: '/articulos/b' });
  });
  it('la vista de títulos agrupa los repetidos', async () => {
    h.sitio = [...paginas, { ruta: '/articulos/c', titulo: 'Título del artículo', descripcion: '', nombre: 'Ce', tipo: 'articulo', indexar: true }];
    marco(<Seo />);
    const boton = await screen.findByRole('button', { name: /Títulos repetidos/ });
    expect(boton.textContent).toContain('1');
    expect(screen.getByText('/articulos/c')).toBeTruthy();
    expect(screen.getByRole('button', { name: /Sin descripción/ }).textContent).toContain('1');
  });
  it('las relaciones se eligen, se guardan y avisan que vuelve a borrador', async () => {
    h.sitio = paginas; h.datos['/seo/relaciones/3'] = { relaciones: [], desde: [], tipos: { medicamento: 'Medicamentos', articulo: 'Artículos', curso: 'Cursos' } };
    h.api.put.mockResolvedValue({ relaciones: [], estado: 'borrador' });
    const cambio = vi.fn();
    marco(<PanelRelaciones contenido={contenido} onCambio={cambio} />);
    expect(screen.getByText(/vuelve a borrador/)).toBeTruthy();
    fireEvent.change(await screen.findByLabelText('Agregar una página'), { target: { value: 'metfor' } });
    fireEvent.click(await screen.findByRole('button', { name: /Metformina/ }));
    fireEvent.click(screen.getByRole('button', { name: 'Guardar las relaciones' }));
    await waitFor(() => expect(cambio).toHaveBeenCalled());
    expect(h.api.put).toHaveBeenCalledWith('/seo/relaciones/3', { relaciones: [{ relacion: 'medicamento', etiqueta: 'Metformina', destino: '/vademecum/metformina' }] });
    expect(await screen.findByText(/hay que aprobarlo de nuevo/)).toBeTruthy();
  });
});
