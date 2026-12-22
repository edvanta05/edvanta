import { describe, expect, it } from 'vitest';
import { leerExperiencia, htmlDeExperiencia } from '../lib/experiencia.js';
import { vistaPreviaDeExperiencia } from '../lib/aula/acceso-pago.js';
import { capitulosDeClase, partesDeClase } from '../lib/partes-de-clase.js';
import { revisarPlantilla } from '../lib/plantilla-clase.js';
import { CLASES } from '../../contenido/experiencias/farmacoterapia-diabetes-texto-1/index.mjs';
import { pronunciar, siglasSinRegla } from '../../contenido/voz/pronunciacion.mjs';
import { guionDeClase, huellaDeGuion, tomasDe } from '../../scripts/generar-audio-clases.mjs';

const datos = ({ titulo, unidad, ...exp }) => leerExperiencia(exp);
const metformina = CLASES.find((c) => c.titulo.startsWith('Metformina'));
const d = datos(metformina);

describe('la plantilla de la clase en texto', () => {
  it.each(CLASES.map((c) => [c.titulo, c]))('la cumple: %s', (_t, c) => {
    expect(revisarPlantilla(datos(c))).toEqual([]);
  });

  it('avisa si falta la lámina o el siguiente paso', () => {
    const { ilustraciones, acciones, ...sin } = d;
    expect(revisarPlantilla(sin).length).toBeGreaterThanOrEqual(2);
  });

  it('las imágenes y los siguientes pasos salen en el HTML del servidor', () => {
    const html = htmlDeExperiencia(d);
    for (const m of d.ilustraciones) expect(html).toContain(`src="${m.src}"`);
    for (const a of d.acciones) expect(html).toContain(`href="${a.ruta}"`);
  });

  it('rechaza una imagen o un enlace de fuera del sitio', () => {
    const { titulo, unidad, ...exp } = metformina;
    expect(() => leerExperiencia({ ...exp, ilustraciones: [{ ...exp.ilustraciones[0], src: 'https://otro.co/a.jpg' }] })).toThrow();
    expect(() => leerExperiencia({ ...exp, acciones: [{ ...exp.acciones[0], ruta: 'https://otro.co' }] })).toThrow();
  });

  it('la vista previa de una clase de pago no entrega el audio ni las láminas', () => {
    const v = vistaPreviaDeExperiencia({ ...d, audio: { url: '/audio/clases/x.mp3', segundos: 60, voz: 'Laura', marcas: [[0, 'situacion']] } });
    expect(v.audio).toBeUndefined();
    expect(v.acciones).toBeUndefined();
    expect(v.ilustraciones.every((m) => m.despuesDe === 0)).toBe(true);
    expect(JSON.stringify(v)).not.toContain('/audio/');
  });
});

describe('las partes de la clase y su guion', () => {
  const partes = partesDeClase(d);
  const guion = guionDeClase(metformina.titulo, d);

  it('cada parte tiene un nombre único y empieza por la situación', () => {
    expect(new Set(partes.map((p) => p.id)).size).toBe(partes.length);
    expect(partes[0].id).toBe('situacion');
    expect(partes.at(-1).id).toBe('resumen');
    expect(capitulosDeClase(partes)).toHaveLength(d.secciones.length + 3);
  });

  it.each(CLASES.map((c) => [c.titulo, c]))('el guion no dice citas, negritas, signos ni siglas sin regla: %s', (t, c) => {
    const texto = guionDeClase(t, datos(c)).map((g) => g.texto).join(' ');
    expect(texto).not.toMatch(/\[\d|\*\*|https?:|%|≥|<|\/|\bmg\b/);
    expect(siglasSinRegla(texto)).toEqual([]);
  });

  it('las tomas dicen lo mismo que el guion, sin mezclar temas', () => {
    const tomas = tomasDe(guion);
    expect(tomas.map((t) => t.texto).join('\n\n')).toBe(guion.map((g) => g.texto).join('\n\n'));
    for (const t of tomas) for (const p of t.partes) {
      expect(t.texto.slice(p.desde).startsWith(guion.find((g) => g.id === p.id).texto)).toBe(true);
    }
  });

  it('si cambia una palabra, el audio deja de valer', () => {
    const otro = guion.map((g, i) => (i === 3 ? { ...g, texto: `${g.texto} Ya.` } : g));
    expect(huellaDeGuion(otro)).not.toBe(huellaDeGuion(guion));
  });

  it('dice bien cifras, unidades y siglas', () => {
    expect(pronunciar('TFG ≥ 45 ml/min/1,73 m²')).toBe('tasa de filtración glomerular mayor o igual que 45 mililitros por minuto por uno coma setenta y tres metros cuadrados');
    expect(pronunciar('Hasta 2.550 mg, 30–44 y 1,5 %')).toBe('Hasta 2550 miligramos, 30 a 44 y 1,5 por ciento');
    expect(pronunciar('un iDPP-4 o un iSGLT2')).toBe('un inhibidor de de pe pe cuatro o un inhibidor de ese ge ele te dos');
  });
});
