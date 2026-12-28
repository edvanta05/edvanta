/**
 * Quien redacta cursos (`redactor`) no tiene aula: su inicio es Edvanta
 * Docs y nunca se queda atrapado en /aula. El resto de roles no cambia.
 * Más las piezas puras del estudio: el temario pegado al crear un curso,
 * el reparto equitativo y la subida desde Word.
 */
import { describe, expect, it } from 'vitest';
import { homeFor, safeReturn } from '../aula/session';
import { leerEsquema, repartir } from '../docs/lib/estructura';
import {
  clasificarArchivos, detalleDeProgreso, tituloDeArchivo,
} from '../docs/curso/SubirWord';
import { seccionesPara } from '../docs/marco/Marco';

const redactor = { role: 'redactor' };

describe('docs · el redactor vive en el estudio', () => {
  it('su inicio es Edvanta Docs', () => {
    expect(homeFor(redactor)).toBe('/docs');
  });

  it('después de entrar solo vuelve a páginas del estudio', () => {
    expect(safeReturn('/docs/cursos/4', redactor)).toBe('/docs/cursos/4');
    expect(safeReturn('/aula', redactor)).toBe('/docs');
    expect(safeReturn('/aula/admin/cursos', redactor)).toBe('/docs');
    expect(safeReturn('/campus', redactor)).toBe('/docs');
    expect(safeReturn('//otro.com/docs', redactor)).toBe('/docs');
    expect(safeReturn(undefined, redactor)).toBe('/docs');
  });

  it('los demás roles siguen igual', () => {
    expect(homeFor({ role: 'admin' })).toBe('/aula/admin');
    expect(homeFor({ role: 'docente' })).toBe('/aula/docente');
    expect(homeFor({ role: 'participant' })).toBe('/aula');
    expect(homeFor({ role: 'participant', companyId: 3 })).toBe('/campus');
    expect(safeReturn('/aula/admin/cursos', { role: 'admin' })).toBe('/aula/admin/cursos');
    expect(safeReturn('/aula/admin', { role: 'participant' })).toBe('/aula');
  });
});

describe('docs · menú según permisos', () => {
  const rutas = (permisos) => seccionesPara(permisos).flatMap((s) => s.items.map((i) => i.to));

  it('la administración ve equipo e importación; quien redacta, no', () => {
    const admin = rutas({ admin: true, equipo: true, importar: true, plantillas: true });
    expect(admin).toEqual(expect.arrayContaining(['/docs', '/docs/cursos', '/docs/revision', '/docs/equipo', '/docs/importar', '/docs/plantillas', '/docs/guia']));
    const redaccion = rutas({});
    expect(redaccion).toEqual(expect.arrayContaining(['/docs', '/docs/cursos', '/docs/revision', '/docs/guia']));
    expect(redaccion).not.toContain('/docs/equipo');
    expect(redaccion).not.toContain('/docs/importar');
    expect(rutas({ revisar: false })).not.toContain('/docs/revision');
  });
});

describe('docs · temario pegado al crear un curso', () => {
  it('las líneas sin sangría son unidades y las demás, clases', () => {
    const texto = 'Unidad 1. Recepción\n- Qué se revisa\n  Registro\nUnidad 2. Almacenamiento\n1) Temperatura\n• Humedad\n\n';
    expect(leerEsquema(texto)).toEqual([
      { title: 'Unidad 1. Recepción', clases: [{ title: 'Qué se revisa' }, { title: 'Registro' }] },
      { title: 'Unidad 2. Almacenamiento', clases: [{ title: 'Temperatura' }, { title: 'Humedad' }] },
    ]);
  });

  it('clases sin unidad van a «Unidad 1»', () => {
    expect(leerEsquema('- Primera\n- Segunda')).toEqual([{ title: 'Unidad 1', clases: [{ title: 'Primera' }, { title: 'Segunda' }] }]);
    expect(leerEsquema('')).toEqual([]);
  });
});

describe('docs · reparto de cursos', () => {
  const gente = [{ id: 1 }, { id: 2 }, { id: 3 }];
  it('equitativo: por turnos, el sobrante a los primeros', () => {
    expect(repartir(1000, gente).map((p) => p.cursos)).toEqual([334, 333, 333]);
    expect(repartir(2, gente).map((p) => p.cursos)).toEqual([1, 1, 0]);
  });
  it('todos: cada curso a cada persona', () => {
    expect(repartir(7, gente, 'todos').map((p) => p.cursos)).toEqual([7, 7, 7]);
    expect(repartir(7, [])).toEqual([]);
  });
});

describe('docs · subir clases desde Word', () => {
  it('acepta .docx y explica por qué no otros archivos', () => {
    const f = (name) => ({ name, size: 10 });
    const { validos, rechazados } = clasificarArchivos([f('Clase 1.docx'), f('vieja.doc'), f('foto.png'), f('CLASE.DOCX')]);
    expect(validos.map((x) => x.name)).toEqual(['Clase 1.docx', 'CLASE.DOCX']);
    expect(rechazados.map((r) => r.nombre)).toEqual(['vieja.doc', 'foto.png']);
    expect(rechazados[0].motivo).toMatch(/\.docx/);
  });

  it('el título es el del documento o, si no, el nombre del archivo', () => {
    expect(tituloDeArchivo('clase_3.docx', '  Cadena   de frío ')).toBe('Cadena de frío');
    expect(tituloDeArchivo('Unidad_2_Recepcion tecnica.docx', '')).toBe('Unidad 2 Recepcion tecnica');
    expect(tituloDeArchivo('.docx', '')).toBe('Clase sin título');
    expect(tituloDeArchivo('a.docx', 'x'.repeat(300))).toHaveLength(200);
  });

  it('cuenta en palabras en qué va la conversión', () => {
    expect(detalleDeProgreso({ fase: 'subiendo', hechas: 2, total: 5 })).toBe('Subiendo imágenes: 2 de 5');
    expect(detalleDeProgreso({ fase: 'leyendo' })).toBe('Leyendo el documento');
    expect(detalleDeProgreso(0.4)).toBeNull();
  });
});
