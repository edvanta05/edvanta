/**
 * Unidad 3 del Curso de Visita Médica y Comunicación Basada en Evidencia:
 * preparar la visita, preguntar y responder objeciones, y usar materiales de
 * apoyo sin reemplazar la conversación.
 */
import prepararLaVisita from './preparar-la-visita.mjs';
import preguntarYResponder from './preguntar-y-responder-objeciones.mjs';
import materialesDeApoyo from './materiales-de-apoyo.mjs';

export const CURSO = 'Curso de Visita Médica y Comunicación Basada en Evidencia';
export const MIGRACION = '263_clases_texto_marketing_visita_3.sql';

export const CLASES = [
  prepararLaVisita,
  preguntarYResponder,
  materialesDeApoyo,
];
