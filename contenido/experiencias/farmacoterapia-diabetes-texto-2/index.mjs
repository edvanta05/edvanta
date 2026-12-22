/**
 * Curso de Farmacoterapia de la Diabetes, Unidad 1: clases en el formato de
 * diciembre de 2026 (docs/PLANTILLA-CLASE.md). Reemplazan a las del mismo
 * título en los paquetes anteriores, que quedan como historia.
 */
import introduccionCurso from './introduccion-curso.mjs';
import fisiopatologiaClasificacion from './fisiopatologia-clasificacion.mjs';
import diagnosticoTamizaje from './diagnostico-tamizaje.mjs';
import metasIndividualizadas from './metas-individualizadas.mjs';
import algoritmoDm2 from './algoritmo-dm2.mjs';
import casoDm2Albuminuria from './caso-dm2-albuminuria.mjs';

export const CURSO = 'Curso de Farmacoterapia de la Diabetes';
export const MIGRACION = '208_clases_texto_farmacoterapia_diabetes_2.sql';
export const CLASES = [introduccionCurso, fisiopatologiaClasificacion, diagnosticoTamizaje, metasIndividualizadas, algoritmoDm2, casoDm2Albuminuria];
