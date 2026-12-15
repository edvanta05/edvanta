// Portadas finales de guías y kits, y fotos de comunidades (15-dic-2026).
// Todo lo que los datos nombran debe existir en public/ y pesar poco.
import { existsSync, statSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { GUIAS_VENTA } from '../data/guiasVenta.js';
import { ebooks } from '../data/fst.js';
import { products } from '../data/products.js';
import { COMUNIDADES } from '../data/comunidadesSalud.js';
import { CLAVES_CON_PORTADA, GUIA_DE_EBOOK_FST, esPortadaFinal, portadaChica, portadaDe } from '../data/portadas.js';

const enPublic = (ruta) => path.join(process.cwd(), 'public', ruta);
const kb = (ruta) => statSync(enPublic(ruta)).size / 1024;

describe('portadas finales', () => {
  it('cada clave tiene su archivo grande y su copia de 400 px, livianos', () => {
    for (const clave of CLAVES_CON_PORTADA) {
      const grande = portadaDe(clave);
      const chica = portadaChica(grande);
      expect(existsSync(enPublic(grande)), grande).toBe(true);
      expect(existsSync(enPublic(chica)), chica).toBe(true);
      expect(kb(grande), grande).toBeLessThan(130);
      expect(kb(chica), chica).toBeLessThan(50);
    }
  });

  it('todas las guías a la venta muestran su portada final', () => {
    for (const g of GUIAS_VENTA) {
      expect(g.portada, g.slug).toBe(`/img/portadas/${g.slug}.webp`);
    }
  });

  it('los ebooks de Feliz Sin Tiroides usan la portada de su guía y ninguna portada falta', () => {
    for (const e of ebooks) {
      expect(existsSync(enPublic(e.cover.image)), `${e.id}: ${e.cover.image}`).toBe(true);
      const slug = GUIA_DE_EBOOK_FST[e.id];
      if (slug) expect(e.cover.image, e.id).toBe(portadaDe(slug));
    }
    expect(ebooks.filter((e) => esPortadaFinal(e.cover.image)).length).toBe(Object.keys(GUIA_DE_EBOOK_FST).length);
  });

  it('los seis kits tienen portada', () => {
    const kits = products.filter((p) => p.portada);
    expect(kits).toHaveLength(6);
    for (const k of kits) {
      expect(k.portada, k.id).toBe(portadaDe(`kit-${k.id}`));
      expect(existsSync(enPublic(k.portada)), k.portada).toBe(true);
    }
  });

  it('portadaChica solo cambia las portadas finales', () => {
    expect(portadaChica('/img/portadas/metodo-linkedin-edutin.webp')).toBe('/img/portadas/metodo-linkedin-edutin-400.webp');
    expect(portadaChica('/img/portadas/metodo-linkedin-edutin-400.webp')).toBe('/img/portadas/metodo-linkedin-edutin-400.webp');
    expect(portadaChica('/img/port-pruebas.jpg')).toBe('/img/port-pruebas.jpg');
    expect(portadaChica(null)).toBe(null);
    expect(portadaDe('no-existe')).toBe(null);
  });
});

describe('fotos de comunidades', () => {
  it('cada comunidad tiene foto, cabecera y texto alternativo', () => {
    expect(COMUNIDADES.length).toBeGreaterThanOrEqual(23);
    for (const c of COMUNIDADES) {
      expect(c.foto, c.slug).toBe(`/img/comunidades/${c.slug}.webp`);
      expect(existsSync(enPublic(c.foto)), c.foto).toBe(true);
      expect(existsSync(enPublic(c.cabecera)), c.cabecera).toBe(true);
      expect(c.fotoAlt.length, c.slug).toBeGreaterThan(20);
      expect(kb(c.foto), c.foto).toBeLessThan(60);
      expect(kb(c.cabecera), c.cabecera).toBeLessThan(60);
    }
  });
});
