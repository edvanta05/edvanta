/**
 * Curso de Gestión de Calidad Farmacéutica, Unidad 3. Modelos de sistema de gestión de calidad: ICH Q10 e ISO 9001:2026: clases en el formato de
 * diciembre de 2026 (docs/PLANTILLA-CLASE.md).
 */
import introduccion from './introduccion-modelos.mjs';
import modeloQ10 from './modelo-q10.mjs';
import habilitadores from './habilitadores.mjs';
import cuatroElementos from './cuatro-elementos.mjs';
import isoContexto from './iso-contexto.mjs';
import liderazgo from './liderazgo.mjs';
import riesgosOportunidades from './riesgos-oportunidades.mjs';
import comparacion from './comparacion.mjs';
import { LAMINAS } from './laminas.mjs';
import { conProcedimiento } from './procedimientos.mjs';

export const CURSO = 'Curso de Gestión de Calidad Farmacéutica';
export const MIGRACION = '332_calidad_unidad_3_laminas_y_audio.sql';
export const CLASES = [
  introduccion,
  modeloQ10,
  habilitadores,
  cuatroElementos,
  isoContexto,
  liderazgo,
  riesgosOportunidades,
  comparacion,
]
  .map(conProcedimiento)
  .map((c, i) => (LAMINAS[i] ? { ...c, presentaciones: LAMINAS[i] } : c));
