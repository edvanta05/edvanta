/**
 * Curso de Farmacoterapia de la Insuficiencia Cardíaca, Anexo. Fichas de medicamentos: clases en el formato de
 * diciembre de 2026 (docs/PLANTILLA-CLASE.md).
 */
import sacubitriloValsartan from './ficha-sacubitrilo-valsartan.mjs';
import dapagliflozina from './ficha-dapagliflozina.mjs';
import espironolactona from './ficha-espironolactona.mjs';
import furosemida from './ficha-furosemida.mjs';
import carvedilol from './ficha-carvedilol.mjs';

export const CURSO = 'Curso de Farmacoterapia de la Insuficiencia Cardíaca';
export const MIGRACION = '223_clases_texto_insuficiencia_cardiaca_6.sql';
export const CLASES = [sacubitriloValsartan, dapagliflozina, espironolactona, furosemida, carvedilol];
