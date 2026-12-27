/**
 * Curso de Farmacología del Sistema Nervioso Central, Unidad 1. Bases de la neurofarmacología
 * y anestesia: clases en el formato de diciembre de 2026 (docs/PLANTILLA-CLASE.md).
 * Unidad completa: 6 de 6 clases.
 */
import introduccionAlCurso from './introduccion-al-curso.mjs';
import neurotransmisoresYReceptores from './neurotransmisores-y-receptores.mjs';
import barreraHematoencefalica from './barrera-hematoencefalica.mjs';
import anestesicosGenerales from './anestesicos-generales.mjs';
import anestesicosLocales from './anestesicos-locales.mjs';
import casoLastEHipertermia from './caso-last-e-hipertermia.mjs';

export const CURSO = 'Curso de Farmacología del Sistema Nervioso Central';
export const MIGRACION = '282_clases_texto_sistema_nervioso_central_1.sql';
export const CLASES = [introduccionAlCurso, neurotransmisoresYReceptores, barreraHematoencefalica, anestesicosGenerales, anestesicosLocales, casoLastEHipertermia];
