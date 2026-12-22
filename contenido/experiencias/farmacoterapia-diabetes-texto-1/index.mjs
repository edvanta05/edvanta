/**
 * Curso de Farmacoterapia de la Diabetes: clases reescritas en el formato de
 * diciembre de 2026 (citas Vancouver, figuras, ejemplo resuelto y práctica).
 * Reemplazan a las del mismo título en farmacoterapia-diabetes, que quedan
 * como historia de lo ya publicado.
 */
import introduccionOrales from './introduccion-orales.mjs';
import metformina from './metformina.mjs';
import seguridadMetformina from './seguridad-metformina.mjs';
import dpp4 from './dpp4.mjs';
import sulfonilureasPioglitazona from './sulfonilureas-pioglitazona.mjs';
import casoErc from './caso-erc-glibenclamida.mjs';

export const CURSO = 'Curso de Farmacoterapia de la Diabetes';
export const MIGRACION = '207_clases_texto_farmacoterapia_diabetes_1b.sql';
export const CLASES = [introduccionOrales, metformina, seguridadMetformina, dpp4, sulfonilureasPioglitazona, casoErc];
