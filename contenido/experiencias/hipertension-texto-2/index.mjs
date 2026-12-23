/**
 * Curso de Farmacoterapia de la Hipertensión Arterial, Unidad 2. Bloqueo del sistema renina-angiotensina y calcioantagonistas: clases en el formato de
 * diciembre de 2026 (docs/PLANTILLA-CLASE.md).
 */
import introduccion from './introduccion-primera-linea-sraa.mjs';
import ieca from './ieca-enalapril.mjs';
import ara2 from './ara2-losartan.mjs';
import impurezas from './sartanes-nitrosaminas-azido.mjs';
import calcio from './calcioantagonistas-amlodipino.mjs';
import caso from './caso-tos-edema-simvastatina.mjs';

export const CURSO = 'Curso de Farmacoterapia de la Hipertensión Arterial';
export const MIGRACION = '231_clases_texto_hipertension_arterial_2.sql';
export const CLASES = [introduccion, ieca, ara2, impurezas, calcio, caso];
