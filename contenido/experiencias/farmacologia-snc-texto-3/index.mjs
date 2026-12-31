/**
 * Curso de Farmacología del Sistema Nervioso Central, Unidad 3: clases en el
 * formato de diciembre de 2026 (docs/PLANTILLA-CLASE.md). Reemplazan a las del
 * mismo título en los paquetes anteriores, que quedan como historia.
 */
import introduccion from './introduccion-unidad-epilepsia.mjs';
import mecanismos from './mecanismos-antiepilepticos.mjs';
import clasicos from './clasicos-y-niveles.mjs';
import nuevos from './nuevos-antiepilepticos.mjs';
import induccion from './induccion-inhibicion.mjs';
import valproatoHla from './valproato-y-hla.mjs';
import caso from './caso-mujer-valproato-carbamazepina.mjs';

export const CURSO = 'Curso de Farmacología del Sistema Nervioso Central';
export const MIGRACION = '345_clases_texto_farmacologia_snc_3.sql';

export const CLASES = [introduccion, mecanismos, clasicos, nuevos, induccion, valproatoHla, caso];
