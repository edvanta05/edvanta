/**
 * Curso de Marketing en Droguerías y Farmacias, unidad 2: categorías y
 * surtido. Clases escritas con la plantilla vigente (docs/PLANTILLA-CLASE.md).
 */
import gestionPorCategorias from './gestion-por-categorias.mjs';
import surtidoRotacion from './surtido-rotacion-e-inventario.mjs';
import precioPromociones from './precio-promociones-y-valor.mjs';

export const CURSO = 'Curso de Marketing en Droguerías y Farmacias';
export const MIGRACION = '260_clases_texto_marketing_droguerias_2.sql';
export const CLASES = [
  gestionPorCategorias,
  surtidoRotacion,
  precioPromociones,
];
