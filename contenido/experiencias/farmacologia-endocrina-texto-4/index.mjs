/**
 * Curso de Farmacología Endocrina, Unidad 4. Metabolismo óseo e hipófisis: clases en el formato de
 * diciembre de 2026 (docs/PLANTILLA-CLASE.md).
 */
import introduccion from './introduccion-hueso-e-hipofisis.mjs';
import calcio from './calcio-vitamina-d-y-bisfosfonatos.mjs';
import inyectables from './denosumab-teriparatida-y-romosozumab.mjs';
import caso from './caso-osteoporosis-por-glucocorticoides.mjs';
import somatropina from './somatropina-indicaciones-y-seguimiento.mjs';
import desmopresina from './desmopresina-y-riesgo-de-hiponatremia.mjs';

export const CURSO = 'Curso de Farmacología Endocrina';
export const MIGRACION = '258_clases_texto_farmacologia_endocrina_4.sql';
export const CLASES = [introduccion, calcio, inyectables, caso, somatropina, desmopresina];
