/** Plantillas de clase: sembradas una vez, válidas, y lo no reemplazado impide aprobar. */
import { readFileSync } from 'node:fs';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { PLANTILLAS } from '../../scripts/generar-plantillas-studio.mjs';
import { FORMATOS } from '../lib/aula/studio/formatos.js';
import { cleanMigrationSql } from '../lib/sql-text.js';
import { seedUser, startTestApp } from './helpers.js';

let t; let admin;
const ok = (r) => { expect(r.data?.error?.message ?? null, JSON.stringify(r.data?.error)).toBeNull(); return r.data; };
beforeAll(async () => {
  t = await startTestApp();
  await seedUser(t.db, { email: 'admin@t.co', role: 'admin' });
  admin = t.client(); await admin.login('admin@t.co', 'clave-segura-123');
}, 180000);
afterAll(() => t?.close());

describe('plantillas de clase', () => {
  it('hay 16, completas salvo por lo que falta escribir', () => {
    expect(PLANTILLAS).toHaveLength(16);
    for (const p of PLANTILLAS) {
      expect(FORMATOS.clase.leer(p.datos)).toEqual(p.datos);
      const otros = FORMATOS.clase.problemas(p.datos).filter((x) => !x.mensaje.startsWith('Falta escribir'));
      // La matriz de riesgos se deja sin valorar: un número sería inventado.
      expect(otros.every((x) => /Matriz de riesgos|Probabilidad|Impacto/.test(x.mensaje)), `${p.nombre}: ${JSON.stringify(otros)}`).toBe(true);
      // Todo texto es una indicación o un rótulo; ninguno afirma algo del área.
      const titulos = p.datos.bloques[0].data.bloques.filter((b) => b.tipo === 'encabezado').map((b) => b.datos.texto);
      expect(titulos).toEqual(expect.arrayContaining(['Introducción', 'Objetivos', 'Conceptos clave', 'Desarrollo', 'Caso', 'Errores frecuentes', 'Actividad', 'Evaluación', 'Resumen', 'Glosario', 'Material complementario']));
    }
  });
  it('la migración las siembra una sola vez y no pisa lo editado', async () => {
    const n = async () => (await t.db.query("SELECT count(*)::int AS n FROM aula_studio_plantillas WHERE clase = 'plantilla' AND tipo = 'clase'")).rows[0].n;
    expect(await n()).toBe(16);
    await t.db.query("UPDATE aula_studio_plantillas SET descripcion = 'Mía' WHERE nombre = 'Clase de auditoría'");
    const sql = cleanMigrationSql(readFileSync(new URL('../migrations/318_aula_studio_plantillas.sql', import.meta.url), 'utf8'));
    for (const s of sql.split(/;\s*\n\s*(?=INSERT)/)) await t.db.query(s.replace(/;\s*$/, ''));
    expect(await n()).toBe(16);
    expect((await t.db.query("SELECT descripcion FROM aula_studio_plantillas WHERE nombre = 'Clase de auditoría'")).rows[0].descripcion).toBe('Mía');
  });
  it('una clase creada desde la plantilla no se aprueba hasta reemplazar las indicaciones', async () => {
    const curso = ok(await admin.post('/admin/courses', { title: 'Con plantilla', kind: 'edvanta', category: 'x' }));
    const unidad = ok(await admin.post(`/admin/courses/${curso.id}/modules`, { title: 'U' }));
    const plantilla = ok(await admin.get('/studio/plantillas?clase=plantilla&tipo=clase')).plantillas.find((p) => p.nombre === 'Clase de farmacovigilancia');
    const r = ok(await admin.post(`/studio/cursos/${curso.id}/estructura`, { accion: 'crear_clase', unidadId: unidad.id, titulo: 'Notificar', plantillaId: plantilla.id }));
    const c = ok(await admin.get(`/studio/contenidos/${r.contenidoId}`));
    expect(c.titulo).toBe('Notificar');
    expect(c.problemas.filter((p) => p.mensaje.startsWith('Falta escribir')).length).toBeGreaterThan(20);
    const a = await admin.post(`/studio/contenidos/${r.contenidoId}/estado`, { a: 'aprobado' });
    expect(a.data.error).toMatchObject({ code: 'incompleto' });
  });
});
