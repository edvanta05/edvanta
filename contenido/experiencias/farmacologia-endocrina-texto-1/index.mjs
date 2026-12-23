/**
 * Curso de Farmacología Endocrina, Unidad 1. Diabetes mellitus: bases terapéuticas e insulinoterapia: clases en el formato de
 * diciembre de 2026 (docs/PLANTILLA-CLASE.md).
 */
import introduccion from './introduccion.mjs';
import fisiopatologia from './fisiopatologia-y-dianas.mjs';
import metas from './metas-y-guias.mjs';
import insulinas from './tipos-de-insulina.mjs';
import esquemas from './esquemas-de-insulina.mjs';
import dispositivos from './dispositivos-y-conservacion.mjs';
import hipoglucemia from './hipoglucemia-por-medicamentos.mjs';
import casoeducacion from './caso-educacion-dm1.mjs';

export const CURSO = 'Curso de Farmacología Endocrina';
export const MIGRACION = '255_clases_texto_farmacologia_endocrina_1.sql';
export const CLASES = [introduccion, fisiopatologia, metas, insulinas, esquemas, dispositivos, hipoglucemia, casoeducacion];
