// @vitest-environment jsdom
import { describe, expect, it, vi } from 'vitest';
import JSZip from 'jszip';
import { tituloDeArchivo, wordABloques } from '../docs/editor/importarWord';

vi.mock('../docs/api', () => ({ uploadFile: vi.fn() }));

// PNG de 1×1 px.
const PNG = Uint8Array.from(atob('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg=='), (c) => c.charCodeAt(0));

const W = 'xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main" '
  + 'xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" '
  + 'xmlns:wp="http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing" '
  + 'xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" '
  + 'xmlns:pic="http://schemas.openxmlformats.org/drawingml/2006/picture"';

const p = (texto, estilo) => `<w:p>${estilo ? `<w:pPr><w:pStyle w:val="${estilo}"/></w:pPr>` : ''}<w:r><w:t xml:space="preserve">${texto}</w:t></w:r></w:p>`;
const run = (texto, props = '') => `<w:r>${props ? `<w:rPr>${props}</w:rPr>` : ''}<w:t xml:space="preserve">${texto}</w:t></w:r>`;
const imagen = (rid, alt) => `<w:p><w:r><w:drawing><wp:inline><wp:extent cx="9525" cy="9525"/><wp:docPr id="1" name="Imagen 1" descr="${alt}"/>`
  + '<a:graphic><a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/picture"><pic:pic>'
  + `<pic:blipFill><a:blip r:embed="${rid}"/></pic:blipFill></pic:pic></a:graphicData></a:graphic></wp:inline></w:drawing></w:r></w:p>`;

const estilo = (id, nombre) => `<w:style w:type="paragraph" w:styleId="${id}"><w:name w:val="${nombre}"/></w:style>`;

async function docx({ cuerpo, imagenes = 0, numeracion = false }) {
  const zip = new JSZip();
  zip.file('[Content_Types].xml', '<?xml version="1.0" encoding="UTF-8"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">'
    + '<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>'
    + '<Default Extension="xml" ContentType="application/xml"/><Default Extension="png" ContentType="image/png"/>'
    + '<Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>'
    + '<Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/>'
    + (numeracion ? '<Override PartName="/word/numbering.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.numbering+xml"/>' : '')
    + '</Types>');
  zip.file('_rels/.rels', '<?xml version="1.0" encoding="UTF-8"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">'
    + '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>');
  let rels = '<Relationship Id="rIdS" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>';
  if (numeracion) rels += '<Relationship Id="rIdN" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/numbering" Target="numbering.xml"/>';
  for (let i = 1; i <= imagenes; i += 1) {
    rels += `<Relationship Id="rIdImg${i}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="media/image${i}.png"/>`;
    zip.file(`word/media/image${i}.png`, PNG);
  }
  zip.file('word/_rels/document.xml.rels', `<?xml version="1.0" encoding="UTF-8"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">${rels}</Relationships>`);
  zip.file('word/styles.xml', `<?xml version="1.0" encoding="UTF-8"?><w:styles ${W}>`
    + estilo('Ttulo', 'Title') + estilo('Subttulo', 'Subtitle') + estilo('Ttulo1', 'heading 1')
    + estilo('Ttulo2', 'heading 2') + estilo('Ttulo3', 'heading 3') + estilo('Prrafodelista', 'List Paragraph')
    + '</w:styles>');
  if (numeracion) {
    zip.file('word/numbering.xml', `<?xml version="1.0" encoding="UTF-8"?><w:numbering ${W}>`
      + '<w:abstractNum w:abstractNumId="0"><w:lvl w:ilvl="0"><w:numFmt w:val="bullet"/></w:lvl></w:abstractNum>'
      + '<w:abstractNum w:abstractNumId="1"><w:lvl w:ilvl="0"><w:numFmt w:val="decimal"/></w:lvl></w:abstractNum>'
      + '<w:num w:numId="1"><w:abstractNumId w:val="0"/></w:num><w:num w:numId="2"><w:abstractNumId w:val="1"/></w:num>'
      + '</w:numbering>');
  }
  zip.file('word/document.xml', `<?xml version="1.0" encoding="UTF-8"?><w:document ${W}><w:body>${cuerpo}</w:body></w:document>`);
  const bytes = await zip.generateAsync({ type: 'uint8array' });
  return new File([bytes], 'clase_03-la-tiroides.docx', { type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' });
}

const item = (texto, numId) => `<w:p><w:pPr><w:pStyle w:val="Prrafodelista"/><w:numPr><w:ilvl w:val="0"/><w:numId w:val="${numId}"/></w:numPr></w:pPr>${run(texto)}</w:p>`;

describe('wordABloques', () => {
  it('convierte títulos, texto con formato, listas, tablas e imágenes en bloques', async () => {
    const cuerpo = [
      p('La glándula tiroides', 'Ttulo'),
      p('Qué es y cómo funciona', 'Subttulo'),
      p('Introducción', 'Ttulo1'),
      `<w:p>${run('La tiroides ')}${run('regula', '<w:b/>')}${run(' el ')}${run('metabolismo', '<w:i/>')}${run(' y la ')}${run('energía', '<w:u w:val="single"/>')}${run('.')}</w:p>`,
      imagen('rIdImg1', 'Ubicación de la tiroides en el cuello'),
      p('Hormonas', 'Ttulo2'),
      item('T4 (tiroxina)', 1),
      item('T3 (triyodotironina)', 1),
      p('Detalle', 'Ttulo3'),
      item('Primero', 2),
      item('Segundo', 2),
      '<w:tbl><w:tr><w:tc><w:p><w:r><w:t>Hormona</w:t></w:r></w:p></w:tc><w:tc><w:p><w:r><w:t>Valor</w:t></w:r></w:p></w:tc></w:tr>'
        + '<w:tr><w:tc><w:p><w:r><w:t>TSH</w:t></w:r></w:p></w:tc><w:tc><w:p><w:r><w:t>0,4–4,0</w:t></w:r></w:p></w:tc></w:tr></w:tbl>',
      imagen('rIdImg2', ''),
      p('Fin de la clase.'),
    ].join('');
    const file = await docx({ cuerpo, imagenes: 2, numeracion: true });
    let siguienteId = 500;
    const subir = vi.fn(async (archivo) => ({ id: (siguienteId += 1), name: archivo.name }));
    const progreso = [];

    const r = await wordABloques(file, { subir, onProgreso: (x) => progreso.push(x.fase) });

    expect(r.titulo).toBe('La glándula tiroides');
    expect(r.subtitulo).toBe('Qué es y cómo funciona');
    expect(subir).toHaveBeenCalledTimes(2);
    expect(subir.mock.calls[0][0].name).toMatch(/^clase-03-la-tiroides-imagen-1\.png$/);
    expect(progreso[0]).toBe('leyendo');
    expect(progreso.at(-1)).toBe('listo');

    const tipos = r.bloques.map((b) => b.type);
    expect(tipos).toEqual(['encabezado', 'texto', 'imagen', 'encabezado', 'texto', 'imagen', 'texto']);
    expect(r.bloques.every((b) => b.id === undefined)).toBe(true);

    expect(r.bloques[0].data).toMatchObject({ text: 'Introducción', level: 2 });
    expect(r.bloques[1].data.html).toBe('<p>La tiroides <strong>regula</strong> el <em>metabolismo</em> y la <u>energía</u>.</p>');
    expect(r.bloques[2].data).toEqual({ fileId: 501, alt: 'Ubicación de la tiroides en el cuello', decorative: false, caption: '', size: 'normal' });
    expect(r.bloques[3].data).toMatchObject({ text: 'Hormonas', level: 3 });

    const lista = r.bloques[4].data.html;
    expect(lista).toContain('<ul><li><p>T4 (tiroxina)</p></li><li><p>T3 (triyodotironina)</p></li></ul>');
    expect(lista).toContain('<h4>Detalle</h4>');
    expect(lista).toContain('<ol><li><p>Primero</p></li><li><p>Segundo</p></li></ol>');
    expect(lista).toMatch(/<table[^>]*>.*<td[^>]*><p>TSH<\/p><\/td>.*<\/table>/);
    expect(lista).not.toMatch(/class=|id=/);

    expect(r.bloques[5].data.fileId).toBe(502);
    expect(r.bloques[6].data.html).toBe('<p>Fin de la clase.</p>');
    expect(r.archivos.map((a) => a.id)).toEqual([501, 502]);
    expect(r.avisos.join(' ')).toMatch(/Una imagen no tiene texto alternativo/);
  });

  it('usa el nombre del archivo como título si el documento no tiene uno, y avisa de las imágenes que no subieron', async () => {
    const cuerpo = [p('Primer párrafo sin título.'), imagen('rIdImg1', 'Gráfica')].join('');
    const file = await docx({ cuerpo, imagenes: 1 });
    const r = await wordABloques(file, { subir: async () => { throw new Error('sin red'); } });
    expect(r.titulo).toBe('clase 03 la tiroides');
    expect(r.bloques).toEqual([{ type: 'texto', data: { html: '<p>Primer párrafo sin título.</p>' }, allowDownload: false }]);
    expect(r.avisos.join(' ')).toMatch(/no se pudo subir/);
  });

  it('parte el párrafo cuando la imagen está en medio del texto', async () => {
    const cuerpo = `<w:p>${run('Antes ')}<w:r><w:drawing><wp:inline><wp:docPr id="1" name="i" descr="Esquema"/><a:graphic><a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/picture"><pic:pic><pic:blipFill><a:blip r:embed="rIdImg1"/></pic:blipFill></pic:pic></a:graphicData></a:graphic></wp:inline></w:drawing></w:r>${run(' después')}</w:p>`;
    const file = await docx({ cuerpo, imagenes: 1 });
    const r = await wordABloques(file, { subir: async () => ({ id: 9 }) });
    expect(r.bloques.map((b) => b.type)).toEqual(['texto', 'imagen', 'texto']);
    expect(r.bloques[0].data.html).toBe('<p>Antes</p>');
    expect(r.bloques[2].data.html).toBe('<p>después</p>');
  });

  it('rechaza archivos que no son .docx', async () => {
    await expect(wordABloques(new File(['x'], 'viejo.doc'))).rejects.toThrow(/\.doc\)/);
    await expect(wordABloques(new File(['x'], 'notas.txt'))).rejects.toThrow(/\.docx/);
  });

  it('arma el título desde el nombre del archivo', () => {
    expect(tituloDeArchivo('clase_03-la-tiroides.docx')).toBe('clase 03 la tiroides');
    expect(tituloDeArchivo('Clase 4 - Dieta.docx')).toBe('Clase 4 - Dieta');
    expect(tituloDeArchivo('Módulo 2 Hipotiroidismo.DOCX')).toBe('Módulo 2 Hipotiroidismo');
    expect(tituloDeArchivo('.docx')).toBe('Clase sin título');
  });
});
