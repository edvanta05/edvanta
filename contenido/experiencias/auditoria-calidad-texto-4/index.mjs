/**
 * Curso de Auditoría de Calidad Farmacéutica, Unidad 4. Hallazgos, informe y seguimiento: clases en el formato de
 * diciembre de 2026 (docs/PLANTILLA-CLASE.md).
 */
import introduccion from './introduccion-hallazgos.mjs';
import redaccion from './redaccion-hallazgos.mjs';
import clasificacion from './clasificacion-hallazgos.mjs';
import cierre from './reunion-de-cierre.mjs';
import informe from './informe-de-auditoria.mjs';
import seguimiento from './seguimiento-y-cierre.mjs';
import evaluacion from './evaluacion-del-programa.mjs';

export const CURSO = 'Curso de Auditoría de Calidad Farmacéutica';
export const MIGRACION = '244_clases_texto_auditoria_calidad_farmaceutica_4.sql';
export const CLASES = [introduccion, redaccion, clasificacion, cierre, informe, seguimiento, evaluacion];
