/** Banco de preguntas de Studio: tipos, evaluación armada desde el banco, calificación, revisión y notas que no cambian. */
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { calificar, completa, leerNumero, leerRespuesta, mejorCamino, problemasDePregunta, publica, servir } from '../lib/aula/tipos-de-pregunta.js';
import { seedUser, startTestApp } from './helpers.js';

const opciones = (...t) => t.map((x, i) => ({ id: i + 1, text: x, isCorrect: i === 0 }));
const caso = {
  inicio: 'n1', nodos: [
    { id: 'n1', html: '<p>Llega una paciente</p>', opciones: [{ id: 'a', texto: 'Verificar', puntos: 2, retro: 'Bien', siguiente: 'n2' }, { id: 'b', texto: 'Entregar', puntos: 0, retro: 'Riesgo', siguiente: 'n3' }] },
    { id: 'n2', html: '<p>Hay interacción</p>', opciones: [{ id: 'c', texto: 'Llamar', puntos: 3, retro: 'Bien', siguiente: 'n3' }, { id: 'd', texto: 'Ignorar', puntos: 0, retro: 'Mal', siguiente: 'n3' }] },
    { id: 'n3', html: '<p>Desenlace</p>', opciones: [] },
  ],
};

describe('motor de tipos', () => {
  it('lee números escritos en español', () => {
    expect([leerNumero('12,5'), leerNumero('1.234,5'), leerNumero('1234.5'), leerNumero('-3'), leerNumero('abc'), leerNumero('')]).toEqual([12.5, 1234.5, 1234.5, -3, null, null]);
  });
  it('múltiple: suma aciertos, resta lo elegido de más y no baja de cero', () => {
    const q = servir({ id: 1, type: 'multiple', points: 10, promptHtml: 'x', options: [{ id: 1, text: 'a', isCorrect: true }, { id: 2, text: 'b', isCorrect: true }, { id: 3, text: 'c' }, { id: 4, text: 'd' }] });
    const p = (ids) => calificar(q, { optionIds: ids }).pointsAwarded;
    expect([p([1, 2]), p([1]), p([1, 3]), p([3, 4]), p([1, 2, 3, 4])]).toEqual([10, 5, 0, 0, 0]);
  });
  it('relacionar y ordenar: salen desordenados y sin clave a la vista', () => {
    const r = servir({ id: 1, type: 'relacionar', points: 9, promptHtml: 'x', options: [{ id: 1, text: 'A', matchText: 'uno' }, { id: 2, text: 'B', matchText: 'dos' }, { id: 3, text: 'C', matchText: 'tres' }] }, () => 0.999);
    expect(r.parejas.map((p) => p.text)).not.toEqual(['uno', 'dos', 'tres']);
    expect(JSON.stringify(publica(r))).not.toContain('clave');
    expect(calificar(r, { pares: r.clave }).isCorrect).toBe(true);
    expect(calificar(r, { pares: { ...r.clave, 1: r.clave['2'] } })).toMatchObject({ isCorrect: false, pointsAwarded: 6 });
    const o = servir({ id: 2, type: 'ordenar', points: 4, promptHtml: 'x', options: opciones('a', 'b', 'c', 'd') }, () => 0.999);
    expect(publica(o).options.map((x) => x.id)).not.toEqual([1, 2, 3, 4]);
    expect(calificar(o, { orden: [1, 2, 4, 3] }).pointsAwarded).toBe(2);
  });
  it('numérica con tolerancia', () => {
    const q = servir({ id: 1, type: 'numerica', points: 1, promptHtml: 'x', config: { valor: 0.3, tolerancia: 0.05, unidad: 'mg' } });
    expect(['0,3', '0,35', '0,36'].map((v) => calificar(q, { valor: v }).pointsAwarded)).toEqual([1, 1, 0]);
    expect(() => leerRespuesta(q, { response: { valor: '3 mg' } })).toThrow(/número/);
    expect(publica(q)).not.toHaveProperty('clave');
  });
  it('caso ramificado: puntúa el recorrido, no se puede saltar ni inventar', () => {
    const q = servir({ id: 1, type: 'caso_ramificado', points: 10, promptHtml: 'x', config: { caso } });
    expect(mejorCamino(caso)).toBe(5);
    expect(calificar(q, { camino: ['a', 'c'] }).pointsAwarded).toBe(10);
    expect(calificar(q, { camino: ['a', 'd'] }).pointsAwarded).toBe(4);
    expect(completa(q, { camino: ['a'] })).toBe(false);
    expect(completa(q, { camino: ['b'] })).toBe(true);
    expect(() => leerRespuesta(q, { response: { camino: ['c'] } })).toThrow(/recorrido/);
    expect(JSON.stringify(publica(q))).not.toMatch(/puntos|retro/);
  });
  it('dice qué impide publicar', () => {
    const base = { promptHtml: '<p>x</p>', points: 1, options: [] };
    expect(problemasDePregunta({ ...base, type: 'numerica', config: {} })).toEqual(['no tiene el valor correcto']);
    expect(problemasDePregunta({ ...base, type: 'caso_ramificado', config: { caso } })).toEqual([]);
    const ciclo = structuredClone(caso); ciclo.nodos[1].opciones[1].siguiente = 'n1';
    expect(problemasDePregunta({ ...base, type: 'caso_ramificado', config: { caso: ciclo } }).join()).toMatch(/no terminaría/);
  });
});

let t; let admin; let editora; let limitada; let alumna; let curso; let ajeno; let unidad; let quiz; let ids; let inscripcion;
const P = '/studio/preguntas';
const ok = (r, s = null) => { expect(r.data?.error?.message ?? null, JSON.stringify(r.data?.error)).toBeNull(); if (s) expect(r.status).toBe(s); return r.data; };

beforeAll(async () => {
  t = await startTestApp();
  await seedUser(t.db, { email: 'admin@t.co', role: 'admin' });
  for (const e of ['editora', 'limitada', 'alumna']) await seedUser(t.db, { email: `${e}@t.co` });
  [admin, editora, limitada, alumna] = await Promise.all(['admin', 'editora', 'limitada', 'alumna'].map(async (e) => { const c = t.client(); c.user = await c.login(`${e}@t.co`, 'clave-segura-123'); return c; }));
  curso = ok(await admin.post('/admin/courses', { title: 'Farmacovigilancia', kind: 'edvanta', category: 'Calidad' }), 201);
  ajeno = ok(await admin.post('/admin/courses', { title: 'Curso ajeno', kind: 'edvanta', category: 'Otra' }), 201);
  unidad = ok(await admin.post(`/admin/courses/${curso.id}/modules`, { title: 'Unidad 1' }), 201);
  const l = ok(await admin.post(`/admin/modules/${unidad.id}/lessons`, { title: 'Clase' }), 201);
  ok(await admin.post(`/admin/lessons/${l.id}/blocks`, { type: 'texto', data: { html: '<p>x</p>' } }), 201);
  ok(await admin.post(`/admin/courses/${curso.id}/publish`, { changeSummary: 'Primera' }), 201);
  ok(await admin.put('/studio/permisos', { email: 'editora@t.co', roles: ['editor'] }));
  ok(await admin.put('/studio/permisos', { email: 'limitada@t.co', roles: ['editor'], cursos: [curso.id] }));
  const v = (await t.db.query('SELECT current_version_id AS v FROM aula_courses WHERE id = $1', [curso.id])).rows[0].v;
  inscripcion = (await t.db.query('INSERT INTO aula_enrollments (user_id, course_id, course_version_id, first_access_at) VALUES ($1, $2, $3, NOW()) RETURNING id', [alumna.user.id, curso.id, v])).rows[0].id;
}, 180000);
afterAll(() => t?.close());

const nuevas = () => [
  { tipo: 'unica', enunciadoHtml: '<p>Única <script>x</script></p>', opciones: [{ texto: 'Sí', correcta: true, retro: 'Eso es' }, { texto: 'No' }] },
  { tipo: 'verdadero_falso', enunciadoHtml: '<p>VF</p>', opciones: [{ texto: 'Verdadero' }, { texto: 'Falso', correcta: true }] },
  { tipo: 'multiple', enunciadoHtml: '<p>Múltiple</p>', opciones: [{ texto: 'a', correcta: true }, { texto: 'b', correcta: true }, { texto: 'c' }] },
  { tipo: 'relacionar', enunciadoHtml: '<p>Relaciona</p>', opciones: [{ texto: 'A', pareja: 'uno' }, { texto: 'B', pareja: 'dos' }] },
  { tipo: 'ordenar', enunciadoHtml: '<p>Ordena</p>', opciones: [{ texto: 'primero' }, { texto: 'segundo' }, { texto: 'tercero' }] },
  { tipo: 'numerica', enunciadoHtml: '<p>Dosis</p>', config: { valor: '12,5', tolerancia: '0,5', unidad: 'mg' } },
  { tipo: 'abierta', enunciadoHtml: '<p>Explica</p>', config: { guia: 'Debe nombrar la causalidad.' } },
  { tipo: 'caso_ramificado', enunciadoHtml: '<p>Caso</p>', config: { caso } },
];

describe('banco de preguntas', () => {
  it('guarda los ocho tipos, limpia el HTML y clasifica', async () => {
    ids = [];
    for (const q of nuevas()) {
      const r = ok(await editora.post(P, { ...q, cursoId: curso.id, puntos: 10, clasificacion: { dificultad: 'media', bloom: 'aplicar', tema: 'Señales' } }), 201);
      expect(r.problemas).toEqual([]);
      ids.push(r.id);
    }
    const l = ok(await editora.get(`${P}?curso=${curso.id}&dificultad=media&bloom=aplicar`));
    expect(l.total).toBe(8);
    expect(ok(await editora.get(`${P}?tipo=numerica`)).items[0]).toMatchObject({ id: ids[5], enunciado: 'Dosis', usos: 0 });
    expect(ok(await editora.get(`${P}/${ids[0]}`)).enunciadoHtml).not.toContain('script');
  });
  it('rechaza una referencia que no existe y respeta el alcance por curso', async () => {
    expect((await editora.put(`${P}/${ids[0]}/clasificacion`, { referencias: [999] })).status).toBe(400);
    const deOtro = ok(await editora.post(P, { ...nuevas()[0], cursoId: ajeno.id, puntos: 1 }), 201);
    expect((await limitada.get(`${P}/${deOtro.id}`)).status).toBe(403);
    expect((await limitada.post(P, { ...nuevas()[0], cursoId: ajeno.id })).status).toBe(403);
    expect((await limitada.post(`${P}/evaluaciones`, { titulo: 'x', cursoId: ajeno.id })).status).toBe(403);
    expect(ok(await limitada.get(P)).total).toBe(8);
    expect((await alumna.get(P)).status).toBe(403);
  });
  it('dos personas a la vez: la segunda recibe un aviso', async () => {
    const a = ok(await editora.get(`${P}/${ids[0]}`));
    ok(await editora.put(`${P}/${ids[0]}`, a));
    expect((await limitada.put(`${P}/${ids[0]}`, a)).data.error.code).toBe('revision_vieja');
  });
});

describe('evaluación armada desde el banco', () => {
  it('se arma, se ordena y solo la publica quien puede', async () => {
    quiz = ok(await editora.post(`${P}/evaluaciones`, { titulo: 'Evaluación 1', cursoId: curso.id, unidadId: unidad.id, intentos: 3, notaMinima: 60, peso: 0 }), 201);
    quiz = ok(await editora.put(`${P}/evaluaciones/${quiz.id}`, { preguntas: ids.map((id, i) => ({ id, puntos: i === 0 ? 20 : 10 })) }));
    expect(quiz.preguntas.map((q) => [q.id, q.puntos])).toEqual(ids.map((id, i) => [id, i === 0 ? 20 : 10]));
    expect((await editora.post(`${P}/evaluaciones/${quiz.id}/publicar`)).status).toBe(403);
    ok(await admin.post(`${P}/evaluaciones/${quiz.id}/publicar`));
    // Publicada: quien no publica ya no la cambia, ni a sus preguntas.
    expect((await editora.put(`${P}/evaluaciones/${quiz.id}`, { titulo: 'Otra' })).status).toBe(403);
    expect((await editora.put(`${P}/${ids[0]}`, ok(await editora.get(`${P}/${ids[0]}`)))).status).toBe(403);
    expect((await admin.put(`${P}/evaluaciones/${quiz.id}`, { preguntas: [] })).status).toBe(400);
    expect((await editora.del(`${P}/${ids[0]}`)).data.error.code).toBe('pregunta_en_uso');
  });

  const E = () => `/me/courses/${curso.id}/assessments/${quiz.id}`;
  const responder = (attempt, bien = true) => attempt.questions.map((q) => {
    const o = (t) => q.options.find((x) => x.text === t)?.id;
    if (q.type === 'unica') return { questionId: q.id, optionId: o(bien ? 'Sí' : 'No') };
    if (q.type === 'verdadero_falso') return { questionId: q.id, optionId: o('Falso') };
    if (q.type === 'multiple') return { questionId: q.id, response: { optionIds: [o('a'), o('b')] } };
    if (q.type === 'relacionar') { const p = (t) => q.parejas.find((x) => x.text === t).id; return { questionId: q.id, response: { pares: { [o('A')]: p('uno'), [o('B')]: p('dos') } } }; }
    if (q.type === 'ordenar') return { questionId: q.id, response: { orden: [o('primero'), o('segundo'), o('tercero')] } };
    if (q.type === 'numerica') return { questionId: q.id, response: { valor: '12,9' } };
    if (q.type === 'abierta') return { questionId: q.id, response: { texto: 'La relación causal…' } };
    return { questionId: q.id, response: { camino: ['a', 'd'] } };
  });
  let intento;

  it('quien estudia la responde; la abierta espera a una persona', async () => {
    const { attempt } = ok(await alumna.post(`${E()}/attempts`, {}), 201);
    intento = attempt.id;
    expect(JSON.stringify(attempt)).not.toMatch(/clave|isCorrect|correctOptionId|"guia"|"retro"|causalidad/);
    const todas = responder(attempt);
    expect((await alumna.post(`${E()}/attempt/submit`, { answers: todas.slice(0, 7) })).data.error.missingQuestionIds).toEqual([ids[7]]);
    ok(await alumna.put(`${E()}/attempt`, { answers: todas.slice(0, 4) }));
    const abierto = ok(await alumna.get(E())).openAttempt;
    expect(abierto.answers[String(ids[2])].optionIds).toHaveLength(2);
    const r = ok(await alumna.post(`${E()}/attempt/submit`, { answers: todas }));
    expect(r.attempt).toMatchObject({ status: 'pendiente_revision', scorePct: null, passed: null });
    expect(r.feedback.find((f) => f.questionId === ids[6])).toMatchObject({ needsReview: true, pointsAwarded: null });
    expect(r.feedback.find((f) => f.questionId === ids[7])).toMatchObject({ pointsAwarded: 4, isCorrect: false });
    expect(r.feedback.find((f) => f.questionId === ids[7]).solution.pasos.map((x) => x.retro)).toEqual(['Bien', 'Mal']);
    // Enviarlo otra vez no crea ni cambia nada.
    expect(ok(await alumna.post(`${E()}/attempt/submit`, { answers: todas }))).toMatchObject({ alreadySubmitted: true, attempt: { status: 'pendiente_revision' } });
  });
  it('la docencia la califica y la nota aparece', async () => {
    const A = '/admin/authoring';
    expect((await editora.get(`${A}/courses/${curso.id}/attempts/pending`)).status).toBe(403);
    const cola = ok(await admin.get(`${A}/courses/${curso.id}/attempts/pending`));
    expect(cola.items).toMatchObject([{ id: intento, pending: 1 }]);
    const rev = ok(await admin.get(`${A}/attempts/${intento}/review`));
    expect(rev.questions).toMatchObject([{ id: ids[6], guide: 'Debe nombrar la causalidad.', text: 'La relación causal…', maxPoints: 10 }]);
    expect((await admin.post(`${A}/attempts/${intento}/review`, { answers: [{ questionId: ids[6], points: 11 }] })).status).toBe(400);
    // 20+10+10+10+10+10+4 = 74, más 7 de la abierta: 81 de 90.
    expect(ok(await admin.post(`${A}/attempts/${intento}/review`, { answers: [{ questionId: ids[6], points: 7, feedback: 'Falta el plazo.' }] }))).toMatchObject({ status: 'calificado', scorePct: 90, passed: true });
    expect((await admin.post(`${A}/attempts/${intento}/review`, { answers: [{ questionId: ids[6], points: 1 }] })).status).toBe(409);
    const visto = ok(await alumna.get(`${E()}/attempts/${intento}`));
    expect(visto.attempt).toMatchObject({ scorePct: 90, passed: true });
    expect(visto.feedback.find((f) => f.questionId === ids[6])).toMatchObject({ pointsAwarded: 7, reviewerFeedback: 'Falta el plazo.' });
  });
  it('editar una pregunta usada no cambia el intento ni la nota; el intento nuevo ya la ve', async () => {
    const antes = (await t.db.query('SELECT score, score_pct, passed, served::text FROM aula_attempts WHERE id = $1', [intento])).rows[0];
    const vista = ok(await alumna.get(`${E()}/attempts/${intento}`));
    const q = ok(await admin.get(`${P}/${ids[0]}`));
    expect(q.intentos).toBe(1);
    // La correcta pasa a ser la otra, y cambia el texto.
    ok(await admin.put(`${P}/${ids[0]}`, { ...q, enunciadoHtml: '<p>Única corregida</p>', opciones: q.opciones.map((o) => ({ ...o, correcta: !o.correcta })) }));
    expect((await t.db.query('SELECT score, score_pct, passed, served::text FROM aula_attempts WHERE id = $1', [intento])).rows[0]).toEqual(antes);
    expect(ok(await alumna.get(`${E()}/attempts/${intento}`))).toEqual(vista);
    const { attempt } = ok(await alumna.post(`${E()}/attempts`, {}), 201);
    expect(attempt.questions[0].promptHtml).toContain('corregida');
    // Y si se edita con el intento abierto, se califica lo que se sirvió.
    const q2 = ok(await admin.get(`${P}/${ids[1]}`));
    ok(await admin.put(`${P}/${ids[1]}`, { ...q2, opciones: q2.opciones.map((o) => ({ ...o, correcta: !o.correcta })) }));
    const r = ok(await alumna.post(`${E()}/attempt/submit`, { answers: responder(attempt) }));
    expect(r.feedback.find((f) => f.questionId === ids[1]).isCorrect).toBe(true);
    expect(r.feedback.find((f) => f.questionId === ids[0]).isCorrect).toBe(false);
  });
  it('un intento de antes (sin tipo en su copia) se sigue leyendo igual', async () => {
    await t.db.query("UPDATE aula_attempts SET served = jsonb_set(served, '{questions}', (SELECT jsonb_agg(x - 'type') FROM jsonb_array_elements(served->'questions') x WHERE x->>'type' = 'unica')) WHERE id = $1", [intento]);
    const r = ok(await alumna.get(`${E()}/attempts/${intento}`));
    expect(r.feedback).toHaveLength(1);
    expect(r.feedback[0]).toMatchObject({ isCorrect: true, pointsAwarded: 20 });
  });
  it('el editor del aula no estropea los tipos nuevos ni los borra del banco', async () => {
    const d = ok(await admin.get(`/admin/authoring/quizzes/${quiz.id}`));
    ok(await admin.patch(`/admin/authoring/quizzes/${quiz.id}`, { questions: d.questions.filter((q) => q.id !== ids[2]) }));
    const q = ok(await admin.get(`${P}/${ids[3]}`));
    expect(q.tipo).toBe('relacionar');
    expect(q.opciones.map((o) => o.pareja)).toEqual(['uno', 'dos']);
    expect(ok(await admin.get(`${P}/${ids[2]}`)).usos).toEqual([]);
    const copia = ok(await admin.post(`${P}/evaluaciones/${quiz.id}/duplicar`));
    expect(ok(await admin.get(`${P}/evaluaciones/${copia.id}`)).preguntas.map((x) => x.tipo)).toEqual(['unica', 'verdadero_falso', 'relacionar', 'ordenar', 'numerica', 'abierta', 'caso_ramificado']);
  });
  it('una pregunta sin uso se duplica y se archiva', async () => {
    const c = ok(await editora.post(`${P}/${ids[7]}/duplicar`), 201);
    expect(c.config.caso.nodos).toHaveLength(3);
    ok(await editora.del(`${P}/${c.id}`));
    expect((await editora.get(`${P}/${c.id}`)).status).toBe(404);
  });
});

describe('actividad con rúbrica', () => {
  it('se crea, exige pesos que sumen 100 y se publica con permiso', async () => {
    const base = { titulo: 'Análisis de un reporte', cursoId: curso.id, unidadId: unidad.id, consignaHtml: '<p>Analiza</p>', casoHtml: '<p>Caso</p>', producto: 'Informe', texto: true, enlace: false, archivo: true, obligatoria: true, peso: 0 };
    const criterios = [{ nombre: 'Rigor', peso: 60, niveles: [0, 1, 2, 3, 4].map((n) => ({ nivel: n, nombre: `N${n}`, descripcion: 'x' })) }, { nombre: 'Claridad', peso: 40, niveles: [0, 1, 2, 3, 4].map((n) => ({ nivel: n, nombre: `N${n}`, descripcion: 'x' })) }];
    expect((await editora.post(`${P}/actividades`, { ...base, rubrica: { escala: '0-4', criterios: criterios.slice(0, 1) } })).status).toBe(400);
    const a = ok(await editora.post(`${P}/actividades`, { ...base, rubrica: { escala: '0-4', criterios } }), 201);
    expect(a.rubrica.criterios.map((c) => c.peso)).toEqual([60, 40]);
    expect((await editora.post(`${P}/actividades/${a.id}/publicar`)).status).toBe(403);
    ok(await admin.post(`${P}/actividades/${a.id}/publicar`));
    expect(ok(await limitada.get(`${P}/evaluaciones?clase=actividad`)).items).toMatchObject([{ id: a.id, estado: 'publicado', criterios: 2 }]);
  });
});
