// Señales de alarma de las comunidades: con fuentes, y solo las aprobadas.
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { COMUNIDAD_POR_SLUG } from '../data/comunidadesSalud';
import { CURADAS_COMUNIDADES } from '../data/comunidadesCuradas';
import { REVISION_COMUNIDADES } from '../data/revisionClinica';
import { comunidadConCurado } from '../lib/enfermedades/texto';
import { revisarTexto } from '../lib/salud/normasPacientes';

const DIR = 'src/data/comunidadesCuradas';
const slugs = readdirSync(DIR).filter((f) => f.endsWith('.js') && f !== 'index.js').map((f) => f.slice(0, -3));
const cadenas = (v) => (typeof v === 'string' ? [v] : v && typeof v === 'object' ? Object.values(v).flatMap(cadenas) : []);
const cargar = async (s) => (await import(`../data/comunidadesCuradas/${s}.js`)).default;

describe('comunidades con fuentes', () => {
  it('no se publica nada sin la aprobación de Karla', async () => {
    const base = { slug: 'x', noEs: 'antes', herramienta: { titulo: 'T', items: ['a'] } };
    const curada = { alarma: { urgencias: ['u [1]'], hoy: ['h [1]'] }, noEs: 'después', herramienta: { items: ['b [1]'] }, fuentes: [{ texto: 'F', url: 'https://x' }], cambios: ['interno'] };
    expect(comunidadConCurado(base, curada, undefined)).toBe(base);
    const lista = comunidadConCurado(base, curada, { reviewer: 'K', reviewedAt: '2027-01-01' });
    expect(lista).toMatchObject({ noEs: 'después', herramienta: { titulo: 'T', items: ['b'] }, reviewedAt: '2027-01-01' });
    expect(lista.cambios).toBeUndefined();
    for (const s of Object.keys(CURADAS_COMUNIDADES)) expect(REVISION_COMUNIDADES[s]?.reviewedAt, `Falta la revisión de ${s}`).toMatch(/^\d{4}-\d\d-\d\d$/);
    for (const s of Object.keys(REVISION_COMUNIDADES)) expect(CURADAS_COMUNIDADES[s], s).toBeTruthy();
  });
  it.each(slugs.map((s) => [s]))('%s: urgencias, hoy, fuentes y expediente', async (s) => {
    const c = await cargar(s);
    const base = COMUNIDAD_POR_SLUG.get(s);
    expect(base, 'slug desconocido').toBeTruthy();
    expect(c.slug).toBe(s);
    expect(c.alarma.urgencias.length).toBeGreaterThanOrEqual(2);
    expect(c.alarma.hoy.length).toBeGreaterThanOrEqual(2);
    expect(c.fuentes.length).toBeGreaterThanOrEqual(2);
    expect(c.cambios.length).toBeGreaterThan(0);
    const { cambios: _c, fuentes, ...visible } = c;
    const textos = cadenas(visible);
    // Toda señal de alarma lleva su fuente.
    for (const t of [...c.alarma.urgencias, ...c.alarma.hoy]) expect(t).toMatch(/\[\d\]/);
    const citas = new Set(textos.flatMap((t) => [...t.matchAll(/\[(\d{1,2})\]/g)].map((m) => Number(m[1]))));
    expect([...citas].sort((a, b) => a - b)).toEqual(fuentes.map((_, i) => i + 1));
    expect(textos.flatMap((t) => revisarTexto(t, { pendientes: [] })).map((h) => `${h.regla}: ${h.contexto}`)).toEqual([]);
    // La herramienta conserva el tipo y el lugar de la publicada.
    if (c.herramienta) { expect(c.herramienta.tipo ?? base.herramienta.tipo).toBe(base.herramienta.tipo); expect(c.herramienta.antesDe).toBeUndefined(); }
    const exp = `seo/calidad/evidencia/comunidad-${s}.json`;
    expect(existsSync(exp), exp).toBe(true);
    expect(JSON.parse(readFileSync(exp, 'utf8')).modulo).toBe(`${DIR}/${s}.js`);
  });
});
