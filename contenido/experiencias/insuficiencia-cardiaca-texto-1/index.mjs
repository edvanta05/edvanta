/**
 * Curso de Farmacoterapia de la Insuficiencia Cardíaca, Unidad 1. Fundamentos: fisiopatología, definición, diagnóstico y clasificación: clases en el formato de
 * diciembre de 2026 (docs/PLANTILLA-CLASE.md).
 */
import introduccion from './introduccion-curso.mjs';
import fisiopatologia from './fisiopatologia.mjs';
import definicionEtapas from './definicion-etapas.mjs';
import clasificacionFevi from './clasificacion-fevi.mjs';
import diagnostico from './diagnostico.mjs';
import casoBarranquilla from './caso-barranquilla.mjs';

export const CURSO = 'Curso de Farmacoterapia de la Insuficiencia Cardíaca';
export const MIGRACION = '218_clases_texto_insuficiencia_cardiaca_1.sql';
export const CLASES = [introduccion, fisiopatologia, definicionEtapas, clasificacionFevi, diagnostico, casoBarranquilla];
