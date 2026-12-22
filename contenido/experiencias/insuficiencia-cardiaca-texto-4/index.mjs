/**
 * Curso de Farmacoterapia de la Insuficiencia Cardíaca, Unidad 4. IC descompensada, terapias adicionales e IC con FEVI preservada: clases en el formato de
 * diciembre de 2026 (docs/PLANTILLA-CLASE.md).
 */
import introduccion from './introduccion-unidad.mjs';
import descompensada from './descompensada.mjs';
import transicion from './transicion-al-alta.mjs';
import terapiaAdicional from './terapia-adicional.mjs';
import deficitDeHierro from './deficit-de-hierro.mjs';
import feviPreservada from './fevi-preservada.mjs';
import casoBucaramanga from './caso-bucaramanga.mjs';

export const CURSO = 'Curso de Farmacoterapia de la Insuficiencia Cardíaca';
export const MIGRACION = '221_clases_texto_insuficiencia_cardiaca_4.sql';
export const CLASES = [introduccion, descompensada, transicion, terapiaAdicional, deficitDeHierro, feviPreservada, casoBucaramanga];
