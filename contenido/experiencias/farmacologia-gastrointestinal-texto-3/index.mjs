/**
 * Curso de Farmacología Gastrointestinal, Unidad 3. Motilidad digestiva: clases en el formato de
 * diciembre de 2026 (docs/PLANTILLA-CLASE.md).
 */
import introduccion from './introduccion-motilidad.mjs';
import metoclopramida from './metoclopramida.mjs';
import domperidona from './domperidona.mjs';
import nauseas from './nauseas-y-vomitos.mjs';
import laxantes from './laxantes.mjs';
import antidiarreicos from './antidiarreicos.mjs';
import intestinoIrritable from './intestino-irritable.mjs';
import probioticos from './probioticos.mjs';
import casoNauseas from './caso-nauseas-qt.mjs';

export const CURSO = 'Curso de Farmacología Gastrointestinal';
export const MIGRACION = '215_clases_texto_farmacologia_gastrointestinal_3.sql';
export const CLASES = [introduccion, metoclopramida, domperidona, nauseas, laxantes, antidiarreicos, intestinoIrritable, probioticos, casoNauseas];
