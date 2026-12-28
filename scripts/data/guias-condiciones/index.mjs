/**
 * Guías de condición, en el orden en que se publican.
 * Las consume scripts/generar-guias-condiciones.mjs.
 */
import { ONCOLOGIA } from './oncologia.mjs';
import { CRONICAS } from './cronicas.mjs';
import { RUTAS_CONTIGO } from './rutas.mjs';
import { MAS_RUTAS } from './mas-rutas.mjs';

export const GUIAS_CONDICIONES = [...ONCOLOGIA, ...CRONICAS, ...RUTAS_CONTIGO, ...MAS_RUTAS];
