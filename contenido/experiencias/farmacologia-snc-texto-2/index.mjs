/**
 * Curso de Farmacología del Sistema Nervioso Central, Unidad 2: clases en el
 * formato de diciembre de 2026 (docs/PLANTILLA-CLASE.md). Reemplazan a las del
 * mismo título en los paquetes anteriores, que quedan como historia.
 */
import introduccionUnidad from './introduccion-unidad-dolor.mjs';
import receptores from './receptores-opioides.mjs';
import farmacocinetica from './farmacocinetica-opioides.mjs';
import antagonistas from './antagonistas-opioides.mjs';
import tolerancia from './tolerancia-rotacion-opioides.mjs';
import controlEspecial from './control-especial-colombia.mjs';
import aine from './aine-y-paracetamol-snc.mjs';
import casoOncologico from './caso-dolor-oncologico.mjs';

export const CURSO = 'Curso de Farmacología del Sistema Nervioso Central';
export const MIGRACION = '344_clases_texto_farmacologia_snc_2.sql';

export const CLASES = [
  introduccionUnidad,
  receptores,
  farmacocinetica,
  antagonistas,
  tolerancia,
  controlEspecial,
  aine,
  casoOncologico,
];
