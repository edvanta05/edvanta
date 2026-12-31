/**
 * Curso de Farmacología Cardiovascular, Unidad 5. Dislipidemias, seguridad farmacológica e
 * integración: clases en el formato de diciembre de 2026 (docs/PLANTILLA-CLASE.md).
 * Unidad completa: 7 de 7 clases.
 */
import metabolismoYMetas from './metabolismo-y-metas.mjs';
import estatinas from './estatinas.mjs';
import noEstatinicas from './no-estatinicas.mjs';
import miopatiaEInteracciones from './miopatia-e-interacciones.mjs';
import poblacionesEspeciales from './poblaciones-especiales.mjs';
import farmacovigilanciaColombia from './farmacovigilancia-colombia.mjs';
import casoIntegradorSca from './caso-integrador-sca.mjs';

export const CURSO = 'Curso de Farmacología Cardiovascular';
export const MIGRACION = '343_clases_texto_farmacologia_cardiovascular_5.sql';
export const CLASES = [metabolismoYMetas, estatinas, noEstatinicas, miopatiaEInteracciones, poblacionesEspeciales, farmacovigilanciaColombia, casoIntegradorSca];
