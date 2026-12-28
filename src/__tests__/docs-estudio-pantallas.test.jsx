/**
 * Las pantallas del estudio con la API simulada: quién entra, qué ve la
 * administración y qué ve quien redacta, subir clases desde Word, crear
 * una clase y abrirla en el editor, e importar un lote por partes.
 */
import {
  afterEach, beforeEach, describe, expect, it, vi,
} from 'vitest';
import {
  cleanup, fireEvent, render, screen, waitFor, within,
} from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { ApiError } from '../aula/api';

vi.mock('../docs/api', async (importOriginal) => {
  const real = await importOriginal();
  const nombres = [
    'yo', 'tablero', 'salir', 'listarCursos', 'leerCurso', 'listarPlantillas', 'crearClase', 'crearUnidad',
    'guardarContenido', 'listarLotes', 'listarEquipo', 'revisarImportacion', 'importarCursos', 'buscar',
    'revisarPublicacion', 'publicarCurso', 'colaDeRevision',
  ];
  return { ...real, ...Object.fromEntries(nombres.map((n) => [n, vi.fn()])) };
});
vi.mock('../aula/session', async (importOriginal) => ({
  ...(await importOriginal()),
  entrarConSesionDeEdvanta: vi.fn(async () => null),
}));
vi.mock('../docs/editor/EditorDeClase', async () => {
  const { useParams } = await import('react-router-dom');
  return { default: function EditorFalso() { const { lessonId } = useParams(); return <p>Editor de la clase {lessonId}</p>; } };
});
vi.mock('../docs/editor/importarWord.js', () => ({ wordABloques: vi.fn() }));

// eslint-disable-next-line import/first
import * as api from '../docs/api';
// eslint-disable-next-line import/first
import { wordABloques } from '../docs/editor/importarWord.js';
// eslint-disable-next-line import/first
import DocsApp from '../docs/DocsApp';

const ADMIN = {
  user: { id: 1, role: 'admin', firstName: 'Karla', lastName: 'Hernández', email: 'karla@edvanta.co' },
  permisos: { admin: true, publicar: true, equipo: true, importar: true, plantillas: true },
};
const REDACTOR = {
  user: { id: 9, role: 'redactor', firstName: 'Ana', lastName: 'Ruiz', email: 'ana@ejemplo.com' },
  permisos: { admin: false, publicar: false, equipo: false, importar: false, plantillas: false },
};
const TABLERO = {
  cursos: { total: 12, por_asignar: 2, en_redaccion: 4, en_revision: 2, cambios: 1, aprobado: 1, publicado: 2 },
  clases: { total: 80, pendiente: 20, borrador: 30, en_revision: 10, cambios: 5, aprobada: 15 },
  palabras: { hoy: 1200, semana: 8400, total: 51000 },
  vencidos: 1,
  proximos: [],
  actividad: [],
  continuar: [],
  equipo: [],
};
const CURSO = {
  curso: { id: 7, title: 'Farmacovigilancia básica', category: 'Farmacología', level: 'basico', publicado: true, urlAula: '/aula/curso/7', tags: [], learningOutcomes: [] },
  produccion: { estado: 'en_redaccion', prioridad: 2, fechaLimite: null, notas: '', lote: null },
  asignaciones: { redactores: [], revisores: [] },
  unidades: [
    { id: 31, title: 'Conceptos', clases: [{ id: 301, title: 'Qué es la farmacovigilancia', estado: 'borrador', palabras: 900, editando: [] }] },
    { id: 32, title: 'Reporte', clases: [] },
  ],
  permisos: { editar: true, estructura: true, asignar: true, aprobar: true, publicar: true },
};

const montar = (ruta) => render(
  <MemoryRouter initialEntries={[ruta]}>
    <Routes><Route path="/docs/*" element={<DocsApp />} /></Routes>
  </MemoryRouter>,
);
const docx = (nombre) => new File(['PK'], nombre, { type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' });

beforeEach(() => {
  vi.resetAllMocks();
  localStorage.clear();
  api.tablero.mockResolvedValue(TABLERO);
  api.listarCursos.mockResolvedValue({ items: [], total: 0, page: 1, pageSize: 25 });
  api.leerCurso.mockResolvedValue(CURSO);
  api.listarPlantillas.mockResolvedValue([{ id: 'clase-edvanta', nombre: 'Clase Edvanta', descripcion: '', bloques: [], integrada: true }]);
  api.listarLotes.mockResolvedValue([]);
  api.listarEquipo.mockResolvedValue([]);
  api.buscar.mockResolvedValue([]);
  api.salir.mockResolvedValue({ ok: true });
});
afterEach(() => cleanup());

describe('docs · acceso', () => {
  it('sin sesión lleva a «Entrar» y no muestra el estudio', async () => {
    api.yo.mockRejectedValue(new ApiError(401, 'unauthorized', 'Inicia sesión.'));
    montar('/docs/cursos');
    expect(await screen.findByRole('heading', { name: 'Entra a Edvanta Docs' })).toBeTruthy();
    expect(screen.queryByText('Mis cursos')).toBeNull();
    expect(document.querySelector('meta[name="robots"]')?.getAttribute('content')).toBe('noindex,nofollow');
  });

  it('una cuenta sin acceso al estudio ve a dónde ir', async () => {
    api.yo.mockRejectedValue(new ApiError(403, 'forbidden', 'No.'));
    montar('/docs');
    expect(await screen.findByText('Tu cuenta no tiene acceso a Edvanta Docs')).toBeTruthy();
  });
});

describe('docs · tablero', () => {
  it('la administración ve sus accesos directos y las secciones de organización', async () => {
    api.yo.mockResolvedValue(ADMIN);
    montar('/docs');
    expect(await screen.findByRole('heading', { name: 'Hola, Karla' })).toBeTruthy();
    const accesos = screen.getByRole('region', { name: 'Accesos directos' });
    expect(within(accesos).getByText('Mis cursos')).toBeTruthy();
    expect(within(accesos).getByText('Subir clases desde Word')).toBeTruthy();
    expect(within(accesos).getByText('Crear un curso')).toBeTruthy();
    const menu = screen.getAllByRole('navigation').find((n) => within(n).queryByText('Tablero'));
    expect(within(menu).getByText('Equipo')).toBeTruthy();
    expect(within(menu).getByText('Importar cursos')).toBeTruthy();
    // Las cifras son las de la API, con formato colombiano.
    expect(await screen.findByText('8.400')).toBeTruthy();
    await waitFor(() => expect(document.title).toBe('Tablero · Edvanta Docs'));
  });

  it('quien redacta no ve equipo ni importación', async () => {
    api.yo.mockResolvedValue(REDACTOR);
    montar('/docs');
    expect(await screen.findByRole('heading', { name: 'Hola, Ana' })).toBeTruthy();
    expect(screen.queryByRole('region', { name: 'Accesos directos' })).toBeNull();
    expect(screen.queryByText('Equipo')).toBeNull();
    expect(screen.queryByText('Importar cursos')).toBeNull();
    expect(await screen.findByText('Tu cola, por fecha límite')).toBeTruthy();
  });

  it('«Subir clases desde Word» pide el curso y abre la subida en él', async () => {
    api.yo.mockResolvedValue(ADMIN);
    api.listarCursos.mockResolvedValue({ items: [{ id: 7, title: 'Farmacovigilancia básica', estado: 'en_redaccion', clases: { total: 1 } }], total: 1, page: 1, pageSize: 8 });
    montar('/docs');
    const accesos = await screen.findByRole('region', { name: 'Accesos directos' });
    fireEvent.click(within(accesos).getByText('Subir clases desde Word'));
    fireEvent.click(await screen.findByRole('button', { name: /Farmacovigilancia básica/ }));
    const dialogo = await screen.findByRole('dialog', { name: 'Subir clases desde Word' });
    expect(within(dialogo).getByLabelText('En la unidad')).toBeTruthy();
    expect(api.leerCurso).toHaveBeenCalledWith('7');
  });
});

describe('docs · curso', () => {
  it('sube varios Word como clases nuevas de la unidad elegida', async () => {
    api.yo.mockResolvedValue(ADMIN);
    wordABloques
      .mockResolvedValueOnce({ titulo: 'Reporte de eventos adversos', bloques: [{ type: 'texto', data: { html: '<p>Uno</p>' } }], avisos: [] })
      .mockResolvedValueOnce({ titulo: '', bloques: [{ type: 'texto', data: { html: '<p>Dos</p>' } }], avisos: ['Una imagen no tiene texto alternativo.'] });
    api.crearClase.mockResolvedValueOnce({ id: 501 }).mockResolvedValueOnce({ id: 502 });
    api.guardarContenido.mockResolvedValue({ sincronizado: true, bloques: [{ id: 1 }] });
    montar('/docs/cursos/7');
    // Arriba, en el curso (cada unidad tiene también el suyo).
    const [enElCurso, ...enUnidades] = await screen.findAllByRole('button', { name: 'Subir clases desde Word' });
    expect(enUnidades).toHaveLength(2);
    fireEvent.click(enElCurso);
    const dialogo = await screen.findByRole('dialog', { name: 'Subir clases desde Word' });
    fireEvent.change(within(dialogo).getByLabelText('En la unidad'), { target: { value: '32' } });
    const input = dialogo.querySelector('input[type="file"]');
    fireEvent.change(input, { target: { files: [docx('reporte.docx'), docx('Senales_de_alerta.docx'), new File(['x'], 'foto.png')] } });
    expect(within(dialogo).getByText(/foto\.png: No es un documento de Word/)).toBeTruthy();
    fireEvent.click(within(dialogo).getByRole('button', { name: 'Subir 2 documentos' }));
    expect(await within(dialogo).findByText('Subida terminada')).toBeTruthy();
    expect(api.crearClase).toHaveBeenNthCalledWith(1, 32, { title: 'Reporte de eventos adversos' });
    expect(api.crearClase).toHaveBeenNthCalledWith(2, 32, { title: 'Senales de alerta' });
    expect(api.guardarContenido).toHaveBeenNthCalledWith(1, 501, { revision: 0, documento: null, bloques: [{ type: 'texto', data: { html: '<p>Uno</p>' } }] });
    expect(api.guardarContenido).toHaveBeenNthCalledWith(2, 502, { revision: 0, documento: null, bloques: [{ type: 'texto', data: { html: '<p>Dos</p>' } }] });
    expect(within(dialogo).getByText('Una imagen no tiene texto alternativo.')).toBeTruthy();
    fireEvent.click(within(dialogo).getByRole('button', { name: 'Abrir la primera clase' }));
    expect(await screen.findByText('Editor de la clase 501')).toBeTruthy();
  });

  it('un solo Word sin avisos abre la clase en el editor', async () => {
    api.yo.mockResolvedValue(ADMIN);
    wordABloques.mockResolvedValueOnce({ titulo: 'Clase única', bloques: [{ type: 'texto', data: { html: '<p>x</p>' } }], avisos: [] });
    api.crearClase.mockResolvedValueOnce({ id: 777 });
    api.guardarContenido.mockResolvedValue({ sincronizado: true, bloques: [] });
    montar('/docs/cursos/7?subir=word');
    const dialogo = await screen.findByRole('dialog', { name: 'Subir clases desde Word' });
    fireEvent.change(dialogo.querySelector('input[type="file"]'), { target: { files: [docx('unica.docx')] } });
    fireEvent.click(within(dialogo).getByRole('button', { name: 'Subir 1 documento' }));
    expect(await screen.findByText('Editor de la clase 777')).toBeTruthy();
    expect(api.crearClase).toHaveBeenCalledWith(32, { title: 'Clase única' });
  });

  it('si el servidor no acepta el contenido, lo dice y deja abrir la clase', async () => {
    api.yo.mockResolvedValue(ADMIN);
    wordABloques.mockResolvedValueOnce({ titulo: 'Con problema', bloques: [{ type: 'imagen', data: {} }], avisos: [] });
    api.crearClase.mockResolvedValueOnce({ id: 900 });
    api.guardarContenido.mockResolvedValue({ sincronizado: false, problemas: [{ indice: 0, field: 'fileId', message: 'Falta la imagen.' }] });
    montar('/docs/cursos/7?subir=word');
    const dialogo = await screen.findByRole('dialog', { name: 'Subir clases desde Word' });
    fireEvent.change(dialogo.querySelector('input[type="file"]'), { target: { files: [docx('mal.docx')] } });
    fireEvent.click(within(dialogo).getByRole('button', { name: 'Subir 1 documento' }));
    expect(await within(dialogo).findByText(/el contenido no se pudo guardar: Falta la imagen\./)).toBeTruthy();
    expect(within(dialogo).getByRole('link', { name: 'Abrir' }).getAttribute('href')).toBe('/docs/cursos/7/clases/900');
  });

  it('crea una clase con plantilla y la abre de inmediato', async () => {
    api.yo.mockResolvedValue(ADMIN);
    api.crearClase.mockResolvedValueOnce({ id: 610, title: 'Señales' });
    montar('/docs/cursos/7');
    const unidad = await screen.findByRole('region', { name: 'Unidad 2: Reporte' });
    fireEvent.click(within(unidad).getByRole('button', { name: 'Agregar clase' }));
    fireEvent.change(within(unidad).getByLabelText('Título de la clase nueva'), { target: { value: 'Señales' } });
    await waitFor(() => expect(within(unidad).getByRole('option', { name: 'Con la plantilla «Clase Edvanta»' })).toBeTruthy());
    fireEvent.change(within(unidad).getByLabelText('Empieza'), { target: { value: 'clase-edvanta' } });
    fireEvent.click(within(unidad).getByRole('button', { name: 'Crear y escribir' }));
    expect(await screen.findByText('Editor de la clase 610')).toBeTruthy();
    expect(api.crearClase).toHaveBeenCalledWith(32, { title: 'Señales', plantillaId: 'clase-edvanta' });
  });
});

describe('docs · importar cursos', () => {
  it('revisa e importa por partes de 50, en un solo lote', async () => {
    api.yo.mockResolvedValue(ADMIN);
    api.revisarImportacion.mockImplementation(async (filas) => {
      const titulos = [...new Set(filas.map((f) => f.curso))];
      return { cursos: titulos.map((curso) => ({ curso, estado: 'nuevo', errores: [] })) };
    });
    api.importarCursos.mockImplementation(async ({ filas, loteId }) => {
      const titulos = [...new Set(filas.map((f) => f.curso))];
      return { lote: { id: loteId || 44, nombre: 'Lote de prueba' }, creados: titulos.map((curso, i) => ({ curso, courseId: i + 1 })), existentes: [], errores: [] };
    });
    const lineas = ['curso,escuela,nivel,descripcion_corta,unidad,clase,subtitulo,minutos,redactor,revisor,fecha_limite,prioridad'];
    for (let i = 1; i <= 60; i += 1) lineas.push(`Curso ${i},Farmacología,basico,,Unidad 1,Clase 1,,20,,,,media`);
    montar('/docs/importar');
    const input = await screen.findByLabelText(/Elige el CSV o arrástralo aquí/);
    fireEvent.change(input, { target: { files: [new File([lineas.join('\n')], 'lote.csv', { type: 'text/csv' })] } });
    const boton = await screen.findByRole('button', { name: 'Importar 60 cursos' });
    await waitFor(() => expect(boton.disabled).toBe(false));
    expect(api.revisarImportacion).toHaveBeenCalledTimes(2);
    expect(api.revisarImportacion.mock.calls[0][0]).toHaveLength(50);
    expect(api.revisarImportacion.mock.calls[0][0][0]).toMatchObject({ fila: 2, curso: 'Curso 1', nivel: 'basico', prioridad: 'media', minutos: 20 });
    fireEvent.click(boton);
    expect(await screen.findByText('Importación terminada')).toBeTruthy();
    expect(api.importarCursos).toHaveBeenCalledTimes(2);
    const [primera, segunda] = api.importarCursos.mock.calls.map((c) => c[0]);
    expect(primera.loteId).toBeUndefined();
    expect(primera.nombreLote).toMatch(/^lote · /);
    expect(primera.plantillaId).toBe('clase-edvanta');
    expect(segunda.loteId).toBe(44);
    expect(segunda.filas).toHaveLength(10);
    expect(localStorage.getItem('edvanta.docs.importacion')).toBeNull();
  });
});
