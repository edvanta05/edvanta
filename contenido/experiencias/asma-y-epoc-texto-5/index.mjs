/**
 * Curso de Farmacoterapia del Asma y la EPOC, Unidad 5. Dispositivos, adherencia, prevención y seguimiento farmacoterapéutico: clases en el formato de
 * diciembre de 2026 (docs/PLANTILLA-CLASE.md).
 */
import introduccion from './introduccion-tecnica-adherencia.mjs';
import dispositivos from './dispositivos.mjs';
import tecnicaInhalatoria from './tecnica-inhalatoria.mjs';
import adherencia from './adherencia.mjs';
import vacunacionPrevencion from './vacunacion-prevencion.mjs';
import seguimiento from './seguimiento.mjs';
import farmacovigilancia from './farmacovigilancia.mjs';
import casoIntegrador from './caso-integrador.mjs';

export const CURSO = 'Curso de Farmacoterapia del Asma y la EPOC';
export const MIGRACION = '228_clases_texto_asma_y_epoc_5.sql';
export const CLASES = [
  introduccion,
  dispositivos,
  tecnicaInhalatoria,
  adherencia,
  vacunacionPrevencion,
  seguimiento,
  farmacovigilancia,
  casoIntegrador,
];
