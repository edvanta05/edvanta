/**
 * Curso de Farmacoterapia de la Diabetes, Unidad 4: clases en el formato de
 * diciembre de 2026 (docs/PLANTILLA-CLASE.md). Reemplazan a las del mismo
 * título en los paquetes anteriores, que quedan como historia.
 */
import introduccion from './introduccion-insulina.mjs';
import tipos from './tipos-de-insulina.mjs';
import basal from './insulina-basal.mjs';
import tipo1 from './diabetes-tipo-1.mjs';
import tecnica from './tecnica-de-inyeccion.mjs';
import monitoreo from './monitoreo-agp.mjs';
import hipoglucemia from './hipoglucemia.mjs';
import caso from './caso-inicio-insulina.mjs';

export const CURSO = 'Curso de Farmacoterapia de la Diabetes';
export const MIGRACION = '210_clases_texto_farmacoterapia_diabetes_4.sql';
export const CLASES = [introduccion, tipos, basal, tipo1, tecnica, monitoreo, hipoglucemia, caso];
