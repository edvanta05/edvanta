/** De HTML y Markdown a bloques: sin perder texto y sin dejar pasar nada peligroso. */
import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { htmlABloques, importarHtml, importarMarkdown, markdownABloques } from '../../api/lib/estudio/importar.js';
import { leerDocumento, problemasDeDocumento, textosDeDocumento } from '../../api/lib/estudio/documento.js';

const tipos = (b) => b.map((x) => x.tipo);

describe('importar a bloques', () => {
  it('markdown: encabezados, listas, tabla y separador', () => {
    const b = markdownABloques('# Título\n\nUno **dos** [@7].\n\n- a\n- [b](/x)\n\n## Sección\n\n| A | B |\n| --- | --- |\n| 1 | 2 |\n\n---\n\nFin [1,2].');
    expect(tipos(b)).toEqual(['texto', 'encabezado', 'tabla', 'separador', 'texto']);
    expect(b[0].datos.html).toBe('<p>Uno <strong>dos</strong> [@7].</p><ul><li>a</li><li><a href="/x">b</a></li></ul>');
    expect(b[1].datos).toEqual({ texto: 'Sección', nivel: '2' });
    expect(b[2].datos).toMatchObject({ columnas: ['A', 'B'], filas: [['1', '2']] });
    expect(b[4].datos.html).toBe('<p>Fin [1,2].</p>');
  });
  it('una tabla con enlaces se conserva como HTML para no perderlos', () => {
    const [b] = markdownABloques('| A | B |\n| --- | --- |\n| [x](/y) | 2 |');
    expect(b.tipo).toBe('texto');
    expect(b.datos.html).toContain('<a href="/y">x</a>');
  });
  it('importarMarkdown separa título y fuentes', () => {
    const r = importarMarkdown('# Hola\n\nTexto [1].\n\n## Referencias\n\n1. OMS. Informe. https://who.int/x.\n2. [INVIMA](https://invima.gov.co) Guía\n\nNota final.');
    expect(r.titulo).toBe('Hola');
    expect(r.fuentes).toEqual([{ cita: 'OMS. Informe. https://who.int/x.', url: 'https://who.int/x' }, { cita: 'INVIMA Guía', url: 'https://invima.gov.co' }]);
    expect(textosDeDocumento({ bloques: r.bloques }).map((t) => t.texto)).toEqual(['<p>Texto [1].</p><p>Nota final.</p>']);
  });
  it('html: quita scripts, eventos y enlaces peligrosos', () => {
    const b = htmlABloques('<div><script>alert(1)</script><p onclick="x()">Hola <a href="javascript:alert(1)">malo</a> &lt;b&gt;</p><style>p{}</style></div>');
    expect(b).toHaveLength(1);
    expect(b[0].datos.html).toBe('<p>Hola malo &lt;b&gt;</p>');
  });
  it('html: imagen, figura, video, acordeón y listas pegadas de Word', () => {
    const b = htmlABloques(`<figure><img src="/img/a.png" alt="A"><figcaption>Pie</figcaption></figure>
      <iframe src="https://www.youtube.com/embed/abcdefghijk" title="V"></iframe>
      <details><summary>Uno</summary><p>x</p></details><details><summary>Dos</summary><p>y</p></details>
      <p class="MsoListParagraph"><span>·</span><span>   </span>primero</p><p class="MsoListParagraph">· segundo</p>`);
    expect(tipos(b)).toEqual(['imagen', 'video', 'acordeon', 'texto']);
    expect(b[0].datos).toEqual({ src: '/img/a.png', alt: 'A', pie: 'Pie' });
    expect(b[2].datos.items).toEqual([{ titulo: 'Uno', html: '<p>x</p>' }, { titulo: 'Dos', html: '<p>y</p>' }]);
    expect(b[3].datos.html).toBe('<ul><li>primero</li><li>segundo</li></ul>');
  });
  it('html pegado de Google Docs', () => {
    const r = importarHtml('<b style="font-weight:normal"><h1>T</h1><p><span style="font-weight:700">n</span><span> y </span><span style="font-style:italic">c</span></p></b>');
    expect(r.titulo).toBe('T');
    expect(r.bloques[0].datos.html).toBe('<p><strong>n</strong> y <em>c</em></p>');
  });
  it('artículos reales: ninguna palabra se pierde y nada queda incompleto', () => {
    const base = 'public/articulos/articulos_edvanta/';
    for (const f of ['cursos-comunidades/curso-gestion-de-desviaciones-y-capa-preguntas-vademecum-comunidad.md']) {
      const md = readFileSync(base + f, 'utf8');
      const doc = leerDocumento({ bloques: markdownABloques(md) }, { limpiar: (h) => h });
      expect(problemasDeDocumento(doc)).toEqual([]);
      const texto = textosDeDocumento(doc).map((t) => t.texto.replace(/<[^>]+>/g, ' ')).join(' ');
      for (const p of ['14', '¿Puedo dar dosis?', 'Investigación de causa raíz', 'No sustituye'.slice(3)]) expect(texto).toContain(p);
    }
  });
});
