/**
 * Curso de Auditoría de Calidad Farmacéutica, Unidad 3. Planificación y ejecución de la auditoría: clases en el formato de
 * diciembre de 2026 (docs/PLANTILLA-CLASE.md).
 */
import ciclo from './introduccion-ciclo.mjs';
import plan from './plan-de-auditoria.mjs';
import listas from './listas-de-verificacion.mjs';
import apertura from './reunion-de-apertura.mjs';
import entrevista from './entrevista-y-evidencia.mjs';
import recorrido from './recorrido-y-muestreo.mjs';
import proveedores from './proveedores-y-contrato.mjs';
import remotas from './remotas-e-hibridas.mjs';

export const CURSO = 'Curso de Auditoría de Calidad Farmacéutica';
export const MIGRACION = '243_clases_texto_auditoria_calidad_farmaceutica_3.sql';
export const CLASES = [ciclo, plan, listas, apertura, entrevista, recorrido, proveedores, remotas];
