/**
 * Curso de Gestión de Calidad Farmacéutica, Unidad 4. Enfoque por procesos, indicadores y revisión por la dirección: clases en el formato de
 * diciembre de 2026 (docs/PLANTILLA-CLASE.md).
 */
import introduccion from './introduccion-procesos-datos.mjs';
import enfoque from './enfoque-basado-en-procesos.mjs';
import caracterizacion from './mapa-y-caracterizacion.mjs';
import indicadores from './diseno-de-indicadores.mjs';
import metricas from './metricas-de-calidad.mjs';
import revision from './revision-por-la-direccion.mjs';
import caso from './caso-revision-laboratorio.mjs';
import { LAMINAS } from './laminas.mjs';
import { conProcedimiento } from './procedimientos.mjs';

export const CURSO = 'Curso de Gestión de Calidad Farmacéutica';
export const MIGRACION = '334_calidad_unidad_4_laminas_y_audio.sql';
export const CLASES = [introduccion, enfoque, caracterizacion, indicadores, metricas, revision, caso]
  .map(conProcedimiento)
  .map((c, i) => (LAMINAS[i] ? { ...c, presentaciones: LAMINAS[i] } : c));
