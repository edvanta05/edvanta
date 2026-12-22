/**
 * Curso de Farmacoterapia de la Insuficiencia Cardíaca, Unidad 3. Implementación segura: titulación, diuréticos, potasio y función renal: clases en el formato de
 * diciembre de 2026 (docs/PLANTILLA-CLASE.md).
 */
import introduccion from './introduccion-implementacion.mjs';
import secuenciacion from './secuenciacion.mjs';
import barreras from './barreras.mjs';
import asa from './diureticos-de-asa.mjs';
import resistencia from './resistencia-diuretica.mjs';
import hiperpotasemia from './hiperpotasemia.mjs';
import renal from './funcion-renal.mjs';
import cali from './caso-cali.mjs';

export const CURSO = 'Curso de Farmacoterapia de la Insuficiencia Cardíaca';
export const MIGRACION = '220_clases_texto_insuficiencia_cardiaca_3.sql';
export const CLASES = [introduccion, secuenciacion, barreras, asa, resistencia, hiperpotasemia, renal, cali];
