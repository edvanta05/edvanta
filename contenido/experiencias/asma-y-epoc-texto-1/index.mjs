/**
 * Curso de Farmacoterapia del Asma y la EPOC, Unidad 1. Fundamentos: asma, EPOC, diagnóstico diferencial y contexto colombiano: clases en el formato de
 * diciembre de 2026 (docs/PLANTILLA-CLASE.md).
 */
import introduccion from './introduccion-curso.mjs';
import asma from './asma-definicion.mjs';
import epoc from './epoc-definicion.mjs';
import diferencial from './diferencial.mjs';
import colombia from './contexto-colombiano.mjs';
import caso from './caso-exfumador.mjs';

export const CURSO = 'Curso de Farmacoterapia del Asma y la EPOC';
export const MIGRACION = '224_clases_texto_asma_y_epoc_1.sql';
export const CLASES = [introduccion, asma, epoc, diferencial, colombia, caso];
