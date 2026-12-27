import { existsSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { AVISO, CANALES, SITIOS, buscar, fotoDe, grupos, gruposDeGuias, recientes, respaldoDe, textoPara } from '../aula/afiliados/datos';
import { GUIAS_VENTA } from '../data/guiasVenta';
import { ESCUELAS } from '../data/edvanta/escuelas';

const curso = (id, x = {}) => ({ id, tipo: 'curso', nombre: `Curso ${id}`, destino: `/curso-de-${id}`, area: 'Calidad', categoria: 'Calidad', publico: 'profesionales', ...x });

describe('catálogo de campañas', () => {
  it('ningún curso se pierde: el que no es de una escuela va en su propio grupo', () => {
    const lista = [curso('a'), curso('b', { area: 'Visita Médica por Producto' }), curso('c', { area: 'Mi Tratamiento', publico: 'pacientes' }), curso('d', { area: null })];
    const g = grupos(lista);
    expect(new Set(g.flatMap((x) => x.productos.map((p) => p.id)))).toEqual(new Set(['a', 'b', 'c', 'd']));
    expect(g.map((x) => x.nombre)).toEqual(['Escuela de Calidad y Producción Farmacéutica', 'Visita médica', 'Cursos para pacientes', 'Otros cursos']);
  });

  it('busca sin tildes y ordena los lanzamientos por fecha', () => {
    const lista = [curso('a', { nombre: 'Farmacología clínica', publicadoEl: '2026-01-01' }), curso('b', { publicadoEl: '2026-12-01' }), curso('c')];
    expect(buscar(lista, 'farmacologia CLINICA').map((p) => p.id)).toEqual(['a']);
    expect(recientes(lista).map((p) => p.id)).toEqual(['b', 'a']);
  });

  it('todas las fotos propias existen', () => {
    for (const s of [...SITIOS, ...ESCUELAS.map((e) => ({ tipo: 'escuela', slug: e.slug })), curso('x', { area: 'nada' })]) {
      expect(existsSync(`public${fotoDe(s).src}`), fotoDe(s).src).toBe(true);
      expect(existsSync(`public${respaldoDe(s)}`)).toBe(true);
    }
  });

  it('todos los textos llevan el aviso de afiliado y ninguno muestra el nombre privado del enlace', () => {
    const e = { nombre: 'Para mi tía', destino: '/curso-de-a', url: 'https://edvanta.co/curso-de-a?x=1&ref=abc23456', producto: 'Curso de A' };
    for (const { value } of CANALES) {
      const t = textoPara(e, value);
      expect(t, value).toContain(AVISO);
      expect(t).not.toContain('Para mi tía');
      if (!['instagram', 'tiktok'].includes(value)) expect(t.replace(/&amp;/g, '&')).toContain(e.url);
    }
  });

  it('todas las guías a la venta se pueden promocionar, con su portada', () => {
    const guias = GUIAS_VENTA.map((g) => ({ id: g.slug, tipo: 'guia', nombre: g.titulo, destino: `/guia/${g.slug}`, portada: g.portada, marca: g.marca }));
    expect(gruposDeGuias(guias).flatMap((g) => g.productos)).toHaveLength(GUIAS_VENTA.length);
    for (const g of guias) expect(existsSync(`public${fotoDe(g).src}`), g.id).toBe(true);
  });
});
