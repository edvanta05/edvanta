/**
 * La tutora virtual de cada curso: quién es, qué sabe y qué no debe pasar
 * (que se presente como docente, que regale una unidad de pago, que use una
 * clase bloqueada, que mande datos de la persona a la IA o que un correo la
 * anuncie antes de que exista en el sitio).
 */
import { existsSync } from 'node:fs';
import { afterAll, afterEach, beforeAll, describe, expect, it } from 'vitest';
import {
  AVATARES, avatarDelCurso, avatarPublico, CURSOS_POR_AVATAR, marcarAvataresPublicados, revisarAvataresPublicados, tutoraParaCorreo,
} from '../lib/aula/avatares.js';
import { buscar, materialDelCurso, responderBuscando, sugerencias } from '../lib/aula/avatar-contenido.js';
import { conversar, historialLimpio, instrucciones, leerMarcas } from '../lib/aula/avatar-ia.js';
import { armarCorreo } from '../lib/aula/correos-embudo.js';
import { seedUser, startTestApp } from './helpers.js';

const exp = (n, extra = {}) => ({
  type: 'experiencia', id: `e${n}`, allowDownload: false,
  data: {
    v: 1, gancho: { titulo: `Un turno difícil ${n}`, texto: 'Llega una queja y nadie sabe qué registro buscar.' }, objetivos: ['Reconocer'],
    conceptos: [{ icono: 'Pill', termino: 'Desviación', definicion: 'Incumplimiento de un procedimiento aprobado.' }],
    secciones: [{ titulo: 'Causa raíz', parrafos: ['La causa raíz se investiga con los cinco porqués antes de definir la acción correctiva.'] }],
    caso: { titulo: 'Caso', contexto: 'Un lote', pregunta: '¿Qué haces?', opciones: [{ texto: 'Liberar', correcta: false, retro: 'RESPUESTA SECRETA DEL CASO' }] },
    errores: [], comprueba: [{ pregunta: '¿Cuándo se abre una CAPA?', respuesta: 'Cuando la desviación se repite o es crítica.' }],
    resumen: ['Toda desviación se registra.', 'La CAPA ataca la causa.'], referencias: [], imagenes: [], keywords: [], ...extra,
  },
});
const clase = (id, titulo, blocks) => ({ id, title: titulo, isRequired: true, minSeconds: 0, durationMinutes: 10, completionRule: 'manual', blocks });
const snapshot = { rules: {}, course: { title: 'X' }, modules: [
  { id: 1, title: 'Unidad 1', lessons: [clase(11, 'Desviaciones', [exp(1)]), clase(12, 'Archivo', [{ id: 't', type: 'texto', data: { html: '<p>Los registros se conservan <b>cinco</b> años [1,2].</p>' } }])] },
  { id: 2, title: 'Unidad 2', lessons: [clase(21, 'Auditoría', [exp(2, { secciones: [{ titulo: 'Auditoría', parrafos: ['CONTENIDO DE PAGO sobre el auditor líder.'] }] })])] },
] };

describe('el catálogo de avatares', () => {
  it('cada avatar tiene nombre, cara y voz propios, y ninguno repite curso', () => {
    for (const campo of ['id', 'nombre', 'trato', 'saludo', 'color']) expect(new Set(AVATARES.map((a) => a[campo])).size).toBe(AVATARES.length);
    const cursos = Object.values(CURSOS_POR_AVATAR).flat();
    expect(new Set(cursos).size).toBe(cursos.length);
    expect(Object.keys(CURSOS_POR_AVATAR).sort()).toEqual(AVATARES.map((a) => a.id).sort());
    for (const lista of Object.values(CURSOS_POR_AVATAR)) expect(lista.length).toBeLessThanOrEqual(6);
    for (const { id } of AVATARES) {
      expect(existsSync(`public/img/avatares/${id}.webp`), id).toBe(true);
      expect(existsSync(`public/img/correos/avatares/${id}.jpg`), id).toBe(true);
    }
  });

  it('se presenta como tutora virtual, sin títulos ni experiencia inventada', () => {
    for (const a of AVATARES) {
      const p = avatarPublico(a, 'BPM');
      expect(p.rol).toBe('Tutora virtual');
      expect(p.saludo).toContain('«BPM»');
      expect(p.trato).toBeUndefined();
      expect(`${a.nombre} ${a.trato} ${a.saludo}`).not.toMatch(/\b(dra?\.|ph\.?d|doctora|profesora|docente|qu[ií]mica farmac|m[aá]ster|a[nñ]os de|universidad|egresada)/i);
    }
  });

  it('el color de cada una se lee con texto blanco (AA)', () => {
    const lum = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)).reduce((s, c, i) => s + c * [0.2126, 0.7152, 0.0722][i], 0);
    for (const a of AVATARES) expect(1.05 / (lum(a.color) + 0.05), a.id).toBeGreaterThanOrEqual(4.5);
  });

  it('un curso sin asignar recibe siempre la misma', () => {
    expect(avatarDelCurso({ slug: 'curso-nuevo', courseId: 203 })).toBe(avatarDelCurso({ slug: null, courseId: '203' }));
    expect(avatarDelCurso({ slug: 'curso-de-gestion-de-desviaciones-y-capa', courseId: 1 }).id).toBe('megan-collins');
  });
});

describe('lo que sabe', () => {
  const m = materialDelCurso({ snapshot, lessonStates: { 21: { status: 'bloqueado' } } });
  it('deja fuera las clases bloqueadas y la respuesta del caso', () => {
    expect(m.clases.map((c) => c.id)).toEqual([11, 12]);
    expect(JSON.stringify(m.fragmentos)).not.toMatch(/SECRETA|DE PAGO/);
  });
  it('encuentra sin tildes ni plurales y dice en qué clase está', () => {
    expect(buscar(m.fragmentos, 'que son las desviaciones')[0]).toMatchObject({ claseId: 11, titulo: 'Desviación' });
    const r = responderBuscando(m, '¿Cuántos años se conservan los registros?', 11);
    expect(r.puntos[0]).toBe('Los registros se conservan cinco años.');
    expect(r.clases[0]).toEqual({ id: 12, titulo: 'Archivo' });
  });
  it('si no está en las clases, lo dice y no inventa', () => {
    expect(responderBuscando(m, '¿Cuál es la capital de Francia?', 11)).toMatchObject({ sinRespuesta: true, clases: [] });
  });
  it('propone preguntas de la clase abierta y la resume', () => {
    const s = sugerencias(m, 11);
    expect(s).toEqual(['¿Cuándo se abre una CAPA?', '¿Qué significa «Desviación»?', 'Resúmeme esta clase']);
    expect(responderBuscando(m, s[2], 11).puntos).toEqual(['Toda desviación se registra.', 'La CAPA ataca la causa.']);
    for (const q of s) expect(responderBuscando(m, q, 11).sinRespuesta, q).toBeUndefined();
  });
});

describe('cuando conversa con IA', () => {
  const m = materialDelCurso({ snapshot });
  const pedido = (cliente, extra = {}) => conversar({ avatar: AVATARES[0], curso: 'BPM', material: m, pregunta: '¿Qué es una desviación?', claseId: 11, historial: [], ...extra }, cliente);
  const falso = (respuesta, vistos = []) => ({ vistos, beta: { messages: { create: async (p) => { vistos.push(p); return respuesta; } } } });

  it('no niega ser virtual ni resuelve evaluaciones o tratamientos', () => {
    const t = instrucciones({ avatar: AVATARES[0], curso: 'BPM', clases: m.clases, paraPacientes: true });
    expect(t).toMatch(/hecha con inteligencia artificial/);
    expect(t).toMatch(/Nunca afirmes tener título/);
    expect(t).toMatch(/No resuelvas evaluaciones/);
    expect(t).toMatch(/ni dosis/);
    expect(t).toMatch(/curso es para pacientes/);
  });
  it('manda los fragmentos y convierte las marcas en enlaces a clases reales', async () => {
    const c = falso({ stop_reason: 'end_turn', content: [{ type: 'thinking', thinking: '' }, { type: 'text', text: 'Es un incumplimiento [C11]. Se registra [C12, C999].' }] });
    expect(await pedido(c)).toEqual({ texto: 'Es un incumplimiento. Se registra.', clases: [{ id: 11, titulo: 'Desviaciones' }, { id: 12, titulo: 'Archivo' }] });
    expect(c.vistos[0].messages.at(-1).content).toContain('Incumplimiento de un procedimiento aprobado');
    expect(leerMarcas('Hola [nota] [C5]', [])).toEqual({ texto: 'Hola [nota]', clases: [] });
  });
  it('si el modelo no responde, devuelve null para buscar en las clases', async () => {
    expect(await pedido(falso({ stop_reason: 'refusal', content: [] }))).toBeNull();
    expect(await pedido(null)).toBeNull();
  });
  it('el historial se acota y alterna', () => {
    expect(historialLimpio([{ de: 'tutora', texto: 'Hola' }, { de: 'persona', texto: 'a' }, { de: 'persona', texto: 'b' }, { de: 'tutora', texto: 'c' }, { de: 'persona', texto: 'd' }]))
      .toEqual([{ role: 'user', content: 'a\nb' }, { role: 'assistant', content: 'c' }]);
    expect(historialLimpio('x')).toEqual([]);
  });
});

describe('en los correos', () => {
  const datos = { nombre: 'Ana', curso: 'Curso de Desviaciones y CAPA', cursoUrl: 'https://edvanta.co/aula/curso-de-gestion-de-desviaciones-y-capa', siteUrl: 'https://edvanta.co' };
  afterEach(() => marcarAvataresPublicados(false));
  it('aparece solo cuando su foto ya está en el sitio, y con su rol', () => {
    expect(armarCorreo('recordatorio-curso', datos).html).not.toContain('Megan Collins');
    marcarAvataresPublicados(true);
    const { html } = armarCorreo('recordatorio-curso', datos);
    expect(html).toContain('Megan Collins');
    expect(html).toContain('Tutora virtual de Curso de Desviaciones y CAPA');
    expect(html).toContain('https://edvanta.co/img/correos/avatares/megan-collins.jpg');
    expect(tutoraParaCorreo('https://edvanta.co/aula/curso/12')).toBeNull();
  });
  it('una página HTML con código 200 no cuenta como foto', async () => {
    const con = (tipo) => async () => ({ ok: true, headers: new Headers({ 'content-type': tipo }) });
    expect(await revisarAvataresPublicados('https://edvanta.co', con('text/html'))).toBe(false);
    expect(await revisarAvataresPublicados('https://edvanta.co', async () => { throw new Error('sin red'); })).toBe(false);
    expect(await revisarAvataresPublicados('https://edvanta.co', con('image/jpeg'))).toBe(true);
  });
});

describe('la API', () => {
  let t; let curso; let empresa; const p = {}; let ia = null; const vistos = [];
  beforeAll(async () => {
    t = await startTestApp({ clienteDeIa: () => ia });
    p.ana = await seedUser(t.db, { firstName: 'Anacleta', lastName: 'Zuluaga', email: 'anacleta@prueba.co' });
    p.otro = await seedUser(t.db, {});
    const fila = async (sql, v = []) => (await t.db.query(sql, v)).rows[0].id;
    const crear = async (kind, precio) => {
      const c = await fila("INSERT INTO aula_courses (kind, title, status, author_name, modality, certificate_price, company_id) VALUES ($1, 'Curso de CAPA', 'publicado', 'Edvanta', 'asincronica', $2, $3) RETURNING id", [kind, precio, kind === 'empresa' ? await fila("INSERT INTO aula_companies (name) VALUES ('Laboratorio de prueba') RETURNING id") : null]);
      const mods = []; const ids = {};
      for (const [i, m] of snapshot.modules.entries()) {
        const mid = await fila('INSERT INTO aula_modules (course_id, title, sort_order) VALUES ($1, $2, $3) RETURNING id', [c, m.title, i]);
        const lessons = [];
        for (const [j, l] of m.lessons.entries()) {
          ids[l.id] = await fila('INSERT INTO aula_lessons (course_id, module_id, title, sort_order) VALUES ($1, $2, $3, $4) RETURNING id', [c, mid, l.title, j]);
          lessons.push({ ...l, id: Number(ids[l.id]) });
        }
        mods.push({ ...m, id: Number(mid), lessons });
      }
      const v = await fila("INSERT INTO aula_course_versions (course_id, version_number, change_summary, snapshot) VALUES ($1, 1, 'Prueba', $2) RETURNING id", [c, JSON.stringify({ rules: {}, course: { id: Number(c), title: 'Curso de CAPA' }, modules: mods })]);
      await t.db.query('UPDATE aula_courses SET current_version_id = $2 WHERE id = $1', [c, v]);
      await t.db.query('INSERT INTO aula_enrollments (user_id, course_id, course_version_id) VALUES ($1, $2, $3)', [p.ana.id, c, v]);
      return { id: c, ids };
    };
    curso = await crear('edvanta', 60000);
    empresa = await crear('empresa', null);
    p.c = t.client(); await p.c.login(p.ana.email, p.ana.password);
    p.x = t.client(); await p.x.login(p.otro.email, p.otro.password);
  }, 60000);
  afterAll(() => t?.close());

  it('pide sesión y matrícula', async () => {
    expect((await t.client().get(`/avatar/${curso.id}`)).status).toBe(401);
    expect((await p.x.get(`/avatar/${curso.id}`)).status).toBe(404);
    expect((await p.x.post(`/avatar/${curso.id}/preguntar`, { pregunta: '¿Qué es una CAPA?' })).status).toBe(404);
  });

  it('sin clave de IA se presenta y responde con las clases', async () => {
    const q = await p.c.get(`/avatar/${curso.id}?clase=${curso.ids[11]}`);
    expect(q.data).toMatchObject({ modo: 'busqueda', avatar: { rol: 'Tutora virtual' } });
    expect(q.data.sugerencias).toHaveLength(3);
    const r = await p.c.post(`/avatar/${curso.id}/preguntar`, { pregunta: '¿Qué es una desviación?', claseId: Number(curso.ids[11]) });
    expect(r.data).toMatchObject({ modo: 'busqueda', clases: [{ id: Number(curso.ids[11]) }] });
    expect((await p.c.post(`/avatar/${curso.id}/preguntar`, { pregunta: '' })).status).toBe(400);
  });

  it('no regala la unidad de pago a quien ve la muestra', async () => {
    const r = await p.c.post(`/avatar/${curso.id}/preguntar`, { pregunta: '¿Qué hace el auditor líder?' });
    expect(JSON.stringify(r.data)).not.toContain('CONTENIDO DE PAGO');
  });

  it('con IA conversa sin enviar quién pregunta, y si falla busca', async () => {
    ia = { beta: { messages: { create: async (x) => { vistos.push(x); return { stop_reason: 'end_turn', content: [{ type: 'text', text: `Claro [C${curso.ids[11]}].` }] }; } } } };
    const r = await p.c.post(`/avatar/${curso.id}/preguntar`, { pregunta: '¿Qué es una desviación?' });
    expect(r.data).toMatchObject({ modo: 'ia', texto: 'Claro.', clases: [{ titulo: 'Desviaciones' }] });
    expect(JSON.stringify(vistos)).not.toMatch(/Anacleta|Zuluaga|anacleta@|CONTENIDO DE PAGO|SECRETA/);
    ia = { beta: { messages: { create: async () => { throw new Error('caída'); } } } };
    expect((await p.c.post(`/avatar/${curso.id}/preguntar`, { pregunta: '¿Qué es una desviación?' })).data.modo).toBe('busqueda');
  });

  it('el material de una empresa no va a la IA', async () => {
    let usada = false;
    ia = { beta: { messages: { create: async () => { usada = true; return null; } } } };
    expect((await p.c.post(`/avatar/${empresa.id}/preguntar`, { pregunta: '¿Qué es una desviación?' })).data.modo).toBe('busqueda');
    expect(usada).toBe(false);
    ia = null;
  });
});
