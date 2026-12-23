/**
 * Curso de Farmacoterapia de la Hipertensión Arterial, Unidad 1. Fundamentos: diagnóstico, riesgo cardiovascular y metas de presión arterial: clases en el formato de
 * diciembre de 2026 (docs/PLANTILLA-CLASE.md).
 */
import introduccion from './introduccion-curso.mjs';
import clasificacion from './clasificacion.mjs';
import medicion from './medicion.mjs';
import riesgo from './riesgo-y-dano.mjs';
import metas from './umbrales-y-metas.mjs';
import caso from './caso-policarpa.mjs';

export const CURSO = 'Curso de Farmacoterapia de la Hipertensión Arterial';
export const MIGRACION = '230_clases_texto_hipertension_arterial_1.sql';
export const CLASES = [introduccion, clasificacion, medicion, riesgo, metas, caso];
