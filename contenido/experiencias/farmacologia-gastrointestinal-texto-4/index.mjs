/**
 * Curso de Farmacología Gastrointestinal, Unidad 4. Enfermedad inflamatoria intestinal: clases en el formato de
 * diciembre de 2026 (docs/PLANTILLA-CLASE.md).
 */
import introduccion from './introduccion-eii.mjs';
import asa from './aminosalicilatos-corticoides.mjs';
import tiopurinas from './tiopurinas-metotrexato.mjs';
import antitnf from './anti-tnf-biosimilares.mjs';
import vedo from './vedolizumab-ustekinumab.mjs';
import jak from './inhibidores-jak.mjs';
import seguimiento from './seguimiento-vacunas-embarazo.mjs';
import caso from './caso-infliximab-azatioprina.mjs';

export const CURSO = 'Curso de Farmacología Gastrointestinal';
export const MIGRACION = '216_clases_texto_farmacologia_gastrointestinal_4.sql';
export const CLASES = [introduccion, asa, tiopurinas, antitnf, vedo, jak, seguimiento, caso];
