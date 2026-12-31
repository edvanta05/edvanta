/**
 * El cierre de cada clase: un minicaso que se responde en los comentarios,
 * con saludos e invitaciones que cambian, y el aviso a quien le responden.
 */
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { INVITACIONES, PRIVACIDAD, SALUDOS, TIPOS_DE_CIERRE, frasesDeCierre } from '../lib/aula/cierres.js';
import { seedUser, startTestApp } from './helpers.js';

describe('frases del cierre', () => {
  it('ningún curso repite el saludo ni la invitación en dos clases seguidas', () => {
    for (const tipo of TIPOS_DE_CIERRE) {
      for (let n = 0; n < 45; n += 1) {
        const [a, b] = [frasesDeCierre(tipo, n), frasesDeCierre(tipo, n + 1)];
        expect(a.saludo).not.toBe(b.saludo);
        expect(a.invitacion).not.toBe(b.invitacion);
      }
    }
  });

  it('todas llevan a escribir en los comentarios y a conversar con alguien', () => {
    for (const frase of Object.values(INVITACIONES).flat()) {
      expect(frase).toMatch(/comenta/i);
      expect(frase).toMatch(/compañero|los demás|alguien|otra|otro|entre todos|quien/i);
    }
    expect(SALUDOS[0]).toBe('Antes de finalizar, me gustaría preguntarte');
    expect(new Set(SALUDOS).size).toBe(SALUDOS.length);
  });
});

describe('cierre de la clase', () => {
  let t; let a; let curso; let clases; let ana; let beto;

  beforeAll(async () => {
    t = await startTestApp();
    const admin = await seedUser(t.db, { email: 'admin@edvanta.co', role: 'admin' });
    a = t.client();
    await a.login(admin.email, admin.password);
    curso = (await a.post('/admin/courses', { title: 'Curso de prueba', kind: 'edvanta' })).data.id;
    const modulo = (await a.post(`/admin/courses/${curso}/modules`, { title: 'Unidad 1' })).data.id;
    clases = [];
    for (const title of ['Clase 1', 'Clase 2']) {
      const id = (await a.post(`/admin/modules/${modulo}/lessons`, { title })).data.id;
      await a.post(`/admin/lessons/${id}/blocks`, { type: 'texto', data: { html: '<p>Hola</p>' } });
      clases.push(id);
    }
    expect((await a.post(`/admin/courses/${curso}/publish`, {})).status).toBe(201);
    await t.db.query(
      `INSERT INTO aula_cierres_de_clase (lesson_id, tipo, situacion, pregunta) VALUES ($1, 'responde', 'Don Eliécer trae una caja vieja.', '¿Qué le dirías?')`,
      [clases[0]],
    );
    const persona = async (email) => {
      const u = await seedUser(t.db, { email });
      const c = t.client();
      await c.login(u.email, u.password);
      await a.post('/admin/assignments', { courseIds: [curso], targetType: 'usuario', targetIds: [u.id] });
      return { u, c };
    };
    ana = await persona('ana@ejemplo.com');
    beto = await persona('beto@ejemplo.com');
  });
  afterAll(async () => { await t.close(); });

  const ver = async (p, i) => (await p.c.get(`/opiniones/clase/${curso}/${clases[i]}`)).data;
  const comentar = (p, cuerpo, padreId = null) => p.c.post(`/opiniones/clase/${curso}/${clases[0]}/comentarios`, { cuerpo, padreId });
  const avisos = async (p) => (await t.db.query(`SELECT title, body, link, email_status FROM aula_notifications WHERE user_id = $1 AND type = 'clase_respuesta'`, [p.u.id])).rows;

  it('la clase trae su minicaso, su invitación y la tutora virtual', async () => {
    const { cierre, yaRespondi } = await ver(ana, 0);
    expect(cierre).toMatchObject({ tipo: 'responde', situacion: 'Don Eliécer trae una caja vieja.', pregunta: '¿Qué le dirías?', privacidad: PRIVACIDAD });
    expect(INVITACIONES.responde).toContain(cierre.invitacion);
    expect(cierre.tutora.rol).toBe('Tutora virtual');
    expect(yaRespondi).toBe(false);
  });

  it('una clase sin minicaso propio también cierra con una pregunta de su tema', async () => {
    const { cierre } = await ver(ana, 1);
    expect(cierre.situacion).toContain('«Clase 2»');
    expect(cierre.pregunta).toMatch(/^¿.+\?$/);
  });

  it('avisa en el aula a quien le responden, sin correo, y no a quien se responde solo', async () => {
    const id = (await comentar(ana, 'Le diría que no se asuste.')).data.comentarios[0].id;
    expect((await ver(ana, 0)).yaRespondi).toBe(true);
    await comentar(ana, 'Y agrego algo.', id);
    expect(await avisos(ana)).toHaveLength(0);

    await comentar(beto, 'Yo empezaría por preguntarle.', id);
    const [aviso, ...mas] = await avisos(ana);
    expect(mas).toHaveLength(0);
    expect(aviso).toMatchObject({ title: 'Te respondieron en «Clase 1»', body: 'Yo empezaría por preguntarle.', email_status: 'no_aplica' });
    expect(aviso.link).toMatch(/\/clase\/.+#preguntas$/);
    // Responderle a otra persona no cuenta como haber dejado su propio comentario.
    expect((await ver(beto, 0)).yaRespondi).toBe(false);
  });
});

describe('los minicasos escritos (contenido/cierres)', () => {
  it('cumplen las reglas de escritura y no repiten situación en todo el catálogo', async () => {
    const { leerCierres, revisarCurso } = await import('../../scripts/lib/cierres.mjs');
    const cursos = leerCierres();
    expect(cursos.length).toBeGreaterThanOrEqual(86);
    expect(cursos.flatMap((c) => revisarCurso(c).map((f) => `${c.curso}: ${f}`))).toEqual([]);
    const todas = cursos.flatMap((c) => c.clases.map((x) => x.situacion));
    expect(new Set(todas).size).toBe(todas.length);
  });
});
