/**
 * Curso de Gestión de Riesgos en la Calidad Farmacéutica, Unidad 3. Herramientas de
 * gestión de riesgos: clases en el formato de diciembre de 2026 (docs/PLANTILLA-CLASE.md).
 */
import panorama from './panorama-herramientas.mjs';
import ishikawa from './ishikawa-y-flujo.mjs';
import pha from './analisis-preliminar-peligros.mjs';
import matrices from './matrices-y-ranking.mjs';
import amef from './amef-paso-a-paso.mjs';
import arbol from './fmeca-y-arbol-de-fallos.mjs';
import haccp from './haccp-farmaceutico.mjs';
import seleccionar from './seleccionar-y-combinar.mjs';

export const CURSO = 'Curso de Gestión de Riesgos en la Calidad Farmacéutica';
export const MIGRACION = '248_clases_texto_gestion_riesgos_calidad_3.sql';
export const CLASES = [panorama, ishikawa, pha, matrices, amef, arbol, haccp, seleccionar];
