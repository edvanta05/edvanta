/**
 * Asma y EPOC: clases ya publicadas que se corrigieron después. La 227 ya se
 * aplicó y no se edita; esta migración vuelve a guardar la clase corregida.
 *
 *   · Caso del egreso: el omeprazol se suspende ese día, no con la prednisona
 *     (dos renglones después la cuenta de medicamentos ya lo daba por retirado).
 */
import casoEgreso from '../asma-y-epoc-texto-4/caso-egreso-epoc.mjs';

export const CURSO = 'Curso de Farmacoterapia del Asma y la EPOC';
export const MIGRACION = '251_correccion_caso_egreso_epoc.sql';
export const CLASES = [casoEgreso];
