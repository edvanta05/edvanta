/**
 * Curso de Farmacoterapia del Asma y la EPOC, Anexo. Fichas de medicamentos: clases en el formato de
 * diciembre de 2026 (docs/PLANTILLA-CLASE.md).
 */
import salbutamol from './ficha-salbutamol.mjs';
import budesonidaFormoterol from './ficha-budesonida-formoterol.mjs';
import tiotropio from './ficha-tiotropio.mjs';
import montelukast from './ficha-montelukast.mjs';

export const CURSO = 'Curso de Farmacoterapia del Asma y la EPOC';
export const MIGRACION = '229_clases_texto_asma_y_epoc_6.sql';
export const CLASES = [salbutamol, budesonidaFormoterol, tiotropio, montelukast];
