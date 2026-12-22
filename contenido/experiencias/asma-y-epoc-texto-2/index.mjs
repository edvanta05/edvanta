/**
 * Curso de Farmacoterapia del Asma y la EPOC, Unidad 2. Farmacología de broncodilatadores, corticoides inhalados y otros controladores: clases en el formato de
 * diciembre de 2026 (docs/PLANTILLA-CLASE.md).
 */
import familias from './familias-y-via-inhalada.mjs';
import sabaSama from './saba-y-sama.mjs';
import labaLama from './laba-y-lama.mjs';
import corticoides from './corticoides-inhalados.mjs';
import montelukast from './montelukast-y-otros.mjs';
import caso from './caso-solo-salbutamol.mjs';

export const CURSO = 'Curso de Farmacoterapia del Asma y la EPOC';
export const MIGRACION = '225_clases_texto_asma_y_epoc_2.sql';
export const CLASES = [familias, sabaSama, labaLama, corticoides, montelukast, caso];
