/**
 * Curso de Farmacología Endocrina, Unidad 5. Hormonas sexuales: clases en el formato de
 * diciembre de 2026 (docs/PLANTILLA-CLASE.md).
 */
import introduccion from './introduccion-estrogenos-progestagenos-androgenos.mjs';
import tipos from './tipos-de-anticoncepcion-hormonal.mjs';
import criterios from './criterios-de-elegibilidad-oms-e-interacciones.mjs';
import casoMigrana from './caso-fumadora-con-migrana-con-aura.mjs';
import menopausia from './terapia-hormonal-de-la-menopausia.mjs';
import testosterona from './testosterona-hipogonadismo-monitorizacion-y-uso-indebido.mjs';

export const CURSO = 'Curso de Farmacología Endocrina';
export const MIGRACION = '259_clases_texto_farmacologia_endocrina_5.sql';
export const CLASES = [introduccion, tipos, criterios, casoMigrana, menopausia, testosterona];
