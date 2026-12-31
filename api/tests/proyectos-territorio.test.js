/**
 * Portafolio Edvanta en territorio (api/lib/aula/territorio).
 *
 * Lo que no puede fallar:
 *  - hay un proyecto por línea del aula, y la línea de reducción de daños
 *    existe en la base (migración 303);
 *  - las citas son Vancouver: cada fuente se numera la primera vez que
 *    aparece, en orden, toda referencia se cita y no queda ninguna marca
 *    sin resolver; las fuentes tienen la forma de su tipo;
 *  - la jornada piloto de cada proyecto se guarda en preparación y no
 *    dispara ningún correo;
 *  - la fase sale de las jornadas, y los documentos de docs/ están al día.
 */
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { CLAVES_DE_LINEA, crearIniciativa } from '../lib/aula/iniciativas.js';
import { correrConvocatorias } from '../lib/aula/correos-salas.js';
import {
  FUENTES, PROYECTOS, avanceDelProyecto, clavesCitadas, documento, documentoDelPortafolio, documentosMarkdown, jornadaPiloto, rangos,
} from '../lib/aula/territorio/index.js';
import { PORTAFOLIO } from '../lib/aula/territorio/portafolio.js';
import { startTestApp } from './helpers.js';

const CARPETA = join(dirname(fileURLToPath(import.meta.url)), '..', '..', 'docs', 'proyectos', 'edvanta-en-territorio');

/** Todos los textos de un documento, en orden de lectura. */
const textos = (doc) => doc.secciones.flatMap((s) => s.bloques.flatMap((b) => {
  if (b.tipo === 'lista') return b.items;
  if (b.tipo === 'tabla') return b.filas.flat();
  if (b.tipo === 'ficha') return b.filas.map(([, v]) => v);
  return [b.texto];
}));
const numeros = (dentro) => dentro.split(',').flatMap((p) => {
  const [a, b] = p.split('-').map(Number);
  return b === undefined ? [a] : Array.from({ length: b - a + 1 }, (_, i) => a + i);
});
const DOCUMENTOS = [['portafolio', documentoDelPortafolio()], ...PROYECTOS.map((p) => [p.codigo, documento(p)])];

describe('portafolio Edvanta en territorio', () => {
  it('hay un proyecto por línea del aula, con código único', () => {
    expect(PROYECTOS.map((p) => p.linea).sort()).toEqual([...CLAVES_DE_LINEA].sort());
    expect(CLAVES_DE_LINEA).toContain('reduccion-de-danos');
    expect(new Set(PROYECTOS.map((p) => p.codigo)).size).toBe(6);
    const priorizados = PORTAFOLIO.prioridad.flatMap((x) => x.proyectos).sort();
    expect(priorizados).toEqual(PROYECTOS.map((p) => p.codigo).sort());
  });

  it.each(DOCUMENTOS)('las citas de %s son Vancouver: en orden, completas y sin marcas sueltas', (_, doc) => {
    let mayor = 0;
    const vistas = new Set();
    for (const t of textos(doc)) {
      expect(t).not.toMatch(/\[\[|\]\]/);
      for (const m of t.matchAll(/\[(\d+(?:[-,]\d+)*)\]/g)) {
        for (const n of numeros(m[1])) {
          if (!vistas.has(n)) { expect(n).toBe(mayor + 1); mayor = n; vistas.add(n); }
        }
      }
    }
    expect(doc.referencias.map((r) => r.n)).toEqual(Array.from({ length: mayor }, (_, i) => i + 1));
    expect(doc.referencias.length).toBeGreaterThan(3);
  });

  it('cada fuente se usa en algún documento y tiene la forma de su tipo', () => {
    const usadas = new Set(DOCUMENTOS.flatMap(([, d]) => d.referencias.map((r) => r.clave)));
    expect(Object.keys(FUENTES).filter((k) => !usadas.has(k))).toEqual([]);
    for (const [clave, f] of Object.entries(FUENTES)) {
      if (f.tipo === 'articulo') {
        const autores = f.texto.split('. ')[0];
        expect(autores.split(', ').filter((a) => a !== 'et al').length, clave).toBeLessThanOrEqual(6);
        expect(f.texto, clave).toMatch(/\. \d{4};[^ ]*:[^ ]+\. doi: 10\.\d{4,9}\/\S+$/);
        expect(f.url, clave).toMatch(/^https:\/\/pubmed\.ncbi\.nlm\.nih\.gov\/\d+\/$/);
      } else if (f.tipo === 'norma') {
        expect(f.texto, clave).toMatch(/^(Congreso de la República de Colombia|Presidencia de la República de Colombia|Ministerio de (Salud|Salud y Protección Social|la Protección Social) \(Colombia\))\. /);
        expect(f.texto, clave).toMatch(/Diario Oficial n\.º \d{2}\.\d{3} \(\d{1,2} [a-z]{3} \d{4}\)|Bogotá: Ministerio de Salud; 1993\./);
      } else {
        expect(f.tipo, clave).toBe('documento');
        if (f.texto.includes('[Internet]')) expect(f.texto, clave).toMatch(/\[(actualizado [^;]+; )?citado \d{1,2} [a-z]{3} \d{4}\]\. Disponible en: https:\/\/\S+$/);
      }
      expect(f.texto, clave).toMatch(/(\.|\S+\/\S*)$/);
    }
  });

  it('la política de reducción de daños citada es la vigente (2025-2033), no la derogada de 2019', () => {
    const doc = documento(PROYECTOS.find((p) => p.codigo === 'EET-06'));
    expect(doc.referencias[0].texto).toContain('Resolución 2100 de 2025');
    expect(doc.referencias[0].texto).toContain('deroga la Resolución 089 de 2019');
    expect(clavesCitadas(JSON.stringify(PROYECTOS))).not.toContain('res089');
  });

  it('agrupa los números como Vancouver', () => {
    expect(rangos([1, 2, 3, 5])).toBe('1-3,5');
    expect(rangos([2, 1])).toBe('1,2');
    expect(rangos([7])).toBe('7');
  });

  it('la fase sale de las jornadas de su línea', () => {
    const p = PROYECTOS[0];
    const j = (estado, extra = {}) => ({ linea: p.linea, estado, ...extra });
    expect(avanceDelProyecto(p, []).fase).toBe('inicio');
    expect(avanceDelProyecto(p, [{ linea: 'encuentros', estado: 'convocatoria' }]).fase).toBe('inicio');
    expect(avanceDelProyecto(p, [j('preparacion')]).fase).toBe('planeacion');
    expect(avanceDelProyecto(p, [j('preparacion'), j('convocatoria')]).fase).toBe('ejecucion');
    const hecho = avanceDelProyecto(p, [j('realizada', { participantes: 4, beneficiados: 30, horas: '6.0' }), j('cancelada')]);
    expect(hecho).toMatchObject({ fase: 'evaluacion', nombreDeFase: 'Evaluación', participantes: 4, beneficiados: 30, horasVoluntarias: 24 });
  });

  it('los documentos de docs/proyectos/edvanta-en-territorio están al día', () => {
    for (const [archivo, texto] of Object.entries(documentosMarkdown())) {
      expect(readFileSync(join(CARPETA, archivo), 'utf8'), `${archivo}: corre node scripts/generar-proyectos-territorio.mjs`).toBe(texto);
    }
  });

  describe('en la base', () => {
    let t;
    beforeAll(async () => { t = await startTestApp(); });
    afterAll(async () => { await t.close(); });

    it('la jornada piloto de cada proyecto se guarda en preparación y no sale ningún correo', async () => {
      for (const p of PROYECTOS) {
        const f = jornadaPiloto(p);
        const { id } = await crearIniciativa(t.db, null, { ...f, horas: Number(f.horas.replace(',', '.')), cupos: Number(f.cupos), iniciaEl: null });
        const fila = (await t.db.query('SELECT linea, estado, horas, cupos FROM aula_iniciativas WHERE id = $1', [id])).rows[0];
        expect(fila).toMatchObject({ linea: p.linea, estado: 'preparacion', cupos: p.jornada.cupos });
        expect(Number(fila.horas)).toBe(p.jornada.horas);
      }
      const envios = [];
      const r = await correrConvocatorias(t.db, { send: async (m) => { envios.push(m); return 're_1'; } }, {
        modo: 'enviar', now: new Date(new Date().setUTCHours(15, 0, 0, 0)), siteUrl: 'https://edvanta.test', apiUrl: 'https://api.edvanta.test', secreto: 'x',
      });
      expect(envios).toEqual([]);
      expect(r.enviados).toBe(0);
      expect((await t.db.query('SELECT count(*)::int AS n FROM embudo_correos')).rows[0].n).toBe(0);
    });

    it('la lista de interés acepta la línea de reducción de daños', async () => {
      await t.db.query(
        `INSERT INTO aula_iniciativas_interes (correo, linea, origen, evidencia) VALUES ('qf@correo.co', 'reduccion-de-danos', 'aula', '{}'::jsonb)`,
      );
      await expect(t.db.query(
        `INSERT INTO aula_iniciativas_interes (correo, linea, origen, evidencia) VALUES ('qf@correo.co', 'otra-linea', 'aula', '{}'::jsonb)`,
      )).rejects.toThrow();
    });
  });
});
