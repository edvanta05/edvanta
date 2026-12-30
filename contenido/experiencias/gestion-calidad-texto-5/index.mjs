/**
 * Curso de Gestión de Calidad Farmacéutica, Unidad 5. Mejora continua, gestión del cambio y cultura de calidad: clases en el formato de
 * diciembre de 2026 (docs/PLANTILLA-CLASE.md).
 */
import introduccion from './introduccion-sistema-vivo.mjs';
import phva from './ciclo-phva.mjs';
import kaizenLean from './kaizen-lean.mjs';
import cambio from './gestion-del-cambio.mjs';
import clasificacion from './clasificacion-de-cambios.mjs';
import cultura from './cultura-de-calidad.mjs';
import hojaDeRuta from './hoja-de-ruta.mjs';
import { LAMINAS } from './laminas.mjs';
import { conProcedimiento } from './procedimientos.mjs';

export const CURSO = 'Curso de Gestión de Calidad Farmacéutica';
export const MIGRACION = '336_calidad_unidad_5_laminas_y_audio.sql';
export const CLASES = [introduccion, phva, kaizenLean, cambio, clasificacion, cultura, hojaDeRuta]
  .map(conProcedimiento)
  .map((c, i) => (LAMINAS[i] ? { ...c, presentaciones: LAMINAS[i] } : c));
