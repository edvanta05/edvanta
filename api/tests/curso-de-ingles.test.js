/** El curso de inglés A1: completo, en borrador y con su tutora virtual. */
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { startTestApp } from './helpers.js';
import { avatarAsignado, esDeIngles } from '../lib/aula/avatares.js';
import { instrucciones } from '../lib/aula/avatar-ia.js';
import { sanitizeRichText } from '../lib/aula/richtext.js';

const SLUG = 'curso-de-ingles-a1-para-quimicos-farmaceuticos';

describe('curso de inglés A1 para químicos farmacéuticos', () => {
  let t;
  let curso;
  beforeAll(async () => {
    t = await startTestApp();
    [curso] = (await t.db.query("SELECT id, status, certificate_price FROM aula_courses WHERE title = 'Curso de Inglés A1 para Químicos Farmacéuticos'")).rows;
  });
  afterAll(() => t?.close?.());

  it('se siembra en borrador, con 12 unidades y 72 clases con texto', async () => {
    expect(curso.status).toBe('borrador');
    const { rows: [n] } = await t.db.query(
      `SELECT (SELECT count(*)::int FROM aula_modules WHERE course_id = $1) AS unidades,
              (SELECT count(*)::int FROM aula_lessons WHERE course_id = $1) AS clases,
              (SELECT count(DISTINCT b.lesson_id)::int FROM aula_lesson_blocks b JOIN aula_lessons l ON l.id = b.lesson_id WHERE l.course_id = $1 AND b.type = 'texto') AS con_texto`, [curso.id]);
    expect(n).toEqual({ unidades: 12, clases: 72, con_texto: 72 });
  });

  it('el editor del aula no le quita nada al texto y no promete resultados', async () => {
    const { rows } = await t.db.query("SELECT b.data->>'html' AS html FROM aula_lesson_blocks b JOIN aula_lessons l ON l.id = b.lesson_id WHERE l.course_id = $1", [curso.id]);
    const etiquetas = (h) => (h.match(/<[a-z0-9]+/g) || []).length;
    for (const { html } of rows) {
      expect(etiquetas(sanitizeRichText(html))).toBe(etiquetas(html));
      expect(html).not.toMatch(/undefined|garantiz|\[object/i);
    }
  });

  it('su tutora es Olivia y conversa en inglés sin fingir que oye', () => {
    const avatar = avatarAsignado(SLUG);
    expect(avatar.nombre).toBe('Olivia Reed');
    expect(esDeIngles(SLUG)).toBe(true);
    const base = { avatar, curso: 'Inglés', clases: [] };
    expect(instrucciones({ ...base, deIngles: true })).toMatch(/Práctica de inglés[\s\S]*no los oyes/);
    expect(instrucciones(base)).not.toContain('Práctica de inglés');
  });
});
