/**
 * Curso de Farmacología del Sistema Nervioso Central, Unidad 1: clases en el
 * formato de diciembre de 2026 (docs/PLANTILLA-CLASE.md). Reemplazan a las del
 * mismo título en los paquetes anteriores, que quedan como historia.
 */
import introduccion from './introduccion-curso.mjs';
import neurotransmisores from './neurotransmisores-receptores.mjs';
import barrera from './barrera-hematoencefalica.mjs';
import anestesicosGenerales from './anestesicos-generales.mjs';
import anestesicosLocales from './anestesicos-locales.mjs';
import casoAnestesicos from './caso-toxicidad-anestesicos-locales-hipertermia.mjs';

export const CURSO = 'Curso de Farmacología del Sistema Nervioso Central';
export const MIGRACION = '343_clases_texto_farmacologia_snc_1.sql';

export const CLASES = [
  introduccion,
  neurotransmisores,
  barrera,
  anestesicosGenerales,
  anestesicosLocales,
  casoAnestesicos,
];
