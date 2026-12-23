/**
 * Curso de Farmacoterapia de la Hipertensión Arterial, Unidad 3. Diuréticos, betabloqueadores y otros antihipertensivos: clases en el formato de
 * diciembre de 2026 (docs/PLANTILLA-CLASE.md).
 */
import introduccion from './introduccion-diureticos-betabloqueadores.mjs';
import tiazidas from './tiazidas-y-similares.mjs';
import ahorradores from './ahorradores-y-asa.mjs';
import betabloqueadores from './betabloqueadores.mjs';
import otros from './otros-y-moleculas-nuevas.mjs';
import casoPotasio from './caso-potasio-y-angina.mjs';

export const CURSO = 'Curso de Farmacoterapia de la Hipertensión Arterial';
export const MIGRACION = '232_clases_texto_hipertension_arterial_3.sql';
export const CLASES = [
  introduccion,
  tiazidas,
  ahorradores,
  betabloqueadores,
  otros,
  casoPotasio,
];
