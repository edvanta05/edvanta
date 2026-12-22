/**
 * Curso de Farmacoterapia del Asma y la EPOC, Unidad 3. Farmacoterapia del asma: tratamiento escalonado, MART y asma grave: clases en el formato de
 * diciembre de 2026 (docs/PLANTILLA-CLASE.md).
 */
import introduccionMetasCiclo from './introduccion-metas-ciclo.mjs';
import viasUnoYDos from './vias-1-y-2.mjs';
import mart from './mart.mjs';
import ninosSeisAOnce from './ninos-6-a-11.mjs';
import dificilControlOGrave from './dificil-control-o-grave.mjs';
import biologicos from './biologicos.mjs';
import casoPasoCuatro from './caso-paso-4-mart.mjs';

export const CURSO = 'Curso de Farmacoterapia del Asma y la EPOC';
export const MIGRACION = '226_clases_texto_asma_y_epoc_3.sql';
export const CLASES = [
  introduccionMetasCiclo,
  viasUnoYDos,
  mart,
  ninosSeisAOnce,
  dificilControlOGrave,
  biologicos,
  casoPasoCuatro,
];
