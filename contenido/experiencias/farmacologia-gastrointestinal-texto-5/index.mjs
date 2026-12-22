/**
 * Curso de Farmacología Gastrointestinal, Unidad 5. Hígado y páncreas: clases en el formato de
 * diciembre de 2026 (docs/PLANTILLA-CLASE.md).
 */
import introduccion from './introduccion-higado.mjs';
import cirrosis from './cirrosis-farmacocinetica.mjs';
import childPugh from './ajuste-child-pugh.mjs';
import dili from './dili-indice-r.mjs';
import causalidad from './causalidad-rucam-recam.mjs';
import caso from './caso-amoxicilina-clavulanico-herbal.mjs';
import enzimas from './enzimas-pancreaticas.mjs';

export const CURSO = 'Curso de Farmacología Gastrointestinal';
export const MIGRACION = '217_clases_texto_farmacologia_gastrointestinal_5.sql';
export const CLASES = [introduccion, cirrosis, childPugh, dili, causalidad, caso, enzimas];
