/**
 * Banco de preguntas: las mismas del aula (aula_questions), con su
 * clasificación editorial en aula_studio_preguntas.
 *
 * Editar una pregunta no cambia intentos ni notas: cada intento guarda su
 * copia (tipos-de-pregunta.js). Sí cambia lo que verá quien empiece un
 * intento nuevo; por eso, si está en una evaluación publicada, editarla
 * pide el permiso de publicar.
 */
import { audit } from '../audit.js';
import { ensureQuestionBank } from '../authoring.js';
import { many, one, whereBuilder } from '../db.js';
import { badRequest, conflict, id as idField, notFound, num, oneOf, pageResult, paging, str } from '../http.js';
import { sanitizeRichText } from '../richtext.js';
import { leerNumero, problemasDePregunta, publica, servir, textoPlano, TIPOS_DE_PREGUNTA } from '../tipos-de-pregunta.js';
import { exigir, exigirCurso } from './permisos.js';

export const DIFICULTADES = ['basica', 'media', 'alta'];
export const BLOOM = ['recordar', 'comprender', 'aplicar', 'analizar', 'evaluar', 'crear'];

const obj = (v) => (v && typeof v === 'object' && !Array.isArray(v) ? v : {});
const lista = (v) => (Array.isArray(v) ? v : []);
const cortar = (v, max) => (typeof v === 'string' ? v.trim().slice(0, max) : '');
const contiene = (q) => `%${String(q).slice(0, 120).replace(/[\\%_]/g, '\\$&')}%`;

// Las preguntas del catálogo traen su dificultad y su nivel en `config`.
const DIFICULTAD = `COALESCE(s.dificultad, CASE lower(q.config->>'difficulty') WHEN 'baja' THEN 'basica' WHEN 'básica' THEN 'basica' WHEN 'basica' THEN 'basica' WHEN 'media' THEN 'media' WHEN 'alta' THEN 'alta' END)`;
const NIVEL = `COALESCE(s.bloom, CASE WHEN lower(q.config->>'cognitive_level') IN ('recordar', 'comprender', 'aplicar', 'analizar', 'evaluar', 'crear') THEN lower(q.config->>'cognitive_level') END)`;
const TEMA = `COALESCE(NULLIF(s.tema, ''), q.config->>'outcome')`;
const DESDE = `FROM aula_questions q
  JOIN aula_question_banks b ON b.id = q.bank_id AND b.deleted_at IS NULL
  JOIN aula_courses c ON c.id = b.course_id AND c.deleted_at IS NULL
  LEFT JOIN aula_studio_preguntas s ON s.question_id = q.id`;

export async function listarPreguntas(db, query, studio) {
  const p = paging(query, { defaultSize: 25, maxSize: 100 });
  const w = whereBuilder(['q.deleted_at IS NULL']);
  if (studio.cursos) w.and(`c.id = ANY(${w.param(studio.cursos)}::bigint[])`);
  if (query.q) { const x = w.param(contiene(query.q)); w.and(`(q.prompt_html ILIKE ${x} OR ${TEMA} ILIKE ${x} OR s.competencia ILIKE ${x})`); }
  if (query.tipo) w.and(`q.type = ${w.param(String(query.tipo))}`);
  if (query.curso) w.and(`c.id = ${w.param(Number(query.curso) || 0)}`);
  if (query.escuela) w.and(`c.category = ${w.param(String(query.escuela))}`);
  if (query.dificultad) w.and(`${DIFICULTAD} = ${w.param(String(query.dificultad))}`);
  if (query.bloom) w.and(`${NIVEL} = ${w.param(String(query.bloom))}`);
  if (query.uso === 'sin') w.and('NOT EXISTS (SELECT 1 FROM aula_assessment_questions aq JOIN aula_assessments a ON a.id = aq.assessment_id AND a.deleted_at IS NULL WHERE aq.question_id = q.id)');
  if (query.uso === 'con') w.and('EXISTS (SELECT 1 FROM aula_assessment_questions aq JOIN aula_assessments a ON a.id = aq.assessment_id AND a.deleted_at IS NULL WHERE aq.question_id = q.id)');
  if (query.referencias === 'sin') w.and("COALESCE(cardinality(s.referencias), 0) = 0 AND COALESCE(q.config->>'source', '') = ''");
  const { n } = await one(db, `SELECT count(*)::int AS n ${DESDE} ${w.sql}`, w.params);
  const filas = await many(db, `SELECT q.id, q.type AS tipo, q.prompt_html, q.points AS puntos, q.updated_at AS "actualizadaEn", c.id AS "cursoId", c.title AS curso, c.category AS escuela,
      ${DIFICULTAD} AS dificultad, ${NIVEL} AS bloom, ${TEMA} AS tema, s.competencia, COALESCE(cardinality(s.referencias), 0) AS referencias, q.config->>'source' AS fuente,
      (SELECT count(*)::int FROM aula_assessment_questions aq JOIN aula_assessments a ON a.id = aq.assessment_id AND a.deleted_at IS NULL WHERE aq.question_id = q.id) AS usos
    ${DESDE} ${w.sql} ORDER BY q.updated_at DESC, q.id DESC LIMIT ${w.param(p.size)} OFFSET ${w.param(p.offset)}`, w.params);
  return {
    ...pageResult(filas.map(({ prompt_html: h, puntos, ...f }) => ({ ...f, puntos: Number(puntos), enunciado: textoPlano(h).slice(0, 260) })), n, p),
    tipos: TIPOS_DE_PREGUNTA,
  };
}

async function fila(db, id, studio) {
  const q = await one(db, `SELECT q.*, c.id AS curso_id, c.title AS curso, ${DIFICULTAD} AS dificultad, ${NIVEL} AS bloom, ${TEMA} AS tema, s.competencia, s.referencias ${DESDE} WHERE q.id = $1 AND q.deleted_at IS NULL`, [id]);
  if (!q) throw notFound('No encontramos esa pregunta.');
  exigirCurso(studio, q.curso_id);
  return q;
}
const opcionesDe = (db, id) => many(db, 'SELECT id, text, is_correct AS "isCorrect", feedback, match_text AS "matchText" FROM aula_question_options WHERE question_id = $1 AND deleted_at IS NULL ORDER BY sort_order, id', [id]);
const usosDe = (db, id) => many(db, 'SELECT a.id, a.title AS titulo, a.status AS estado FROM aula_assessment_questions aq JOIN aula_assessments a ON a.id = aq.assessment_id AND a.deleted_at IS NULL WHERE aq.question_id = $1 ORDER BY a.id', [id]);

export async function obtenerPregunta(db, id, studio) {
  const q = await fila(db, id, studio);
  const opciones = await opcionesDe(db, id);
  const { n } = await one(db, "SELECT count(DISTINCT x.attempt_id)::int AS n FROM aula_attempt_answers x JOIN aula_attempts t ON t.id = x.attempt_id AND t.status <> 'en_curso' WHERE x.question_id = $1", [id]);
  const motor = { id: q.id, type: q.type, promptHtml: q.prompt_html, points: Number(q.points), explanation: q.explanation, generalFeedback: q.general_feedback, config: q.config || {}, options: opciones };
  return {
    id: q.id, tipo: q.type, cursoId: q.curso_id, curso: q.curso, enunciadoHtml: q.prompt_html, puntos: Number(q.points), explicacion: q.explanation || '',
    opciones: opciones.map((o) => ({ id: o.id, texto: o.text, correcta: o.isCorrect, retro: o.feedback || '', pareja: o.matchText || '' })),
    config: datosDeConfig(q.type, q.config),
    clasificacion: { dificultad: q.dificultad || '', bloom: q.bloom || '', tema: q.tema || '', competencia: q.competencia || '', referencias: (q.referencias || []).map(Number) },
    fuente: q.config?.source || '', usos: await usosDe(db, id), intentos: n, problemas: problemasDePregunta(motor),
    vista: publica(servir(motor, () => 0.42)), actualizadaEn: q.updated_at,
  };
}

/** De `config`, solo lo que pertenece al tipo. */
function datosDeConfig(tipo, config) {
  const c = obj(config);
  if (tipo === 'numerica') return { valor: c.valor ?? '', tolerancia: c.tolerancia ?? '', unidad: c.unidad || '' };
  if (tipo === 'abierta') return { guia: c.guia || '', minimo: Number(c.minimo) || 0 };
  if (tipo === 'caso_ramificado') return { caso: c.caso || { inicio: null, nodos: [] } };
  return {};
}

const CLAVE = /^[\w-]{1,40}$/;
function leerCaso(v) {
  const nodos = lista(obj(v).nodos);
  if (nodos.length > 40) throw badRequest('Un caso admite como máximo 40 momentos.', { field: 'caso' });
  const vistos = new Set();
  const clave = (x, campo) => {
    if (!CLAVE.test(x || '') || vistos.has(x)) throw badRequest('Hay un momento o una decisión con un identificador repetido. Quítalo y créalo de nuevo.', { field: campo });
    vistos.add(x);
    return x;
  };
  const limpios = nodos.map((n, i) => ({
    id: clave(n?.id, `caso.nodos.${i}`), html: sanitizeRichText(String(n?.html || '').slice(0, 20000)) || '',
    opciones: lista(n?.opciones).slice(0, 8).map((o, j) => ({
      id: clave(o?.id, `caso.nodos.${i}.opciones.${j}`), texto: cortar(o?.texto, 1000), retro: cortar(o?.retro, 2000),
      puntos: num(o?.puntos ?? 0, `caso.nodos.${i}.opciones.${j}.puntos`, 'Los puntos de la decisión', { min: 0, max: 1000 }), siguiente: CLAVE.test(o?.siguiente || '') ? o.siguiente : null,
    })),
  }));
  return { inicio: CLAVE.test(v?.inicio || '') ? v.inicio : limpios[0]?.id || null, nodos: limpios };
}

function leerPregunta(body) {
  const tipo = oneOf(body.tipo, 'tipo', 'El tipo de pregunta', Object.keys(TIPOS_DE_PREGUNTA));
  const c = obj(body.config);
  const conOpciones = ['unica', 'multiple', 'verdadero_falso', 'relacionar', 'ordenar'].includes(tipo);
  const opciones = conOpciones ? lista(body.opciones) : [];
  if (opciones.length > 12) throw badRequest('Una pregunta admite como máximo 12 opciones.', { field: 'opciones' });
  const propio = {};
  if (tipo === 'numerica') Object.assign(propio, { valor: leerNumero(c.valor) ?? '', tolerancia: leerNumero(c.tolerancia) ?? '', unidad: cortar(c.unidad, 40) });
  if (tipo === 'abierta') Object.assign(propio, { guia: cortar(c.guia, 5000), minimo: num(c.minimo || 0, 'config.minimo', 'La extensión mínima', { min: 0, max: 10000 }) });
  if (tipo === 'caso_ramificado') propio.caso = leerCaso(c.caso);
  return {
    tipo, promptHtml: sanitizeRichText(String(body.enunciadoHtml || '').slice(0, 60000)) || '', puntos: num(body.puntos ?? 1, 'puntos', 'Los puntos', { min: 0.01, max: 1000 }),
    explicacion: cortar(body.explicacion, 5000), config: propio,
    opciones: opciones.map((o) => ({
      id: o?.id ? idField(o.id, 'opciones', 'La opción') : null, texto: cortar(o?.texto, 1000), retro: cortar(o?.retro, 2000),
      correcta: ['unica', 'multiple', 'verdadero_falso'].includes(tipo) && o?.correcta === true, pareja: tipo === 'relacionar' ? cortar(o?.pareja, 1000) : '',
    })),
  };
}
const paraMotor = (p) => ({ type: p.tipo, promptHtml: p.promptHtml, points: p.puntos, config: p.config, options: p.opciones.map((o) => ({ text: o.texto, isCorrect: o.correcta, matchText: o.pareja })) });

async function escribirOpciones(tx, id, opciones) {
  const vivas = new Set((await many(tx, 'SELECT id FROM aula_question_options WHERE question_id = $1 AND deleted_at IS NULL', [id])).map((o) => Number(o.id)));
  const quedan = new Set();
  for (const [i, o] of opciones.entries()) {
    if (o.id && !vivas.has(o.id)) throw badRequest('Una de las opciones no pertenece a esta pregunta.', { field: 'opciones' });
    const datos = [o.texto, o.correcta, o.retro || null, o.pareja || null, i];
    if (o.id) { quedan.add(o.id); await tx.query('UPDATE aula_question_options SET text = $2, is_correct = $3, feedback = $4, match_text = $5, sort_order = $6, updated_at = NOW() WHERE id = $1', [o.id, ...datos]); }
    else await tx.query('INSERT INTO aula_question_options (question_id, text, is_correct, feedback, match_text, sort_order) VALUES ($1, $2, $3, $4, $5, $6)', [id, ...datos]);
  }
  const fuera = [...vivas].filter((x) => !quedan.has(x));
  if (fuera.length) await tx.query('UPDATE aula_question_options SET deleted_at = NOW(), updated_at = NOW() WHERE id = ANY($1::bigint[])', [fuera]);
}

async function escribirClasificacion(tx, id, c, now) {
  const dificultad = oneOf(c.dificultad || null, 'clasificacion.dificultad', 'La dificultad', DIFICULTADES, { optional: true });
  const bloom = oneOf(c.bloom || null, 'clasificacion.bloom', 'El nivel de Bloom', BLOOM, { optional: true });
  const pedidas = [...new Set(lista(c.referencias).map(Number).filter((n) => Number.isSafeInteger(n) && n > 0))].slice(0, 50);
  const vivas = pedidas.length ? (await many(tx, 'SELECT id FROM aula_studio_referencias WHERE id = ANY($1::bigint[])', [pedidas])).map((r) => Number(r.id)) : [];
  if (vivas.length !== pedidas.length) throw badRequest('Una de las referencias ya no está en la biblioteca.', { field: 'clasificacion.referencias' });
  await tx.query(`INSERT INTO aula_studio_preguntas (question_id, dificultad, tema, competencia, bloom, referencias, updated_at) VALUES ($1, $2, $3, $4, $5, $6, $7)
    ON CONFLICT (question_id) DO UPDATE SET dificultad = EXCLUDED.dificultad, tema = EXCLUDED.tema, competencia = EXCLUDED.competencia, bloom = EXCLUDED.bloom, referencias = EXCLUDED.referencias, updated_at = EXCLUDED.updated_at`,
  [id, dificultad, cortar(c.tema, 300) || null, cortar(c.competencia, 300) || null, bloom, pedidas, now]);
}

/** Crea una pregunta (`id` nulo) o guarda la que hay. */
export async function guardarPregunta(db, id, body, { studio, actor, ip, now = new Date() }) {
  exigir(studio, 'preguntas.editar');
  const p = leerPregunta(body);
  const destino = await db.tx(async (tx) => {
    let q = null;
    let cursoId;
    if (id) {
      await tx.query('SELECT id FROM aula_questions WHERE id = $1 FOR UPDATE', [id]);
      q = await fila(tx, id, studio);
      cursoId = q.curso_id;
      if (body.actualizadaEn && new Date(body.actualizadaEn).getTime() !== new Date(q.updated_at).getTime()) throw conflict('Alguien más guardó esta pregunta mientras la editabas. Ábrela de nuevo para ver sus cambios.', { code: 'revision_vieja' });
      const publicadas = (await usosDe(tx, id)).filter((u) => u.estado === 'publicado');
      if (publicadas.length) {
        exigir(studio, 'contenido.publicar');
        const [mal] = problemasDePregunta(paraMotor(p));
        if (mal) throw badRequest(`Está en una evaluación publicada y ${mal}. Corrígelo antes de guardar.`, { field: 'pregunta' });
      }
    } else {
      cursoId = idField(body.cursoId, 'cursoId', 'El curso');
      exigirCurso(studio, cursoId);
      if (!(await one(tx, 'SELECT 1 FROM aula_courses WHERE id = $1 AND deleted_at IS NULL', [cursoId]))) throw badRequest('Elige el curso de la pregunta.', { field: 'cursoId' });
    }
    // Lo que el catálogo ya traía en `config` (fuente, dificultad) se conserva.
    const { valor, tolerancia, unidad, guia, minimo, caso, ...ajeno } = obj(q?.config);
    const config = JSON.stringify({ ...ajeno, ...p.config });
    let destinoId = id;
    if (q) {
      await tx.query('UPDATE aula_questions SET type = $2, prompt_html = $3, points = $4, explanation = $5, config = $6::jsonb, updated_at = $7 WHERE id = $1', [id, p.tipo, p.promptHtml, p.puntos, p.explicacion || null, config, now]);
    } else {
      const banco = await ensureQuestionBank(tx, { id: 0, course_id: cursoId }, actor);
      destinoId = (await one(tx, `INSERT INTO aula_questions (bank_id, type, prompt_html, points, explanation, config, created_by, created_at, updated_at) VALUES ($1, $2, $3, $4, $5, $6::jsonb, $7, $8, $8) RETURNING id`, [banco, p.tipo, p.promptHtml, p.puntos, p.explicacion || null, config, actor.id, now])).id;
    }
    await escribirOpciones(tx, destinoId, p.opciones);
    if (body.clasificacion || !q) await escribirClasificacion(tx, destinoId, obj(body.clasificacion), now);
    await audit(tx, { actor, ip, action: 'studio.pregunta', entityType: 'pregunta', entityId: destinoId, courseId: cursoId, summary: `Pregunta ${q ? 'editada' : 'creada'}: «${textoPlano(p.promptHtml).slice(0, 80)}».` });
    return destinoId;
  });
  return obtenerPregunta(db, destino, studio);
}

/** Solo la clasificación: no cambia lo que ve el estudiante. */
export async function clasificarPregunta(db, id, body, { studio, actor, ip, now = new Date() }) {
  exigir(studio, 'preguntas.editar');
  await db.tx(async (tx) => {
    const q = await fila(tx, id, studio);
    await escribirClasificacion(tx, id, obj(body), now);
    await audit(tx, { actor, ip, action: 'studio.pregunta', entityType: 'pregunta', entityId: id, courseId: q.curso_id, summary: 'Clasificación de una pregunta actualizada.' });
  });
  return obtenerPregunta(db, id, studio);
}

export async function duplicarPregunta(db, id, contexto) {
  exigir(contexto.studio, 'preguntas.editar');
  const q = await obtenerPregunta(db, id, contexto.studio);
  // Identificadores nuevos por fuera, los del caso siguen: son internos.
  return guardarPregunta(db, null, { ...q, id: null, opciones: q.opciones.map((o) => ({ ...o, id: null })) }, contexto);
}

export async function archivarPregunta(db, id, { studio, actor, ip, now = new Date() }) {
  exigir(studio, 'preguntas.editar');
  await db.tx(async (tx) => {
    const q = await fila(tx, id, studio);
    const usos = await usosDe(tx, id);
    if (usos.length) throw conflict(`Está en ${usos.length === 1 ? `«${usos[0].titulo}»` : `${usos.length} evaluaciones`}. Quítala de allí antes de archivarla.`, { code: 'pregunta_en_uso' });
    await tx.query('UPDATE aula_questions SET deleted_at = $2, updated_at = $2 WHERE id = $1', [id, now]);
    await audit(tx, { actor, ip, action: 'studio.pregunta', entityType: 'pregunta', entityId: id, courseId: q.curso_id, summary: `Pregunta archivada: «${textoPlano(q.prompt_html).slice(0, 80)}».` });
  });
}
