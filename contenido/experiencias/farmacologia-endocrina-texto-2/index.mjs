/**
 * Curso de Farmacología Endocrina, Unidad 2. Antidiabéticos no insulínicos y farmacoterapia de la obesidad: clases en el formato de
 * diciembre de 2026 (docs/PLANTILLA-CLASE.md).
 */
import introduccion from './introduccion-control-a-organos.mjs';
import metformina from './metformina.mjs';
import sulfonilureas from './sulfonilureas-y-pioglitazona.mjs';
import dpp4 from './inhibidores-dpp4.mjs';
import glp1 from './glp1-y-tirzepatida.mjs';
import sglt2 from './inhibidores-sglt2.mjs';
import algoritmo from './algoritmo-por-comorbilidades.mjs';
import obesidad from './farmacoterapia-obesidad.mjs';
import caso from './caso-renal-e-insuficiencia-cardiaca.mjs';

export const CURSO = 'Curso de Farmacología Endocrina';
export const MIGRACION = '256_clases_texto_farmacologia_endocrina_2.sql';
export const CLASES = [
  introduccion,
  metformina,
  sulfonilureas,
  dpp4,
  glp1,
  sglt2,
  algoritmo,
  obesidad,
  caso,
];
