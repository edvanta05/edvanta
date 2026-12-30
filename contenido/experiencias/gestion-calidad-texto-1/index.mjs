/**
 * Curso de Gestión de Calidad Farmacéutica, Unidad 1. Fundamentos de la gestión de calidad farmacéutica: clases en el formato de
 * diciembre de 2026 (docs/PLANTILLA-CLASE.md).
 */

import introduccion from './introduccion-calidad-sistema.mjs';
import historia from './evolucion-historica.mjs';
import aportes from './deming-juran-crosby.mjs';
import sistemaPropio from './sistema-propio-medicamento.mjs';
import principios from './siete-principios.mjs';
import vocabulario from './vocabulario-sgc.mjs';
import { LAMINAS } from './laminas.mjs';
import { conProcedimiento } from './procedimientos.mjs';

export const CURSO = 'Curso de Gestión de Calidad Farmacéutica';
export const MIGRACION = '325_calidad_unidad_1_procedimientos_y_audio.sql';
export const CLASES = [introduccion, historia, aportes, sistemaPropio, principios, vocabulario]
  .map(conProcedimiento)
  .map((c, i) => (LAMINAS[i] ? { ...c, presentaciones: LAMINAS[i] } : c));
