/**
 * La tutora virtual de cada curso: /api/aula/avatar (con sesión y matrícula).
 *
 *   GET  /:courseId?clase=812     quién es y con qué preguntas empezar
 *   POST /:courseId/preguntar     { pregunta, claseId?, historial? }
 *
 * Con IA conversa; sin clave, sin cupo o si falla, busca en las clases. La
 * respuesta dice siempre cuál de las dos fue (`modo`). No guarda nada.
 */
import express from 'express';
import { badRequest, id as idField, int, route, str, tooMany } from '../../lib/aula/http.js';
import { courseForParticipant } from '../../lib/aula/learning.js';
import { avatarDelCurso, avatarPublico, esDeIngles, esParaPacientes } from '../../lib/aula/avatares.js';
import { materialDelCurso, responderBuscando, sugerencias } from '../../lib/aula/avatar-contenido.js';
import { conversar } from '../../lib/aula/avatar-ia.js';
import { clienteIa } from '../../lib/cv-ia.js';
import { topePorProceso } from '../../lib/procesos.js';
import { revisarLimite } from '../cv-ia.js';

const PREGUNTAS_POR_HORA = 90;
const IA_POR_HORA = 40;
const SUGERENCIAS_DE_INGLES = ['Explícame la regla de esta clase', 'Dame otros dos ejemplos con las frases de esta clase'];

let dia = { fecha: '', total: 0 };
function quedaCupo() {
  const hoy = new Date().toISOString().slice(0, 10);
  if (dia.fecha !== hoy) dia = { fecha: hoy, total: 0 };
  return dia.total < topePorProceso(parseInt(process.env.AVATAR_IA_TOPE_DIARIO || '600', 10));
}

export function avatarRouter({ clienteDeIa = clienteIa } = {}) {
  const router = express.Router();

  const abrir = async (req) => {
    const courseId = idField(req.params.courseId, 'courseId', 'El curso');
    const data = await courseForParticipant(req.aula.db, req.aula.user, courseId, { now: req.aula.now });
    return {
      data,
      curso: data.snapshot.course.title,
      avatar: avatarDelCurso({ slug: data.courseSlug, courseId }),
      material: materialDelCurso(data),
      paraPacientes: esParaPacientes(data.courseSlug),
      deIngles: esDeIngles(data.courseSlug),
      // El material de una empresa es suyo: no sale hacia la IA.
      conIa: data.snapshot.course.kind === 'edvanta',
    };
  };

  router.get('/:courseId', route(async (req, res) => {
    const c = await abrir(req);
    const claseId = Number(req.query.clase) || Number(c.data.resumeLessonId) || null;
    const modo = c.conIa && clienteDeIa() ? 'ia' : 'busqueda';
    const ideas = sugerencias(c.material, claseId);
    res.json({
      avatar: avatarPublico(c.avatar, c.curso),
      modo,
      paraPacientes: c.paraPacientes,
      deIngles: c.deIngles,
      // Las clases de inglés no traen conceptos ni repaso de donde sacarlas; estas las responde la IA.
      sugerencias: !ideas.length && c.deIngles && modo === 'ia' ? SUGERENCIAS_DE_INGLES : ideas,
    });
  }));

  router.post('/:courseId/preguntar', route(async (req, res) => {
    const pregunta = str(req.body?.pregunta, 'pregunta', 'Tu pregunta', { min: 2, max: 600 });
    const claseId = int(req.body?.claseId, 'claseId', 'La clase', { min: 1, optional: true }) ?? null;
    if (req.body?.historial !== undefined && !Array.isArray(req.body.historial)) throw badRequest('La conversación no es válida.');
    if (revisarLimite(`avatar:${req.aula.user.id}`, PREGUNTAS_POR_HORA)) throw tooMany('Hiciste muchas preguntas seguidas. Espera unos minutos y seguimos.');
    const c = await abrir(req);

    const cliente = c.conIa ? clienteDeIa() : null;
    if (cliente && quedaCupo() && !revisarLimite(`avatar-ia:${req.aula.user.id}`, IA_POR_HORA)) {
      dia.total += 1;
      try {
        const r = await conversar({ ...c, pregunta, claseId, historial: req.body?.historial }, cliente);
        if (r) return res.json({ modo: 'ia', puntos: [], ...r });
      } catch (err) {
        // Sin la pregunta: en los registros no queda lo que alguien escribió.
        console.error(JSON.stringify({ level: 'error', msg: 'avatar-ia', status: err?.status || null, error: err?.name }));
      }
    }
    return res.json({ modo: 'busqueda', ...responderBuscando(c.material, pregunta, claseId) });
  }));

  return router;
}
