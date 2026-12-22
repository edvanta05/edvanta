/**
 * Curso de Farmacoterapia de la Diabetes: clases reescritas en el formato de
 * diciembre de 2026 (citas Vancouver, figuras, ejemplo resuelto y práctica).
 * Reemplazan a las del mismo título en farmacoterapia-diabetes, que quedan
 * como historia de lo ya publicado.
 */
import metformina from './metformina.mjs';
import seguridadMetformina from './seguridad-metformina.mjs';

export const CURSO = 'Curso de Farmacoterapia de la Diabetes';
export const MIGRACION = '205_clases_texto_farmacoterapia_diabetes_1.sql';
export const CLASES = [metformina, seguridadMetformina];
