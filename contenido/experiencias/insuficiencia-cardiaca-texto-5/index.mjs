/**
 * Curso de Farmacoterapia de la Insuficiencia Cardíaca, Unidad 5. Seguridad, seguimiento farmacoterapéutico y educación del paciente con IC: clases en el formato de
 * diciembre de 2026 (docs/PLANTILLA-CLASE.md).
 */
import introduccion from './introduccion-seguridad.mjs';
import farmacosQueEmpeoran from './farmacos-que-empeoran.mjs';
import interacciones from './interacciones-invima.mjs';
import seguimiento from './seguimiento.mjs';
import educacion from './educacion-autocuidado.mjs';
import casoBogota from './caso-bogota.mjs';

export const CURSO = 'Curso de Farmacoterapia de la Insuficiencia Cardíaca';
export const MIGRACION = '222_clases_texto_insuficiencia_cardiaca_5.sql';
export const CLASES = [introduccion, farmacosQueEmpeoran, interacciones, seguimiento, educacion, casoBogota];
