/**
 * Curso de Farmacoterapia del Asma y la EPOC, Unidad 4. Farmacoterapia de la EPOC y manejo de exacerbaciones: clases en el formato de
 * diciembre de 2026 (docs/PLANTILLA-CLASE.md).
 */
import introduccion from './introduccion-epoc.mjs';
import abe from './abe-inicial.mjs';
import seguimiento from './seguimiento-triple.mjs';
import roflumilast from './roflumilast-azitromicina-biologicos.mjs';
import crisisAsma from './exacerbaciones-asma.mjs';
import crisisEpoc from './exacerbaciones-epoc.mjs';
import casoEgreso from './caso-egreso-epoc.mjs';

export const CURSO = 'Curso de Farmacoterapia del Asma y la EPOC';
export const MIGRACION = '227_clases_texto_asma_y_epoc_4.sql';
export const CLASES = [
  introduccion,
  abe,
  seguimiento,
  roflumilast,
  crisisAsma,
  crisisEpoc,
  casoEgreso,
];
