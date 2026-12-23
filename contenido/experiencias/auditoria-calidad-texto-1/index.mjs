/**
 * Curso de Auditoría de Calidad Farmacéutica, Unidad 1. Fundamentos y marco normativo de la auditoría farmacéutica: clases en el formato de
 * diciembre de 2026 (docs/PLANTILLA-CLASE.md).
 */
import introduccion from './introduccion-auditoria.mjs';
import definiciones from './definiciones-principios.mjs';
import tipos from './tipos-de-auditoria.mjs';
import bpmBpl from './resoluciones-1160-3619.mjs';
import servicio from './servicio-farmaceutico.mjs';
import inspeccion from './inspeccion-invima.mjs';

export const CURSO = 'Curso de Auditoría de Calidad Farmacéutica';
export const MIGRACION = '241_clases_texto_auditoria_calidad_farmaceutica_1.sql';
export const CLASES = [introduccion, definiciones, tipos, bpmBpl, servicio, inspeccion];
