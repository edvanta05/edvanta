/**
 * Curso de Farmacoterapia de la Diabetes, Anexo: fichas: clases en el formato de
 * diciembre de 2026 (docs/PLANTILLA-CLASE.md). Reemplazan a las del mismo
 * título en los paquetes anteriores, que quedan como historia.
 */
import fichaMetformina from './ficha-metformina.mjs';
import fichaSemaglutida from './ficha-semaglutida.mjs';
import fichaTirzepatida from './ficha-tirzepatida.mjs';
import fichaDapagliflozina from './ficha-dapagliflozina.mjs';
import fichaLiraglutida from './ficha-liraglutida.mjs';

export const CURSO = 'Curso de Farmacoterapia de la Diabetes';
export const MIGRACION = '212_clases_texto_farmacoterapia_diabetes_6.sql';
export const CLASES = [
  fichaMetformina,
  fichaSemaglutida,
  fichaTirzepatida,
  fichaDapagliflozina,
  fichaLiraglutida,
];
