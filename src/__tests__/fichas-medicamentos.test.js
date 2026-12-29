import { describe, expect, it } from 'vitest';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { FICHAS, FICHAS_REESCRITAS, META_FICHAS, REVISION_FICHAS, fichaPorSlug, robotsDeFicha } from '../data/medicamentos/fichas.js';
import { FICHAS_AMPLIADAS } from '../data/medicamentos/ampliadas.js';
import { fichaAmpliada, htmlDeFichaAmpliada } from '../lib/medicamentos/fichaAmpliada.js';
import { estaPodada } from '../data/seo/podaPorRendimiento.js';

describe('fichas de medicamentos', () => {
  it('tiene 100 fichas con slug único', () => {
    expect(FICHAS).toHaveLength(100);
    expect(new Set(FICHAS.map((f) => f.slug)).size).toBe(100);
    for (const f of FICHAS) {
      expect(f.slug).toMatch(/^[a-z0-9-]+$/);
      expect(f.nombre.length).toBeGreaterThan(2);
      expect(f.clase.length).toBeGreaterThan(3);
      expect(f.para.length).toBeGreaterThan(15);
      expect(f.cuidados.length).toBeGreaterThanOrEqual(2);
      expect(f.efectos.length).toBeGreaterThanOrEqual(2);
      expect(fichaPorSlug(f.slug)).toBe(f);
    }
    expect(META_FICHAS.titulo.length).toBeLessThanOrEqual(62);
    expect(META_FICHAS.descripcion.length).toBeGreaterThanOrEqual(70);
    expect(META_FICHAS.descripcion.length).toBeLessThanOrEqual(155);
  });

  it('las 100 fichas están revisadas; solo se indexan las reescritas', () => {
    expect(Object.keys(REVISION_FICHAS)).toHaveLength(100);
    // 21-dic-2026: fuera del índice hasta reescribirse (FICHAS_REESCRITAS).
    for (const f of FICHAS) {
      const indexable = FICHAS_REESCRITAS.has(f.slug) && !estaPodada(`/medicamentos/${f.slug}`);
      expect(robotsDeFicha(f.slug)).toBe(indexable ? 'index,follow' : 'noindex,follow');
    }
  });
});

describe('fichas ampliadas', () => {
  const PROSPECTO = /^https:\/\/cima\.aemps\.es\/cima\/dochtml\/p\/\d+\/P_\d+\.html$/;

  it('cada una corresponde a una ficha y trae todas sus secciones, preguntas y fuentes', () => {
    for (const slug of Object.keys(FICHAS_AMPLIADAS)) {
      expect(fichaPorSlug(slug), slug).toBeTruthy();
      const f = fichaAmpliada(slug);
      expect(f.secciones).toHaveLength(10);
      for (const s of f.secciones) expect(Boolean(s.parrafos?.length || s.lista?.length), `${slug}: ${s.titulo}`).toBe(true);
      expect(f.preguntas.length).toBeGreaterThanOrEqual(2);
      expect(f.fuentes[0].url).toMatch(PROSPECTO);
    }
  });

  it('las citas numeradas existen y la imagen lleva archivo, crédito y licencia', () => {
    for (const slug of Object.keys(FICHAS_AMPLIADAS)) {
      const f = fichaAmpliada(slug);
      const citas = [...JSON.stringify([f.secciones, f.preguntas, f.imagen?.pie]).matchAll(/\[(\d+)\]/g)].map((m) => Number(m[1]));
      expect(new Set(citas).size, slug).toBe(f.fuentes.length);
      expect(Math.max(...citas), slug).toBe(f.fuentes.length);
      if (!f.imagen) continue;
      expect(existsSync(path.resolve(__dirname, '../../public', f.imagen.src.slice(1))), slug).toBe(true);
      expect(f.imagen.credito.licencia).toMatch(/^CC (0|BY)/);
      expect(f.imagen.credito.licencia).not.toMatch(/NC|ND/);
    }
  });

  it('no dan dosis y el HTML estático trae el mismo contenido', () => {
    for (const slug of Object.keys(FICHAS_AMPLIADAS)) {
      const f = fichaAmpliada(slug);
      expect(JSON.stringify([f.secciones, f.preguntas]), slug).not.toMatch(/\d\s?(mg|microgramos|µg)\b/);
      const html = htmlDeFichaAmpliada(slug);
      for (const s of f.secciones) expect(html).toContain(`<h2>${s.titulo}</h2>`);
    }
    // Una ficha sin versión ampliada no genera HTML. La cefpodoxima no
    // tiene prospecto en CIMA (ni vigente ni histórico), así que sigue
    // siendo el caso de control.
    expect(FICHAS_AMPLIADAS.cefpodoxima).toBeUndefined();
    expect(htmlDeFichaAmpliada('cefpodoxima')).toBe('');
  });
});
