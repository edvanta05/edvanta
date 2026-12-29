import { describe, expect, it, vi } from 'vitest';
import { partir, unir } from '../aula/ui/tramos';

describe('tramos de un texto con tablas', () => {
  it('separa lo que el editor conserva de lo que aplanaría, y al unir no se pierde nada', () => {
    const html = '<h2>Pasos</h2><ol><li>Uno</li></ol><details><summary>Ver</summary><table><tbody><tr><td>25 %</td></tr></tbody></table></details><p>Fin</p>';
    const t = partir(html);
    expect(t.map((x) => x.fijo)).toEqual([false, true, false]);
    expect(unir(t)).toBe(html);
  });
  it('siempre deja dónde escribir', () => {
    expect(partir('')).toEqual([{ fijo: false, html: '' }]);
    expect(partir('<table><tbody></tbody></table>').map((x) => x.fijo)).toEqual([false, true, false]);
    expect(partir('<h2>A</h2>', { titulos: false })[1].fijo).toBe(true);
    expect(unir(partir('a &lt; b'))).toBe('a &lt; b');
  });
});

describe('el editor de texto del aula', () => {
  it('una consigna con tabla conserva la tabla: queda fija y se escribe alrededor', async () => {
    const { createElement } = await import('react');
    const { render, screen } = await import('@testing-library/react');
    const { RichTextField } = await import('../aula/ui/RichTextField');
    const onChange = vi.fn();
    const tabla = '<table><tbody><tr><td>25 %</td></tr></tbody></table>';
    render(createElement(RichTextField, { label: 'Consigna', value: `<p>Antes</p>${tabla}`, onChange }));
    expect(await screen.findByLabelText('Consigna', {}, { timeout: 8000 })).toBeTruthy();
    expect(await screen.findByLabelText('Consigna, continuación')).toBeTruthy();
    expect(screen.getByRole('table').textContent).toBe('25 %');
    for (const [html] of onChange.mock.calls) expect(html).toContain(tabla);
  }, 15000);
});
