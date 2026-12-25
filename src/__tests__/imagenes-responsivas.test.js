/**
 * Copias de las portadas para srcset y la imagen principal del inicio
 * en el HTML estático (rendimiento móvil, 21-dic-2026).
 */
import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { ANCHOS_RESPONSIVOS, CARPETAS_RESPONSIVAS, SIZES_DE_ARTICULO, copiaDe, originalesDe, srcsetDe } from '../data/imagenesResponsivas.js';
import { HERO_INICIO, LAMINAS } from '../data/edvanta/heroInicio.js';
import { PUBLICOS_NAV } from '../config/navEdvanta.js';
import { PUBLICOS_DE_LA_CABECERA, cuerpoDelInicio, encabezadoDelInicio } from '../../scripts/lib/enlaces-del-inicio.mjs';
import { marcarEstatico } from '../../scripts/lib/contenido-estatico.mjs';

const publico = path.resolve(__dirname, '../../public');

describe('portadas con copias para srcset', () => {
  it('cada original de las carpetas responsivas tiene todas sus copias', () => {
    const faltan = [];
    for (const c of CARPETAS_RESPONSIVAS) {
      const { carpeta } = c;
      const originales = originalesDe(c, fs.readdirSync(path.join(publico, carpeta)));
      if (c.solo) expect(originales.sort()).toEqual([...c.solo].sort());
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
      + '/img/cursos/portadas-2026/biosimilares-768.webp 768w, '
      + '/img/cursos/portadas-2026/biosimilares-960.webp 960w, /img/cursos/portadas-2026/biosimilares.webp 1440w',
    );
    // De /img/fotos solo las de 1440×811 (24-dic-2026).
    expect(srcsetDe('/img/fotos/profesionales-estudiando-con-laptop.webp')).toMatch(/laptop-768\.webp 768w, .*laptop\.webp 1440w$/);
    expect(srcsetDe('/img/fotos/equipo-carrera-farmaceutica.webp')).toBeUndefined();
    expect(srcsetDe('/img/fotos/profesionales-estudiando-con-laptop-800.webp')).toBeUndefined();
    expect(srcsetDe('/img/rutas/farmacovigilancia.webp')).toMatch(/farmacovigilancia\.webp 1200w$/);
    expect(srcsetDe('/img/portadas/guia-de-probioticos.webp')).toBeUndefined();
    expect(srcsetDe('https://otro.sitio/img/cursos/portadas-2026/x.webp')).toBeUndefined();
    expect(srcsetDe('/img/cursos/portadas-2026/biosimilares-640.webp')).toBeUndefined();
    expect(srcsetDe(null)).toBeUndefined();
  });
});

describe('copias que declaran su ancho real', () => {
  it('cada copia mide lo que dice su nombre y conserva la proporción del original', async () => {
    const sharp = (await import('sharp')).default;
    const muestras = [
      '/img/cursos/portadas-2026/servicio-cliente-paciente.webp',
      '/img/fotos/profesionales-estudiando-con-laptop.webp',
      '/img/temas/registro-sanitario-invima.webp',
    ];
    for (const ruta of muestras) {
      const original = await sharp(path.join(publico, ruta)).metadata();
      for (const parte of srcsetDe(ruta).split(', ')) {
        const [archivo, w] = parte.split(' ');
        const meta = await sharp(path.join(publico, archivo)).metadata();
        expect(`${meta.width}w`, archivo).toBe(w);
        expect(Math.abs(meta.width / meta.height - original.width / original.height), archivo).toBeLessThan(0.01);
      }
    }
  });

  it('el sizes de la imagen de un artículo no es más angosto que el HTML estático', () => {
    // <main class="mx-auto max-w-3xl px-4">: 100vw − 32 px hasta 736 px.
    expect(SIZES_DE_ARTICULO).toBe('(max-width: 767px) calc(100vw - 32px), 736px');
  });
});

describe('imagen principal del inicio en el HTML estático', () => {
  it('el srcset declara el ancho real de cada archivo', async () => {
    const sharp = (await import('sharp')).default;
    for (const { imagen } of LAMINAS) {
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
    const img = html.match(/<section id="inicio" class="hs"[^>]*>.*?<img ([^>]+)>/)?.[1] || '';
    expect(img).toContain(`srcset="${HERO_INICIO.srcSet}"`);
    expect(img).toContain(`sizes="${HERO_INICIO.sizes}"`);
    expect(img).toContain('fetchpriority="high"');
    expect(img).not.toMatch(/loading=/);
    // El recorte del celular va antes, en <source>.
    expect(html).toContain(`<source media="(max-width: 560px)" srcset="${HERO_INICIO.movil}"`);
    // Una sola imagen de lámina: las otras cinco llegan con la aplicación.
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
