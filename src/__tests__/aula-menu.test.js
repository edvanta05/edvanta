import { describe, expect, it } from 'vitest';
import { ADMIN_NAV } from '../aula/nav';

describe('menú de administración del aula', () => {
  it('cada opción tiene dirección, nombre e ícono', () => {
    const opciones = ADMIN_NAV.flatMap((g) => g.items || [g]);
    expect(opciones.length).toBeGreaterThan(10);
    for (const o of opciones) expect(o.to && o.label && o.icon, o.label).toBeTruthy();
    expect(opciones.map((o) => o.to)).toContain('/aula/admin/empresarial');
  });
});
