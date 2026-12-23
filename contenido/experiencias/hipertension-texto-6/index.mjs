/**
 * Curso de Farmacoterapia de la Hipertensión Arterial, Anexo. Fichas de medicamentos: clases en el formato de
 * diciembre de 2026 (docs/PLANTILLA-CLASE.md).
 */
import losartan from './ficha-losartan.mjs';
import enalapril from './ficha-enalapril.mjs';
import amlodipino from './ficha-amlodipino.mjs';
import hidroclorotiazida from './ficha-hidroclorotiazida.mjs';

export const CURSO = 'Curso de Farmacoterapia de la Hipertensión Arterial';
export const MIGRACION = '235_clases_texto_hipertension_arterial_6.sql';
export const CLASES = [losartan, enalapril, amlodipino, hidroclorotiazida];
