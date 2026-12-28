/**
 * Edvanta Docs: formato que conserva el sanitizador (contrato 3.2),
 * bloques nuevos html y embed (3.3) y funciones del contenido de una clase.
 */
import { describe, expect, it } from 'vitest';
import { sanitizeRichText } from '../lib/aula/richtext.js';
import { blockSummary, parseEmbedUrl, readBlockData } from '../lib/aula/blocks.js';
import {
  aplicarPlantilla, avanceDeCurso, contarPalabras, estadoDeClase, estadoDeCurso, fichaDeBloques, fragmento,
  huellaDeBloques, huellaDeContenido, normalizarBusqueda, palabrasDeBloques, PLANTILLAS_INTEGRADAS, textoPlano,
} from '../lib/aula/docs-contenido.js';
import { leerBloquesDePlantilla } from '../lib/aula/docs-plantillas.js';

const errorDe = (fn) => {
  try {
    fn();
  } catch (err) {
    return err;
  }
  return null;
};

describe('sanitizador · formato de TipTap (contrato 3.2)', () => {
  it('conserva la alineación en párrafos, títulos, viñetas y celdas', () => {
    const html = '<p style="text-align: center">a</p><h2 style="text-align: right">b</h2><h3 style="text-align: justify">c</h3>'
      + '<h4 style="text-align: left">d</h4><ul><li style="text-align: center"><p>e</p></li></ul>';
    expect(sanitizeRichText(html)).toBe('<p style="text-align:center">a</p><h2 style="text-align:right">b</h2>'
      + '<h3 style="text-align:justify">c</h3><h4 style="text-align:left">d</h4><ul><li style="text-align:center"><p>e</p></li></ul>');
  });

  it('en span solo color, fondo, tamaño de 10 a 72 px y fuentes de la lista', () => {
    const ok = sanitizeRichText('<p><span style="color: #ff0000; background-color: rgba(0, 0, 0, 0.5); font-size: 18px; font-family: &quot;Source Serif 4&quot;">x</span></p>');
    expect(ok).toBe('<p><span style="color:#ff0000;background-color:rgba(0, 0, 0, 0.5);font-size:18px;font-family:&quot;Source Serif 4&quot;">x</span></p>');
    expect(sanitizeRichText('<p><span style="font-family: Georgia, serif">x</span></p>')).toContain('font-family:Georgia, serif');
    for (const malo of [
      'font-size: 9px', 'font-size: 73px', 'font-size: 1em', 'font-family: Comic Sans MS', 'color: red',
      'color: url(javascript:alert(1))', 'background-color: expression(alert(1))', 'position: fixed', 'background-image: url(x.png)',
    ]) {
      expect(sanitizeRichText(`<p><span style="${malo}">x</span></p>`)).toBe('<p><span>x</span></p>');
    }
  });

  it('resaltado con data-color y color inherit', () => {
    expect(sanitizeRichText('<p><mark data-color="#fde68a" style="background-color: #fde68a; color: inherit">r</mark></p>'))
      .toBe('<p><mark style="background-color:#fde68a;color:inherit" data-color="#fde68a">r</mark></p>');
    expect(sanitizeRichText('<p><mark data-color="javascript:x" style="background-color: url(x)">r</mark></p>')).toBe('<p><mark>r</mark></p>');
  });

  it('tablas de TipTap con anchos, celdas combinadas y fondo', () => {
    const html = '<table style="min-width: 75px"><colgroup><col style="width: 120px"><col style="min-width: 25px"></colgroup><tbody><tr>'
      + '<th colspan="1" rowspan="1" colwidth="120" style="background-color: #eeeeee; text-align: center">A</th>'
      + '<td colspan="2" rowspan="1" colwidth="120,80" onclick="x()" class="c" id="i">B</td><td colspan="x" colwidth="abc">C</td></tr></tbody></table>';
    expect(sanitizeRichText(html)).toBe('<table style="min-width:75px"><colgroup><col style="width:120px" /><col style="min-width:25px" /></colgroup>'
      + '<tbody><tr><th colspan="1" rowspan="1" colwidth="120" style="background-color:#eeeeee;text-align:center">A</th>'
      + '<td colspan="2" rowspan="1" colwidth="120,80">B</td><td>C</td></tr></tbody></table>');
  });

  it('lista de tareas: casillas sin poder marcarse; otros campos fuera', () => {
    const html = '<ul data-type="taskList"><li data-type="taskItem" data-checked="true"><label><input type="checkbox" checked="checked"><span></span></label>'
      + '<div><p>Hecho</p></div></li><li data-type="taskItem" data-checked="false"><label><input type="checkbox"><span></span></label><div><p>Pendiente</p></div></li></ul>'
      + '<p><input type="text" value="x"><input type="password"></p>';
    const clean = sanitizeRichText(html);
    expect(clean).toContain('<ul data-type="taskList"><li data-type="taskItem" data-checked="true">');
    expect(clean).toContain('<input type="checkbox" checked="checked" disabled="disabled" />');
    expect(clean).toContain('<li data-type="taskItem" data-checked="false"><label><input type="checkbox" disabled="disabled" />');
    expect(clean).not.toContain('type="text"');
    expect(clean).not.toContain('password');
    expect(sanitizeRichText('<ul data-type="evil"><li data-type="x" data-checked="maybe">a</li></ul>')).toBe('<ul><li>a</li></ul>');
  });

  it('desplegables, código, índices y sin class, id ni eventos', () => {
    const html = '<details open><summary>Ver</summary><div data-type="details-content"><p>Solución</p></div></details>'
      + '<pre><code>x = 1</code></pre><p>H<sub>2</sub>O x<sup>2</sup> <u>u</u> <s>s</s><br></p><hr>'
      + '<div data-type="otra" class="x" id="y" onmouseover="z()">d</div>';
    const clean = sanitizeRichText(html);
    expect(clean).toContain('<details open><summary>Ver</summary><div data-type="details-content"><p>Solución</p></div></details>');
    expect(clean).toContain('<pre><code>x = 1</code></pre>');
    expect(clean).toContain('<sub>2</sub>');
    expect(clean).toContain('<hr />');
    expect(clean).toContain('<div>d</div>');
    expect(clean).not.toMatch(/class=|id=|onmouseover/);
  });

  it('sigue igual con lo de siempre', () => {
    expect(sanitizeRichText('<p> &nbsp; </p><p><br></p>')).toBe('');
    expect(sanitizeRichText('<hr>')).toBe('<hr />');
    expect(sanitizeRichText('<p><a href="javascript:alert(1)">x</a></p>')).toBe('<p>x</p>');
  });
});

describe('bloque html (contrato 3.3)', () => {
  it('guarda el HTML tal cual, con título obligatorio y alto opcional', () => {
    const { data, files } = readBlockData('html', { html: '  <div onclick="x()">Simulador</div><script>calc()</script>  ', title: 'Simulador de dosis', height: '480' });
    expect(data).toEqual({ html: '<div onclick="x()">Simulador</div><script>calc()</script>', title: 'Simulador de dosis', height: 480 });
    expect(files).toEqual([]);
    expect(readBlockData('html', { html: '<p>x</p>', title: 'T', height: null }).data.height).toBeNull();
    expect(errorDe(() => readBlockData('html', { html: '<p>x</p>' })).extra.field).toBe('title');
    expect(errorDe(() => readBlockData('html', { html: '   ', title: 'T' })).extra.field).toBe('html');
    expect(errorDe(() => readBlockData('html', { html: 'x'.repeat(200_001), title: 'T' })).extra.field).toBe('html');
    expect(errorDe(() => readBlockData('html', { html: '<p>x</p>', title: 'T', height: 50 })).extra.field).toBe('height');
    expect(blockSummary('html', { title: 'Simulador' })).toBe('Simulador');
  });
});

describe('bloque embed y lista cerrada de servicios (contrato 3.3)', () => {
  const casos = [
    ['https://docs.google.com/document/d/1AbCdEfGhIjKlMnOpQrStUvWxYz/edit', 'google-docs'],
    ['https://docs.google.com/spreadsheets/d/1AbCdEfGhIjKlMnOpQrStUvWxYz/edit#gid=0', 'google-sheets'],
    ['https://docs.google.com/forms/d/e/1FAIpQLSdAbCdEfGhIjKlMnOpQrStUvWxYz/viewform', 'google-forms'],
    ['https://docs.google.com/presentation/d/1AbCdEfGhIjKlMnOpQrStUvWxYz/edit', 'google-slides'],
    ['https://drive.google.com/file/d/1AbCdEfGhIjKlMnOpQrStUvWxYz/view', 'google-drive'],
    ['https://www.canva.com/design/DAF1234567/abcdefgh12/view', 'canva'],
    ['https://view.genial.ly/5f1a2b3c4d5e6f7a8b9c0d1e', 'genially'],
    ['https://h5p.org/node/1234', 'h5p'],
    ['https://padlet.com/edvanta/muro-de-ideas-x1y2z3w4v5u6t7s8', 'padlet'],
    ['https://miro.com/app/board/uXjVO1234ab=/', 'miro'],
    ['https://www.loom.com/share/0123456789abcdef0123456789abcdef', 'loom'],
    ['https://www.youtube.com/watch?v=dQw4w9WgXcQ', 'youtube'],
    ['https://vimeo.com/123456789', 'vimeo'],
  ];
  it.each(casos)('%s → %s', (url, provider) => {
    const r = parseEmbedUrl(url);
    expect(r?.provider).toBe(provider);
    expect(r.embedUrl).toMatch(/^https:\/\//);
  });

  it('rechaza lo que no está en la lista o no es https', () => {
    for (const url of [
      'https://evil.com/embed', 'http://docs.google.com/document/d/1AbCdEfGhIjKlMnOpQrStUvWxYz/edit', 'javascript:alert(1)',
      'https://h5p.com.evil.com/content/1', 'https://docs.google.com.evil.com/document/d/1AbCdEfGhIjKlMnOpQrStUvWxYz', '',
    ]) expect(parseEmbedUrl(url)).toBeNull();
  });

  it('el servidor arma embedUrl y proveedor; lo que mande el navegador no cuenta', () => {
    const { data } = readBlockData('embed', {
      url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', provider: 'evil', embedUrl: 'https://evil.com', title: 'Video', aspect: '4:3',
    });
    expect(data.provider).toBe('youtube');
    expect(data.embedUrl).toContain('youtube-nocookie.com/embed/dQw4w9WgXcQ');
    expect(data).toMatchObject({ title: 'Video', aspect: '4:3', height: null });
    const libre = readBlockData('embed', { url: 'https://padlet.com/edvanta/muro-de-ideas-x1y2z3w4v5u6t7s8', aspect: 'libre', height: 900 }).data;
    expect(libre).toMatchObject({ aspect: 'libre', height: 900 });
    expect(errorDe(() => readBlockData('embed', { url: 'https://padlet.com/edvanta/muro-de-ideas-x1y2z3w4v5u6t7s8', aspect: 'libre', height: 50 })).extra.field).toBe('height');
    expect(errorDe(() => readBlockData('embed', { url: 'https://evil.com/x' })).extra.field).toBe('url');
  });

  it('encabezado alineado e imagen con tamaño y alineación (compatibles hacia atrás)', () => {
    expect(readBlockData('encabezado', { text: 'T', level: 2, align: 'center' }).data).toEqual({ text: 'T', level: 2, align: 'center' });
    expect(readBlockData('encabezado', { text: 'T', level: 2, align: 'left' }).data).toEqual({ text: 'T', level: 2 });
    const img = readBlockData('imagen', { fileId: 5, alt: 'Foto', size: 'completa', align: 'derecha' }).data;
    expect(img).toMatchObject({ size: 'completa', align: 'derecha' });
    expect(readBlockData('imagen', { fileId: 5, alt: 'Foto', align: 'centro' }).data.align).toBeUndefined();
    expect(errorDe(() => readBlockData('imagen', { fileId: 5, alt: 'Foto', size: 'gigante' })).extra.field).toBe('size');
  });
});

describe('contenido de una clase', () => {
  it('cuenta palabras y arma el texto de búsqueda', () => {
    expect(textoPlano('<p>Hola&nbsp;<strong>mundo</strong></p><script>no()</script>')).toBe('Hola mundo');
    expect(contarPalabras('La co-administración de 2 fármacos')).toBe(5);
    const bloques = [
      { type: 'encabezado', data: { text: 'Objetivo' } },
      { type: 'texto', data: { html: '<p>Reconocer la hipoglucemia.</p>' } },
      { type: 'imagen', data: { fileId: 1, alt: 'x', caption: 'Glucómetro' } },
      { type: 'experiencia', data: { gancho: { titulo: 'Caso de Marta' }, url: 'https://x.co' } },
    ];
    expect(palabrasDeBloques(bloques)).toBe(8);
    expect(normalizarBusqueda('  Farmacología   Clínica ')).toBe('farmacologia clinica');
    const f = fichaDeBloques('Clase', bloques);
    expect(f).toMatchObject({ bloques: 4, conContenido: true, palabras: 8 });
    expect(f.busqueda).toContain('hipoglucemia');
    // La plantilla intacta no cuenta como contenido.
    const plantilla = aplicarPlantilla(PLANTILLAS_INTEGRADAS[0].bloques, { clase: 'A', curso: 'B' });
    expect(fichaDeBloques('A', plantilla, huellaDeContenido(plantilla))).toMatchObject({ conContenido: false, palabras: 0 });
    expect(huellaDeBloques([{ id: 1, type: 'texto', data: { a: 1, b: 2 } }])).toBe(huellaDeBloques([{ id: 1, type: 'texto', data: { b: 2, a: 1 } }]));
  });

  it('fragmento alrededor de lo buscado', () => {
    const texto = `${'Lorem ipsum dolor sit amet. '.repeat(20)}La metformina es de primera línea. ${'Fin del texto. '.repeat(20)}`;
    const f = fragmento(texto, 'METFORMINA');
    expect(f).toContain('metformina');
    expect(f.startsWith('…')).toBe(true);
    expect(f.length).toBeLessThanOrEqual(185);
  });

  it('estados de clase y de curso, y avance', () => {
    expect(estadoDeClase({})).toBe('pendiente');
    expect(estadoDeClase({ estado: 'borrador', conContenido: true })).toBe('borrador');
    expect(estadoDeClase({ estado: 'aprobada' })).toBe('aprobada');
    const clases = { total: 4, pendiente: 1, borrador: 1, en_revision: 1, cambios: 0, aprobada: 1 };
    expect(estadoDeCurso({ clases, redactores: 1 })).toBe('en_redaccion');
    expect(estadoDeCurso({ clases, redactores: 0 })).toBe('por_asignar');
    expect(estadoDeCurso({ clases: { ...clases, cambios: 1 } })).toBe('cambios');
    expect(estadoDeCurso({ clases: { total: 2, pendiente: 0, borrador: 0, en_revision: 1, cambios: 0, aprobada: 1 } })).toBe('en_revision');
    expect(estadoDeCurso({ clases: { total: 2, pendiente: 0, borrador: 0, en_revision: 0, cambios: 0, aprobada: 2 } })).toBe('aprobado');
    expect(estadoDeCurso({ publicado: true, clases })).toBe('publicado');
    expect(avanceDeCurso({ clases })).toBe(Math.round((0 + 50 + 75 + 100) / 4));
    expect(avanceDeCurso({ publicado: true, clases })).toBe(100);
  });

  it('las plantillas integradas son válidas y reemplazan {{clase}} y {{curso}} escapados', () => {
    expect(PLANTILLAS_INTEGRADAS.map((p) => p.id)).toEqual(['clase-edvanta', 'clase-practica', 'clase-caso']);
    for (const p of PLANTILLAS_INTEGRADAS) {
      const validados = leerBloquesDePlantilla(p.bloques);
      expect(validados.length).toBe(p.bloques.length);
      expect(validados.every((b) => ['encabezado', 'texto', 'destacado'].includes(b.type))).toBe(true);
    }
    const [bienvenida] = aplicarPlantilla(PLANTILLAS_INTEGRADAS[0].bloques, { clase: '<b>X</b>', curso: 'A & B' });
    expect(bienvenida.data.html).toContain('«&lt;b&gt;X&lt;/b&gt;»');
    expect(bienvenida.data.html).toContain('«A &amp; B»');
  });
});
