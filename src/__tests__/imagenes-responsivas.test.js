/**
 * Copias de las portadas para srcset y la imagen principal del inicio
 * en el HTML estático (rendimiento móvil, 21-dic-2026).
 */
import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { ANCHOS_RESPONSIVOS, CARPETAS_RESPONSIVAS, copiaDe, srcsetDe } from '../data/imagenesResponsivas.js';
import { APERTURA, HERO_INICIO, LAMINAS } from '../data/edvanta/heroInicio.js';
import { PUBLICOS_NAV } from '../config/navEdvanta.js';
import { PUBLICOS_DE_LA_CABECERA, cuerpoDelInicio, encabezadoDelInicio } from '../../scripts/lib/enlaces-del-inicio.mjs';
import { marcarEstatico } from '../../scripts/lib/contenido-estatico.mjs';

const publico = path.resolve(__dirname, '../../public');

describe('portadas con copias para srcset', () => {
  it('cada original de las carpetas responsivas tiene sus tres copias', () => {
    const faltan = [];
    for (const { carpeta } of CARPETAS_RESPONSIVAS) {
      const originales = fs.readdirSync(path.join(publico, carpeta)).filter((f) => f.endsWith('.webp') && !/-\d{3,4}\.webp$/.test(f));
      expect(originales.length).toBeGreaterThan(0);
      for (const f of originales) {
        for (const a of ANCHOS_RESPONSIVOS) {
          const copia = copiaDe(`${carpeta}${f}`, a);
          if (!fs.existsSync(path.join(publico, copia))) faltan.push(copia);
        }
      }
    }
    // Si falla: node scripts/variantes-de-imagenes.mjs
    expect(faltan).toEqual([]);
  });

  it('arma el srcset solo para las carpetas que tienen copias', () => {
    expect(srcsetDe('/img/cursos/portadas-2026/biosimilares.webp')).toBe(
      '/img/cursos/portadas-2026/biosimilares-480.webp 480w, /img/cursos/portadas-2026/biosimilares-640.webp 640w, '
      + '/img/cursos/portadas-2026/biosimilares-960.webp 960w, /img/cursos/portadas-2026/biosimilares.webp 1440w',
    );
    expect(srcsetDe('/img/rutas/farmacovigilancia.webp')).toMatch(/farmacovigilancia\.webp 1200w$/);
    expect(srcsetDe('/img/portadas/guia-de-probioticos.webp')).toBeUndefined();
    expect(srcsetDe('https://otro.sitio/img/cursos/portadas-2026/x.webp')).toBeUndefined();
    expect(srcsetDe('/img/cursos/portadas-2026/biosimilares-640.webp')).toBeUndefined();
    expect(srcsetDe(null)).toBeUndefined();
  });
});

describe('imagen principal del inicio en el HTML estático', () => {
  it('el srcset declara el ancho real de cada archivo', async () => {
    const sharp = (await import('sharp')).default;
    for (const { imagen } of [APERTURA, ...LAMINAS]) {
      for (const parte of imagen.srcSet.split(', ')) {
        const [ruta, w] = parte.split(' ');
        const meta = await sharp(path.join(publico, ruta)).metadata();
        expect(`${meta.width}w`).toBe(w);
        // Misma proporción que width/height: sin saltos al cargar.
        expect(Math.abs(meta.width / meta.height - imagen.ancho / imagen.alto)).toBeLessThan(0.01);
      }
      // El recorte del celular mide lo que declara <source>.
      const movil = await sharp(path.join(publico, imagen.movil)).metadata();
      expect([movil.width, movil.height]).toEqual([1000, 815]);
    }
  });

  it('el inicio estático trae la cabecera y la misma imagen, con prioridad alta y sin carga diferida', () => {
    const html = marcarEstatico(cuerpoDelInicio({}));
    const img = html.match(/<section id="inicio" class="apt"[^>]*>.*?<img ([^>]+)>/)?.[1] || '';
    expect(img).toContain(`srcset="${HERO_INICIO.srcSet}"`);
    expect(img).toContain(`sizes="${HERO_INICIO.sizes}"`);
    expect(img).toContain('fetchpriority="high"');
    expect(img).not.toMatch(/loading=/);
    // En el celular va sin foto: un punto transparente, en <source>.
    expect(html).toContain('<source media="(max-width: 900px)" srcset="data:image/gif;base64,');
    // Una sola foto grande: las del carrusel llegan con la aplicación.
    expect(html.match(/class="ph" src=/g)).toHaveLength(1);
    // Primero el encabezado y después <main>, que lleva las clases del diseño
    // y no los estilos del contenido estático.
    expect(html.indexOf('class="pg encabezado"')).toBeLessThan(html.indexOf('<main data-inicio>'));
    expect(html).not.toContain('data-estatico');
    expect(encabezadoDelInicio()).not.toMatch(/<main/);
  });

  it('la franja de la cabecera estática enlaza los mismos públicos que SiteHeader', () => {
    expect(PUBLICOS_DE_LA_CABECERA).toEqual(PUBLICOS_NAV.map((p) => [p.label, p.to]));
  });
});
