/**
 * Curso de Farmacoterapia de la Diabetes, Unidad 3: clases en el formato de
 * diciembre de 2026 (docs/PLANTILLA-CLASE.md). Reemplazan a las del mismo
 * título en los paquetes anteriores, que quedan como historia.
 */
import introduccion from './introduccion-cardiorrenal.mjs';
import isglt2 from './isglt2.mjs';
import seguridad from './seguridad-isglt2.mjs';
import liraglutida from './liraglutida.mjs';
import semaglutida from './semaglutida.mjs';
import tirzepatida from './tirzepatida.mjs';
import comoElegir from './como-elegir.mjs';
import casoCardiorrenal from './caso-ic-erc-insulina.mjs';

export const CURSO = 'Curso de Farmacoterapia de la Diabetes';
export const MIGRACION = '209_clases_texto_farmacoterapia_diabetes_3.sql';
export const CLASES = [introduccion, isglt2, seguridad, liraglutida, semaglutida, tirzepatida, comoElegir, casoCardiorrenal];
