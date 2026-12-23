/**
 * Curso de Farmacología Endocrina, Unidad 3. Tiroides y glucocorticoides: clases en el formato de
 * diciembre de 2026 (docs/PLANTILLA-CLASE.md).
 */
import introduccion from './introduccion-ejes.mjs';
import levotiroxina from './levotiroxina.mjs';
import antitiroideos from './antitiroideos.mjs';
import casoHipotiroidismo from './caso-hipotiroidismo-descompensado.mjs';
import glucocorticoides from './glucocorticoides.mjs';
import retiroYEstres from './retiro-y-dosis-de-estres.mjs';

export const CURSO = 'Curso de Farmacología Endocrina';
export const MIGRACION = '257_clases_texto_farmacologia_endocrina_3.sql';
export const CLASES = [introduccion, levotiroxina, antitiroideos, casoHipotiroidismo, glucocorticoides, retiroYEstres];
