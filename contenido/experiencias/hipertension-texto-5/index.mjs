/**
 * Curso de Farmacoterapia de la Hipertensión Arterial, Unidad 5. Adherencia, seguimiento farmacoterapéutico y farmacovigilancia: clases en el formato de
 * diciembre de 2026 (docs/PLANTILLA-CLASE.md).
 */
import introduccion from './introduccion-servicio-farmaceutico.mjs';
import adherencia from './adherencia.mjs';
import educacion from './educacion-automedida-sal-potasio.mjs';
import seguimiento from './seguimiento-e-indicadores.mjs';
import interacciones from './interacciones-aine-potasio-litio.mjs';
import farmacovigilancia from './farmacovigilancia-antihipertensivos.mjs';
import casoIntegrador from './caso-integrador-director-de-banda.mjs';

export const CURSO = 'Curso de Farmacoterapia de la Hipertensión Arterial';
export const MIGRACION = '234_clases_texto_hipertension_arterial_5.sql';
export const CLASES = [introduccion, adherencia, educacion, seguimiento, interacciones, farmacovigilancia, casoIntegrador];
