/**
 * Curso de Gestión de Calidad Farmacéutica, Unidad 2. Marco normativo colombiano de la calidad farmacéutica: clases en el formato de
 * diciembre de 2026 (docs/PLANTILLA-CLASE.md).
 */
import introduccion from './introduccion-mapa-regulacion.mjs';
import decreto677 from './decreto-677.mjs';
import cambios from './cambios-ante-invima.mjs';
import resolucion1160 from './resolucion-1160.mjs';
import principiosBpm from './principios-bpm-oms.mjs';
import servicio780 from './servicio-farmaceutico-780.mjs';
import resolucion1403 from './resolucion-1403.mjs';

export const CURSO = 'Curso de Gestión de Calidad Farmacéutica';
export const MIGRACION = '237_clases_texto_gestion_calidad_farmaceutica_2.sql';
export const CLASES = [
  introduccion,
  decreto677,
  cambios,
  resolucion1160,
  principiosBpm,
  servicio780,
  resolucion1403,
];
