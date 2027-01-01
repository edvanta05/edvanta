/**
 * Curso de Farmacología del Sistema Nervioso Central, Unidad 2. Dolor: analgésicos opioides y
 * no opioides. Clases en el formato de diciembre de 2026 (docs/PLANTILLA-CLASE.md).
 * Unidad completa: 8 de 8 clases.
 */
import introduccionDolor from './introduccion-dolor.mjs';
import receptoresOpioides from './receptores-opioides.mjs';
import farmacocineticaOpioides from './farmacocinetica-opioides.mjs';
import antagonistasOpioides from './antagonistas-opioides.mjs';
import toleranciaYRotacion from './tolerancia-y-rotacion.mjs';
import controlEspecialColombia from './control-especial-colombia.mjs';
import aineYParacetamol from './aine-y-paracetamol.mjs';
import casoDolorOncologico from './caso-dolor-oncologico.mjs';

export const CURSO = 'Curso de Farmacología del Sistema Nervioso Central';
export const MIGRACION = '348_clases_texto_sistema_nervioso_central_2.sql';
export const CLASES = [introduccionDolor, receptoresOpioides, farmacocineticaOpioides, antagonistasOpioides, toleranciaYRotacion, controlEspecialColombia, aineYParacetamol, casoDolorOncologico];
