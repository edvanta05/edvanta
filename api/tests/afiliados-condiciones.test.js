import { expect, it } from 'vitest';
import * as api from '../lib/afiliados.js';
import * as web from '../../src/data/edvanta/programaAfiliados.js';

it('las condiciones publicadas son las que aplica el servidor', () => {
  for (const k of ['PORCENTAJE', 'DIAS_ATRIBUCION', 'DIAS_VALIDACION', 'VERSION_CONDICIONES']) expect(web[k], k).toBe(api[k]);
});
