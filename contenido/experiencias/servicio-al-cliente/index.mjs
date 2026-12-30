/**
 * Curso de Servicio al Cliente y Comunicación con el Paciente: las ocho
 * clases, escritas con la plantilla vigente (docs/PLANTILLA-CLASE.md). Todas
 * llevan un procedimiento paso a paso con su evidencia y un caso de estudio
 * que se abre en el gancho y se resuelve en el ejemplo.
 */
import queEs from './que-es-el-servicio.mjs';
import protocolo from './protocolo-de-atencion.mjs';
import comunicacion from './comunicacion-clara.mjs';
import informacion from './informacion-en-el-mostrador.mjs';
import last from './metodo-last.mjs';
import calmar from './desescalamiento.mjs';
import canales from './whatsapp-y-telefono.mjs';
import medir from './medir-la-satisfaccion.mjs';
import { LAMINAS } from './laminas.mjs';

export const CURSO = 'Curso de Servicio al Cliente y Comunicación con el Paciente';
export const MIGRACION = '322_clases_texto_servicio_al_cliente.sql';
export const CLASES = [queEs, protocolo, comunicacion, informacion, last, calmar, canales, medir].map((c, i) => ({ ...c, presentaciones: LAMINAS[i] }));
