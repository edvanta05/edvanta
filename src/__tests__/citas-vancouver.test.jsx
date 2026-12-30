import { describe, expect, it } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { contarReferencias, rehypeCitasVancouver } from '../lib/articulos/citasVancouver';
import { preguntasFrecuentes } from '../lib/articulos/markdown';
import { coincide } from '../../scripts/referencias-vancouver.mjs';

const html = (md, total = contarReferencias(md)) => renderToStaticMarkup(
  <ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[[rehypeCitasVancouver, { total }]]}>{md}</ReactMarkdown>,
);
const REFS = '\n\n## Referencias\n\n1. Uno.\n2. Dos.\n3. Tres.\n';

describe('citas en estilo Vancouver', () => {
  it('enlaza cada cita con su referencia, sin dejar un espacio antes', () => {
    const h = html(`Baja la presión [1].${REFS}`);
    expect(h).toContain('Baja la presión<sup class="bp-cita"><a href="#ref-1" aria-label="Referencia 1">1</a></sup>.');
    expect(h).toContain('<li id="ref-1">Uno.</li>');
    expect(h).toContain('<li id="ref-3">Tres.</li>');
  });

  it('acepta listas, rangos y citas seguidas, también en tablas', () => {
    const h = html(`A [1,3]. B [1-3]. C [1][2].\n\n| x | y |\n|---|---|\n| dato [2] | z |${REFS}`);
    expect(h).toMatch(/>1<\/a>,<a href="#ref-3"/);
    expect(h).toMatch(/>1<\/a>–<a href="#ref-3"/);
    expect(h).toMatch(/>1<\/a>,<a href="#ref-2"/);
    expect(h).toMatch(/<td>dato<sup class="bp-cita">/);
  });

  it('no toca números sin referencia, enlaces, código ni artículos sin lista', () => {
    expect(html(`Un [9] suelto y \`[1]\` en código.${REFS}`)).not.toContain('<sup');
    expect(html('Un [1] sin lista.\n\n## Fuentes\n\n- INVIMA')).not.toContain('<sup');
    expect(html(`[1](/articulos/x)${REFS}`)).not.toContain('<sup');
  });

  it('funciona aunque la lista esté en la otra mitad del artículo', () => {
    expect(html('Dato [2].', 3)).toContain('href="#ref-2"');
  });

  it('las citas no llegan a los datos estructurados de las preguntas', () => {
    const [f] = preguntasFrecuentes('## Preguntas frecuentes\n\n### ¿Sirve?\n\nSí, reduce el riesgo [1,2].\n');
    expect(f.a).toBe('Sí, reduce el riesgo.');
  });
});

describe('reconocer una referencia en PubMed', () => {
  const linea = '3. Sánchez-Vidaña DI, et al. The effectiveness of aromatherapy for depressive symptoms. *Evid Based Complement Alternat Med*. 2017.';
  const ficha = (title, autor, anio) => ({ title, authors: [{ name: autor }], pubdate: `${anio}`, volume: '2017' });

  it('acepta la ficha del mismo título, primer autor y año', () => {
    expect(coincide(ficha('The Effectiveness of Aromatherapy for Depressive Symptoms: A Systematic Review.', 'Sánchez-Vidaña DI', 2017), linea)).toBe(true);
  });

  it('rechaza un artículo ajeno aunque sea de la misma revista y el mismo año', () => {
    expect(coincide(ficha('Astragalus Extract Mixture HT042 Increases Longitudinal Bone Growth Rate in Rats.', 'Lee D', 2017), linea)).toBe(false);
  });

  it('rechaza el mismo tema de otro autor o de otro año', () => {
    expect(coincide(ficha('The effectiveness of aromatherapy for depressive symptoms in older adults living at home.', 'Kim M', 2017), linea)).toBe(false);
    expect(coincide(ficha('The Effectiveness of Aromatherapy for Depressive Symptoms: A Systematic Review.', 'Sánchez-Vidaña DI', 2009), linea)).toBe(false);
  });

  it('con volumen y página, descarta comentarios y reimpresiones del mismo título', () => {
    const reason = '1. Reason J. Human error: models and management. BMJ. 2000;320(7237):768-70.';
    const f = { title: 'Human error: models and management.', authors: [{ name: 'Reason J' }], pubdate: '2000 Mar 18' };
    expect(coincide({ ...f, volume: '320', pages: '768-70' }, reason)).toBe(true);
    expect(coincide({ ...f, volume: '172', pages: '393-6' }, reason)).toBe(false);
    expect(coincide({ ...f, title: 'Comments on: Human error: models and management.' }, '1. Reason J. Human error: models and management. BMJ. 2000.')).toBe(false);
  });
});
