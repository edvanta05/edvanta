import { describe, expect, it } from 'vitest';
import { articulos } from '../data/articulos';
import { MONOGRAFIAS_FIN_DE_ANO, REVISION_FIN_DE_ANO } from '../data/revisionFinDeAno2026';
import { MONOGRAFIAS } from '../data/vademecum';
import { REVISION_VADEMECUM } from '../data/revisionClinica';
import { entidadRevisor } from '../lib/seo/autoria';

describe('revisión del 31 de diciembre de 2026', () => {
  it('cubre los artículos corregidos con los dos nombres y no cambia la autoría', () => {
    const firmados = articulos.filter((a) => a.segundoRevisor);
    expect(firmados).toHaveLength(1157);
    for (const a of firmados) expect(a.reviewedAt, a.slug).toBe(REVISION_FIN_DE_ANO.reviewedAt);
    expect(entidadRevisor(firmados[0]).map((p) => p.name)).toEqual([REVISION_FIN_DE_ANO.revisor, REVISION_FIN_DE_ANO.segundoRevisor]);
    expect(REVISION_FIN_DE_ANO).not.toHaveProperty('autor');
  });

  it('cubre las 150 monografías corregidas', () => {
    expect(MONOGRAFIAS_FIN_DE_ANO).toHaveLength(150)
    expect(new Set(MONOGRAFIAS_FIN_DE_ANO).size).toBe(150);
    for (const slug of MONOGRAFIAS_FIN_DE_ANO) expect(REVISION_VADEMECUM[slug], slug).toBe(REVISION_FIN_DE_ANO);
  });

  it('la fecha de actualización de esas monografías es la del texto corregido', () => {
    const porSlug = new Map(MONOGRAFIAS.map((m) => [m.slug, m]));
    for (const slug of MONOGRAFIAS_FIN_DE_ANO) expect(porSlug.get(slug).actualizado, slug).toBe('2026-12-31');
  });
});
