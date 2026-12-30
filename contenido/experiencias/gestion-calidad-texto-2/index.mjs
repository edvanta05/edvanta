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
import { LAMINAS } from './laminas.mjs';
import { conProcedimiento } from './procedimientos.mjs';

export const CURSO = 'Curso de Gestión de Calidad Farmacéutica';
export const MIGRACION = '329_calidad_unidad_2_laminas_y_audio.sql';
export const CLASES = [
  introduccion,
  decreto677,
  cambios,
  resolucion1160,
  principiosBpm,
  servicio780,
  resolucion1403,
]
  .map(conProcedimiento)
  .map((c, i) => (LAMINAS[i] ? { ...c, presentaciones: LAMINAS[i] } : c));
