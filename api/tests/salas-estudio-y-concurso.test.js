import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { PLAN, RUBRICA, sumarMeses } from '../lib/aula/concurso.js';
import { SECCIONES } from '../lib/aula/proyectos.js';
import { seedUser, startTestApp } from './helpers.js';

let t;
let ahora = new Date('2027-01-12T15:00:00Z');
const gente = {};
beforeAll(async () => {
  t = await startTestApp({ now: () => ahora });
  for (const [k, role] of [['ana'], ['beto'], ['cata'], ['dani'], ['jefa', 'admin']]) {
    const u = await seedUser(t.db, { email: `${k}@prueba.co`, firstName: k, lastName: 'Zapata', ...(role && { role }) });
    const c = t.client();
    await c.login(u.email, u.password);
    gente[k] = c;
  }
}, 120_000);
afterAll(() => t.close());
const bien = (r, s = 200) => { expect(r.status, JSON.stringify(r.data)).toBe(s); return r.data; };
const mal = (r, s) => expect(r.status, JSON.stringify(r.data)).toBe(s);

describe('el cuarto de estudio', () => {
  let sala;
  it('trae las trece salas de Edvanta con su clave', async () => {
    const { items } = bien(await gente.ana.get('/salas'));
    expect(items.filter((s) => s.clave)).toHaveLength(13);
    sala = items.find((s) => s.clave === 'farmacovigilancia').id;
  });
  it('solo quien es de la sala guarda avance', async () => {
    mal(await gente.ana.get(`/salas/${sala}/estudio`), 403);
    mal(await gente.ana.put(`/salas/${sala}/avance`, { clave: 'tema:x', hecho: true }), 403);
    bien(await gente.ana.post(`/salas/${sala}/unirme`));
    bien(await gente.beto.post(`/salas/${sala}/unirme`));
  });
  it('marca y desmarca temas y artículos, y cuenta cuántos los leyeron', async () => {
    bien(await gente.ana.put(`/salas/${sala}/avance`, { clave: 'tema:causalidad', hecho: true }));
    bien(await gente.ana.put(`/salas/${sala}/avance`, { clave: 'paper:16689555', hecho: true }));
    const b = bien(await gente.beto.put(`/salas/${sala}/avance`, { clave: 'paper:16689555', hecho: true }));
    expect(b).toMatchObject({ hechos: ['paper:16689555'], leidos: { 'paper:16689555': 2 } });
    const a = bien(await gente.ana.put(`/salas/${sala}/avance`, { clave: 'tema:causalidad', hecho: false }));
    expect(a.hechos).toEqual(['paper:16689555']);
    for (const clave of ['otra:cosa', 'tema:<b>', '']) mal(await gente.ana.put(`/salas/${sala}/avance`, { clave, hecho: true }), 400);
  });
  it('suma minutos y no acepta dos bloques a la vez', async () => {
    bien(await gente.ana.post(`/salas/${sala}/foco`, { minutos: 25 }));
    expect(bien(await gente.ana.post(`/salas/${sala}/foco`, { minutos: 25 })).minutos.mios).toBe(25);
    ahora = new Date(ahora.getTime() + 25 * 60_000);
    bien(await gente.ana.post(`/salas/${sala}/foco`, { minutos: 25 }));
    const r = bien(await gente.beto.post(`/salas/${sala}/foco`, { minutos: 50 }));
    expect(r.minutos).toEqual({ sala: 100, mios: 50, personas: 2 });
    mal(await gente.ana.post(`/salas/${sala}/foco`, { minutos: 600 }), 400);
  });
});

describe('concurso de artículos', () => {
  const inscripcion = { titulo: 'Subregistro de reacciones adversas', pregunta: '¿Por qué no se reporta en droguerías?', aceptaBases: true };
  let mia;
  it('en preparación no promete premio ni recibe equipos', async () => {
    const { concurso, mia: nada } = bien(await gente.ana.get('/concurso'));
    expect(concurso).toMatchObject({ estado: 'preparacion', premio: null, cierraEl: null });
    expect(nada).toBeNull();
    mal(await gente.ana.post('/concurso', inscripcion), 409);
  });
  it('solo la administración lo abre, confirma el premio y corren tres meses', async () => {
    mal(await gente.ana.post('/admin/comunidad/concurso/abrir', { premio: 500000, confirmo: true }), 403);
    mal(await gente.jefa.post('/admin/comunidad/concurso/abrir', { premio: 500000 }), 400);
    const { concurso } = bien(await gente.jefa.post('/admin/comunidad/concurso/abrir', { premio: 500000, confirmo: true }));
    expect(concurso).toMatchObject({ estado: 'abierto', premio: 500000 });
    expect(new Date(concurso.cierraEl)).toEqual(sumarMeses(ahora, 3));
    mal(await gente.jefa.post('/admin/comunidad/concurso/abrir', { premio: 500000, confirmo: true }), 409);
  });
  it('tres meses desde fin de mes no se pasan al siguiente', () => {
    expect(sumarMeses(new Date('2027-01-31T15:00:00Z'), 3).toISOString()).toBe('2027-04-30T15:00:00.000Z');
    expect(sumarMeses(new Date('2026-11-30T15:00:00Z'), 3).toISOString()).toBe('2027-02-28T15:00:00.000Z');
  });
  it('inscribirse crea el proyecto con el plan de doce semanas', async () => {
    mal(await gente.ana.post('/concurso', { ...inscripcion, aceptaBases: false }), 400);
    ({ mia } = bien(await gente.ana.post('/concurso', inscripcion), 201));
    expect(mia).toMatchObject({ lidero: true, equipo: 1, puedoEntregar: false, entregadoEl: null });
    const p = bien(await gente.ana.get(`/proyectos/${mia.proyectoId}`));
    expect(p.tareas.map((x) => x.texto)).toEqual(PLAN);
    expect(p.tareas.at(-1).fecha <= p.cierre).toBe(true);
    expect(p.delConcurso).toBe(true);
    mal(await gente.ana.post('/concurso', inscripcion), 409);
  });
  it('el proyecto no lo ve nadie más', async () => {
    expect(bien(await gente.beto.get('/proyectos')).items.some((p) => p.id === mia.proyectoId)).toBe(false);
    mal(await gente.beto.get(`/proyectos/${mia.proyectoId}`), 404);
    expect(bien(await gente.jefa.get('/admin/comunidad/proyectos')).proyectos.some((p) => p.id === mia.proyectoId)).toBe(false);
  });
  it('se entra al equipo con el código, y solo a uno', async () => {
    mal(await gente.beto.post('/concurso/equipo', { codigo: 'ART-XXXXXX', aceptaBases: true }), 404);
    expect(bien(await gente.beto.post('/concurso/equipo', { codigo: mia.codigo.toLowerCase(), aceptaBases: true }), 201).mia).toMatchObject({ equipo: 2, lidero: false });
    mal(await gente.beto.post('/concurso', inscripcion), 409);
    mal(await gente.jefa.post('/concurso', inscripcion), 403);
  });
  it('no se entrega hasta cumplir todos los requisitos', async () => {
    mal(await gente.ana.post('/concurso/entrega'), 400);
    const base = `/proyectos/${mia.proyectoId}`;
    for (const s of SECCIONES) bien(await gente.ana.put(`${base}/secciones/${s.clave}`, { texto: 'palabra '.repeat(260), estado: 2, version: 0 }));
    for (let i = 0; i < 10; i += 1) bien(await gente.ana.post(`${base}/fuentes`, { titulo: `Fuente ${i}`, doi: `10.1234/prueba.${i}` }), 201);
    bien(await gente.ana.patch(base, { usoIa: 'Usamos IA para corregir ortografía.', sinPacientes: true }));
    for (const k of ['ana', 'beto']) bien(await gente[k].put(`${base}/mi-aporte`, { aportes: [true, true, true, true], acepta: true }));
    const antes = bien(await gente.ana.get('/concurso')).mia;
    expect(antes.requisitos.filter((r) => !r.ok)).toEqual([]);
    mal(await gente.ana.post(`${base}/enviar`), 409);
    mal(await gente.beto.post('/concurso/entrega'), 403);
    expect(bien(await gente.ana.post('/concurso/entrega')).mia.entregadoEl).toBeTruthy();
    mal(await gente.cata.post('/concurso/equipo', { codigo: mia.codigo, aceptaBases: true }), 409);
  });
  it('el jurado califica después del cierre, sin ver nombres, y premia el puntaje más alto', async () => {
    const lista = async () => bien(await gente.jefa.get('/admin/comunidad/concurso')).participaciones;
    let [x] = await lista();
    expect(x).toMatchObject({ codigo: mia.codigo, autores: null, total: null });
    expect(x.entrega.secciones).toHaveLength(6);
    const maximos = Object.fromEntries(RUBRICA.map((r) => [r.clave, r.max]));
    expect(RUBRICA.reduce((n, r) => n + r.max, 0)).toBe(100);
    const ruta = `/admin/comunidad/concurso/${x.id}`;
    mal(await gente.jefa.put(`${ruta}/puntaje`, { puntajes: maximos }), 409);
    // Una inscripción tardía recibe el plan completo antes del cierre.
    ahora = new Date('2027-03-20T15:00:00Z');
    await gente.cata.login('cata@prueba.co', 'clave-segura-123');
    const tarde = bien(await gente.cata.post('/concurso', { ...inscripcion, titulo: 'Otro artículo' }), 201).mia;
    const p = bien(await gente.cata.get(`/proyectos/${tarde.proyectoId}`));
    expect(p.tareas).toHaveLength(12);
    expect(p.tareas.at(-1).fecha <= p.cierre).toBe(true);

    ahora = new Date('2027-04-20T15:00:00Z');
    for (const k of ['ana', 'jefa', 'dani']) await gente[k].login(`${k}@prueba.co`, 'clave-segura-123');
    mal(await gente.ana.post('/concurso/entrega'), 409);
    mal(await gente.dani.post('/concurso', inscripcion), 409);
    mal(await gente.jefa.post(`${ruta}/premiar`), 409);
    mal(await gente.jefa.put(`${ruta}/puntaje`, { puntajes: { ...maximos, pregunta: 21 } }), 400);
    bien(await gente.jefa.put(`${ruta}/puntaje`, { puntajes: maximos, nota: 'Muy bien.' }));
    bien(await gente.jefa.post(`${ruta}/premiar`));
    [x] = await lista();
    expect(x).toMatchObject({ total: 100, ganador: true });
    expect(x.autores).toContain('ana');
    const { concurso } = bien(await gente.ana.get('/concurso'));
    expect(concurso.estado).toBe('premiado');
    expect(concurso.ganador.autores).toBe('ana Zapata, beto Zapata');
    expect(JSON.stringify(concurso.ganador)).not.toContain('@');
    mal(await gente.jefa.post(`${ruta}/premiar`), 409);
  });
});
