/**
 * Curso de Farmacología Cardiovascular, Unidad 4. Fármacos antiarrítmicos: clases en el
 * formato de diciembre de 2026 (docs/PLANTILLA-CLASE.md). Unidad completa: 6 de 6 clases.
 */
import electrofisiologia from './electrofisiologia.mjs';
import clasesAntiarritmicos from './clases-antiarritmicos.mjs';
import proarritmiaQt from './proarritmia-qt.mjs';
import amiodarona from './amiodarona.mjs';
import interaccionesAmiodarona from './interacciones-amiodarona.mjs';
import casoAmiodaronaFa from './caso-amiodarona-fa.mjs';

export const CURSO = 'Curso de Farmacología Cardiovascular';
export const MIGRACION = '277_clases_texto_farmacologia_cardiovascular_4.sql';
export const CLASES = [electrofisiologia, clasesAntiarritmicos, proarritmiaQt, amiodarona, interaccionesAmiodarona, casoAmiodaronaFa];
