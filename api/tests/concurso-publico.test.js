import { describe, expect, it } from 'vitest';
import { concursoPublico } from '../lib/aula/concurso.js';

const con = (c) => ({ query: async () => ({ rows: c ? [c] : [], rowCount: c ? 1 : 0 }) });
const c = { id: 1, titulo: 'Concurso', premio_cop: 500000, abre_at: new Date('2027-02-01'), cierra_at: new Date('2027-05-01') };

describe('aviso público del concurso', () => {
  it('no revela el premio antes de abrir', async () => {
    expect(await concursoPublico(con({ ...c, estado: 'preparacion', abre_at: null, cierra_at: null }))).toEqual({ estado: 'preparacion', premio: null, cierraEl: null });
    expect(await concursoPublico(con(null))).toMatchObject({ estado: 'preparacion', premio: null });
  });
  it('abierto muestra premio y cierre; vencido pasa a evaluación', async () => {
    expect(await concursoPublico(con({ ...c, estado: 'abierto' }), new Date('2027-03-01'))).toEqual({ estado: 'abierto', premio: 500000, cierraEl: c.cierra_at });
    expect((await concursoPublico(con({ ...c, estado: 'abierto' }), new Date('2027-06-01'))).estado).toBe('evaluacion');
  });
});
