/**
 * Curso de Auditoría de Calidad Farmacéutica, Unidad 5. Auditoría a servicios farmacéuticos y preparación para visitas del INVIMA: clases en el formato de
 * diciembre de 2026 (docs/PLANTILLA-CLASE.md).
 */
import introduccion from './introduccion-servicio-y-autoridad.mjs';

import hospital from './servicio-hospitalario-ambulatorio.mjs';

import droguerias from './droguerias-minoristas.mjs';

import preparacion from './preparacion-previa.mjs';

import visita from './durante-y-despues-visita.mjs';

import caso from './caso-integrador-simulacro.mjs';

export const CURSO = 'Curso de Auditoría de Calidad Farmacéutica';
export const MIGRACION = '245_clases_texto_auditoria_calidad_farmaceutica_5.sql';
export const CLASES = [
  introduccion,
  hospital,
  droguerias,
  preparacion,
  visita,
  caso,
];
