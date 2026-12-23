/**
 * Curso de Marketing en Droguerías y Farmacias, unidad 4.
 *
 * Tres clases: domicilios y venta en línea, alianzas con laboratorios y
 * cadenas, y el proyecto final con el plan de categoría de una droguería de
 * barrio. La migración se genera con
 * scripts/generar-migracion-experiencias.mjs marketing-droguerias-4.
 */
import domicilios from './domicilios-y-venta-en-linea.mjs';
import alianzas from './alianzas-con-laboratorios-y-cadenas.mjs';
import proyectoFinal from './proyecto-final-plan-de-categoria.mjs';

export const CURSO = 'Curso de Marketing en Droguerías y Farmacias';
export const MIGRACION = '270_clases_texto_marketing_droguerias_4.sql';

export const CLASES = [domicilios, alianzas, proyectoFinal];
