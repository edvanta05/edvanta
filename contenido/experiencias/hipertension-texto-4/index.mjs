/**
 * Curso de Farmacoterapia de la Hipertensión Arterial, Unidad 4. Estrategia terapéutica, HTA resistente y poblaciones especiales: clases en el formato de
 * diciembre de 2026 (docs/PLANTILLA-CLASE.md).
 */
import introduccion from './introduccion-algoritmos.mjs';
import combinada from './combinada-y-dosis-fija.mjs';
import resistente from './hta-resistente.mjs';
import ercDiabetes from './erc-y-diabetes.mjs';
import embarazo from './embarazo-y-lactancia.mjs';
import adultoMayor from './adulto-mayor-y-fragilidad.mjs';
import crisis from './crisis-hipertensivas.mjs';
import caso from './caso-aparentemente-resistente.mjs';

export const CURSO = 'Curso de Farmacoterapia de la Hipertensión Arterial';
export const MIGRACION = '233_clases_texto_hipertension_arterial_4.sql';
export const CLASES = [
  introduccion,
  combinada,
  resistente,
  ercDiabetes,
  embarazo,
  adultoMayor,
  crisis,
  caso,
];
