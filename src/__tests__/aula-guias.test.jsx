/**
 * Las guías que el aula le ofrece a quien estudia.
 *
 * Importa: que no se le ofrezca a un profesional una guía escrita para
 * pacientes, que no aparezca lo mismo dos veces y que el aula no cargue
 * el catálogo completo, que pesa casi medio mega.
 */
import { describe, expect, it } from 'vitest';
import { readFileSync, statSync } from 'node:fs';
import { elegirGuias } from '../aula/comunidad/GuiasParaTi';
import { GUIAS_DEL_AULA } from '../data/ebooks/vitrina';

const leer = (p) => readFileSync(p, 'utf8');

describe('aula · guías para lo que estudias', () => {
  it('el índice del aula trae lo justo para la tarjeta', () => {
    expect(GUIAS_DEL_AULA.length).toBeGreaterThan(50);
    for (const g of GUIAS_DEL_AULA) {
      expect(g.slug && g.titulo && g.portada && g.publico && g.area).toBeTruthy();
      expect(g.precio).toBeGreaterThan(0);
      // Sin índices ni capítulos: eso vive en el catálogo de la tienda.
      expect(g.indice).toBeUndefined();
      expect(g.capitulos).toBeUndefined();
    }
    // Un archivo que se carga en el celular: no puede engordar sin que se note.
    expect(statSync('src/data/ebooks/vitrina.js').size).toBeLessThan(220 * 1024);
  });

  it('pone primero la guía del curso que está estudiando', () => {
    const conCurso = GUIAS_DEL_AULA.find((g) => g.cursoRelacionado && g.publico === 'profesionales');
    const slug = conCurso.cursoRelacionado.replace(/^\//, '');
    const elegidas = elegirGuias(GUIAS_DEL_AULA, { cursos: [{ slug }] });
    expect(elegidas[0].cursoRelacionado).toBe(conCurso.cursoRelacionado);
  });

  it('nunca le ofrece a un profesional una guía para pacientes', () => {
    const elegidas = elegirGuias(GUIAS_DEL_AULA, { cursos: [], carrera: 'farmacia-clinica', cuantas: 12 });
    expect(elegidas.every((g) => g.publico !== 'pacientes')).toBe(true);
  });

  it('no repite colección ni la misma guía en dos ediciones', () => {
    const elegidas = elegirGuias(GUIAS_DEL_AULA, { cursos: [{ slug: 'curso-de-farmacoterapia-de-la-diabetes' }], cuantas: 6 });
    const colecciones = elegidas.map((g) => g.coleccion);
    const titulos = elegidas.map((g) => g.titulo.toLowerCase());
    expect(new Set(colecciones).size).toBe(colecciones.length);
    expect(new Set(titulos).size).toBe(titulos.length);
  });

  it('sin cursos ni carrera todavía muestra guías', () => {
    expect(elegirGuias(GUIAS_DEL_AULA, {}).length).toBe(4);
  });

  it('el aula no carga el catálogo completo de la tienda', () => {
    const codigo = leer('src/aula/comunidad/GuiasParaTi.jsx');
    expect(codigo).not.toMatch(/from '\.\.\/\.\.\/data\/ebooks\/catalogo/);
    // Se carga aparte, para no retrasar la primera pantalla.
    expect(codigo).toMatch(/import\('\.\.\/\.\.\/data\/ebooks\/vitrina\.js'\)/);
  });

  it('la vitrina se genera, no se escribe a mano', () => {
    expect(leer('src/data/ebooks/vitrina.js')).toMatch(/ARCHIVO GENERADO/);
    expect(leer('scripts/ebooks/fabricar-ebooks.mjs')).toMatch(/escribirVitrinaDelAula/);
  });
});
