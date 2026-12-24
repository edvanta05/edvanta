import { describe, expect, it } from 'vitest';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { articulos } from '../data/articulos.js';
import {
  ALT_DE_IMAGEN_PROPIA, FOTOS, IMAGEN_EN_LUGAR_DE, IMAGENES_GENERICAS, TEMAS, conImagenDeArticulo, imagenDeArticulo,
} from '../data/imagenDeArticulo.js';

const PUBLIC = path.resolve(__dirname, '../../public');
const sinVersion = (src) => String(src || '').split('?')[0];
const existe = (src) => existsSync(path.join(PUBLIC, sinVersion(src)));
const de = (slug) => articulos.find((a) => a.slug === slug);
const esGenerica = (src) => IMAGENES_GENERICAS.has(sinVersion(src));

describe('cabecera de artículo por tema o comunidad', () => {
  it('toda imagen del índice de artículos existe en public/', () => {
    const faltan = [...new Set(articulos.map((a) => sinVersion(a.image)).filter(Boolean))]
      .filter((src) => src.startsWith('/') && !existe(src));
    expect(faltan).toEqual([]);
  });

  it('toda cabecera de tema y toda foto declarada existe en public/', () => {
    const faltan = [
      ...Object.keys(TEMAS).map((t) => `/img/temas/${t}.webp`),
      ...Object.keys(FOTOS).map((f) => `/img/fotos/${f}.webp`),
    ].filter((src) => !existe(src));
    expect(faltan).toEqual([]);
  });

  it('todo artículo conserva imagen y texto alternativo', () => {
    const vacios = articulos.filter((a) => !a.image || !String(a.imageAlt || '').trim()).map((a) => a.slug);
    expect(vacios).toEqual([]);
  });

  it('la foto genérica deja de repetirse en la mayoría de los artículos', () => {
    const uso = new Map();
    for (const a of articulos) uso.set(sinVersion(a.image), (uso.get(sinVersion(a.image)) || 0) + 1);
    expect(uso.size).toBeGreaterThanOrEqual(90);
    expect(Math.max(...uso.values())).toBeLessThan(300);
    const genericos = articulos.filter((a) => esGenerica(a.image));
    expect(genericos.length).toBeLessThan(100);
  });

  it('no toca una imagen que no es genérica', () => {
    const propia = {
      slug: 'ibuprofeno-para-que-sirve', marca: 'contigo', category: 'Medicamentos',
      image: '/img/noticias/farmacovigilancia-seguridad.webp?v=20261031', imageAlt: 'Texto propio',
    };
    expect(imagenDeArticulo(propia)).toEqual({ image: propia.image, imageAlt: 'Texto propio' });
    expect(conImagenDeArticulo(propia)).toBe(propia);

    const noticia = de('invima-comunica-riesgo-de-nefropatia-asociada-a-anticoagulantes-orales');
    expect(noticia.image).toMatch(/^\/img\/noticias\//);
    for (const a of articulos.filter((x) => /^\/img\/noticias\/|^\/images\/articulos\//.test(x.image))) {
      expect(imagenDeArticulo(a)).toEqual({ image: a.image, imageAlt: a.imageAlt });
    }
  });

  it('respeta la marca Feliz Sin Tiroides y el blog institucional', () => {
    const fst = articulos.filter((a) => a.marca === 'fst');
    expect(fst.length).toBeGreaterThan(0);
    expect(fst.some((a) => /^\/img\/(temas|comunidades|fotos)\//.test(a.image))).toBe(false);
    expect(de('alimentos-suplementos-levotiroxina').image).toMatch(/feliz-sin-tiroides|port-/);

    const blog = articulos.filter((a) => a.category === 'Conoce Edvanta');
    expect(blog.length).toBeGreaterThan(0);
    expect(blog.some((a) => /^\/img\/(temas|comunidades)\//.test(a.image))).toBe(false);
    expect(de('que-es-edvanta').image).toBe('/img/og-edvanta.png');
    expect(de('marketing-farmaceutico-con-criterio').image).toBe('/img/escuelas/marketing.webp');
    expect(de('aprender-con-casos-edvanta').image).toBe('/img/escuelas/salud.webp');
  });

  it('las imágenes propias de Feliz Sin Tiroides llevan el alt de lo que muestran', () => {
    for (const src of Object.keys(ALT_DE_IMAGEN_PROPIA)) expect(existe(src)).toBe(true);
    const conPropia = articulos.filter((a) => ALT_DE_IMAGEN_PROPIA[sinVersion(a.image)]);
    expect(conPropia.length).toBeGreaterThanOrEqual(60);
    const malos = conPropia
      .filter((a) => a.imageAlt !== a.title && !/^(Monografía de|Formación profesional:|Imagen editorial sobre|Ficha para|Cursos de|Comunidad de pacientes:|Guía para pacientes:|Recursos de Edvanta:|Guía de estudio)/.test(a.imageAlt))
      .filter((a) => a.imageAlt !== ALT_DE_IMAGEN_PROPIA[sinVersion(a.image)])
      .map((a) => `${a.slug}: ${a.imageAlt}`);
    expect(malos).toEqual([]);
    expect(de('te-verde-tiroides-beneficios-precauciones').imageAlt).toMatch(/^Mujer anota en su agenda/);
    // La foto no es de Karla: ya no se dice que lo es.
    expect(de('feliz-sin-tiroides-programa-edvanta').imageAlt).not.toMatch(/^Karla/);
  });

  it('deja como está un artículo genérico sin tema seguro', () => {
    const sinTema = {
      slug: 'tema-que-no-existe', marca: 'edvanta', publico: 'profesionales', category: 'Categoría sin regla',
      image: '/img/escuelas/salud.webp', imageAlt: 'Escuela de Salud',
    };
    expect(imagenDeArticulo(sinTema)).toEqual({ image: '/img/escuelas/salud.webp', imageAlt: 'Escuela de Salud' });
    expect(conImagenDeArticulo(sinTema)).toBe(sinTema);
    // Una enfermedad sin cabecera propia no toma prestada la de otra.
    expect(esGenerica(de('dengue-sintomas-de-alarma').image)).toBe(true);
  });

  it('medicamentos para pacientes: por grupo farmacológico, no por comunidad', () => {
    const ibuprofeno = de('ibuprofeno-para-que-sirve');
    expect(ibuprofeno.image).toBe('/img/temas/farmacologia-general.webp');
    expect(ibuprofeno.imageAlt).toMatch(/Ibuprofeno/);
    expect(de('amoxicilina-para-que-sirve').image).toBe('/img/temas/antibioticos.webp');
    expect(de('semaglutida-para-que-sirve').image).toBe('/img/temas/glp-1-semaglutida-y-tirzepatida.webp');
  });

  it('artículos para pacientes sobre una condición', () => {
    expect(de('presion-alta-sintomas-y-como-bajarla').image).toBe('/img/fotos/presion-arterial-en-casa.webp');
    expect(de('alimentos-para-bajar-el-colesterol').image).toBe('/img/temas/colesterol.webp');
    expect(de('manzanilla-para-que-sirve').image).toBe('/img/temas/digestivo.webp');
    expect(de('como-consultar-registro-sanitario-invima').image).toBe('/img/temas/registro-sanitario-invima.webp');
    expect(de('como-reportar-efecto-adverso-medicamento').image).toBe('/img/temas/farmacovigilancia.webp');
  });

  it('cada artículo de comunidad usa la cabecera de su propia comunidad', () => {
    const deComunidad = articulos.filter((a) => a.category === 'Comunidades de pacientes');
    expect(deComunidad.length).toBeGreaterThan(50);
    for (const a of deComunidad) {
      const slug = String(a.comunidad?.url || '').split('/').filter(Boolean).pop();
      expect(a.image, a.slug).toBe(`/img/comunidades/${slug}-cabecera.webp`);
    }
    expect(de('comunidad-ansiedad-e-insomnio-como-participar').image)
      .toBe('/img/comunidades/ansiedad-e-insomnio-cabecera.webp');
  });

  it('monografías del vademécum: el grupo del fármaco manda sobre el curso', () => {
    expect(de('vademecum-acetaminofen-farmacologia').image).toBe('/img/temas/farmacologia-general.webp');
    expect(de('vademecum-claritromicina-farmacologia').image).toBe('/img/temas/antibioticos.webp');
    expect(de('vademecum-esomeprazol-atencion-farmaceutica').image).toBe('/img/temas/digestivo.webp');
    expect(de('vademecum-acetaminofen-farmacologia').imageAlt).toMatch(/^Monografía de Acetaminofén/);
    const monografias = articulos.filter((a) => a.vademecum && a.category === 'Vademécum y farmacología');
    expect(monografias.length).toBeGreaterThan(100);
    expect(monografias.filter((a) => esGenerica(a.image)).map((a) => a.slug)).toEqual([]);
  });

  it('formación profesional y materias', () => {
    expect(de('cursos-gratis-integridad-de-datos').image).toBe('/img/temas/aseguramiento-de-calidad-y-auditoria.webp');
    expect(de('materia-analisis-instrumental-como-estudiar').image).toBe('/img/temas/control-de-calidad.webp');
    const materias = articulos.filter((a) => a.category === 'Materias de Química Farmacéutica');
    expect(materias.filter((a) => esGenerica(a.image)).map((a) => a.slug)).toEqual([]);
  });

  it('el alt que nombra al artículo se conserva; el que describía la foto vieja se cambia', () => {
    const base = {
      slug: 'amoxicilina-para-que-sirve', marca: 'contigo', publico: 'pacientes', category: 'Medicamentos',
      title: 'Amoxicilina: para qué sirve', image: '/img/publicos/pacientes.webp',
    };
    const conAltPropio = imagenDeArticulo({ ...base, imageAlt: 'Imagen editorial sobre medicamentos: Amoxicilina' });
    expect(conAltPropio).toEqual({
      image: '/img/temas/antibioticos.webp', imageAlt: 'Imagen editorial sobre medicamentos: Amoxicilina',
    });
    const conAltDeEscena = imagenDeArticulo({ ...base, imageAlt: 'Farmacéutica atendiendo a una paciente en el mostrador' });
    expect(conAltDeEscena.image).toBe('/img/temas/antibioticos.webp');
    expect(conAltDeEscena.imageAlt).toBe(TEMAS.antibioticos);
  });
  it('ningún artículo lleva de cabecera la portada que promete «curar»', () => {
    expect(Object.keys(IMAGEN_EN_LUGAR_DE)).toContain('/img/port-nutricional.jpg');
    for (const destino of Object.values(IMAGEN_EN_LUGAR_DE)) expect(existe(destino)).toBe(true);
    expect(articulos.filter((a) => sinVersion(a.image) === '/img/port-nutricional.jpg')).toEqual([]);
    expect(imagenDeArticulo({ image: '/img/port-nutricional.jpg?v=2', imageAlt: 'x', marca: 'fst' }))
      .toEqual({ image: '/img/feliz-sin-tiroides-hero-v2.webp', imageAlt: ALT_DE_IMAGEN_PROPIA['/img/feliz-sin-tiroides-hero-v2.webp'] });
  });
});
