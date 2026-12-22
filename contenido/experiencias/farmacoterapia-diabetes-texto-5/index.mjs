/**
 * Curso de Farmacoterapia de la Diabetes, Unidad 5: clases en el formato de
 * diciembre de 2026 (docs/PLANTILLA-CLASE.md). Reemplazan a las del mismo
 * título en los paquetes anteriores, que quedan como historia.
 */
import introduccionComorbilidades from './introduccion-comorbilidades.mjs';
import corazon from './corazon.mjs';
import rinon from './rinon.mjs';
import obesidad from './obesidad.mjs';
import seguimiento from './seguimiento.mjs';
import farmacovigilancia from './farmacovigilancia.mjs';
import casoIntegrador from './caso-integrador.mjs';

export const CURSO = 'Curso de Farmacoterapia de la Diabetes';
export const MIGRACION = '211_clases_texto_farmacoterapia_diabetes_5.sql';
export const CLASES = [introduccionComorbilidades, corazon, rinon, obesidad, seguimiento, farmacovigilancia, casoIntegrador];
